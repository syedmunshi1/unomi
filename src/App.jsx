import React, { useState, useCallback } from 'react';
import Dashboard from './components/Dashboard.jsx';
import WeeklyPlan from './components/WeeklyPlan.jsx';
import FoodLibrary from './components/FoodLibrary.jsx';
import NutritionTracker from './components/NutritionTracker.jsx';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Home', icon: '🏠' },
  { key: 'plan', label: 'Week Plan', icon: '📅' },
  { key: 'library', label: 'Foods', icon: '🍽️' },
  { key: 'tracker', label: 'Tracker', icon: '✅' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [trackedFoods, setTrackedFoods] = useState({});

  const handleTrack = useCallback((foodId, field, value) => {
    setTrackedFoods(prev => ({
      ...prev,
      [foodId]: { ...prev[foodId], [field]: value },
    }));
  }, []);

  const navigate = useCallback((tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="app">
      {/* Top Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <span className="brand-icon">🌱</span>
            <div>
              <h1>Baby Nutrition</h1>
              <span className="brand-sub">Intelligent Feeding Planner</span>
            </div>
          </div>
          <div className="header-meta">
            <span className="age-chip">7.5 months</span>
            <span className="city-chip">🇸🇪 Stockholm</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {activeTab === 'dashboard' && (
          <Dashboard trackedFoods={trackedFoods} onNavigate={navigate} />
        )}
        {activeTab === 'plan' && <WeeklyPlan />}
        {activeTab === 'library' && (
          <FoodLibrary trackedFoods={trackedFoods} onTrack={handleTrack} />
        )}
        {activeTab === 'tracker' && (
          <NutritionTracker trackedFoods={trackedFoods} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.key}
            className={`nav-item ${activeTab === item.key ? 'active' : ''}`}
            onClick={() => navigate(item.key)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
