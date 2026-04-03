import React, { useState, useEffect } from 'react';
import { api } from '../api';

const CAT_IMAGES = {
  pesticide: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
  heat: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400&q=80',
  back: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
  skin: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80',
  mental: 'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?w=400&q=80',
  nutrition: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
};
const COLOR_MAP = { red: 'var(--red)', amber: 'var(--amber)', blue: 'var(--blue)', teal: 'var(--teal)', purple: 'var(--purple)', green: 'var(--green)' };
const BG_MAP = { red: 'var(--red-light)', amber: 'var(--amber-light)', blue: 'var(--blue-light)', teal: 'var(--teal-light)', purple: 'var(--purple-light)', green: 'var(--green-light)' };

export default function HealthPage({ navigate }) {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.health().then(r => { setCategories(r.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (selected) {
    const c = selected;
    return (
      <>
        <div className="back-header">
          <button className="back-btn" onClick={() => setSelected(null)}>
            <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          </button>
          <span className="page-title">{c.icon} {c.title}</span>
        </div>
        <div style={{ margin: '12px 16px', borderRadius: 14, overflow: 'hidden', height: 180, position: 'relative' }}>
          <img src={CAT_IMAGES[c.category]} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)', display: 'flex', alignItems: 'flex-end', padding: 16 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'white' }}>{c.title}</div>
          </div>
        </div>
        <div className="health-detail">
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 12 }}>Safety tips</div>
          {c.tips.map((tip, i) => (
            <div key={i} className="health-tip-card">
              <div className="health-tip-num" style={{ background: COLOR_MAP[c.color] }}>{i + 1}</div>
              <div className="health-tip-text">{tip}</div>
            </div>
          ))}
          {c.emergency && (
            <div className="emergency-card" style={{ background: BG_MAP[c.color] }}>
              <svg viewBox="0 0 24 24" style={{ fill: COLOR_MAP[c.color] }}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
              <div className="emergency-text" style={{ color: COLOR_MAP[c.color] }}><b>Emergency:</b> {c.emergency}</div>
            </div>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="back-header" style={{ borderBottom: 'none' }}>
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Farmer Health</span>
      </div>

      <div className="health-hero">
        <img src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=800&q=80" alt="Farmer health" />
        <div className="health-hero-overlay">
          <div className="health-hero-title">Your Health Matters 💚</div>
          <div className="health-hero-sub">Safety tips, nutrition & mental wellbeing for farmers</div>
        </div>
      </div>

      <div style={{ margin: '0 16px 16px', background: 'var(--green-light)', borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 10 }}>
        <div style={{ fontSize: 24 }}>💡</div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--green-dark)', marginBottom: 3 }}>Kisan Health Helpline</div>
          <div style={{ fontSize: 13, color: 'var(--green)', lineHeight: 1.5 }}>Call <b>1800-180-1551</b> (Kisan Call Centre) anytime for farming stress, injury help, or advice — free of cost.</div>
        </div>
      </div>

      {loading ? (
        <div className="loading-wrap"><div className="loading-spinner" /></div>
      ) : (
        <div className="health-grid">
          {categories.map(c => (
            <div key={c.id} className="health-cat-card" onClick={() => setSelected(c)}>
              <img className="health-cat-img" src={CAT_IMAGES[c.category]} alt={c.title} />
              <div className="health-cat-body">
                <div className="health-cat-icon">{c.icon}</div>
                <div className="health-cat-title">{c.title}</div>
                <div className="health-cat-count">{c.tips.length} tips</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 4 }}>Emergency Numbers</div>
        {[
          { label: '🚑 Medical Emergency', num: '108' },
          { label: '☎️ Poison Control', num: '1800-11-4000' },
          { label: '🧠 Mental Health (iCall)', num: '9152987821' },
          { label: '🌾 Kisan Helpline', num: '1800-180-1551' },
        ].map(e => (
          <div key={e.num} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'var(--bg)', border: '1px solid var(--border2)', borderRadius: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text)' }}>{e.label}</span>
            <a href={`tel:${e.num}`} style={{ fontSize: 14, fontWeight: 700, color: 'var(--green)', textDecoration: 'none' }}>{e.num}</a>
          </div>
        ))}
      </div>
    </>
  );
}
