import React from 'react';
import { useMovies } from '../context/MovieContext';
import StatCard from '../components/StatCard';
import MovieGrid from '../components/MovieGrid';
import { GENRE_COLORS, GENRES } from '../utils/constants';
import './Dashboard.css';

export default function Dashboard() {
  const { movies } = useMovies();

  // ── Summary stats ──
  const stats = [
    { label: 'Total Movies',   value: movies.length,                         icon: '🎬', color: '#118ab2' },
    { label: 'Watched',        value: movies.filter((m) => m.watched).length, icon: '✅', color: '#06d6a0' },
    { label: 'Unwatched',      value: movies.filter((m) => !m.watched).length,icon: '⏳', color: '#ffd166' },
    { label: 'Favorites',      value: movies.filter((m) => m.favorite).length,icon: '❤️', color: '#e63946' },
  ];

  // ── Genre breakdown ──
  const byGenre = GENRES
    .map((g) => ({ genre: g, count: movies.filter((m) => m.genre === g).length }))
    .filter((x) => x.count > 0)
    .sort((a, b) => b.count - a.count);

  // ── Recently added (last 3) ──
  const recent = movies.slice(-3).reverse();

  return (
    <div>
      <div className="page-header">
        <div className="page-title">DASHBOARD</div>
        <div className="page-sub">Your movie universe at a glance</div>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Genre Breakdown */}
      <div className="section-heading">GENRE BREAKDOWN</div>
      <div className="genre-grid">
        {byGenre.map(({ genre, count }) => {
          const color = GENRE_COLORS[genre] || '#888';
          return (
            <div
              key={genre}
              className="genre-tile"
              style={{ background: `${color}22`, border: `1px solid ${color}55` }}
            >
              <div className="genre-count" style={{ color }}>{count}</div>
              <div className="genre-name">{genre}</div>
            </div>
          );
        })}
      </div>

      {/* Recently Added */}
      <div className="section-heading">RECENTLY ADDED</div>
      <MovieGrid
        movies={recent}
        emptyMessage="No movies added yet."
        emptyEmoji="🎬"
      />
    </div>
  );
}
