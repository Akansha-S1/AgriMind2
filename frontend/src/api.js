const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export async function apiFetch(path, opts = {}) {
  try {
    const res = await fetch(`${BASE}${path}`, { headers: { 'Content-Type': 'application/json' }, ...opts });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    throw e;
  }
}

export const api = {
  mandi: (q = '') => apiFetch(`/mandi${q}`),
  mandiItem: (id) => apiFetch(`/mandi/${id}`),
  schemes: (q = '') => apiFetch(`/schemes${q}`),
  schemeItem: (id) => apiFetch(`/schemes/${id}`),
  weather: (q = '') => apiFetch(`/weather${q}`),
  news: (q = '') => apiFetch(`/news${q}`),
  health: () => apiFetch('/health'),
  healthTip: () => apiFetch('/health/tip-of-day'),
  factRandom: () => apiFetch('/facts/random'),
  diary: () => apiFetch('/diary'),
  diaryAdd: (data) => apiFetch('/diary', { method: 'POST', body: JSON.stringify(data) }),
  diaryDelete: (id) => apiFetch(`/diary/${id}`, { method: 'DELETE' }),
  community: () => apiFetch('/community'),
  communityAsk: (data) => apiFetch('/community', { method: 'POST', body: JSON.stringify(data) }),
  calendar: (crop) => apiFetch(`/calendar/${crop}`),
};
