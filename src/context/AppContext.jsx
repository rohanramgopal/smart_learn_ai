import React, { createContext, useState, useEffect } from 'react';
import { coursesData } from '../data/coursesData';

export const AppContext = createContext();

// Helper: safe JSON parsing
const getLocalItem = (key, fallback) => {
  try {
    const val = localStorage.getItem(key);
    if (!val || val === 'null' || val === 'undefined') {
      return fallback;
    }
    const parsed = JSON.parse(val);
    return parsed === null ? fallback : parsed;
  } catch (e) {
    return fallback;
  }
};

export const AppProvider = ({ children }) => {
  // 1. Sync Cache Validation Check (pre-state hook execution)
  const storedCourses = getLocalItem('sl_courses', null);
  const hasLegacyShortContent = storedCourses && storedCourses.some(c => 
    c.modules.some(m => 
      m.materials && m.materials.some(mat => !mat.content || mat.content.length < 300)
    )
  );
  if (!storedCourses || storedCourses.length < 25 || storedCourses.some(c => c.modules.length < 5) || hasLegacyShortContent) {
    localStorage.removeItem('sl_courses');
    localStorage.removeItem('sl_enrollments');
    localStorage.removeItem('sl_certificates');
    localStorage.removeItem('sl_quiz_attempts');
    localStorage.removeItem('sl_reviews');
  }

  // 2. Authentication & Users State
  const [users, setUsers] = useState(() => getLocalItem('sl_users', [
    { id: 'usr-1', email: 'student@smartlearn.ai', password: 'password123', name: 'Rohan Ramgopal', role: 'student' },
    { id: 'usr-2', email: 'admin@smartlearn.ai', password: 'adminpassword', name: 'Dr. Sarah Jenkins', role: 'admin' }
  ]));

  const [currentUser, setCurrentUser] = useState(() => getLocalItem('sl_current_user', null));

  // 3. Course Syllabus Data
  const [courses, setCourses] = useState(() => getLocalItem('sl_courses', coursesData));

  // Enrollments State
  const [enrollments, setEnrollments] = useState(() => getLocalItem('sl_enrollments', [
    {
      studentId: 'usr-1',
      courseId: 'crs-ds',
      progress: {
        completedMaterials: [],
        completedQuizzes: []
      }
    }
  ]));

  // Certificates state (fixing duplication in state writes)
  const [certificates, setCertificates] = useState(() => getLocalItem('sl_certificates', []));

  // Quiz Attempts Tracker
  const [quizAttempts, setQuizAttempts] = useState(() => getLocalItem('sl_quiz_attempts', []));

  // Reviews & Ratings State
  const [reviews, setReviews] = useState(() => getLocalItem('sl_reviews', [
    { id: 'rev-1', courseId: 'crs-ds', userName: 'Rohan Ramgopal', rating: 5, comment: 'Phenomenal dataset explanation! The explanation of standard deviations and normal distributions is extremely intuitive.', date: '2026-06-27' },
    { id: 'rev-2', courseId: 'crs-fe', userName: 'Alice Mercer', rating: 5, comment: 'Module Federation and Virtualization chapters are exceptional. This is direct production-level knowledge.', date: '2026-06-26' }
  ]));

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('sl_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('sl_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sl_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('sl_enrollments', JSON.stringify(enrollments));
  }, [enrollments]);

  useEffect(() => {
    localStorage.setItem('sl_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('sl_quiz_attempts', JSON.stringify(quizAttempts));
  }, [quizAttempts]);

  useEffect(() => {
    localStorage.setItem('sl_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Auth Operations
  const loginUser = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, message: 'Invalid credentials.' };
  };

  const registerUser = (name, email, password, role = 'student') => {
    if (users.some(u => u.email === email)) {
      return { success: false, message: 'Email already registered.' };
    }
    const newUser = { id: `usr-${Date.now()}`, email, password, name, role };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Student Actions
  const enrollInCourse = (courseId) => {
    if (!currentUser) return;
    const exists = enrollments.some(e => e.studentId === currentUser.id && e.courseId === courseId);
    if (exists) return;

    const newEnroll = {
      studentId: currentUser.id,
      courseId,
      progress: {
        completedMaterials: [],
        completedQuizzes: []
      }
    };
    setEnrollments(prev => [...prev, newEnroll]);
  };

  // Check and Issue Certificate (De-duplicated state updater)
  const checkAndIssueCertificate = (enrollment, courseId) => {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    // Count syllabus targets
    let totalMat = 0;
    let totalQuiz = 0;
    course.modules.forEach(m => {
      totalMat += m.materials ? m.materials.length : 0;
      totalQuiz += m.quizzes ? m.quizzes.length : 0;
    });

    const materialsCompleted = enrollment.progress.completedMaterials.length >= totalMat;
    const quizPassed = (enrollment.progress.completedQuizzes || []).length >= totalQuiz;

    if (materialsCompleted && quizPassed) {
      const newCert = {
        id: `cert-${Date.now()}`,
        studentId: enrollment.studentId,
        studentName: currentUser?.name || 'SmartLearn Scholar',
        courseId: courseId,
        courseTitle: course.title,
        issueDate: new Date().toISOString().split('T')[0]
      };

      // Functional updater solves state closure duplication
      setCertificates(prev => {
        const exists = prev.some(c => c.studentId === enrollment.studentId && c.courseId === courseId);
        if (exists) return prev;
        return [...prev, newCert];
      });
    }
  };

  const updateProgress = (courseId, materialId) => {
    if (!currentUser) return;
    setEnrollments(prev => prev.map(enroll => {
      if (enroll.studentId === currentUser.id && enroll.courseId === courseId) {
        const completed = enroll.progress.completedMaterials;
        if (!completed.includes(materialId)) {
          const updatedCompleted = [...completed, materialId];
          const newEnroll = {
            ...enroll,
            progress: {
              ...enroll.progress,
              completedMaterials: updatedCompleted
            }
          };
          checkAndIssueCertificate(newEnroll, courseId);
          return newEnroll;
        }
      }
      return enroll;
    }));
  };

  const submitQuizAttempt = (courseId, quizId, answers, score, passed) => {
    if (!currentUser) return;
    
    const newAttempt = {
      id: `att-${Date.now()}`,
      studentId: currentUser.id,
      courseId,
      quizId,
      answers,
      score,
      passed,
      date: new Date().toISOString().split('T')[0]
    };
    
    setQuizAttempts(prev => [...prev, newAttempt]);

    if (passed) {
      setEnrollments(prev => prev.map(enroll => {
        if (enroll.studentId === currentUser.id && enroll.courseId === courseId) {
          const completedQuizzes = enroll.progress.completedQuizzes || [];
          if (!completedQuizzes.includes(quizId)) {
            const updatedQuizzes = [...completedQuizzes, quizId];
            const newEnroll = {
              ...enroll,
              progress: {
                ...enroll.progress,
                completedQuizzes: updatedQuizzes
              }
            };
            checkAndIssueCertificate(newEnroll, courseId);
            return newEnroll;
          }
        }
        return enroll;
      }));
    }
  };

  // SMARTER Context-Aware NLP Mock Chatbot Responder
  const askAI = (courseId, question, activeMaterialContent = '') => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const q = question.toLowerCase().trim();
        const material = activeMaterialContent.toLowerCase();

        // 1. Basic Greetings
        if (q === 'hi' || q === 'hello' || q === 'hey' || q === 'greetings') {
          resolve("Hello! I'm your AI Study Assistant. I'm ready to explain this study material, write code snippets, or break down formulas. What would you like to cover?");
          return;
        }

        // 2. Specific Keyword Handlers
        if (q.includes('formula') || q.includes('mathematical') || q.includes('math') || q.includes('equation')) {
          if (courseId === 'crs-ds') {
            resolve("In Data Science, a common mathematical formulation is standardizing a variable (z-score):\n\n  z = (x - μ) / σ\n\nwhere x is the raw data point, μ (mu) is the mean, and σ (sigma) is the standard deviation. Let me know if you want me to explain this or write the Python code for standard scaling.");
          } else if (courseId === 'crs-sec') {
            resolve("In Cryptography, encryption can be mathematically formulated as:\n\n  C = E(P, K)\n\nwhere C represents ciphertext, E represents the encryption algorithm, P is plaintext, and K is the secret key. Decryption is the inverse:\n\n  P = D(C, K).");
          } else {
            resolve("In Frontend rendering performance, complexity is often represented using Big O notation. For instance, reconciliation diffs generally run in O(n) linear complexity where n is the number of nodes in the virtual DOM tree, achieved using key matching heuristics.");
          }
          return;
        }

        if (q.includes('code') || q.includes('example') || q.includes('program') || q.includes('snippet') || q.includes('syntax')) {
          if (courseId === 'crs-ds') {
            resolve("Here is a Python code example for scaling data using standard formulas:\n\n```python\nimport numpy as np\n\ndef standardize(data):\n    mean = np.mean(data)\n    std = np.std(data)\n    return (data - mean) / std\n\nraw_data = np.array([12, 15, 18, 22, 35])\nscaled = standardize(raw_data)\nprint('Standardized Data:', scaled)\n```\nWould you like me to explain how this relates to model convergence?");
          } else if (courseId === 'crs-sec') {
            resolve("Here is a shell script example demonstrating how to configure endpoint firewall rules using iptables:\n\n```bash\n# Block all incoming connections by default\niptables -P INPUT DROP\n\n# Allow established connections and SSH on port 22\niptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT\niptables -A INPUT -p tcp --dport 22 -j ACCEPT\n```\nLet me know if you'd like to review OWASP prevention techniques next!");
          } else {
            resolve("Here is a React example using Zustand selectors to prevent unnecessary rerenders:\n\n```jsx\nimport { create } from 'zustand';\n\n// Create store\nconst useStore = create((set) => ({\n  count: 0,\n  user: 'Rohan',\n  increment: () => set((state) => ({ count: state.count + 1 })),\n}));\n\n// Subscribe using selective selector\nfunction CounterComponent() {\n  const count = useStore((state) => state.count);\n  const increment = useStore((state) => state.increment);\n  return <button onClick={increment}>Count: {count}</button>;\n}\n```");
          }
          return;
        }

        // 3. Explanations & Summaries matching active material
        if (q.includes('explain') || q.includes('summarize') || q.includes('simplify') || q.includes('tell me about')) {
          if (activeMaterialContent) {
            const sentences = activeMaterialContent.split('.').filter(s => s.trim().length > 0);
            const coreInsight = sentences[0] || '';
            resolve(`Certainly! Let me simplify this study material for you:\n\n"${coreInsight}."\n\nEssentially, the material explains that this system structures elements to optimize performance. Let me know which specific concepts (like formulas, implementation details, or definitions) you'd like me to focus on.`);
            return;
          }
          resolve("I'm ready to explain the concepts! Please click on a specific learning material in the syllabus outline on the left, then ask me to explain it.");
          return;
        }

        // 4. Fallback search inside active material content
        if (activeMaterialContent) {
          const words = q.split(' ').filter(w => w.length > 4); // look for long keywords
          let matchedSentence = '';
          for (let word of words) {
            const index = material.indexOf(word);
            if (index !== -1) {
              const sentences = activeMaterialContent.split('.');
              matchedSentence = sentences.find(s => s.toLowerCase().includes(word)) || '';
              break;
            }
          }

          if (matchedSentence) {
            resolve(`Based directly on this module's learning material:\n\n"${matchedSentence.trim()}."\n\nLet me know if you would like me to write a code snippet or expand on the mathematical principles behind this.`);
            return;
          }
        }

        // 5. Default Smart fallback recommendations
        resolve("I couldn't find a direct keyword match in this module. Try asking me for 'code example', 'mathematical formulation', or type 'explain' to get a simplified explanation of this reading material!");
      }, 800);
    });
  };

  // Course Feedbacks
  const addReview = (courseId, rating, comment) => {
    if (!currentUser) return;
    const newReview = {
      id: `rev-${Date.now()}`,
      courseId,
      userName: currentUser.name,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [...prev, newReview]);
  };

  const getCourseReviews = (courseId) => {
    return reviews.filter(r => r.courseId === courseId);
  };

  const getAverageRating = (courseId) => {
    const courseReviews = getCourseReviews(courseId);
    if (courseReviews.length === 0) return 4.5; // default fallback
    const total = courseReviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / courseReviews.length).toFixed(1);
  };

  // Admin Course Operations
  const addCourse = (newCourseData) => {
    const newCourse = {
      id: `crs-${Date.now()}`,
      title: newCourseData.title,
      category: newCourseData.category,
      description: newCourseData.description,
      isPublished: newCourseData.isPublished,
      modules: []
    };
    setCourses(prev => [...prev, newCourse]);
  };

  const updateCourse = (id, updatedFields) => {
    setCourses(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, ...updatedFields };
      }
      return c;
    }));
  };

  const deleteCourse = (id) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  return (
    <AppContext.Provider value={{
      users,
      currentUser,
      courses,
      enrollments,
      certificates,
      quizAttempts,
      reviews,
      loginUser,
      registerUser,
      logout,
      enrollInCourse,
      updateProgress,
      submitQuizAttempt,
      askAI,
      addReview,
      getCourseReviews,
      getAverageRating,
      addCourse,
      updateCourse,
      deleteCourse
    }}>
      {children}
    </AppContext.Provider>
  );
};
