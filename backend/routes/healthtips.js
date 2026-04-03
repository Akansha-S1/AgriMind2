const express = require('express');
const router = express.Router();

const HEALTH_TIPS = [
  { id: 1, category: 'pesticide', title: 'Pesticide Safety', icon: '⚠️', color: 'red',
    tips: ['Always wear gloves, mask and goggles while spraying', 'Never spray against the wind direction', 'Wash hands, face and exposed skin immediately after', 'Do not eat, drink or smoke while spraying', 'Store pesticides in original containers, locked away from children'],
    emergency: 'If accidentally swallowed: Call 1800-11-4000 (Poison Control) immediately' },
  { id: 2, category: 'heat', title: 'Heat Stroke Prevention', icon: '☀️', color: 'amber',
    tips: ['Drink at least 1 glass of water every 30 minutes while working outdoors', 'Avoid working in fields between 12 PM – 3 PM in summer', 'Wear light-coloured, loose cotton clothes and a wide-brimmed hat', 'Take shade breaks every 1–2 hours', 'Watch for signs: dizziness, headache, confusion — stop work immediately'],
    emergency: 'Heat stroke signs: confusion, no sweating, high body temp — call 108 immediately' },
  { id: 3, category: 'back', title: 'Back & Body Pain', icon: '🦴', color: 'blue',
    tips: ['Bend at knees (not waist) when lifting heavy loads', 'Avoid carrying more than 25–30 kg at one time', 'Take 5-minute stretching breaks every hour', 'Use ergonomic tools designed to reduce bending', 'Apply warm compress for back pain relief after work'],
    emergency: 'Severe back pain with leg numbness — visit nearest PHC' },
  { id: 4, category: 'skin', title: 'Skin & Eye Protection', icon: '👁️', color: 'teal',
    tips: ['Wash hands with soap before eating anything in the field', 'Use sunscreen (SPF 30+) on exposed areas daily', 'If chemicals splash in eyes, wash immediately with clean water for 15 min', 'Keep nails short to reduce dirt accumulation', 'Check for cuts and wounds — even small ones can get infected in soil'],
    emergency: 'Chemical eye splash: Wash for 15 min, then visit doctor immediately' },
  { id: 5, category: 'mental', title: 'Mental Wellbeing', icon: '🧠', color: 'purple',
    tips: ['Talk to fellow farmers about crop problems — you are not alone', 'Contact Kisan Call Centre (1800-180-1551) for farming stress support', 'Take one full day off per week — rest improves productivity', 'If feeling hopeless about debts, please talk to a trusted person or counsellor', 'Celebrate small wins — every good harvest is an achievement'],
    emergency: 'In crisis? Call iCall: 9152987821 or Vandrevala Foundation: 1860-2662-345' },
  { id: 6, category: 'nutrition', title: 'Farmer Nutrition', icon: '🥗', color: 'green',
    tips: ['Eat protein-rich food (dal, eggs, groundnuts) daily for muscle recovery', 'Include seasonal fruits and vegetables in daily diet', 'Do not skip breakfast — farm work requires high energy', 'Rehydrate with ORS or nimbu pani during heavy work days', 'Iron-rich foods (spinach, jaggery, sesame) prevent anaemia common among farmers'],
    emergency: 'Severe weakness or pallor — check haemoglobin at nearest PHC (free)' },
];

router.get('/', (req, res) => {
  res.json({ success: true, data: HEALTH_TIPS });
});

router.get('/tip-of-day', (req, res) => {
  const tip = HEALTH_TIPS[Math.floor(Math.random() * HEALTH_TIPS.length)];
  const randomTip = tip.tips[Math.floor(Math.random() * tip.tips.length)];
  res.json({ success: true, data: { category: tip.title, icon: tip.icon, tip: randomTip, color: tip.color } });
});

module.exports = router;
