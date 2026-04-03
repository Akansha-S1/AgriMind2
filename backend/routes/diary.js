const express = require('express');
const router = express.Router();

let transactions = [
  { id: 1, type: 'income', name: 'Wheat sale — Nagpur mandi', amount: 42000, date: '2026-03-28', crop: 'Wheat', category: 'sale' },
  { id: 2, type: 'expense', name: 'Fertilizer — NPK 20-20-0', amount: 8400, date: '2026-03-20', crop: 'Wheat', category: 'input' },
  { id: 3, type: 'income', name: 'Soybean sale', amount: 42500, date: '2026-03-15', crop: 'Soybean', category: 'sale' },
  { id: 4, type: 'expense', name: 'Irrigation charges', amount: 5200, date: '2026-03-12', crop: 'General', category: 'irrigation' },
  { id: 5, type: 'expense', name: 'Labour — sowing', amount: 17600, date: '2026-03-08', crop: 'Wheat', category: 'labour' },
];
let nextId = 6;

router.get('/', (req, res) => {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  res.json({ success: true, data: transactions.sort((a,b) => new Date(b.date) - new Date(a.date)), summary: { income, expense, profit: income - expense } });
});

router.post('/', (req, res) => {
  const { type, name, amount, date, crop, category } = req.body;
  if (!type || !name || !amount) return res.status(400).json({ error: 'Missing required fields' });
  const txn = { id: nextId++, type, name, amount: parseFloat(amount), date: date || new Date().toISOString().split('T')[0], crop: crop || 'General', category: category || 'other' };
  transactions.push(txn);
  res.json({ success: true, data: txn });
});

router.delete('/:id', (req, res) => {
  transactions = transactions.filter(t => t.id !== parseInt(req.params.id));
  res.json({ success: true });
});

module.exports = router;
