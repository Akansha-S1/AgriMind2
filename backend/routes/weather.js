const express = require('express');
const router = express.Router();
const axios = require('axios');

const MOCK_WEATHER = {
  current: { temp: 28, feels_like: 31, humidity: 68, wind_speed: 12, description: 'Partly cloudy', icon: '⛅', uv: 6 },
  forecast: [
    { day: 'Today', icon: '⛅', high: 32, low: 26, rain: 10, desc: 'Partly cloudy' },
    { day: 'Tomorrow', icon: '🌤', high: 31, low: 24, rain: 5, desc: 'Mostly sunny' },
    { day: 'Fri', icon: '🌧', high: 28, low: 22, rain: 80, desc: 'Rain expected' },
    { day: 'Sat', icon: '⛈', high: 25, low: 20, rain: 90, desc: 'Thunderstorm' },
    { day: 'Sun', icon: '🌤', high: 30, low: 23, rain: 15, desc: 'Clearing up' },
    { day: 'Mon', icon: '☀️', high: 33, low: 25, rain: 5, desc: 'Sunny' },
    { day: 'Tue', icon: '⛅', high: 31, low: 24, rain: 20, desc: 'Partly cloudy' },
  ],
  advisory: 'Rain expected Friday–Saturday. Complete harvesting or pesticide spraying by Thursday. Avoid irrigation this week to save costs.',
  location: 'Nagpur, Maharashtra',
};

router.get('/', async (req, res) => {
  const { lat, lon, city } = req.query;
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (apiKey && (lat || city)) {
    try {
      const params = lat ? `lat=${lat}&lon=${lon}` : `q=${city}`;
      const r = await axios.get(`https://api.openweathermap.org/data/2.5/weather?${params}&appid=${apiKey}&units=metric`);
      const d = r.data;
      return res.json({
        success: true, source: 'live',
        data: {
          current: {
            temp: Math.round(d.main.temp), feels_like: Math.round(d.main.feels_like),
            humidity: d.main.humidity, wind_speed: Math.round(d.wind.speed * 3.6),
            description: d.weather[0].description, icon: '⛅', uv: 5,
          },
          forecast: MOCK_WEATHER.forecast,
          advisory: MOCK_WEATHER.advisory,
          location: `${d.name}, ${d.sys.country}`,
        }
      });
    } catch (e) {}
  }
  res.json({ success: true, source: 'mock', data: MOCK_WEATHER });
});

module.exports = router;
