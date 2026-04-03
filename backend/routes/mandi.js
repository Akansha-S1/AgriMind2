const express = require('express');
const router = express.Router();

const BASE_CROPS = [
  { id: 1, name: 'Wheat', hindi: 'गेहूँ', emoji: '🌾', category: 'cereal', base: 2180, unit: 'quintal', state: 'Maharashtra' },
  { id: 2, name: 'Rice', hindi: 'चावल', emoji: '🍚', category: 'cereal', base: 3100, unit: 'quintal', state: 'Maharashtra' },
  { id: 3, name: 'Soybean', hindi: 'सोयाबीन', emoji: '🫘', category: 'oilseed', base: 4650, unit: 'quintal', state: 'Maharashtra' },
  { id: 4, name: 'Cotton', hindi: 'कपास', emoji: '☁️', category: 'cash', base: 6900, unit: 'quintal', state: 'Maharashtra' },
  { id: 5, name: 'Turmeric', hindi: 'हल्दी', emoji: '🟡', category: 'spice', base: 14200, unit: 'quintal', state: 'Maharashtra' },
  { id: 6, name: 'Onion', hindi: 'प्याज', emoji: '🧅', category: 'vegetable', base: 1840, unit: 'quintal', state: 'Maharashtra' },
  { id: 7, name: 'Maize', hindi: 'मक्का', emoji: '🌽', category: 'cereal', base: 1950, unit: 'quintal', state: 'Karnataka' },
  { id: 8, name: 'Tomato', hindi: 'टमाटर', emoji: '🍅', category: 'vegetable', base: 2200, unit: 'quintal', state: 'Karnataka' },
  { id: 9, name: 'Chilli', hindi: 'मिर्च', emoji: '🌶️', category: 'spice', base: 9800, unit: 'quintal', state: 'Andhra Pradesh' },
  { id: 10, name: 'Sugarcane', hindi: 'गन्ना', emoji: '🎋', category: 'cash', base: 380, unit: 'quintal', state: 'Uttar Pradesh' },
  { id: 11, name: 'Groundnut', hindi: 'मूँगफली', emoji: '🥜', category: 'oilseed', base: 6200, unit: 'quintal', state: 'Gujarat' },
  { id: 12, name: 'Mustard', hindi: 'सरसों', emoji: '🌻', category: 'oilseed', base: 5300, unit: 'quintal', state: 'Rajasthan' },
];

const MANDIS = ['Nagpur', 'Pune', 'Aurangabad', 'Lasalgaon', 'Amravati', 'Nashik', 'Kolhapur', 'Latur'];

function fluctuate(base) {
  const pct = (Math.random() - 0.48) * 0.08;
  const price = Math.round(base * (1 + pct));
  const change = price - base;
  return { price, change, changePct: ((change / base) * 100).toFixed(2) };
}

router.get('/', (req, res) => {
  const { category, state, mandi } = req.query;
  let crops = BASE_CROPS.map(c => {
    const { price, change, changePct } = fluctuate(c.base);
    return {
      ...c,
      price,
      change,
      changePct,
      mandi: MANDIS[Math.floor(Math.random() * MANDIS.length)],
      trend: change >= 0 ? 'up' : 'down',
      updatedAt: new Date().toISOString(),
      minPrice: Math.round(price * 0.95),
      maxPrice: Math.round(price * 1.05),
      modalPrice: price,
    };
  });
  if (category) crops = crops.filter(c => c.category === category);
  if (state) crops = crops.filter(c => c.state.toLowerCase().includes(state.toLowerCase()));
  res.json({ success: true, count: crops.length, data: crops, lastUpdated: new Date().toISOString() });
});

router.get('/:id', (req, res) => {
  const crop = BASE_CROPS.find(c => c.id === parseInt(req.params.id));
  if (!crop) return res.status(404).json({ error: 'Crop not found' });
  const history = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(); date.setDate(date.getDate() - (29 - i));
    const { price } = fluctuate(crop.base);
    return { date: date.toISOString().split('T')[0], price };
  });
  res.json({ success: true, data: { ...crop, history } });
});

module.exports = router;
