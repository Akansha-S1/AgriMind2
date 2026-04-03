import React, { useState, useEffect } from 'react';
import { api } from '../api';

const CROPS = [
  { id: 'wheat', label: 'Wheat', emoji: '🌾', img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80' },
  { id: 'rice', label: 'Rice', emoji: '🍚', img: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600&q=80' },
  { id: 'soybean', label: 'Soybean', emoji: '🫘', img: 'https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=600&q=80' },
];

export default function CalendarPage({ navigate }) {
  const [crop, setCrop] = useState('wheat');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.calendar(crop).then(r => { setData(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [crop]);

  const selected = CROPS.find(c => c.id === crop);

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Crop Calendar</span>
      </div>

      <div className="crop-selector">
        {CROPS.map(c => (
          <button key={c.id} className={`crop-chip${crop === c.id ? ' active' : ''}`} onClick={() => setCrop(c.id)}>
            {c.emoji} {c.label}
          </button>
        ))}
      </div>

      {selected && (
        <div className="calendar-hero">
          <img src={selected.img} alt={selected.label} />
          <div className="calendar-hero-overlay">
            <div className="cal-crop-name">{selected.emoji} {data?.crop || selected.label}</div>
            <div className="cal-season">{data?.season || ''} Season</div>
          </div>
        </div>
      )}

      {loading ? <div className="loading-wrap"><div className="loading-spinner" /></div> : (
        <div className="timeline">
          {(data?.stages || []).map((stage, i) => (
            <div key={i} className="timeline-item">
              <div className="tl-left">
                <div className="tl-month">{stage.month}</div>
                <div className={`tl-dot tl-${stage.status}`}>
                  {stage.status === 'done' ? '✓' : stage.status === 'current' ? '●' : ''}
                </div>
                <div className="tl-dates">{stage.dates}</div>
              </div>
              <div className="tl-right">
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <div className="tl-stage">{stage.icon} {stage.stage}</div>
                  {stage.status === 'current' && <span className="tl-current-badge">NOW</span>}
                </div>
                <div className="tl-desc">{stage.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
