import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { MessageSquare, Star, SlidersHorizontal, BarChart3 } from 'lucide-react';
import FeedbackStars from '../components/FeedbackStars';
import './AdminFeedback.css';

export default function AdminFeedback() {
  const { reviews, courses } = useContext(AppContext);
  const [filterCourseId, setFilterCourseId] = useState('All');

  // Filter reviews
  const filteredReviews = filterCourseId === 'All'
    ? reviews
    : reviews.filter(r => r.courseId === filterCourseId);

  // Calculate metrics
  const totalReviews = reviews.length;
  const avgRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  // Calculate star distributions
  const starCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach(r => {
    if (starCounts[r.rating] !== undefined) {
      starCounts[r.rating]++;
    }
  });

  const getStarPercentage = (star) => {
    if (totalReviews === 0) return 0;
    return Math.round((starCounts[star] / totalReviews) * 100);
  };

  return (
    <div className="admin-feedback-page animate-fade-in">
      <div className="feedback-header">
        <h1 className="feedback-title">Feedback & Audits</h1>
        <p className="feedback-subtitle">Analyze course reviews, view rating distributions, and filter user comments.</p>
      </div>

      {/* Analytics Summary */}
      <div className="feedback-analytics grid-3">
        {/* Big score */}
        <div className="rating-score-card glass-card flex-center">
          <div className="big-rating-circle">
            <span className="big-rating-val">{avgRating}</span>
            <div style={{ display: 'flex', gap: '2px' }}>
              <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
              <span style={{ fontSize: '0.9rem', fontWeight: '700' }}>Overall</span>
            </div>
          </div>
          <div className="score-details">
            <h3>Platform Rating</h3>
            <p>Calculated across {totalReviews} student reviews</p>
          </div>
        </div>

        {/* Stars distribution progress bars */}
        <div className="distribution-card glass-card">
          <h3 className="card-heading">
            <BarChart3 size={18} className="heading-icon" />
            <span>Rating Distribution</span>
          </h3>
          <div className="distribution-bars">
            {[5, 4, 3, 2, 1].map(star => {
              const pct = getStarPercentage(star);
              return (
                <div key={star} className="distribution-row">
                  <span className="dist-star-label">{star} Star</span>
                  <div className="dist-bar-bg">
                    <div className="dist-bar-fill" style={{ width: `${pct}%` }}></div>
                  </div>
                  <span className="dist-pct">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sliders filter */}
        <div className="filters-card glass-card">
          <h3 className="card-heading">
            <SlidersHorizontal size={18} className="heading-icon" />
            <span>Filter Comments</span>
          </h3>
          
          <div className="form-group">
            <label className="form-label" htmlFor="filter-course">Select Course</label>
            <select 
              id="filter-course"
              className="form-input filter-dropdown"
              value={filterCourseId}
              onChange={e => setFilterCourseId(e.target.value)}
            >
              <option value="All">All Courses</option>
              {courses.map(c => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
          </div>

          <div className="filter-summary-meta">
            <span>Showing {filteredReviews.length} comments</span>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="feedback-comments-section glass-card">
        <h2 className="section-title">
          <MessageSquare size={20} className="section-icon" />
          <span>Student Testimonials & Reviews</span>
        </h2>

        {filteredReviews.length === 0 ? (
          <p className="empty-state">No reviews found matching the filter criteria.</p>
        ) : (
          <div className="feedback-comments-list">
            {filteredReviews.map(rev => {
              const course = courses.find(c => c.id === rev.courseId);
              return (
                <div key={rev.id} className="feedback-comment-card">
                  <div className="comment-header flex-between">
                    <div className="comment-user-info">
                      <span className="comment-user-name">{rev.userName}</span>
                      <span className="comment-course badge badge-purple">{course ? course.title : 'Deleted Course'}</span>
                    </div>
                    <span className="comment-date">{rev.date}</span>
                  </div>

                  <div className="comment-stars-row">
                    <FeedbackStars rating={rev.rating} size={14} />
                  </div>

                  <p className="comment-text">"{rev.comment}"</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
