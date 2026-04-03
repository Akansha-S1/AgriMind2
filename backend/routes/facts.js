const express = require('express');
const router = express.Router();

const FACTS = [
  { id: 1, fact: 'India is the world\'s largest producer of milk — over 230 million tonnes per year!', emoji: '🐄', category: 'india' },
  { id: 2, fact: 'A single bee visits 50–100 flowers per trip. Without bees, 1/3 of all our food would disappear.', emoji: '🐝', category: 'nature' },
  { id: 3, fact: 'One acre of sugarcane produces enough sugar for 3,000 cups of tea!', emoji: '🎋', category: 'crops' },
  { id: 4, fact: 'Indian farmers feed 1.4 billion people every single day — truly the backbone of our nation.', emoji: '🌾', category: 'india' },
  { id: 5, fact: 'Turmeric grown in India accounts for 80% of the world\'s total production.', emoji: '🟡', category: 'india' },
  { id: 6, fact: 'A wheat plant grows from seed to full grain in just 120 days.', emoji: '🌱', category: 'crops' },
  { id: 7, fact: 'The deepest roots belong to the fig tree — they can reach 120 metres underground!', emoji: '🌳', category: 'nature' },
  { id: 8, fact: 'Drip irrigation can save up to 50% water compared to flood irrigation.', emoji: '💧', category: 'tech' },
  { id: 9, fact: 'India has 15 agro-climatic zones — more diverse than most continents!', emoji: '🗺️', category: 'india' },
  { id: 10, fact: 'Onion cultivation in Nashik district alone supplies over 30% of India\'s onion demand.', emoji: '🧅', category: 'india' },
  { id: 11, fact: 'Soil takes 1,000 years to form just 1 inch of topsoil naturally. Protect it!', emoji: '🪨', category: 'nature' },
  { id: 12, fact: 'Vermicompost (earthworm compost) increases crop yield by 20–30% on average.', emoji: '🪱', category: 'tech' },
  { id: 13, fact: 'The word "agriculture" comes from Latin: "agri" (field) + "cultura" (cultivation).', emoji: '📚', category: 'misc' },
  { id: 14, fact: 'India grows over 200 varieties of rice — each suited to different climates!', emoji: '🍚', category: 'india' },
  { id: 15, fact: 'A single cotton boll contains up to 500,000 individual cotton fibres.', emoji: '☁️', category: 'crops' },
];

router.get('/random', (req, res) => {
  const fact = FACTS[Math.floor(Math.random() * FACTS.length)];
  res.json({ success: true, data: fact });
});

router.get('/', (req, res) => {
  res.json({ success: true, data: FACTS });
});

module.exports = router;
