import React, { useState, useEffect } from 'react';
import NewsTicker from '../components/NewsTicker';
import { api } from '../api';

const FEATURES = [
  { id: 'disease', label: 'Disease Scan', emoji: '🔬', bg: '#EAF3DE' },
  { id: 'weather', label: 'Weather', emoji: '⛅', bg: '#E6F1FB' },
  { id: 'mandi', label: 'Mandi', emoji: '📊', bg: '#FAEEDA' },
  { id: 'diary', label: 'Farm Diary', emoji: '📒', bg: '#E1F5EE' },
  { id: 'calendar', label: 'Calendar', emoji: '📅', bg: '#EAF3DE' },
  { id: 'schemes', label: 'Schemes', emoji: '🛡️', bg: '#EEEDFE' },
  { id: 'community', label: 'Community', emoji: '🤝', bg: '#E1F5EE' },
  { id: 'health', label: 'Health', emoji: '❤️', bg: '#FCEBEB' },
];

function useApi(fn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    fn().then(r => { setData(r); setLoading(false); }).catch(() => setLoading(false));
  }, deps);
  return { data, loading };
}

export default function Home({ navigate }) {
  const { data: weather } = useApi(() => api.weather());
  const { data: mandi } = useApi(() => api.mandi());
  const { data: schemes } = useApi(() => api.schemes());
  const { data: news } = useApi(() => api.news('?limit=3'));
  const [listening, setListening] = useState(false);

  const w = weather?.data;
  const crops = mandi?.data?.slice(0, 4) || [];
  const schemeList = schemes?.data?.slice(0, 4) || [];
  const newsList = news?.data || [];

  const handleMic = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) return alert('Voice not supported');
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'hi-IN';
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      if (text.toLowerCase().includes('mand') || text.toLowerCase().includes('price')) navigate('mandi');
      else if (text.toLowerCase().includes('weather') || text.toLowerCase().includes('mausam')) navigate('weather');
      else if (text.toLowerCase().includes('scheme') || text.toLowerCase().includes('yojana')) navigate('schemes');
      else if (text.toLowerCase().includes('health') || text.toLowerCase().includes('sehat')) navigate('health');
    };
    rec.start();
  };

  const tagColors = { green: 'tag-green', blue: 'tag-blue', amber: 'tag-amber', teal: 'tag-teal', purple: 'tag-purple' };

  return (
    <>
      <NewsTicker navigate={navigate} />

      <div className="hero">
        <div className="hero-top">
          <div>
            <div className="greeting">Good morning,</div>
            <div className="hero-name">Ramesh <span>Patel 👋</span></div>
          </div>
          <div className="avatar-circle">👨‍🌾</div>
        </div>
        <div className="search-bar">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input placeholder="Ask anything about your crop..." />
          <button className={`mic-btn${listening ? ' listening' : ''}`} onClick={handleMic}>
            <svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>
          </button>
        </div>
      </div>

      {/* Weather card */}
      <div className="weather-card" onClick={() => navigate('weather')}>
        <div className="weather-card-inner">
          <div className="weather-icon-big">{w?.current?.icon || '⛅'}</div>
          <div className="weather-info">
            <div className="weather-temp">{w?.current?.temp ?? 28}°C</div>
            <div className="weather-desc">{w?.current?.description || 'Partly cloudy'}</div>
            <div className="weather-loc">
              <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
              {w?.location || 'Nagpur, Maharashtra'}
            </div>
            <div className="weather-stats">
              <div className="w-stat"><div className="w-stat-val">{w?.current?.humidity ?? 68}%</div><div className="w-stat-lbl">Humidity</div></div>
              <div className="w-stat"><div className="w-stat-val">{w?.current?.wind_speed ?? 12} km/h</div><div className="w-stat-lbl">Wind</div></div>
              <div className="w-stat"><div className="w-stat-val">{w?.current?.feels_like ?? 31}°C</div><div className="w-stat-lbl">Feels like</div></div>
            </div>
          </div>
        </div>
        {w?.forecast?.find(f => f.rain > 60) && (
          <div className="weather-alert-strip">
            <span>🌧</span>
            <span>{w.advisory || 'Rain expected this week — plan accordingly'}</span>
          </div>
        )}
      </div>

      {/* Features */}
      <div className="section-label">Features</div>
      <div className="feat-grid">
        {FEATURES.map(f => (
          <div key={f.id} className="feat-card" onClick={() => navigate(f.id)}>
            <div className="feat-icon" style={{ background: f.bg }}>{f.emoji}</div>
            <span className="feat-label">{f.label}</span>
          </div>
        ))}
      </div>

      {/* Mandi prices */}
      <div className="section-label">
        Today's prices
        <span className="see-all" onClick={() => navigate('mandi')}>See all →</span>
      </div>
      <div className="mandi-strip">
        {crops.length === 0 ? (
          <div style={{ padding: '12px 16px', color: 'var(--text3)', fontSize: 13 }}>Loading prices...</div>
        ) : crops.map(c => (
          <div key={c.id} className="mandi-row" onClick={() => navigate('mandi')}>
            <div className="mandi-emoji">{c.emoji}</div>
            <div className="mandi-info">
              <div className="mandi-name">{c.name} · {c.hindi}</div>
              <div className="mandi-sub">{c.mandi} mandi</div>
            </div>
            <div className="mandi-price-info">
              <div className="mandi-price">₹{c.price?.toLocaleString('en-IN')}/qt</div>
              <div className={`mandi-change ${c.trend}`}>{c.trend === 'up' ? '↑' : '↓'} {c.change > 0 ? '+' : ''}₹{c.change}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Schemes */}
      <div className="section-label">
        Govt schemes
        <span className="see-all" onClick={() => navigate('schemes')}>See all →</span>
      </div>
      <div className="schemes-scroll">
        {schemeList.map(s => (
          <div key={s.id} className="scheme-card-mini" onClick={() => navigate('scheme-detail', s.id)}>
            <div className="scheme-emoji">{s.emoji}</div>
            <span className={`scheme-tag ${tagColors[s.tagColor] || 'tag-green'}`}>{s.tag}</span>
            <div className="scheme-name">{s.name}</div>
            <div className="scheme-benefit">{s.benefit}</div>
          </div>
        ))}
      </div>

      {/* News */}
      <div className="section-label">
        Agriculture news
        <span className="see-all" onClick={() => navigate('news')}>More →</span>
      </div>
      <div className="news-list" style={{ paddingBottom: 8 }}>
        {newsList.map(n => (
          <div key={n.id} className="news-card" onClick={() => navigate('news')}>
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
    </>
  );
}
