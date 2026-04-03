const express = require('express');
const router = express.Router();

let questions = [
  { id: 1, author: 'Rajesh Shinde', initials: 'RS', location: 'Nagpur', text: 'My tomato leaves are turning yellow from the edges. What could be causing this?', replies: 12, helpful: 24, time: '2h ago', answer: 'Likely magnesium deficiency. Apply Epsom salt spray (20g/L water). Also check for spider mites under leaves.' },
  { id: 2, author: 'Priya Kulkarni', initials: 'PK', location: 'Pune', text: 'Best fertilizer schedule for rabi wheat in Vidarbha region?', replies: 8, helpful: 37, time: '5h ago', answer: null },
  { id: 3, author: 'Mahesh Jadhav', initials: 'MJ', location: 'Aurangabad', text: 'Good price to sell cotton right now or wait? Market looks uncertain.', replies: 21, helpful: 58, time: '1d ago', answer: 'Cotton prices are firm currently due to export demand. If you need liquidity, sell now. Otherwise wait 2-3 weeks for potential 5-8% rise.' },
  { id: 4, author: 'Sunita Borse', initials: 'SB', location: 'Latur', text: 'KCC loan application keeps getting rejected. What documents are actually needed?', replies: 15, helpful: 44, time: '2d ago', answer: null },
];
let qId = 5;

router.get('/', (req, res) => res.json({ success: true, data: questions }));
router.post('/', (req, res) => {
  const q = { id: qId++, author: req.body.author || 'Anonymous Farmer', initials: (req.body.author || 'AF').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(), location: req.body.location || 'India', text: req.body.text, replies: 0, helpful: 0, time: 'Just now', answer: null };
  questions.unshift(q);
  res.json({ success: true, data: q });
});

module.exports = router;
