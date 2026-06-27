import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Plus, Trash2, Edit, BookOpen, Layers, FileText, Award, Eye, EyeOff, Save, X, ArrowLeft, HelpCircle } from 'lucide-react';
import './AdminCourseManager.css';

export default function AdminCourseManager() {
  const { courses, addCourse, updateCourse, deleteCourse } = useContext(AppContext);

  // View States
  const [selectedCourseId, setSelectedCourseId] = useState(null); // null means course list
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [isEditingCourse, setIsEditingCourse] = useState(false);
  const [courseFormId, setCourseFormId] = useState('');

  // Course Form Fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [isPublished, setIsPublished] = useState(true);

  // Module Fields
  const [showModuleForm, setShowModuleForm] = useState(false);
  const [moduleName, setModuleName] = useState('');

  // Material Fields
  const [activeModuleIdForMat, setActiveModuleIdForMat] = useState(null);
  const [matName, setMatName] = useState('');
  const [matType, setMatType] = useState('TXT');
  const [matContent, setMatContent] = useState('');

  // Quiz Fields
  const [activeModuleIdForQuiz, setActiveModuleIdForQuiz] = useState(null);
  const [quizTitle, setQuizTitle] = useState('');
  const [quizPassingScore, setQuizPassingScore] = useState(75);
  const [quizQuestions, setQuizQuestions] = useState([]);
  
  // Single Question Temp State
  const [tempQuestionText, setTempQuestionText] = useState('');
  const [tempChoices, setTempChoices] = useState(['', '', '', '']);
  const [tempCorrect, setTempCorrect] = useState('');

  const activeCourse = courses.find(c => c.id === selectedCourseId);

  // Submit Course Form
  const handleSubmitCourse = (e) => {
    e.preventDefault();
    if (!title || !description || !category) return;

    if (isEditingCourse) {
      updateCourse(courseFormId, { title, description, category, isPublished });
    } else {
      addCourse({ title, description, category, isPublished });
    }

    // Reset Form
    setTitle('');
    setDescription('');
    setCategory('');
    setIsPublished(true);
    setShowCourseForm(false);
    setIsEditingCourse(false);
  };

  const handleEditCourseClick = (course) => {
    setTitle(course.title);
    setDescription(course.description);
    setCategory(course.category);
    setIsPublished(course.isPublished);
    setCourseFormId(course.id);
    setIsEditingCourse(true);
    setShowCourseForm(true);
  };

  const handleTogglePublish = (course) => {
    updateCourse(course.id, { isPublished: !course.isPublished });
  };

  // Add Module
  const handleAddModuleSubmit = (e) => {
    e.preventDefault();
    if (!moduleName.trim() || !activeCourse) return;

    const newModule = {
      id: `mod-${Date.now()}`,
      name: moduleName,
      materials: [],
      quizzes: []
    };

    const updatedModules = [...activeCourse.modules, newModule];
    updateCourse(activeCourse.id, { modules: updatedModules });
    
    setModuleName('');
    setShowModuleForm(false);
  };

  // Add Material with Dynamic Summary Generator
  const handleAddMaterialSubmit = (e) => {
    e.preventDefault();
    if (!matName.trim() || !matContent.trim() || !activeCourse) return;

    // AI summary auto generation simulation
    const firstSentences = matContent.split('.').slice(0, 2).join('.') + '.';
    const aiGeneratedSummary = `[AI Auto-Generated Summary] This document focuses on "${matName}". It outlines critical processes, explaining how elements connect. Key insights detail: ${firstSentences}`;

    const newMaterial = {
      id: `mat-${Date.now()}`,
      name: matName,
      type: matType,
      content: matContent,
      summary: aiGeneratedSummary
    };

    const updatedModules = activeCourse.modules.map(mod => {
      if (mod.id === activeModuleIdForMat) {
        return {
          ...mod,
          materials: [...mod.materials, newMaterial]
        };
      }
      return mod;
    });

    updateCourse(activeCourse.id, { modules: updatedModules });

    // Reset fields
    setMatName('');
    setMatContent('');
    setActiveModuleIdForMat(null);
  };

  // Add Question to Temp Quiz List
  const handleAddQuestionTemp = () => {
    if (!tempQuestionText.trim() || tempChoices.some(c => !c.trim()) || !tempCorrect) {
      alert("Please fill the question text, all 4 choices, and select the correct answer.");
      return;
    }

    const newQ = {
      id: `q-${Date.now()}`,
      question: tempQuestionText,
      choices: [...tempChoices],
      correct: tempCorrect
    };

    setQuizQuestions(prev => [...prev, newQ]);

    // reset question fields
    setTempQuestionText('');
    setTempChoices(['', '', '', '']);
    setTempCorrect('');
  };

  // Add Quiz to Module
  const handleAddQuizSubmit = (e) => {
    e.preventDefault();
    if (!quizTitle.trim() || quizQuestions.length === 0 || !activeCourse) return;

    const newQuiz = {
      id: `quiz-${Date.now()}`,
      title: quizTitle,
      passingScore: Number(quizPassingScore),
      questions: [...quizQuestions]
    };

    const updatedModules = activeCourse.modules.map(mod => {
      if (mod.id === activeModuleIdForQuiz) {
        return {
          ...mod,
          quizzes: [...(mod.quizzes || []), newQuiz]
        };
      }
      return mod;
    });

    updateCourse(activeCourse.id, { modules: updatedModules });

    // Reset fields
    setQuizTitle('');
    setQuizPassingScore(75);
    setQuizQuestions([]);
    setActiveModuleIdForQuiz(null);
  };

  const handleDeleteModule = (modId) => {
    if (!window.confirm("Are you sure you want to delete this module and all its content?")) return;
    const updatedModules = activeCourse.modules.filter(m => m.id !== modId);
    updateCourse(activeCourse.id, { modules: updatedModules });
  };

  const handleDeleteMaterial = (modId, matId) => {
    const updatedModules = activeCourse.modules.map(mod => {
      if (mod.id === modId) {
        return {
          ...mod,
          materials: mod.materials.filter(mat => mat.id !== matId)
        };
      }
      return mod;
    });
    updateCourse(activeCourse.id, { modules: updatedModules });
  };

  const handleDeleteQuiz = (modId, quizId) => {
    const updatedModules = activeCourse.modules.map(mod => {
      if (mod.id === modId) {
        return {
          ...mod,
          quizzes: mod.quizzes.filter(q => q.id !== quizId)
        };
      }
      return mod;
    });
    updateCourse(activeCourse.id, { modules: updatedModules });
  };

  return (
    <div className="admin-courses-page animate-fade-in">
      {/* 1. COURSE LIST VIEW */}
      {!selectedCourseId && (
        <>
          <div className="course-manager-header flex-between">
            <div>
              <h1 className="manager-title">Course Management</h1>
              <p className="manager-subtitle">Publish new learning pathways, edit curriculum details, or upload documents.</p>
            </div>
            <button className="btn btn-primary" onClick={() => { setShowCourseForm(true); setIsEditingCourse(false); }}>
              <Plus size={18} />
              <span>Create Course</span>
            </button>
          </div>

          {/* Create / Edit Course Form overlay */}
          {showCourseForm && (
            <div className="modal-backdrop flex-center" onClick={() => setShowCourseForm(false)}>
              <form className="modal-content course-form glass-card" onClick={e => e.stopPropagation()} onSubmit={handleSubmitCourse}>
                <div className="modal-header flex-between">
                  <h3>{isEditingCourse ? 'Edit Course Details' : 'Create New Course'}</h3>
                  <button type="button" className="btn-close" onClick={() => setShowCourseForm(false)}>×</button>
                </div>
                
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label" htmlFor="course-title">Course Title</label>
                    <input 
                      id="course-title"
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Advanced Machine Learning"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="course-desc">Course Description</label>
                    <textarea 
                      id="course-desc"
                      rows="4" 
                      className="form-input" 
                      placeholder="Enter course curriculum overview..."
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      style={{ resize: 'none' }}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="course-cat">Category</label>
                    <input 
                      id="course-cat"
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Artificial Intelligence"
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group flex-between" style={{ flexDirection: 'row', margin: '10px 0' }}>
                    <span className="form-label">Publish immediately</span>
                    <input 
                      type="checkbox" 
                      checked={isPublished}
                      onChange={e => setIsPublished(e.target.checked)}
                      style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                    />
                  </div>
                </div>

                <div className="modal-footer flex-center gap-10">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowCourseForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">
                    <Save size={16} />
                    <span>Save Course</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Courses List */}
          <div className="admin-courses-grid grid-2">
            {courses.map(course => (
              <div key={course.id} className="admin-course-card glass-card">
                <div className="flex-between">
                  <span className="badge badge-cyan">{course.category}</span>
                  <div className="publish-badge-row flex-center gap-10">
                    <button 
                      className={`btn-publish-toggle ${course.isPublished ? 'published' : 'draft'}`}
                      onClick={() => handleTogglePublish(course)}
                      title={course.isPublished ? 'Unpublish Course' : 'Publish Course'}
                    >
                      {course.isPublished ? <Eye size={16} /> : <EyeOff size={16} />}
                      <span>{course.isPublished ? 'Published' : 'Draft'}</span>
                    </button>
                  </div>
                </div>

                <h3 className="course-card-title">{course.title}</h3>
                <p className="course-card-desc">{course.description}</p>

                <div className="course-card-metrics flex-between">
                  <span>{course.modules.length} modules</span>
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEditCourseClick(course)}>
                    <Edit size={14} />
                    <span>Edit Info</span>
                  </button>
                </div>

                <div className="course-card-actions grid-2">
                  <button className="btn btn-accent btn-sm" onClick={() => setSelectedCourseId(course.id)}>
                    <Layers size={14} />
                    <span>Manage Syllabus</span>
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteCourse(course.id)}>
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 2. SYLLABUS BUILDER VIEW */}
      {selectedCourseId && activeCourse && (
        <div className="syllabus-builder">
          <div className="builder-header flex-between">
            <button className="btn btn-secondary btn-sm" onClick={() => setSelectedCourseId(null)}>
              <ArrowLeft size={16} />
              <span>Back to Courses</span>
            </button>
            <h2>Syllabus Builder: {activeCourse.title}</h2>
            <button className="btn btn-primary" onClick={() => setShowModuleForm(true)}>
              <Plus size={16} />
              <span>Add Module</span>
            </button>
          </div>

          {/* Add Module Modal */}
          {showModuleForm && (
            <div className="modal-backdrop flex-center" onClick={() => setShowModuleForm(false)}>
              <form className="modal-content glass-card" onClick={e => e.stopPropagation()} onSubmit={handleAddModuleSubmit}>
                <div className="modal-header flex-between">
                  <h3>Add Syllabus Module</h3>
                  <button type="button" className="btn-close" onClick={() => setShowModuleForm(false)}>×</button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label" htmlFor="module-name">Module Name</label>
                    <input 
                      id="module-name"
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Module 3: Calculus Backprop Methods"
                      value={moduleName}
                      onChange={e => setModuleName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer flex-center gap-10">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModuleForm(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Create Module</button>
                </div>
              </form>
            </div>
          )}

          {/* Syllabus Modules List */}
          {activeCourse.modules.length === 0 ? (
            <div className="empty-syllabus-state glass-card flex-center">
              <BookOpen size={48} className="empty-icon" />
              <p>This course doesn't have any syllabus modules yet. Click "Add Module" to start organizing course contents.</p>
            </div>
          ) : (
            <div className="syllabus-modules-list">
              {activeCourse.modules.map((mod, index) => (
                <div key={mod.id} className="builder-module-card glass-card">
                  <div className="builder-module-header flex-between">
                    <div className="flex-center gap-10">
                      <span className="badge badge-purple">Module {index + 1}</span>
                      <h3>{mod.name}</h3>
                    </div>
                    <button className="btn-icon-danger" onClick={() => handleDeleteModule(mod.id)} title="Delete Module">
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="builder-module-contents">
                    {/* Materials Sublist */}
                    <div className="builder-sublist">
                      <div className="sublist-title-row flex-between">
                        <h4>Learning Materials</h4>
                        <button className="btn btn-secondary btn-sm" onClick={() => setActiveModuleIdForMat(mod.id)}>
                          <Plus size={12} />
                          <span>Upload Document</span>
                        </button>
                      </div>

                      {mod.materials.length === 0 ? (
                        <p className="no-items-text">No materials uploaded.</p>
                      ) : (
                        <div className="items-list">
                          {mod.materials.map(mat => (
                            <div key={mat.id} className="item-row flex-between">
                              <div className="flex-center gap-10">
                                <FileText size={16} />
                                <span>{mat.name} ({mat.type})</span>
                              </div>
                              <button className="btn-icon-danger-sm" onClick={() => handleDeleteMaterial(mod.id, mat.id)}>
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Quizzes Sublist */}
                    <div className="builder-sublist">
                      <div className="sublist-title-row flex-between">
                        <h4>Assessments & Quizzes</h4>
                        <button className="btn btn-secondary btn-sm" onClick={() => setActiveModuleIdForQuiz(mod.id)}>
                          <Plus size={12} />
                          <span>Create Quiz</span>
                        </button>
                      </div>

                      {!mod.quizzes || mod.quizzes.length === 0 ? (
                        <p className="no-items-text">No quizzes created.</p>
                      ) : (
                        <div className="items-list">
                          {mod.quizzes.map(quiz => (
                            <div key={quiz.id} className="item-row flex-between">
                              <div className="flex-center gap-10">
                                <Award size={16} />
                                <span>{quiz.title} ({quiz.questions.length} questions)</span>
                              </div>
                              <button className="btn-icon-danger-sm" onClick={() => handleDeleteQuiz(mod.id, quiz.id)}>
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Add Material Overlay */}
          {activeModuleIdForMat && (
            <div className="modal-backdrop flex-center" onClick={() => setActiveModuleIdForMat(null)}>
              <form className="modal-content glass-card" onClick={e => e.stopPropagation()} onSubmit={handleAddMaterialSubmit}>
                <div className="modal-header flex-between">
                  <h3>Upload Learning Material</h3>
                  <button type="button" className="btn-close" onClick={() => setActiveModuleIdForMat(null)}>×</button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label" htmlFor="material-name">Document Name</label>
                    <input 
                      id="material-name"
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Backprop Step-by-Step Guide"
                      value={matName}
                      onChange={e => setMatName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="material-type">Format</label>
                    <select 
                      id="material-type"
                      className="form-input" 
                      value={matType}
                      onChange={e => setMatType(e.target.value)}
                    >
                      <option value="TXT">Text (.txt)</option>
                      <option value="PDF">PDF (.pdf)</option>
                      <option value="DOCX">Word (.docx)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="material-content">Learning Text Content</label>
                    <textarea 
                      id="material-content"
                      rows="6" 
                      className="form-input" 
                      placeholder="Paste learning documentation or transcript here... AI will automatically index this for summarization and Q&A."
                      value={matContent}
                      onChange={e => setMatContent(e.target.value)}
                      style={{ resize: 'none' }}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer flex-center gap-10">
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveModuleIdForMat(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Upload & AI Index</button>
                </div>
              </form>
            </div>
          )}

          {/* Add Quiz Overlay */}
          {activeModuleIdForQuiz && (
            <div className="modal-backdrop flex-center" onClick={() => setActiveModuleIdForQuiz(null)}>
              <form className="modal-content quiz-builder-modal glass-card" onClick={e => e.stopPropagation()} onSubmit={handleAddQuizSubmit}>
                <div className="modal-header flex-between">
                  <h3>Quiz & Assessment Creator</h3>
                  <button type="button" className="btn-close" onClick={() => setActiveModuleIdForQuiz(null)}>×</button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <label className="form-label" htmlFor="quiz-title">Quiz Title</label>
                    <input 
                      id="quiz-title"
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Neural Networks Final Exam"
                      value={quizTitle}
                      onChange={e => setQuizTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="quiz-passing">Passing Score (%)</label>
                    <input 
                      id="quiz-passing"
                      type="number" 
                      className="form-input" 
                      min="50" 
                      max="100" 
                      value={quizPassingScore}
                      onChange={e => setQuizPassingScore(e.target.value)}
                      required
                    />
                  </div>

                  {/* Questions builder segment */}
                  <div className="questions-segment glass-card">
                    <h4>Add Multiple Choice Questions ({quizQuestions.length} added)</h4>
                    
                    <div className="form-group">
                      <label className="form-label">Question Text</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="What is ReLU activation formula?"
                        value={tempQuestionText}
                        onChange={e => setTempQuestionText(e.target.value)}
                      />
                    </div>

                    <div className="choices-grid grid-2">
                      {tempChoices.map((choice, idx) => (
                        <div key={idx} className="form-group" style={{ marginBottom: '8px' }}>
                          <label className="form-label">Option {String.fromCharCode(65 + idx)}</label>
                          <input 
                            type="text" 
                            className="form-input" 
                            placeholder={`Choice ${idx + 1}`}
                            value={choice}
                            onChange={e => {
                              const newC = [...tempChoices];
                              newC[idx] = e.target.value;
                              setTempChoices(newC);
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Correct Choice</label>
                      <select 
                        className="form-input"
                        value={tempCorrect}
                        onChange={e => setTempCorrect(e.target.value)}
                      >
                        <option value="">-- Select correct choice --</option>
                        {tempChoices.map((c, idx) => c.trim() && (
                          <option key={idx} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddQuestionTemp}>
                      Add Question to Quiz
                    </button>
                  </div>

                  {quizQuestions.length > 0 && (
                    <div className="added-questions-list">
                      <h5>Added Questions Preview</h5>
                      <ul>
                        {quizQuestions.map((q, idx) => (
                          <li key={q.id}>{idx + 1}. {q.question} (Ans: {q.correct})</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="modal-footer flex-center gap-10">
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveModuleIdForQuiz(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary" disabled={quizQuestions.length === 0}>
                    Save Quiz
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
