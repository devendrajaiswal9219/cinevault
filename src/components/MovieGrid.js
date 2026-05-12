import React from 'react';
import MovieCard from './MovieCard';
import { useMovies } from '../context/MovieContext';
import './MovieGrid.css';

/**
 * MovieGrid
 * Renders a responsive grid of MovieCards from a filtered movie list.
 *
 * Props:
 *   movies        – filtered movie array to display
 *   emptyMessage  – text shown when the array is empty (optional)
 *   emptyEmoji    – emoji shown when the array is empty (optional)
 */
export default function MovieGrid({
  movies,
  emptyMessage = 'No movies found.',
  emptyEmoji   = '🎬',
}) {
  const { toggleWatch, toggleFav, deleteMovie } = useMovies();

  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <span className="emoji">{emptyEmoji}</span>
        <h3>NOTHING HERE</h3>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="movies-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onToggleWatch={toggleWatch}
          onToggleFav={toggleFav}
          onDelete={deleteMovie}
        />
      ))}
    </div>
  );
}
