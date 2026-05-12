import React from 'react';
import { NavLink } from 'react-router-dom';
import { useMovies } from '../context/MovieContext';
import './Sidebar.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/movies',    label: 'Movies',    icon: '🎬' },
  { to: '/watchlist', label: 'Watchlist', icon: '⏳', badge: 'unwatched' },
  { to: '/favorites', label: 'Favorites', icon: '❤️',  badge: 'favorites' },
];

export default function Sidebar() {
  const { movies } = useMovies();

  const badges = {
    unwatched: movies.filter((m) => !m.watched).length,
    favorites:  movies.filter((m) => m.favorite).length,
  };

  return (
    <nav className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        CINE<span>VAULT</span>
      </div>

      <div className="nav-section">Menu</div>

      {NAV_ITEMS.map(({ to, label, icon, badge }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
        >
          <span className="icon">{icon}</span>
          <span className="label">{label}</span>
          {badge && badges[badge] > 0 && (
            <span className="nav-badge">{badges[badge]}</span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
