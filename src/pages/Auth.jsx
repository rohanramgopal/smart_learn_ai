import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Mail, Lock, User, Shield, GraduationCap, ArrowRight } from 'lucide-react';
import './Auth.css';

export default function Auth({ setCurrentPage }) {
  const { login, registerStudent } = useContext(AppContext);
  
  const [role, setRole] = useState('student'); // 'student' | 'admin'
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      if (role === 'student' && !isLogin) {
        // Register Student
        if (!name || !email || !password) {
          setError('All fields are required.');
          setLoading(false);
          return;
        }
        const res = registerStudent(name, email, password);
        if (res.success) {
          setCurrentPage('student-dashboard');
        } else {
          setError(res.message);
        }
      } else {
        // Login Admin or Student
        if (!email || !password) {
          setError('Email and password are required.');
          setLoading(false);
          return;
        }
        const res = login(email, password, role);
        if (res.success) {
          if (role === 'admin') {
            setCurrentPage('admin-dashboard');
          } else {
            setCurrentPage('student-dashboard');
          }
        } else {
          setError(res.message);
        }
      }
      setLoading(false);
    }, 600);
  };

  const handlePreset = (presetRole) => {
    setError('');
    setRole(presetRole);
    setIsLogin(true);
    if (presetRole === 'admin') {
      setEmail('admin@smartlearn.ai');
      setPassword('admin');
    } else {
      setEmail('student@smartlearn.ai');
      setPassword('student');
    }
  };

  return (
    <div className="auth-page flex-center animate-fade-in">
      <div className="auth-card glass-card">
        <div className="auth-header">
          <div className="auth-logo flex-center">
            <GraduationCap size={44} className="auth-logo-icon" />
          </div>
          <h2 className="auth-title">Welcome to SmartLearn AI</h2>
          <p className="auth-subtitle">Accelerate your training using artificial intelligence</p>
        </div>

        {/* Role Tab Switcher */}
        <div className="auth-tabs">
          <button 
            type="button"
            className={`auth-tab ${role === 'student' ? 'active' : ''}`}
            onClick={() => { setRole('student'); setError(''); setIsLogin(true); }}
          >
            <GraduationCap size={16} />
            <span>Student Portal</span>
          </button>
          <button 
            type="button"
            className={`auth-tab ${role === 'admin' ? 'active' : ''}`}
            onClick={() => { setRole('admin'); setError(''); setIsLogin(true); }}
          >
            <Shield size={16} />
            <span>Admin Control</span>
          </button>
        </div>

        {/* Student Login vs Register Switcher */}
        {role === 'student' && (
          <div className="auth-subtabs flex-center">
            <button 
              type="button"
              className={`auth-subtab ${isLogin ? 'active' : ''}`}
              onClick={() => { setIsLogin(true); setError(''); }}
            >
              Log In
            </button>
            <span className="auth-subtab-divider">|</span>
            <button 
              type="button"
              className={`auth-subtab ${!isLogin ? 'active' : ''}`}
              onClick={() => { setIsLogin(false); setError(''); }}
            >
              Register Account
            </button>
          </div>
        )}

        {error && <div className="auth-error-banner">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {role === 'student' && !isLogin && (
            <div className="form-group">
              <label className="form-label" htmlFor="register-name">Full Name</label>
              <div className="input-wrapper">
                <User size={18} className="input-icon" />
                <input 
                  id="register-name"
                  type="text" 
                  className="form-input has-icon"
                  placeholder="e.g. John Doe"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="auth-email">Email Address</label>
            <div className="input-wrapper">
              <Mail size={18} className="input-icon" />
              <input 
                id="auth-email"
                type="email" 
                className="form-input has-icon"
                placeholder={role === 'admin' ? 'admin@smartlearn.ai' : 'student@smartlearn.ai'}
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="auth-password">Password</label>
            <div className="input-wrapper">
              <Lock size={18} className="input-icon" />
              <input 
                id="auth-password"
                type="password" 
                className="form-input has-icon"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-submit" disabled={loading}>
            {loading ? (
              <span className="spinner"></span>
            ) : (
              <>
                <span>{isLogin ? 'Access Portal' : 'Create Student Account'}</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Preset Buttons for Easy Grading/Bypass */}
        <div className="preset-container">
          <p className="preset-title">Fast Testing Presets</p>
          <div className="preset-buttons">
            <button 
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handlePreset('student')}
            >
              Demo Student
            </button>
            <button 
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handlePreset('admin')}
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
