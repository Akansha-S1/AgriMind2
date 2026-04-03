import React, { useState, useEffect } from 'react';
import { api } from '../api';

export default function CommunityPage({ navigate }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [asking, setAsking] = useState(false);
  const [form, setForm] = useState({ author: '', location: '', text: '' });
  const [expanded, setExpanded] = useState(null);

  const load = () => api.community().then(r => { setQuestions(r.data || []); setLoading(false); }).catch(() => setLoading(false));
  useEffect(load, []);

  const submit = async () => {
    if (!form.text.trim()) return;
    await api.communityAsk(form);
    setForm({ author: '', location: '', text: '' });
    setAsking(false);
    load();
  };

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Kisan Community</span>
        <button className="header-action" onClick={() => setAsking(true)}>+ Ask</button>
      </div>

      <div style={{ margin: '12px 16px', borderRadius: 14, overflow: 'hidden', height: 130, position: 'relative' }}>
        <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80" alt="Farmers" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 16px' }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: 'white' }}>Farmers Helping Farmers</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>Ask questions, share knowledge, grow together</div>
        </div>
      </div>

      {loading ? <div className="loading-wrap"><div className="loading-spinner" /></div> : (
        <div className="q-list">
          {questions.map(q => (
            <div key={q.id} className="q-card" onClick={() => setExpanded(expanded === q.id ? null : q.id)}>
              <div className="q-card-header">
                <div className="q-avatar">{q.initials}</div>
                <div>
                  <div className="q-author">{q.author}</div>
                  <div className="q-meta">{q.location} · {q.time}</div>
                </div>
              </div>
              <div className="q-text">{q.text}</div>
              {q.answer && expanded === q.id && (
                <div className="q-answer">
                  <div className="q-answer-label">✅ Best Answer</div>
                  <div className="q-answer-text">{q.answer}</div>
                </div>
              )}
              <div className="q-footer">
                <span className="q-stat">
                  <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                  {q.replies} replies
                </span>
                <span className="q-stat">
                  <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  {q.helpful} helpful
                </span>
                {q.answer && <span style={{ fontSize: 12, color: 'var(--green)', marginLeft: 'auto', fontWeight: 500 }}>{expanded === q.id ? 'Hide answer ↑' : 'See answer ↓'}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {asking && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setAsking(false)}>
          <div className="modal-sheet">
            <div className="modal-handle" />
            <div className="modal-title">Ask the community</div>
            <div className="form-group">
              <label className="form-label">Your question</label>
              <textarea className="form-input" rows={4} placeholder="Describe your farming problem in detail..." value={form.text} onChange={e => setForm({...form, text: e.target.value})} style={{ resize: 'none' }} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Your name (optional)</label>
                <input className="form-input" placeholder="e.g. Ramesh Patel" value={form.author} onChange={e => setForm({...form, author: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-input" placeholder="e.g. Nagpur" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
              </div>
            </div>
            <button className="submit-btn" onClick={submit}>Post Question</button>
          </div>
        </div>
      )}
    </>
  );
}
