import React from 'react';
import StarRating from './StarRating';
import { GENRE_COLORS } from '../utils/constants';
import './MovieCard.css';

/**
 * MovieCard
 * Props:
 *   movie         – movie object
 *   onToggleWatch – (id) => void
 *   onToggleFav   – (id) => void
 *   onDelete      – (id) => void
 */
export default function MovieCard({ movie, onToggleWatch, onToggleFav, onDelete }) {
  const color    = GENRE_COLORS[movie.genre] || '#888';
  const initials = movie.name.split(' ').map((w) => w[0]).join('').slice(0, 3).toUpperCase();

  return (
    <div className="movie-card">
      {/* ── Poster ── */}
      <div
        className="movie-card-poster"
        style={{ background: `linear-gradient(135deg, ${color}33, ${color}11)` }}
      >
        <span className="poster-initials" style={{ color }}>
          {initials}
        </span>
        <span className="year-badge">{movie.year}</span>
      </div>

      {/* ── Info ── */}
      <div className="movie-card-body">
        <div className="movie-card-title">{movie.name}</div>

        <span
          className="genre-chip"
          style={{ background: `${color}22`, color }}
        >
          {movie.genre}
        </span>

        <StarRating value={movie.rating} />

        <div className="watch-status">
          <span
            className="status-dot"
            style={{ background: movie.watched ? '#06d6a0' : '#ffd166' }}
          />
          {movie.watched ? 'Watched' : 'Unwatched'}
          {movie.favorite && <span className="fav-tag">❤️</span>}
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="movie-card-actions">
        <button
          className={`btn ${movie.watched ? '' : 'btn-success'}`}
          onClick={() => onToggleWatch(movie.id)}
        >
          {movie.watched ? '↩ Unwatch' : '✓ Watched'}
        </button>

        <button
          className={`btn ${movie.favorite ? 'btn-fav-active' : ''}`}
          onClick={() => onToggleFav(movie.id)}
          title={movie.favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {movie.favorite ? '❤️' : '🤍'}
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(movie.id)}
          title="Delete movie"
        >
          🗑
        </button>
      </div>
    </div>
  );
}
