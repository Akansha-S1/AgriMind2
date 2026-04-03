import React, { useState, useEffect } from 'react';
import { api } from '../api';

export default function FactPopup() {
  const [fact, setFact] = useState(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = async () => {
      try {
        const r = await api.factRandom();
        setFact(r.data);
        setVisible(true);
        setTimeout(() => setVisible(false), 7000);
      } catch {}
    };
    const t = setTimeout(show, 4000);
    const interval = setInterval(show, 60000);
    return () => { clearTimeout(t); clearInterval(interval); };
  }, []);

  if (!visible || !fact) return null;
  return (
    <div className="fact-popup">
      <div className="fact-emoji">{fact.emoji}</div>
      <div className="fact-content">
        <div className="fact-label">🌱 Did you know?</div>
        <div className="fact-text">{fact.fact}</div>
      </div>
      <button className="fact-close" onClick={() => setVisible(false)}>✕</button>
    </div>
  );
}
