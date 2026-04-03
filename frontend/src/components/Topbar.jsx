import React, { useState } from 'react';

const LANGS = ['हिंदी', 'English', 'தமிழ்', 'తెలుగు', 'मराठी'];

export default function Topbar({ navigate }) {
  const [langIdx, setLangIdx] = useState(0);
  return (
    <div className="topbar">
      <div className="topbar-brand" onClick={() => navigate('home')} style={{ cursor: 'pointer' }}>
        <div className="logo">
          <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26A7 7 0 0019 9c0-3.87-3.13-7-7-7zm2 14H10v-1h4v1zm0-3H10v-1h4v1z"/></svg>
        </div>
        <span className="brand-name">Agri<span>Mind</span></span>
      </div>
      <div className="topbar-right">
        <button className="lang-btn" onClick={() => setLangIdx((langIdx + 1) % LANGS.length)}>
          {LANGS[langIdx]}
        </button>
        <div className="notif-btn" onClick={() => navigate('news')}>
          <svg viewBox="0 0 24 24"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>
          <div className="notif-dot" />
        </div>
      </div>
    </div>
  );
}
