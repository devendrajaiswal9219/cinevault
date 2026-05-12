import React from 'react';
import { useMovies } from '../context/MovieContext';
import MovieGrid from '../components/MovieGrid';
import './Watchlist.css';

export default function Watchlist() {
  const { movies } = useMovies();
  const unwatched = movies.filter((m) => !m.watched);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">WATCHLIST</div>
        <div className="page-sub">Movies you still need to watch</div>
      </div>

      {/* Banner */}
      <div className="watchlist-banner">
        <div className="wl-icon">⏳</div>
        <div>
          <div className="wl-count">{unwatched.length}</div>
          <div className="wl-label">
            {unwatched.length === 0
              ? "You're all caught up!"
              : `${unwatched.length} movie${unwatched.length > 1 ? 's' : ''} left to watch`}
          </div>
        </div>
      </div>

      <MovieGrid
        movies={unwatched}
        emptyMessage="You've watched everything! Add more movies."
        emptyEmoji="🎉"
      />
    </div>
  );
}
