import React, { useState, useEffect } from 'react';
import { api } from '../api';

export default function WeatherPage({ navigate }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.weather().then(r => { setWeather(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const w = weather;
  return (
    <>
      <div className="back-header">
        <button className="back-btn" onClick={() => navigate('home')}>
          <svg viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <span className="page-title">Weather</span>
      </div>
      {loading ? <div className="loading-wrap"><div className="loading-spinner" /></div> : (
        <div className="weather-full">
          <div className="weather-main-card">
            <div className="weather-main-icon">{w?.current?.icon || '⛅'}</div>
            <div className="weather-main-temp">{w?.current?.temp ?? 28}°C</div>
            <div className="weather-main-desc" style={{ textTransform: 'capitalize' }}>{w?.current?.description || 'Partly cloudy'}</div>
            <div className="weather-main-loc">📍 {w?.location || 'Nagpur, Maharashtra'}</div>
            <div className="weather-stats-row">
              {[['Humidity', `${w?.current?.humidity ?? 68}%`], ['Wind', `${w?.current?.wind_speed ?? 12} km/h`], ['UV Index', w?.current?.uv ?? 6], ['Feels like', `${w?.current?.feels_like ?? 31}°C`]].map(([l, v]) => (
                <div key={l} className="w-stat"><div className="w-stat-val">{v}</div><div className="w-stat-lbl">{l}</div></div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 10 }}>7-Day Forecast</div>
          <div className="forecast-list">
            {(w?.forecast || []).map((f, i) => (
              <div key={i} className="forecast-row">
                <div className="forecast-day">{f.day}</div>
                <div style={{ fontSize: 10, color: f.rain > 50 ? 'var(--blue)' : 'var(--text3)', marginRight: 10, fontWeight: 500 }}>{f.rain}% rain</div>
                <div className="forecast-icon">{f.icon}</div>
                <div className="forecast-temps">
                  <span style={{ fontWeight: 600 }}>{f.high}°</span>
                  <span className="forecast-low"> / {f.low}°</span>
                </div>
              </div>
            ))}
          </div>

          {w?.advisory && (
            <div className="advisory-card">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
              <div><div style={{ fontSize: 12, fontWeight: 700, color: 'var(--amber)', marginBottom: 4 }}>Farming Advisory</div><div className="advisory-text">{w.advisory}</div></div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
