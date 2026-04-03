const express = require('express');
const router = express.Router();
const CALENDARS = {
  wheat: { crop: 'Wheat', season: 'Rabi', stages: [
    { month: 'Oct', dates: '15–31', stage: 'Land Preparation', desc: 'Deep ploughing, soil testing, apply basal fertilizer', status: 'done', icon: '🚜' },
    { month: 'Nov', dates: '1–15', stage: 'Sowing', desc: 'Seed treatment with fungicide, sow at 20cm row spacing', status: 'done', icon: '🌱' },
    { month: 'Dec', dates: '1–31', stage: 'First Irrigation', desc: 'CRI stage irrigation — 21 days after sowing', status: 'done', icon: '💧' },
    { month: 'Jan', dates: '1–31', stage: 'Top Dressing', desc: 'Nitrogen top-dressing, weed control with herbicide', status: 'done', icon: '🧪' },
    { month: 'Feb', dates: 'Now', stage: 'Grain Filling', desc: 'Foliar micronutrient spray, monitor for rust disease', status: 'current', icon: '🌾' },
    { month: 'Apr', dates: '1–15', stage: 'Harvest', desc: 'Expected yield: 42–45 qt/acre. Moisture below 12%', status: 'upcoming', icon: '🏆' },
  ]},
  rice: { crop: 'Rice', season: 'Kharif', stages: [
    { month: 'May', dates: '15–31', stage: 'Nursery Preparation', desc: 'Prepare nursery bed, treat seeds with fungicide', status: 'done', icon: '🌱' },
    { month: 'Jun', dates: '1–15', stage: 'Transplanting', desc: 'Transplant seedlings 25 days after sowing', status: 'done', icon: '🚜' },
    { month: 'Jul', dates: '1–31', stage: 'Tillering', desc: 'Apply nitrogen fertilizer, manage water level', status: 'done', icon: '💧' },
    { month: 'Aug', dates: '1–31', stage: 'Panicle Initiation', desc: 'Pest monitoring, apply potassium fertilizer', status: 'current', icon: '🌾' },
    { month: 'Oct', dates: '1–15', stage: 'Harvest', desc: 'Drain field 10 days before harvest', status: 'upcoming', icon: '🏆' },
  ]},
  soybean: { crop: 'Soybean', season: 'Kharif', stages: [
    { month: 'Jun', dates: '20–30', stage: 'Sowing', desc: 'Treat seeds with Rhizobium culture, sow after first good rain', status: 'done', icon: '🌱' },
    { month: 'Jul', dates: '1–31', stage: 'Vegetative Growth', desc: 'First weeding, monitor for stem fly', status: 'done', icon: '🌿' },
    { month: 'Aug', dates: '1–31', stage: 'Flowering', desc: 'Avoid pesticide spraying during flowering', status: 'done', icon: '🌸' },
    { month: 'Sep', dates: '1–30', stage: 'Pod Fill', desc: 'Apply micronutrients, monitor girdle beetle', status: 'current', icon: '🫘' },
    { month: 'Oct', dates: '10–25', stage: 'Harvest', desc: '95% leaf yellowing indicates harvest time', status: 'upcoming', icon: '🏆' },
  ]},
};
router.get('/', (req, res) => res.json({ success: true, crops: Object.keys(CALENDARS) }));
router.get('/:crop', (req, res) => {
  const cal = CALENDARS[req.params.crop.toLowerCase()];
  if (!cal) return res.status(404).json({ error: 'Crop not found' });
  res.json({ success: true, data: cal });
});
module.exports = router;
