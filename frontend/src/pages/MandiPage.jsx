import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../api';

const CATS = [
  { id: 'all', label: 'All' }, { id: 'cereal', label: '🌾 Cereals' }, { id: 'oilseed', label: '🫘 Oilseeds' },
  { id: 'vegetable', label: '🥦 Veggies' }, { id: 'spice', label: '🌶 Spices' }, { id: 'cash', label: '💵 Cash' },
];

export default function MandiPage({ navigate }) {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState('all');
  const [selected, setSelected] = useState(null);
  const [history, setHistory] = useState([]);
  const [lastUpdated, setLastUpdated] = useState('');

  const load = () => {
    setLoading(true);
    const q = cat !== 'all' ? `?category=${cat}` : '';
    api.mandi(q).then(r => {
      setCrops(r.data || []);
      setLastUpdated(new Date(r.lastUpdated).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
      setLoading(false);
    }).catch(() => setLoading(false));
  };

  useEffect(load, [cat]);

  const selectCrop = async (crop) => {
    if (selected?.id === crop.id) { setSelected(null); return; }
    setSelected(crop);
    try {
      const r = await api.mandiItem(crop.id);
      setHistory(r.data.history.slice(-14).map(h => ({ date: h.date.slice(5), price: h.price })));
    } catch {}
  };

  const refresh = () => { setSelected(null); load(); };

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Mandi Prices</span>
        <button className="header-action" onClick={refresh}>🔄 Refresh</button>
      </div>

      {/* Hero image */}
      <div style={{ margin: '12px 16px', borderRadius: 14, overflow: 'hidden', height: 140, position: 'relative' }}>
        <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80" alt="Mandi" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, transparent 70%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 16px' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>Live Market Rates</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>Updated: {lastUpdated || 'Just now'}</div>
        </div>
      </div>

      <div className="mandi-filters">
        {CATS.map(c => <button key={c.id} className={`filter-pill${cat === c.id ? ' active' : ''}`} onClick={() => setCat(c.id)}>{c.label}</button>)}
      </div>

      {selected && history.length > 0 && (
        <div className="price-chart-wrap">
          <div className="chart-title">{selected.name} — 14-day price trend</div>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={history}>
              <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#999' }} tickLine={false} axisLine={false} interval={3} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 9, fill: '#999' }} tickLine={false} axisLine={false} width={50} tickFormatter={v => `₹${v}`} />
              <Tooltip formatter={(v) => [`₹${v.toLocaleString('en-IN')}`, 'Price']} labelStyle={{ fontSize: 11 }} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Line type="monotone" dataKey="price" stroke="#3B6D11" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {loading ? (
        <div className="loading-wrap"><div className="loading-spinner" /><span className="loading-text">Fetching live prices...</span></div>
      ) : (
        <div className="mandi-full-list">
          {crops.map(c => (
            <div key={c.id} className={`mandi-full-card${selected?.id === c.id ? ' expanded' : ''}`} onClick={() => selectCrop(c)}>
              <div className="mandi-full-card-inner">
                <div className="mandi-emoji">{c.emoji}</div>
                <div className="mandi-info">
                  <div className="mandi-name">{c.name} · {c.hindi}</div>
                  <div className="mandi-sub">{c.mandi} · {c.state}</div>
                  <div className="mandi-price-range">Min ₹{c.minPrice?.toLocaleString('en-IN')} – Max ₹{c.maxPrice?.toLocaleString('en-IN')}</div>
                </div>
                <div className="mandi-price-info">
                  <div className="mandi-price">₹{c.price?.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 1 }}>per quintal</div>
                  <div className={`mandi-change ${c.trend}`}>{c.trend === 'up' ? '↑' : '↓'} {c.change > 0 ? '+' : ''}₹{c.change} ({c.changePct}%)</div>
                </div>
              </div>
              {selected?.id === c.id && (
                <div style={{ padding: '0 14px 14px', borderTop: '1px solid var(--border2)', paddingTop: 10 }}>
                  <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>Modal price: <b style={{ color: 'var(--text)' }}>₹{c.modalPrice?.toLocaleString('en-IN')}/quintal</b></div>
                  <div style={{ fontSize: 12, color: 'var(--text2)' }}>Category: <b style={{ color: 'var(--text)', textTransform: 'capitalize' }}>{c.category}</b> · Last updated: {new Date(c.updatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</div>
                  <div style={{ fontSize: 11, color: 'var(--green)', marginTop: 8, fontWeight: 500 }}>Tap again to collapse · Click to view full 30-day chart</div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
