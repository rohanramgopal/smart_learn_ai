import React, { useState } from 'react';
import { Star } from 'lucide-react';

export default function FeedbackStars({ rating = 0, onChange = null, size = 18 }) {
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (val) => {
    if (onChange) {
      onChange(val);
    }
  };

  const handleMouseEnter = (val) => {
    if (onChange) {
      setHoverRating(val);
    }
  };

  const handleMouseLeave = () => {
    if (onChange) {
      setHoverRating(0);
    }
  };

  const currentDisplay = hoverRating || rating;

  return (
    <div style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = star <= currentDisplay;
        return (
          <button
            key={star}
            type="button"
            onClick={() => handleClick(star)}
            onMouseEnter={() => handleMouseEnter(star)}
            onMouseLeave={handleMouseLeave}
            disabled={!onChange}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: onChange ? 'pointer' : 'default',
              color: isFilled ? '#fbbf24' : '#475569',
              transition: 'all 0.15s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: onChange && hoverRating === star ? 'scale(1.2)' : 'scale(1)'
            }}
          >
            <Star
              size={size}
              fill={isFilled ? '#fbbf24' : 'none'}
              strokeWidth={isFilled ? 1.5 : 2}
            />
          </button>
        );
      })}
    </div>
  );
}
