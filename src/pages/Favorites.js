import React from 'react';
import { useMovies } from '../context/MovieContext';
import MovieGrid from '../components/MovieGrid';
import './Favorites.css';

export default function Favorites() {
  const { movies } = useMovies();
  const favorites = movies.filter((m) => m.favorite);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">FAVORITES</div>
        <div className="page-sub">Movies you love the most</div>
      </div>

      {/* Favorites banner */}
      <div className="fav-banner">
        <div className="fav-icon">❤️</div>
        <div>
          <div className="fav-count">{favorites.length}</div>
          <div className="fav-label">
            Favorite {favorites.length === 1 ? 'movie' : 'movies'} in your collection
          </div>
        </div>
      </div>

      <MovieGrid
        movies={favorites}
        emptyMessage="Go to Movies and tap the heart icon to add favorites."
        emptyEmoji="🤍"
      />
    </div>
  );
}
