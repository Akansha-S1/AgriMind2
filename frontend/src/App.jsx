import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import DiseasePage from './pages/DiseasePage';
import MandiPage from './pages/MandiPage';
import SchemesPage from './pages/SchemesPage';
import SchemeDetail from './pages/SchemeDetail';
import DiaryPage from './pages/DiaryPage';
import CommunityPage from './pages/CommunityPage';
import CalendarPage from './pages/CalendarPage';
import HealthPage from './pages/HealthPage';
import WeatherPage from './pages/WeatherPage';
import NewsPage from './pages/NewsPage';
import BottomNav from './components/BottomNav';
import FactPopup from './components/FactPopup';
import Topbar from './components/Topbar';

export default function App() {
  const [page, setPage] = useState('home');
  const [pageParam, setPageParam] = useState(null);
  const [navTab, setNavTab] = useState('home');
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 2400);
    return () => clearTimeout(t);
  }, []);

  const navigate = (p, param = null) => {
    setPage(p);
    setPageParam(param);
    if (['home','mandi','health','community','diary'].includes(p)) setNavTab(p);
    window.scrollTo(0, 0);
  };

  const NAV_PAGES = ['home','mandi','health','community','diary'];
  const showNav = NAV_PAGES.includes(page);
  const showTopbar = page === 'home';

  return (
    <div className="app">
      {showSplash && (
        <div className="splash">
          <div className="splash-logo">🌾</div>
          <div className="splash-title">AgriMind</div>
          <div className="splash-sub">Smart Farming for India</div>
        </div>
      )}

      {showTopbar && <Topbar navigate={navigate} />}

      <div className="scroll-area" style={{ paddingBottom: showNav ? 80 : 20 }}>
        {page === 'home' && <Home navigate={navigate} />}
        {page === 'disease' && <DiseasePage navigate={navigate} />}
        {page === 'mandi' && <MandiPage navigate={navigate} />}
        {page === 'schemes' && <SchemesPage navigate={navigate} />}
        {page === 'scheme-detail' && <SchemeDetail id={pageParam} navigate={navigate} />}
        {page === 'diary' && <DiaryPage navigate={navigate} />}
        {page === 'community' && <CommunityPage navigate={navigate} />}
        {page === 'calendar' && <CalendarPage navigate={navigate} />}
        {page === 'health' && <HealthPage navigate={navigate} />}
        {page === 'weather' && <WeatherPage navigate={navigate} />}
        {page === 'news' && <NewsPage navigate={navigate} />}
      </div>

      {showNav && <BottomNav active={navTab} navigate={navigate} />}
      <FactPopup />
    </div>
  );
}
