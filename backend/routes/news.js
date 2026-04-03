const express = require('express');
const router = express.Router();

const NEWS = [
  { id: 1, title: 'MSP for Rabi crops increased by 7% — Wheat at ₹2,275/quintal', source: 'Govt of India', time: '2h ago', category: 'policy', image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80', urgent: true },
  { id: 2, title: 'Unseasonal rain forecast for Vidarbha — farmers advised to harvest early', source: 'IMD Alert', time: '4h ago', category: 'weather', image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=400&q=80', urgent: true },
  { id: 3, title: 'PM-KISAN 17th instalment to be released next week — check beneficiary list', source: 'PIB India', time: '6h ago', category: 'scheme', image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80', urgent: false },
  { id: 4, title: 'Soybean prices recover — Nagpur mandi sees 3% rise after week-long dip', source: 'AgriWatch', time: '8h ago', category: 'market', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80', urgent: false },
  { id: 5, title: 'New pest alert: Fall Armyworm spreading in Kharif maize — spray advisory issued', source: 'ICAR', time: '10h ago', category: 'pest', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80', urgent: true },
  { id: 6, title: 'State govt announces 50% subsidy on drip irrigation for 2026 season', source: 'Maharashtra Govt', time: '1d ago', category: 'scheme', image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80', urgent: false },
  { id: 7, title: 'Cotton export demand rises — prices likely to stay firm through April', source: 'Cotton Advisory Board', time: '1d ago', category: 'market', image: 'https://images.unsplash.com/photo-1585620385456-4759f9b5c7d9?w=400&q=80', urgent: false },
  { id: 8, title: 'New app launched for real-time soil moisture monitoring using satellites', source: 'ISRO-NRSC', time: '2d ago', category: 'tech', image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&q=80', urgent: false },
];

router.get('/', (req, res) => {
  const { category, limit = 10 } = req.query;
  let news = [...NEWS];
  if (category && category !== 'all') news = news.filter(n => n.category === category);
  res.json({ success: true, count: news.length, data: news.slice(0, parseInt(limit)), lastUpdated: new Date().toISOString() });
});

module.exports = router;
