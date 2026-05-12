import React from 'react';
import './StatCard.css';

/**
 * StatCard
 * Props:
 *   label  – string
 *   value  – number
 *   icon   – emoji string
 *   color  – CSS color string
 */
export default function StatCard({ label, value, icon, color }) {
  return (
    <div className="stat-card" style={{ borderTopColor: color, borderTopWidth: 3 }}>
      <div className="stat-big-num" style={{ color }}>
        {value}
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-icon-bg">{icon}</div>
    </div>
  );
}
