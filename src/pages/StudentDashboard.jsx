import React, { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { BookOpen, Award, CheckCircle2, Play, Download, Search, HelpCircle, Sparkles, RefreshCw } from 'lucide-react';
import FeedbackStars from '../components/FeedbackStars';
import './StudentDashboard.css';

// Educational study tips / fun facts
const STUDY_FACTS = [
  {
    topic: 'Artificial Intelligence',
    fact: "The term 'Machine Learning' was coined in 1959 by Arthur Samuel, an IBM pioneer who created the first self-learning checkers program."
  },
  {
    topic: 'Cybersecurity Principles',
    fact: "The 'CIA Triad' (Confidentiality, Integrity, Availability) represents the foundational pillar of safety. Violating any single node compromises the entire security posture."
  },
  {
    topic: 'Frontend Development',
    fact: "Zustand is the German word for 'state'. It is widely popular in React because of its simple hooks syntax and optimized selective rerendering."
  },
  {
    topic: 'Social Engineering',
    fact: "Statistics reveal over 90% of successful corporate cybersecurity breaches are initiated via phishing, targeting human vulnerabilities rather than network firewalls."
  },
  {
    topic: 'React Reconciliation',
    fact: "React's Virtual DOM Diffing runs in O(n) complexity. It achieves this by assuming that elements of different types will produce completely separate subtrees."
  },
  {
    topic: 'Neural Activations',
    fact: "ReLU (Rectified Linear Unit) is popular because it outputs 0 for negative values, mimicking biological neurons and eliminating vanishing gradients."
  }
];

export default function StudentDashboard({ setCurrentPage, setSelectedCourseId }) {
  const { currentUser, courses, enrollments, certificates, quizAttempts, getAverageRating } = useContext(AppContext);
  const [selectedCert, setSelectedCert] = useState(null);
  const [certDownloading, setCertDownloading] = useState(false);
  const [currentFactIdx, setCurrentFactIdx] = useState(0);
  const canvasRef = useRef(null);

  // Rotate fun facts
  const rotateFact = () => {
    setCurrentFactIdx(prev => (prev + 1) % STUDY_FACTS.length);
  };

  useEffect(() => {
    const interval = setInterval(rotateFact, 12000);
    return () => clearInterval(interval);
  }, []);

  // Filter enrollments for current student
  const studentEnrollments = enrollments.filter(e => e.studentId === currentUser?.id);
  const studentCertificates = certificates.filter(c => c.studentId === currentUser?.id);
  const studentAttempts = quizAttempts.filter(q => q.studentId === currentUser?.id);

  // Helper to calculate course progress
  const getProgress = (courseId) => {
    const enrollment = studentEnrollments.find(e => e.courseId === courseId);
    if (!enrollment) return 0;

    const course = courses.find(c => c.id === courseId);
    if (!course) return 0;

    let totalMaterials = 0;
    let totalQuizzes = 0;
    course.modules.forEach(m => {
      totalMaterials += m.materials.length;
      totalQuizzes += m.quizzes ? m.quizzes.length : 0;
    });

    const totalItems = totalMaterials + totalQuizzes;
    if (totalItems === 0) return 0;

    const completedMaterials = enrollment.progress.completedMaterials.length;
    const completedQuizzes = enrollment.progress.completedQuizzes ? enrollment.progress.completedQuizzes.length : 0;

    const completedItems = completedMaterials + completedQuizzes;
    return Math.round((completedItems / totalItems) * 100);
  };

  const handleResumeCourse = (courseId) => {
    setSelectedCourseId(courseId);
    setCurrentPage('student-learning');
  };

  // Convert SVG to Canvas and Download PNG
  const downloadCertificate = (cert) => {
    setCertDownloading(true);
    const svgElement = document.getElementById(`cert-svg-${cert.id}`);
    if (!svgElement) {
      setCertDownloading(false);
      return;
    }

    const svgString = new XMLSerializer().serializeToString(svgElement);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(svgBlob);
    
    const image = new Image();
    image.onload = () => {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, 800, 600);
      
      const pngURL = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = pngURL;
      downloadLink.download = `Certificate_${cert.courseTitle.replace(/\s+/g, '_')}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      setCertDownloading(false);
    };
    image.onerror = () => {
      setCertDownloading(false);
    };
    image.src = blobURL;
  };

  return (
    <div className="student-dashboard animate-fade-in">
      <div className="welcome-banner">
        <div>
          <h1 className="welcome-title">Welcome back, {currentUser?.name}!</h1>
          <p className="welcome-text">Track your progress, resume active courses, and view your certifications.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setCurrentPage('student-browse')}>
          <Search size={18} />
          <span>Browse New Courses</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-stats grid-4">
        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper purple">
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{studentEnrollments.length}</span>
            <span className="stat-label">Enrolled Courses</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper cyan">
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">
              {studentEnrollments.length > 0 
                ? Math.round(studentEnrollments.reduce((sum, e) => sum + getProgress(e.courseId), 0) / studentEnrollments.length)
                : 0}%
            </span>
            <span className="stat-label">Average Progress</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper green">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{studentCertificates.length}</span>
            <span className="stat-label">Certificates Earned</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper orange">
            <Play size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{studentAttempts.length}</span>
            <span className="stat-label">Quizzes Taken</span>
          </div>
        </div>
      </div>

      {/* Dynamic Did You Know Section */}
      <div className="fun-fact-banner glass-card animate-fade-in">
        <div className="fact-header flex-between">
          <div className="flex-center gap-10">
            <Sparkles size={18} className="text-warning animate-float" />
            <span className="fact-badge">Study Fact of the Day — {STUDY_FACTS[currentFactIdx].topic}</span>
          </div>
          <button className="btn-fact-cycle" onClick={rotateFact} title="Next Fact">
            <RefreshCw size={14} />
          </button>
        </div>
        <p className="fact-body">"{STUDY_FACTS[currentFactIdx].fact}"</p>
      </div>

      <div className="dashboard-content grid-3">
        {/* Enrolled Courses */}
        <div className="courses-section glass-card">
          <h2 className="section-title">
            <BookOpen size={20} className="section-icon" />
            <span>Active Courses</span>
          </h2>

          {studentEnrollments.length === 0 ? (
            <div className="empty-state">
              <p>You aren't enrolled in any courses yet.</p>
              <button className="btn btn-secondary btn-sm" onClick={() => setCurrentPage('student-browse')}>
                Explore courses
              </button>
            </div>
          ) : (
            <div className="active-courses-list">
              {studentEnrollments.map(enroll => {
                const course = courses.find(c => c.id === enroll.courseId);
                if (!course) return null;
                const progress = getProgress(course.id);
                const avgRating = getAverageRating(course.id);

                return (
                  <div key={enroll.courseId} className="active-course-row">
                    <div className="course-row-info">
                      <div className="flex-between">
                        <span className="course-row-category badge badge-purple">{course.category}</span>
                        <div className="course-row-rating">
                          <FeedbackStars rating={Math.round(avgRating)} size={12} />
                          <span className="rating-num">({avgRating})</span>
                        </div>
                      </div>
                      <h3 className="course-row-title">{course.title}</h3>
                    </div>

                    <div className="progress-bar-container">
                      <div className="progress-text flex-between">
                        <span>Course Completion</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="progress-bar-bg">
                        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>

                    <button className="btn btn-accent btn-block" onClick={() => handleResumeCourse(course.id)}>
                      <Play size={16} fill="white" />
                      <span>{progress === 100 ? 'Review Materials' : 'Resume Learning'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Certificates & Achievements */}
        <div className="certificates-section glass-card">
          <h2 className="section-title">
            <Award size={20} className="section-icon" />
            <span>My Certifications</span>
          </h2>

          {studentCertificates.length === 0 ? (
            <div className="empty-state">
              <p>Pass a final course quiz to earn your first certification.</p>
            </div>
          ) : (
            <div className="certificates-list">
              {studentCertificates.map(cert => (
                <div key={cert.id} className="certificate-badge-card" onClick={() => setSelectedCert(cert)}>
                  <div className="cert-badge-icon">
                    <Award size={36} />
                  </div>
                  <div className="cert-badge-details">
                    <h4 className="cert-badge-course">{cert.courseTitle}</h4>
                    <span className="cert-badge-date">Issued: {cert.issueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Hidden canvas for SVG conversion */}
      <canvas ref={canvasRef} width="800" height="600" style={{ display: 'none' }}></canvas>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div className="modal-backdrop flex-center" onClick={() => setSelectedCert(null)}>
          <div className="modal-content certificate-modal glass-card" onClick={e => e.stopPropagation()}>
            <div className="modal-header flex-between">
              <h3>Course Certificate</h3>
              <button className="btn-close" onClick={() => setSelectedCert(null)}>×</button>
            </div>

            <div className="modal-body flex-center" style={{ flexDirection: 'column', gap: '20px' }}>
              {/* Professional light gold university-style SVG Certificate */}
              <svg 
                id={`cert-svg-${selectedCert.id}`}
                width="800" 
                height="600" 
                viewBox="0 0 800 600" 
                style={{
                  background: '#fcfbf7', // Premium Cream/Ivory Background
                  border: '14px double #d4af37', // Double Gold Border
                  fontFamily: "'Outfit', sans-serif",
                  boxShadow: '0 15px 45px rgba(0,0,0,0.15)',
                  borderRadius: '8px'
                }}
              >
                {/* Definitions for gold gradients */}
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#cf9e3d" />
                    <stop offset="50%" stopColor="#f3e5ab" />
                    <stop offset="100%" stopColor="#b38627" />
                  </linearGradient>
                </defs>

                {/* Inner border line */}
                <rect x="20" y="20" width="760" height="560" fill="none" stroke="#d4af37" strokeWidth="2" />
                <rect x="25" y="25" width="750" height="550" fill="none" stroke="#e2e8f0" strokeWidth="1" />
                
                {/* Vintage Corner Flourishes */}
                <path d="M 30 70 L 30 30 L 70 30" fill="none" stroke="#cf9e3d" strokeWidth="3" />
                <path d="M 770 70 L 770 30 L 730 30" fill="none" stroke="#cf9e3d" strokeWidth="3" />
                <path d="M 30 530 L 30 570 L 70 570" fill="none" stroke="#cf9e3d" strokeWidth="3" />
                <path d="M 770 530 L 770 570 L 730 570" fill="none" stroke="#cf9e3d" strokeWidth="3" />

                {/* Top header branding */}
                <text x="400" y="95" textAnchor="middle" fill="#7c3aed" fontSize="15" fontWeight="800" letterSpacing="4" fontFamily="'Outfit', sans-serif">SMARTLEARN AI ACADEMY</text>
                
                {/* Decorative Dividers */}
                <line x1="320" y1="110" x2="480" y2="110" stroke="#cf9e3d" strokeWidth="1.5" />
                
                {/* Certificate main title */}
                <text x="400" y="170" textAnchor="middle" fill="#1e293b" fontSize="32" fontWeight="800" letterSpacing="1.5">CERTIFICATE OF COMPLETION</text>
                <text x="400" y="210" textAnchor="middle" fill="#64748b" fontSize="15" fontWeight="500" letterSpacing="1">This credential is formally awarded to</text>
                
                {/* Recipient Student Name */}
                <text x="400" y="285" textAnchor="middle" fill="#7c3aed" fontSize="40" fontWeight="700" fontStyle="normal">{selectedCert.studentName}</text>
                <line x1="180" y1="305" x2="620" y2="305" stroke="url(#goldGrad)" strokeWidth="2.5" />
                
                <text x="400" y="345" textAnchor="middle" fill="#64748b" fontSize="15">for outstanding academic execution and passing all module requirements for</text>
                
                {/* Course Title */}
                <text x="400" y="390" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">{selectedCert.courseTitle}</text>
                <text x="400" y="420" textAnchor="middle" fill="#64748b" fontSize="13" fontStyle="italic">A curated program spanning foundational, intermediate, and advanced curricula.</text>

                {/* Bottom Ribbons & Gold Foil Seal */}
                {/* Left ribbon */}
                <path d="M 385 470 L 375 560 L 390 550 L 400 560 Z" fill="#b91c1c" opacity="0.85" />
                {/* Right ribbon */}
                <path d="M 415 470 L 425 560 L 410 550 L 400 560 Z" fill="#b91c1c" opacity="0.85" />
                
                {/* Embossed Gold Star Seal */}
                <circle cx="400" cy="485" r="32" fill="url(#goldGrad)" stroke="#b38627" strokeWidth="2" filter="drop-shadow(0px 3px 5px rgba(0,0,0,0.15))" />
                {/* Star center */}
                <polygon points="400,465 407,480 422,482 410,492 414,507 400,498 386,507 390,492 378,482 393,480" fill="#ffffff" />
                
                {/* Issue Date Details */}
                <text x="160" y="490" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="600">Date of Award</text>
                <text x="160" y="515" textAnchor="middle" fill="#1e293b" fontSize="15" fontWeight="700">{selectedCert.issueDate}</text>
                <line x1="90" y1="500" x2="230" y2="500" stroke="#cbd5e1" strokeWidth="1" />

                {/* Signature verification */}
                <text x="640" y="490" textAnchor="middle" fill="#64748b" fontSize="13" fontWeight="600">Authorized Signatory</text>
                <text x="640" y="518" textAnchor="middle" fill="#7c3aed" fontSize="16" fontWeight="700" fontStyle="italic" fontFamily="'Outfit', sans-serif">SmartLearn AI</text>
                <line x1="570" y1="500" x2="710" y2="500" stroke="#cbd5e1" strokeWidth="1" />
              </svg>

              <button className="btn btn-primary" onClick={() => downloadCertificate(selectedCert)} disabled={certDownloading}>
                <Download size={18} />
                <span>{certDownloading ? 'Generating PNG...' : 'Download Certificate Image'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
