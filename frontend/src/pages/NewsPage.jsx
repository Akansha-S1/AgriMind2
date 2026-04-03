import React, { useState, useEffect } from 'react';
import { api } from '../api';

const CATS = [
  { id: 'all', label: 'All' }, { id: 'policy', label: '📜 Policy' }, { id: 'weather', label: '🌧 Weather' },
  { id: 'market', label: '📊 Market' }, { id: 'scheme', label: '🛡️ Schemes' }, { id: 'pest', label: '🐛 Pest Alert' }, { id: 'tech', label: '🤖 AgriTech' },
];

export default function NewsPage({ navigate }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('all');

  useEffect(() => {
    const q = cat !== 'all' ? `?category=${cat}` : '';
    api.news(q).then(r => { setNews(r.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, [cat]);

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Agriculture News</span>
      </div>

      <div className="mandi-filters">
        {CATS.map(c => <button key={c.id} className={`filter-pill${cat === c.id ? ' active' : ''}`} onClick={() => setCat(c.id)}>{c.label}</button>)}
      </div>

      {loading ? <div className="loading-wrap"><div className="loading-spinner" /></div> : (
        <div className="news-list" style={{ padding: '8px 16px' }}>
          {news.map(n => (
            <div key={n.id} className="news-card">
              <img className="news-card-img" src={n.image} alt={n.title} loading="lazy" onError={e => e.target.style.display='none'} />
              <div className="news-card-body">
                <span className={`news-tag ${n.urgent ? 'urgent-tag' : 'normal-tag'}`}>{n.urgent ? '⚡ URGENT' : n.category.toUpperCase()}</span>
                <div className="news-headline">{n.title}</div>
                <div className="news-meta">
                  <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  {n.source} · {n.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
