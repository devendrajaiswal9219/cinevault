import React, { useState } from 'react';
import { GENRES } from '../utils/constants';
import './AddMovieModal.css';

/**
 * AddMovieModal
 * Props:
 *   onAdd   – (movieData) => void
 *   onClose – () => void
 */
export default function AddMovieModal({ onAdd, onClose }) {
  const [form, setForm] = useState({
    name:    '',
    genre:   'Action',
    year:    new Date().getFullYear(),
    rating:  7.0,
    watched: false,
  });

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = () => {
    if (!form.name.trim()) return;
    onAdd({
      ...form,
      year:    Number(form.year),
      rating:  Number(form.rating),
      favorite: false,
    });
    onClose();
  };

  // Close when clicking the dark overlay
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-title">ADD MOVIE</div>

        {/* Movie Name */}
        <div className="form-group">
          <label className="form-label">Movie Name *</label>
          <input
            className="form-control"
            placeholder="e.g. Oppenheimer"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </div>

        {/* Genre + Year */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Genre</label>
            <select
              className="form-control"
              value={form.genre}
              onChange={(e) => set('genre', e.target.value)}
            >
              {GENRES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Release Year</label>
            <input
              className="form-control"
              type="number"
              min="1900"
              max="2099"
              value={form.year}
              onChange={(e) => set('year', e.target.value)}
            />
          </div>
        </div>

        {/* Rating + Status */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Rating (0–10)</label>
            <input
              className="form-control"
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={form.rating}
              onChange={(e) => set('rating', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-control"
              value={String(form.watched)}
              onChange={(e) => set('watched', e.target.value === 'true')}
            >
              <option value="false">Unwatched</option>
              <option value="true">Watched</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>Add Movie</button>
        </div>
      </div>
    </div>
  );
}
