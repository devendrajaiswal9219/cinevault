import React, { createContext, useContext, useState } from 'react';

// ── Sample seed data ──────────────────────────────────────────────────────────
const SAMPLE_MOVIES = [
  { id: 1, name: 'Interstellar',       genre: 'Sci-Fi',    year: 2014, rating: 9.0, watched: true,  favorite: true  },
  { id: 2, name: 'The Dark Knight',    genre: 'Action',    year: 2008, rating: 9.2, watched: true,  favorite: true  },
  { id: 3, name: 'Parasite',           genre: 'Thriller',  year: 2019, rating: 8.6, watched: false, favorite: false },
  { id: 4, name: 'Spirited Away',      genre: 'Animation', year: 2001, rating: 8.6, watched: true,  favorite: true  },
  { id: 5, name: 'Inception',          genre: 'Sci-Fi',    year: 2010, rating: 8.8, watched: false, favorite: false },
  { id: 6, name: 'The Grand Budapest', genre: 'Comedy',    year: 2014, rating: 8.1, watched: false, favorite: false },
];

let nextId = 7;

// ── Context ───────────────────────────────────────────────────────────────────
const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState(SAMPLE_MOVIES);

  const addMovie    = (movie) => setMovies((ms) => [...ms, { ...movie, id: nextId++ }]);
  const deleteMovie = (id)    => setMovies((ms) => ms.filter((m) => m.id !== id));
  const toggleWatch = (id)    => setMovies((ms) => ms.map((m) => m.id === id ? { ...m, watched: !m.watched }   : m));
  const toggleFav   = (id)    => setMovies((ms) => ms.map((m) => m.id === id ? { ...m, favorite: !m.favorite } : m));

  return (
    <MovieContext.Provider value={{ movies, addMovie, deleteMovie, toggleWatch, toggleFav }}>
      {children}
    </MovieContext.Provider>
  );
}

// ── Custom hook ───────────────────────────────────────────────────────────────
export function useMovies() {
  const ctx = useContext(MovieContext);
  if (!ctx) throw new Error('useMovies must be used inside <MovieProvider>');
  return ctx;
}
