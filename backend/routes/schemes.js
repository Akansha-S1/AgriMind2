const express = require('express');
const router = express.Router();

const SCHEMES = [
  {
    id: 1, name: 'PM-KISAN', fullName: 'Pradhan Mantri Kisan Samman Nidhi',
    tag: 'Income Support', tagColor: 'green', emoji: '💰',
    benefit: '₹6,000/year', description: 'Direct income support of ₹6,000 per year in 3 instalments of ₹2,000 each to small and marginal farmers.',
    eligibility: ['Land holding up to 2 hectares', 'Valid Aadhaar card', 'Active bank account', 'Not a government employee'],
    documents: ['Aadhaar card', 'Land records (Khasra/Khatauni)', 'Bank passbook', 'Mobile number'],
    applyUrl: 'https://pmkisan.gov.in', deadline: 'Ongoing', status: 'active',
    beneficiaries: '11.8 crore farmers', budget: '₹68,000 crore',
    steps: ['Register on pmkisan.gov.in', 'Enter Aadhaar and land details', 'Verify via OTP', 'Wait for verification (7-15 days)'],
    category: 'income', states: 'All India'
  },
  {
    id: 2, name: 'PMFBY', fullName: 'Pradhan Mantri Fasal Bima Yojana',
    tag: 'Crop Insurance', tagColor: 'blue', emoji: '🛡️',
    benefit: '2% premium for Kharif', description: 'Comprehensive crop insurance against natural calamities, pests and diseases at very low premium rates.',
    eligibility: ['All farmers growing notified crops', 'Both loanee and non-loanee farmers', 'Sharecroppers also eligible'],
    documents: ['Aadhaar card', 'Land records', 'Bank account', 'Sowing certificate'],
    applyUrl: 'https://pmfby.gov.in', deadline: 'Before sowing season', status: 'active',
    beneficiaries: '5.5 crore farmers', budget: '₹15,500 crore',
    steps: ['Visit nearest bank or CSC', 'Fill PMFBY application form', 'Submit documents', 'Pay premium amount'],
    category: 'insurance', states: 'All India'
  },
  {
    id: 3, name: 'KCC', fullName: 'Kisan Credit Card',
    tag: 'Crop Loan', tagColor: 'amber', emoji: '💳',
    benefit: 'Up to ₹3 lakh @ 4%', description: 'Short-term credit for crop cultivation, post-harvest expenses, farm maintenance, and allied activities at subsidised rates.',
    eligibility: ['All farmers, tenant farmers, sharecroppers', 'SHG/JLG members', 'Fishermen and animal husbandry farmers'],
    documents: ['Identity proof', 'Address proof', 'Land ownership/lease documents', 'Passport-size photos'],
    applyUrl: '#', deadline: 'Anytime', status: 'active',
    beneficiaries: '7.4 crore farmers', budget: 'Credit guarantee',
    steps: ['Visit nearest bank branch', 'Submit KCC application', 'Land verification by bank', 'Card issued within 15 days'],
    category: 'credit', states: 'All India'
  },
  {
    id: 4, name: 'Soil Health Card', fullName: 'Soil Health Card Scheme',
    tag: 'Free Testing', tagColor: 'teal', emoji: '🧪',
    benefit: 'Free soil analysis', description: 'Free soil testing every 2 years with personalised fertiliser recommendations to improve soil health and reduce costs.',
    eligibility: ['All farmers', 'No land limit', 'Free of cost'],
    documents: ['Aadhaar card', 'Land record (optional)'],
    applyUrl: 'https://soilhealth.dac.gov.in', deadline: 'Ongoing', status: 'active',
    beneficiaries: '22 crore cards issued', budget: '₹568 crore',
    steps: ['Visit nearest KVK or Soil Testing Lab', 'Submit soil sample (500g)', 'Receive card in 15-30 days', 'Follow fertiliser recommendations'],
    category: 'soil', states: 'All India'
  },
  {
    id: 5, name: 'eNAM', fullName: 'National Agriculture Market',
    tag: 'Market Access', tagColor: 'purple', emoji: '🏪',
    benefit: 'Better price realisation', description: 'Online trading portal for agricultural commodities enabling farmers to sell directly to buyers across India for better prices.',
    eligibility: ['All farmers', 'Must have Aadhaar and bank account'],
    documents: ['Aadhaar card', 'Bank account details', 'Mobile number'],
    applyUrl: 'https://enam.gov.in', deadline: 'Anytime', status: 'active',
    beneficiaries: '1.76 crore farmers', budget: 'Platform subsidy',
    steps: ['Register on eNAM portal or app', 'Get verified by local mandi', 'Upload produce details', 'Receive payment digitally'],
    category: 'market', states: 'All India'
  },
  {
    id: 6, name: 'PKVY', fullName: 'Paramparagat Krishi Vikas Yojana',
    tag: 'Organic Farming', tagColor: 'green', emoji: '🌿',
    benefit: '₹50,000/hectare over 3 yrs', description: 'Support for organic farming adoption including certification, marketing and financial assistance to farmer clusters.',
    eligibility: ['Farmers willing to adopt organic farming', 'Cluster of 50 farmers with 50 acres', 'No chemical use for 3 years'],
    documents: ['Aadhaar card', 'Land records', 'Group formation certificate'],
    applyUrl: '#', deadline: 'Seasonal', status: 'active',
    beneficiaries: '6.8 lakh hectares', budget: '₹2,000 crore',
    steps: ['Form farmer cluster of 50+', 'Contact local agriculture department', 'Get cluster certified', 'Receive financial assistance'],
    category: 'organic', states: 'All India'
  },
];

router.get('/', (req, res) => {
  const { category, state, search } = req.query;
  let schemes = [...SCHEMES];
  if (category) schemes = schemes.filter(s => s.category === category);
  if (search) schemes = schemes.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.fullName.toLowerCase().includes(search.toLowerCase()));
  res.json({ success: true, count: schemes.length, data: schemes });
});

router.get('/:id', (req, res) => {
  const scheme = SCHEMES.find(s => s.id === parseInt(req.params.id));
  if (!scheme) return res.status(404).json({ error: 'Scheme not found' });
  res.json({ success: true, data: scheme });
});

module.exports = router;
