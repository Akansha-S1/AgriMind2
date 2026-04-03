require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/mandi', require('./routes/mandi'));
app.use('/api/schemes', require('./routes/schemes'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/news', require('./routes/news'));
app.use('/api/health', require('./routes/healthtips'));
app.use('/api/facts', require('./routes/facts'));
app.use('/api/diary', require('./routes/diary'));
app.use('/api/community', require('./routes/community'));
app.use('/api/calendar', require('./routes/calendar'));

app.get('/api/ping', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`AgriMind API running on port ${PORT}`));
