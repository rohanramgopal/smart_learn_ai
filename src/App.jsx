import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from './context/AppContext';
import Header from './components/Header';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import StudentBrowse from './pages/StudentBrowse';
import StudentCourseView from './pages/StudentCourseView';
import AdminDashboard from './pages/AdminDashboard';
import AdminCourseManager from './pages/AdminCourseManager';
import AdminFeedback from './pages/AdminFeedback';

export default function App() {
  const { currentUser } = useContext(AppContext);
  const [currentPage, setCurrentPage] = useState('auth');
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  // Sync route on login status change
  useEffect(() => {
    if (!currentUser) {
      setCurrentPage('auth');
    } else {
      if (currentUser.role === 'admin') {
        setCurrentPage('admin-dashboard');
      } else {
        setCurrentPage('student-dashboard');
      }
    }
  }, [currentUser]);

  // Page switcher mapper
  const renderPage = () => {
    if (!currentUser) {
      return <Auth setCurrentPage={setCurrentPage} />;
    }

    if (currentUser.role === 'admin') {
      switch (currentPage) {
        case 'admin-dashboard':
          return <AdminDashboard setCurrentPage={setCurrentPage} />;
        case 'admin-courses':
          return <AdminCourseManager />;
        case 'admin-feedback':
          return <AdminFeedback />;
        default:
          return <AdminDashboard setCurrentPage={setCurrentPage} />;
      }
    } else {
      switch (currentPage) {
        case 'student-dashboard':
          return (
            <StudentDashboard 
              setCurrentPage={setCurrentPage} 
              setSelectedCourseId={setSelectedCourseId} 
            />
          );
        case 'student-browse':
          return (
            <StudentBrowse 
              setCurrentPage={setCurrentPage} 
              setSelectedCourseId={setSelectedCourseId} 
            />
          );
        case 'student-learning':
          return (
            <StudentCourseView 
              courseId={selectedCourseId} 
              setCurrentPage={setCurrentPage} 
            />
          );
        default:
          return (
            <StudentDashboard 
              setCurrentPage={setCurrentPage} 
              setSelectedCourseId={setSelectedCourseId} 
            />
          );
      }
    }
  };

  return (
    <div className="app-container">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}
