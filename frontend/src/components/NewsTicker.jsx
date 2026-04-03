import React, { useState, useEffect } from 'react';
import { api } from '../api';

export default function NewsTicker({ navigate }) {
  const [headlines, setHeadlines] = useState([
    'MSP for Rabi crops increased by 7% • Unseasonal rain alert for Vidarbha • PM-KISAN 17th instalment releasing soon'
  ]);

  useEffect(() => {
    api.news().then(r => {
      if (r.data) setHeadlines(r.data.map(n => n.title).join('  •  '));
    }).catch(() => {});
  }, []);

  return (
    <div className="news-ticker" style={{ cursor: 'pointer' }} onClick={() => navigate('news')}>
      <span className="ticker-label">LIVE</span>
      <div style={{ overflow: 'hidden', flex: 1 }}>
        <div className="ticker-text">{headlines}{headlines}</div>
      </div>
    </div>
  );
}
