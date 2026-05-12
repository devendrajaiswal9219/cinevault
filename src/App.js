import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { MovieProvider } from './context/MovieContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Movies from './pages/Movies';
import Watchlist from './pages/Watchlist';
import Favorites from './pages/Favorites';

export default function App() {
  return (
    <MovieProvider>
      <div className="app-shell">
        {/* ── Sidebar Navigation ── */}
        <Sidebar />

        {/* ── Page Content ── */}
        <main className="main">
          <Routes>
            <Route path="/"           element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard"  element={<Dashboard />} />
            <Route path="/movies"     element={<Movies />} />
            <Route path="/watchlist"  element={<Watchlist />} />
            <Route path="/favorites"  element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </MovieProvider>
  );
}
