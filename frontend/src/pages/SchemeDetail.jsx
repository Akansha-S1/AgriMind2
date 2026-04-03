import React, { useState, useEffect } from 'react';
import { api } from '../api';

const TAG = { green: 'tag-green', blue: 'tag-blue', amber: 'tag-amber', teal: 'tag-teal', purple: 'tag-purple' };

export default function SchemeDetail({ id, navigate }) {
  const [scheme, setScheme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.schemeItem(id).then(r => { setScheme(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-wrap"><div className="loading-spinner" /></div>;
  if (!scheme) return <div className="error-wrap"><p>Scheme not found.</p><button className="retry-btn" onClick={() => navigate('schemes')}>← Back</button></div>;

  const bgColors = { green: '#EAF3DE', blue: '#E6F1FB', amber: '#FAEEDA', teal: '#E1F5EE', purple: '#EEEDFE' };

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('schemes')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">{scheme.name}</span>
      </div>

      <div className="scheme-detail">
        <div className="scheme-hero-card" style={{ background: bgColors[scheme.tagColor] || '#EAF3DE' }}>
          <div className="scheme-hero-emoji">{scheme.emoji}</div>
          <span className={`scheme-tag ${TAG[scheme.tagColor]}`}>{scheme.tag}</span>
          <div className="scheme-hero-name">{scheme.name}</div>
          <div className="scheme-hero-full">{scheme.fullName}</div>
          <div className="scheme-hero-benefit">{scheme.benefit}</div>
        </div>

        <div className="scheme-stat-row">
          <div className="scheme-stat-card"><div className="scheme-stat-val">{scheme.beneficiaries}</div><div className="scheme-stat-lbl">Beneficiaries</div></div>
          <div className="scheme-stat-card"><div className="scheme-stat-val">{scheme.budget}</div><div className="scheme-stat-lbl">Budget</div></div>
        </div>

        <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 20 }}>{scheme.description}</p>

        <div className="scheme-section">
          <div className="scheme-section-title">✅ Eligibility</div>
          {scheme.eligibility.map((e, i) => (
            <div key={i} className="scheme-list-item">
              <span className="scheme-check">✓</span>
              <span className="scheme-list-text">{e}</span>
            </div>
          ))}
        </div>

        <div className="scheme-section">
          <div className="scheme-section-title">📄 Documents needed</div>
          {scheme.documents.map((d, i) => (
            <div key={i} className="scheme-list-item">
              <span style={{ color: 'var(--blue)', fontSize: 14 }}>📋</span>
              <span className="scheme-list-text">{d}</span>
            </div>
          ))}
        </div>

        <div className="scheme-section">
          <div className="scheme-section-title">📝 How to apply</div>
          {scheme.steps.map((s, i) => (
            <div key={i} className="scheme-step">
              <div className="step-circle">{i + 1}</div>
              <span className="scheme-list-text" style={{ paddingTop: 3 }}>{s}</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--blue-light)', borderRadius: 10, padding: '12px 16px', marginBottom: 20 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--blue)', marginBottom: 4 }}>📅 Deadline</div>
          <div style={{ fontSize: 14, color: 'var(--blue)' }}>{scheme.deadline} · {scheme.states}</div>
        </div>

        <button className="scheme-apply-btn" onClick={() => window.open(scheme.applyUrl, '_blank')}>
          Apply Now →
        </button>
      </div>
    </>
  );
}
