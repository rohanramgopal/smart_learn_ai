import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Search, BookOpen, Star, Plus, Check } from 'lucide-react';
import FeedbackStars from '../components/FeedbackStars';
import './StudentBrowse.css';

export default function StudentBrowse({ setCurrentPage, setSelectedCourseId }) {
  const { courses, enrollments, currentUser, enrollInCourse, getAverageRating, getCourseReviews } = useContext(AppContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter out unpublished courses for students
  const publishedCourses = courses.filter(c => c.isPublished);

  // Get categories dynamically
  const categories = ['All', ...new Set(publishedCourses.map(c => c.category))];

  // Filter courses based on search & category
  const filteredCourses = publishedCourses.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const isEnrolled = (courseId) => {
    return enrollments.some(e => e.studentId === currentUser?.id && e.courseId === courseId);
  };

  const handleEnroll = (courseId) => {
    enrollInCourse(courseId);
  };

  const handleStudy = (courseId) => {
    setSelectedCourseId(courseId);
    setCurrentPage('student-learning');
  };

  return (
    <div className="student-browse animate-fade-in">
      <div className="browse-header">
        <h1 className="browse-title">Explore Learning Pathways</h1>
        <p className="browse-subtitle">Browse, search, and enroll in state-of-the-art courses curated with AI capabilities.</p>
      </div>

      {/* Filter and Search Bar */}
      <div className="filter-search-container glass-card">
        <div className="search-wrapper">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search courses, technologies, keywords..." 
            className="form-input search-input"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="category-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="no-results glass-card flex-center">
          <p>No courses match your search or filter criteria. Try searching something else!</p>
        </div>
      ) : (
        <div className="course-grid grid-3">
          {filteredCourses.map(course => {
            const enrolled = isEnrolled(course.id);
            const avgRating = getAverageRating(course.id);
            const numReviews = getCourseReviews(course.id).length;
            
            // count modules & items
            const moduleCount = course.modules.length;
            let materialCount = 0;
            course.modules.forEach(m => materialCount += m.materials ? m.materials.length : 0);

            return (
              <div key={course.id} className="course-card glass-card">
                <div className="card-top">
                  <span className="card-category badge badge-cyan">{course.category}</span>
                  <div className="card-rating">
                    <FeedbackStars rating={Math.round(avgRating)} size={13} />
                    <span className="rating-text">({avgRating})</span>
                  </div>
                </div>

                <div className="card-content">
                  <h3 className="card-title">{course.title}</h3>
                  <p className="card-description">{course.description}</p>
                </div>

                <div className="card-stats flex-between">
                  <div className="card-stat-item">
                    <span className="stat-value">{moduleCount}</span>
                    <span className="stat-name">Modules</span>
                  </div>
                  <div className="card-stat-item">
                    <span className="stat-value">{materialCount}</span>
                    <span className="stat-name">Materials</span>
                  </div>
                  <div className="card-stat-item">
                    <span className="stat-value">{numReviews}</span>
                    <span className="stat-name">Reviews</span>
                  </div>
                </div>

                <div className="card-footer">
                  {enrolled ? (
                    <button className="btn btn-secondary btn-block" onClick={() => handleStudy(course.id)}>
                      <Check size={16} className="text-success" />
                      <span>Resume Learning</span>
                    </button>
                  ) : (
                    <button className="btn btn-primary btn-block" onClick={() => handleEnroll(course.id)}>
                      <Plus size={16} />
                      <span>Enroll in Course</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
