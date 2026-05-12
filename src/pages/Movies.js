import React, { useState } from 'react';
import { useMovies } from '../context/MovieContext';
import MovieGrid from '../components/MovieGrid';
import AddMovieModal from '../components/AddMovieModal';
import './Movies.css';

const FILTERS = ['all', 'watched', 'unwatched'];

export default function Movies() {
  const { movies, addMovie } = useMovies();
  const [showModal, setShowModal] = useState(false);
  const [filter,    setFilter]    = useState('all');
  const [search,    setSearch]    = useState('');

  const filtered = movies.filter((m) => {
    const matchFilter =
      filter === 'all' ||
      (filter === 'watched'   &&  m.watched) ||
      (filter === 'unwatched' && !m.watched);
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.genre.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div>
      <div className="page-header">
        <div className="page-title">MY MOVIES</div>
        <div className="page-sub">{movies.length} movies in your collection</div>
      </div>

      {/* Filters bar */}
      <div className="filters-bar">
        <input
          className="search-input"
          placeholder="🔍  Search movies…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}

        <button className="add-btn" onClick={() => setShowModal(true)}>
          ＋ Add Movie
        </button>
      </div>

      {/* Movie grid */}
      <MovieGrid
        movies={filtered}
        emptyMessage="Try a different filter or add a new movie."
        emptyEmoji="🎬"
      />

      {/* Add movie modal */}
      {showModal && (
        <AddMovieModal onAdd={addMovie} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
