import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { GraduationCap, LogOut, LayoutDashboard, BookOpen, MessageSquare, Award } from 'lucide-react';
import './Header.css';

export default function Header({ currentPage, setCurrentPage }) {
  const { currentUser, logout } = useContext(AppContext);

  const handleLogout = () => {
    logout();
    setCurrentPage('auth');
  };

  return (
    <header className="site-header glass-card">
      <div className="header-container">
        <div className="header-brand" onClick={() => setCurrentPage(currentUser ? (currentUser.role === 'admin' ? 'admin-dashboard' : 'student-dashboard') : 'auth')}>
          <GraduationCap className="brand-icon animate-float" size={32} />
          <span className="brand-name">SmartLearn<span className="brand-dot">AI</span></span>
        </div>

        {currentUser && (
          <nav className="header-nav">
            {currentUser.role === 'admin' ? (
              <>
                <button 
                  className={`nav-link ${currentPage === 'admin-dashboard' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('admin-dashboard')}
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </button>
                <button 
                  className={`nav-link ${currentPage === 'admin-courses' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('admin-courses')}
                >
                  <BookOpen size={18} />
                  <span>Manage Courses</span>
                </button>
                <button 
                  className={`nav-link ${currentPage === 'admin-feedback' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('admin-feedback')}
                >
                  <MessageSquare size={18} />
                  <span>Feedback</span>
                </button>
              </>
            ) : (
              <>
                <button 
                  className={`nav-link ${currentPage === 'student-dashboard' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('student-dashboard')}
                >
                  <LayoutDashboard size={18} />
                  <span>My Learning</span>
                </button>
                <button 
                  className={`nav-link ${currentPage === 'student-browse' ? 'active' : ''}`}
                  onClick={() => setCurrentPage('student-browse')}
                >
                  <BookOpen size={18} />
                  <span>Browse Courses</span>
                </button>
              </>
            )}
          </nav>
        )}

        <div className="header-actions">
          {currentUser ? (
            <div className="user-profile-menu">
              <div className="user-badge">
                <div className="user-avatar">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <span className="user-name">{currentUser.name}</span>
                  <span className="user-role badge badge-purple">{currentUser.role}</span>
                </div>
              </div>
              <button className="btn-logout" onClick={handleLogout} title="Log Out">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={() => setCurrentPage('auth')}>
              Get Started
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
