import React, { useState, useEffect } from 'react';
import { api } from '../api';

const TAG_COLORS = { green: 'tag-green', blue: 'tag-blue', amber: 'tag-amber', teal: 'tag-teal', purple: 'tag-purple' };
const CATS = [
  { id: 'all', label: 'All schemes' }, { id: 'income', label: '💰 Income' }, { id: 'insurance', label: '🛡️ Insurance' },
  { id: 'credit', label: '💳 Credit' }, { id: 'soil', label: '🧪 Soil' }, { id: 'market', label: '🏪 Market' }, { id: 'organic', label: '🌿 Organic' },
];

export default function SchemesPage({ navigate }) {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const q = cat !== 'all' ? `?category=${cat}` : '';
    api.schemes(q).then(r => { setSchemes(r.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, [cat]);

  const filtered = search ? schemes.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.fullName.toLowerCase().includes(search.toLowerCase())) : schemes;

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Govt Schemes</span>
      </div>

      <div style={{ margin: '12px 16px', borderRadius: 14, overflow: 'hidden', height: 150, position: 'relative' }}>
        <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80" alt="Schemes" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,80,0,0.7) 0%, transparent 70%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 16px' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>6 Active Schemes</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>Find schemes you're eligible for</div>
        </div>
      </div>

      <div style={{ padding: '8px 16px' }}>
        <input className="form-input" placeholder="🔍  Search schemes..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="mandi-filters">
        {CATS.map(c => <button key={c.id} className={`filter-pill${cat === c.id ? ' active' : ''}`} onClick={() => { setCat(c.id); setSearch(''); }}>{c.label}</button>)}
      </div>

      {loading ? (
        <div className="loading-wrap"><div className="loading-spinner" /></div>
      ) : (
        <div style={{ padding: '8px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(s => (
            <div key={s.id} style={{ border: '1px solid var(--border2)', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', background: 'var(--bg)' }} onClick={() => navigate('scheme-detail', s.id)}>
              <div style={{ padding: '16px 16px 12px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{ fontSize: 36 }}>{s.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{s.name}</span>
                    <span className={`scheme-tag ${TAG_COLORS[s.tagColor] || 'tag-green'}`}>{s.tag}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 6, lineHeight: 1.5 }}>{s.description.slice(0, 90)}...</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--green)' }}>{s.benefit}</div>
                </div>
              </div>
              <div style={{ background: 'var(--bg2)', padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 12, color: 'var(--text2)' }}>👥 {s.beneficiaries}</div>
                <div style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600 }}>View details →</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
