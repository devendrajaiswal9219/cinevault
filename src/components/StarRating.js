import React from 'react';
import './StarRating.css';

/**
 * StarRating
 * Displays a 5-star rating derived from a 0–10 numeric value.
 *
 * Props:
 *   value – number (0–10)
 */
export default function StarRating({ value }) {
  const stars = Math.round(value / 2); // convert 0–10 → 0–5

  return (
    <span className="star-rating">
      <span className="stars">
        {'★'.repeat(stars)}
        {'☆'.repeat(5 - stars)}
      </span>
      <span className="rating-num">{Number(value).toFixed(1)}</span>
    </span>
  );
}
