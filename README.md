# 🌾 AgriMind — Full Stack Smart Farming App

An AI-powered agriculture app for India's 900M farmers. Offline-ready, voice-enabled, icon-first.

## ✨ What's New (Redesigned)

- 📰 **Live news ticker** — scrolling agriculture headlines at the top
- 💡 **Random fact popups** — agri facts appear every 60 seconds
- ❤️ **Farmer Health module** — 6 categories with safety tips, emergency numbers
- 📊 **Dynamic Mandi Prices** — real-time price fluctuation, 14-day trend charts
- 🛡️ **Govt Schemes** — full eligibility, documents, step-by-step apply guide
- 🌍 **Multi-language** — Hindi, English, Tamil, Telugu, Marathi
- 🖼️ **Images** — real farm photography throughout
- 🎤 **Voice navigation** — say "mandi", "weather", "scheme" to navigate

## 🚀 Quick Start

```bash
# 1. Install all dependencies
npm run install:all

# 2. Setup environment
cp backend/.env.example backend/.env

# 3. Run both servers
npm run dev
```

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health check**: http://localhost:5000/api/ping

## 📱 Features

| Feature | Description |
|---|---|
| 🏠 Home | Personalized dashboard with weather, news, prices |
| 📰 News Ticker | Live scrolling agriculture headlines |
| ⛅ Weather | 7-day forecast + farming advisory |
| 📊 Mandi | 12 crops, price charts, category filters |
| 🛡️ Schemes | 6 govt schemes with apply guide |
| 📒 Diary | Income/expense tracker with profit summary |
| 🤝 Community | Q&A forum for farmers |
| 📅 Calendar | Crop-wise seasonal schedule |
| ❤️ Health | Safety tips, nutrition, mental health |
| 💡 Fact Popups | Random agri facts every minute |

## 🔌 API Endpoints

```
GET /api/mandi              — All crop prices (dynamic)
GET /api/mandi/:id          — Single crop + 30-day history
GET /api/schemes            — All govt schemes
GET /api/schemes/:id        — Single scheme details
GET /api/weather            — Weather forecast
GET /api/news               — Agriculture news
GET /api/health             — Farmer health tips
GET /api/facts/random       — Random agri fact
GET /api/diary              — Farm diary entries
POST /api/diary             — Add transaction
DELETE /api/diary/:id       — Delete transaction
GET /api/community          — Community Q&A
POST /api/community         — Post a question
GET /api/calendar/:crop     — Crop calendar
```

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router, Recharts |
| Backend | Node.js, Express |
| Styling | Pure CSS with CSS variables |
| Charts | Recharts (price trends) |
| Voice | Web Speech API |
| Images | Unsplash (free) |

## 📁 Project Structure

```
agrimind/
├── backend/
│   ├── routes/
│   │   ├── mandi.js        ← Dynamic crop prices
│   │   ├── schemes.js      ← Govt schemes
│   │   ├── weather.js      ← Weather + OpenWeatherMap
│   │   ├── news.js         ← Agriculture news
│   │   ├── healthtips.js   ← Farmer health
│   │   ├── facts.js        ← Random agri facts
│   │   ├── diary.js        ← Farm diary CRUD
│   │   ├── community.js    ← Q&A
│   │   └── calendar.js     ← Crop calendar
│   └── server.js
└── frontend/
    └── src/
        ├── pages/          ← All screen pages
        ├── components/     ← Topbar, BottomNav, FactPopup, NewsTicker
        ├── api.js          ← API helper
        └── index.css       ← Global styles
```

## 🌐 Optional: Real Weather Data

```env
OPENWEATHER_API_KEY=your_key_here  # Free at openweathermap.org
```
