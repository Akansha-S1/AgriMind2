import React, { useState, useEffect } from 'react';
import { api } from '../api';

const TXN_ICONS = { sale: '💰', input: '🧪', irrigation: '💧', labour: '👷', other: '📝' };

export default function DiaryPage({ navigate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ type: 'income', name: '', amount: '', date: new Date().toISOString().split('T')[0], crop: '', category: 'other' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    api.diary().then(r => { setData(r); setLoading(false); }).catch(() => setLoading(false));
  };
  useEffect(load, []);

  const submit = async () => {
    if (!form.name || !form.amount) return;
    setSaving(true);
    try { await api.diaryAdd(form); setModal(false); load(); setForm({ type: 'income', name: '', amount: '', date: new Date().toISOString().split('T')[0], crop: '', category: 'other' }); } catch {}
    setSaving(false);
  };

  const del = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    await api.diaryDelete(id); load();
  };

  const s = data?.summary;
  const txns = data?.data || [];

  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Farm Diary</span>
      </div>

      <div style={{ margin: '12px 16px 0', borderRadius: 14, overflow: 'hidden', height: 120, position: 'relative' }}>
        <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80" alt="Farm" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', padding: '0 16px' }}>
          <div style={{ color: 'white' }}>
            <div style={{ fontSize: 13, opacity: 0.8 }}>Season 2025–26</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>Kharif & Rabi Records</div>
          </div>
        </div>
      </div>

      {loading ? <div className="loading-wrap"><div className="loading-spinner" /></div> : (
        <>
          <div className="diary-summary-row">
            <div className="sum-card sum-green">
              <div className="sum-label">Total Income</div>
              <div className="sum-amount">₹{s?.income?.toLocaleString('en-IN')}</div>
            </div>
            <div className="sum-card sum-red">
              <div className="sum-label">Total Expense</div>
              <div className="sum-amount">₹{s?.expense?.toLocaleString('en-IN')}</div>
            </div>
          </div>
          <div className="profit-strip" style={{ margin: '0 16px 16px' }}>
            <div><div className="profit-lbl">Net Profit (this season)</div><div className="profit-amt">₹{s?.profit?.toLocaleString('en-IN')}</div></div>
            <div style={{ fontSize: 32 }}>📈</div>
          </div>
          <button className="add-txn-btn" onClick={() => setModal(true)}>+ Add Transaction</button>

          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.07em', padding: '8px 16px 8px' }}>Recent Transactions</div>
          <div className="txn-list">
            {txns.map(t => (
              <div key={t.id} className="txn-card">
                <div className={`txn-icon ${t.type === 'income' ? 'txn-inc-icon' : 'txn-exp-icon'}`}>{TXN_ICONS[t.category] || (t.type === 'income' ? '💰' : '💸')}</div>
                <div className="txn-info">
                  <div className="txn-name">{t.name}</div>
                  <div className="txn-date">{t.crop} · {new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                </div>
                <div>
                  <div className={`txn-amt ${t.type === 'income' ? 'txn-inc-amt' : 'txn-exp-amt'}`}>{t.type === 'income' ? '+' : '-'}₹{t.amount?.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, textAlign: 'right', marginTop: 4, color: 'var(--text3)', cursor: 'pointer' }} onClick={() => del(t.id)}>🗑 Delete</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {modal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setModal(false)}>
          <div className="modal-sheet">
            <div className="modal-handle" />
            <div className="modal-title">Add Transaction</div>
            <div className="type-toggle" style={{ marginBottom: 16 }}>
              <button className={`type-btn${form.type === 'income' ? ' active-inc' : ''}`} onClick={() => setForm({...form, type: 'income'})}>💰 Income</button>
              <button className={`type-btn${form.type === 'expense' ? ' active-exp' : ''}`} onClick={() => setForm({...form, type: 'expense'})}>💸 Expense</button>
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <input className="form-input" placeholder="e.g. Wheat sale at Nagpur mandi" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <input className="form-input" type="number" placeholder="0" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Crop</label>
                <input className="form-input" placeholder="e.g. Wheat" value={form.crop} onChange={e => setForm({...form, crop: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  <option value="sale">Sale</option><option value="input">Input/Fertilizer</option>
                  <option value="irrigation">Irrigation</option><option value="labour">Labour</option><option value="other">Other</option>
                </select>
              </div>
            </div>
            <button className="submit-btn" onClick={submit} disabled={saving}>{saving ? 'Saving...' : 'Save Transaction'}</button>
          </div>
        </div>
      )}
    </>
  );
}
