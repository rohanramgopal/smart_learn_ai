import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Users, BookOpen, Layers, Award, FileText, CheckCircle2, Star, MessageSquare } from 'lucide-react';
import FeedbackStars from '../components/FeedbackStars';
import './AdminDashboard.css';

export default function AdminDashboard({ setCurrentPage }) {
  const { users, courses, enrollments, certificates, quizAttempts, reviews, getAverageRating } = useContext(AppContext);

  // Derive stats
  const students = users.filter(u => u.role === 'student');
  
  let totalMaterials = 0;
  let totalQuizzes = 0;
  courses.forEach(c => {
    c.modules.forEach(m => {
      totalMaterials += m.materials ? m.materials.length : 0;
      totalQuizzes += m.quizzes ? m.quizzes.length : 0;
    });
  });

  const avgQuizScore = quizAttempts.length > 0
    ? Math.round(quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length)
    : 0;

  // Helper to calculate specific student's progress in a course
  const getStudentProgress = (studentId, courseId) => {
    const enroll = enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
    if (!enroll) return 0;

    const course = courses.find(c => c.id === courseId);
    if (!course) return 0;

    let cMaterials = 0;
    let cQuizzes = 0;
    course.modules.forEach(m => {
      cMaterials += m.materials.length;
      cQuizzes += m.quizzes ? m.quizzes.length : 0;
    });

    const total = cMaterials + cQuizzes;
    if (total === 0) return 0;

    const completed = enroll.progress.completedMaterials.length + (enroll.progress.completedQuizzes ? enroll.progress.completedQuizzes.length : 0);
    return Math.round((completed / total) * 100);
  };

  return (
    <div className="admin-dashboard animate-fade-in">
      <div className="admin-header">
        <h1 className="admin-title">Admin Dashboard</h1>
        <p className="admin-subtitle">Monitor platform metrics, manage courses, track student achievements, and audit feedback.</p>
      </div>

      {/* Stats Cards */}
      <div className="admin-stats grid-4">
        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper purple">
            <Users size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{students.length}</span>
            <span className="stat-label">Total Students</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper cyan">
            <BookOpen size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{courses.length}</span>
            <span className="stat-label">Total Courses</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper green">
            <Layers size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{enrollments.length}</span>
            <span className="stat-label">Enrollments</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper orange">
            <FileText size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{totalMaterials}</span>
            <span className="stat-label">Uploaded Materials</span>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="admin-stats grid-3">
        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper purple">
            <Award size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{certificates.length}</span>
            <span className="stat-label">Certificates Issued</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper cyan">
            <CheckCircle2 size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{avgQuizScore}%</span>
            <span className="stat-label">Average Quiz Score</span>
          </div>
        </div>

        <div className="stat-card glass-card">
          <div className="stat-icon-wrapper orange">
            <MessageSquare size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-num">{reviews.length}</span>
            <span className="stat-label">Student Reviews</span>
          </div>
        </div>
      </div>

      {/* Main Sections */}
      <div className="admin-content grid-3">
        {/* Student Progress Matrix */}
        <div className="matrix-section glass-card">
          <h2 className="section-title">
            <Users size={20} className="section-icon" />
            <span>Student Progress Matrix</span>
          </h2>

          {enrollments.length === 0 ? (
            <p className="empty-state">No students are currently enrolled in any course.</p>
          ) : (
            <div className="matrix-table-container scroll-container">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Course Title</th>
                    <th>Progress</th>
                    <th>Certificate</th>
                  </tr>
                </thead>
                <tbody>
                  {enrollments.map((enroll, idx) => {
                    const student = users.find(u => u.id === enroll.studentId);
                    const course = courses.find(c => c.id === enroll.courseId);
                    if (!student || !course) return null;
                    const progress = getStudentProgress(student.id, course.id);
                    const certIssued = certificates.some(c => c.studentId === student.id && c.courseId === course.id);

                    return (
                      <tr key={idx}>
                        <td>
                          <div className="student-cell">
                            <span className="student-name">{student.name}</span>
                            <span className="student-email">{student.email}</span>
                          </div>
                        </td>
                        <td className="course-cell">{course.title}</td>
                        <td>
                          <div className="progress-cell">
                            <div className="progress-bar-bg small">
                              <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                            </div>
                            <span className="progress-val">{progress}%</span>
                          </div>
                        </td>
                        <td>
                          {certIssued ? (
                            <span className="badge badge-success">Issued</span>
                          ) : (
                            <span className="badge badge-purple">In Progress</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Feedback Feed */}
        <div className="feedback-feed-section glass-card">
          <h2 className="section-title">
            <MessageSquare size={20} className="section-icon" />
            <span>Recent Feedback Feed</span>
          </h2>

          {reviews.length === 0 ? (
            <p className="empty-state">No reviews have been written yet.</p>
          ) : (
            <div className="feedback-feed-list scroll-container">
              {reviews.slice(0, 4).map(rev => {
                const course = courses.find(c => c.id === rev.courseId);
                return (
                  <div key={rev.id} className="feed-review-card">
                    <div className="feed-review-header flex-between">
                      <span className="feed-student">{rev.userName}</span>
                      <span className="feed-date">{rev.date}</span>
                    </div>
                    <span className="feed-course-title badge badge-purple">{course ? course.title : 'Deleted Course'}</span>
                    <div style={{ margin: '6px 0' }}>
                      <FeedbackStars rating={rev.rating} size={12} />
                    </div>
                    <p className="feed-comment">"{rev.comment}"</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
