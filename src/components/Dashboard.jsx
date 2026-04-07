import React, { useMemo } from 'react';
import { BABY_BIRTH_DATE, NUTRIENTS } from '../data/foods.js';
import { weeklyMealPlan, nutritionTargets } from '../data/mealPlan.js';

function getAgeInfo(birthDate) {
  const now = new Date();
  const diffMs = now - birthDate;
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const months = Math.floor(totalDays / 30.44);
  const remainingDays = Math.floor(totalDays % 30.44);
  return { months, days: remainingDays, totalDays };
}

function NutrientBar({ label, value, target, unit, color, emoji }) {
  const pct = Math.min(100, Math.round((value / target) * 100));
  const status = pct >= 80 ? 'good' : pct >= 50 ? 'ok' : 'low';
  const statusColors = { good: '#27ae60', ok: '#f39c12', low: '#e74c3c' };

  return (
    <div className="nutrient-bar">
      <div className="nutrient-label">
        <span>{emoji} {label}</span>
        <span className="nutrient-value" style={{ color: statusColors[status] }}>
          {value.toFixed(1)}/{target}{unit}
        </span>
      </div>
      <div className="bar-track">
        <div
          className="bar-fill"
          style={{ width: `${pct}%`, backgroundColor: statusColors[status] }}
        />
      </div>
      <div className="bar-pct" style={{ color: statusColors[status] }}>{pct}%</div>
    </div>
  );
}

export default function Dashboard({ trackedFoods, onNavigate }) {
  const age = useMemo(() => getAgeInfo(BABY_BIRTH_DATE), []);

  // Today's plan (day of week, 1=Mon ... 7=Sun)
  const today = new Date();
  const dayOfWeek = today.getDay() === 0 ? 7 : today.getDay();
  const todayPlan = weeklyMealPlan.find(d => d.day === dayOfWeek) || weeklyMealPlan[0];

  // Weekly nutrition average
  const weekAvg = useMemo(() => {
    const totals = weeklyMealPlan.reduce((acc, day) => {
      acc.iron += day.dailyTotals.iron;
      acc.calcium += day.dailyTotals.calcium;
      acc.vitaminD += day.dailyTotals.vitaminD;
      acc.energy += day.dailyTotals.energy;
      acc.protein += day.dailyTotals.protein;
      return acc;
    }, { iron: 0, calcium: 0, vitaminD: 0, energy: 0, protein: 0 });
    return {
      iron: totals.iron / 7,
      calcium: totals.calcium / 7,
      vitaminD: totals.vitaminD / 7,
      energy: totals.energy / 7,
      protein: totals.protein / 7,
    };
  }, []);

  const feedingsLogged = Object.values(trackedFoods).filter(f => f.tried).length;

  return (
    <div className="dashboard">
      {/* Hero Card */}
      <div className="hero-card">
        <div className="hero-content">
          <div className="baby-avatar">👶</div>
          <div className="hero-info">
            <h2>Baby Girl</h2>
            <p className="hero-age">
              {age.months} months & {age.days} days old
            </p>
            <p className="hero-sub">Born Aug 21, 2025 · Stockholm, Sweden 🇸🇪</p>
          </div>
        </div>
        <div className="stage-badge">
          🌱 Active Complementary Feeding
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">2-3</span>
            <span className="stat-label">meals/day</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3-4</span>
            <span className="stat-label">tbsp/meal</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{feedingsLogged}</span>
            <span className="stat-label">foods tried</span>
          </div>
        </div>
      </div>

      {/* Vitamin D Alert */}
      <div className="alert-card alert-warning">
        <span className="alert-icon">☀️</span>
        <div>
          <strong>Stockholm Vitamin D Alert</strong>
          <p>Sweden has very low sunlight Oct–Apr. Give <strong>400 IU Vitamin D3 drops daily</strong>
          (D-Droppar from Apoteket). Confirmed by Livsmedelsverket & AAP.</p>
        </div>
      </div>

      {/* Today's Meals */}
      <div className="section-card">
        <div className="section-header">
          <h3>Today's Plan — {todayPlan.dayName}</h3>
          <span className="theme-badge" style={{ backgroundColor: todayPlan.themeColor + '22', color: todayPlan.themeColor }}>
            {todayPlan.theme}
          </span>
        </div>
        <div className="meals-grid">
          {Object.entries(todayPlan.meals).map(([time, meal]) => (
            <div key={time} className="meal-card">
              <div className="meal-time-header">
                <span className="meal-time-icon">
                  {time === 'morning' ? '🌅' : time === 'midday' ? '☀️' : '🌙'}
                </span>
                <span className="meal-time-label">
                  {time.charAt(0).toUpperCase() + time.slice(1)}
                </span>
              </div>
              <div className="meal-emoji">{meal.emoji}</div>
              <div className="meal-name">{meal.name}</div>
              <div className="meal-portion">{meal.portion}</div>
              <div className="meal-note">{meal.notes}</div>
              <div className="meal-iron">
                🔴 Iron: {meal.nutrients.iron}mg
              </div>
            </div>
          ))}
        </div>
        <div className="vitamin-d-note">{todayPlan.vitaminDNote}</div>
      </div>

      {/* Weekly Nutrition Average */}
      <div className="section-card">
        <h3>📊 Weekly Nutrition from Solids (Average)</h3>
        <p className="section-sub">Breastmilk covers an additional 50-60% of all nutrient needs</p>
        <div className="nutrients-list">
          <NutrientBar label="Iron" emoji="🔴" value={weekAvg.iron} target={nutritionTargets.iron.fromSolids} unit="mg" />
          <NutrientBar label="Calcium" emoji="🦷" value={weekAvg.calcium} target={nutritionTargets.calcium.fromSolids} unit="mg" />
          <NutrientBar label="Vitamin D (from food only)" emoji="☀️" value={weekAvg.vitaminD} target={400} unit="IU" />
          <NutrientBar label="Protein" emoji="💪" value={weekAvg.protein} target={nutritionTargets.protein.fromSolids} unit="g" />
          <NutrientBar label="Energy (solids)" emoji="⚡" value={weekAvg.energy} target={nutritionTargets.energy.fromSolids} unit="kcal" />
        </div>
        <div className="alert-card alert-info" style={{ marginTop: 16 }}>
          <span>ℹ️</span>
          <div>
            <strong>Note on Vitamin D:</strong> Stockholm receives insufficient sunlight for skin synthesis
            Oct–Apr. Supplement is non-negotiable. D-Droppar available at Apoteket for ~50 SEK.
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="action-btn primary" onClick={() => onNavigate('plan')}>
          📅 View Full Week Plan
        </button>
        <button className="action-btn secondary" onClick={() => onNavigate('library')}>
          🍽️ Food Library
        </button>
        <button className="action-btn secondary" onClick={() => onNavigate('tracker')}>
          ✅ Track Foods Tried
        </button>
      </div>

      {/* Guidelines Footer */}
      <div className="guidelines-row">
        {['WHO', 'IAP', 'UNICEF', 'NHS', 'AAP', 'Livsmedelsverket'].map(g => (
          <span key={g} className="guideline-badge">{g}</span>
        ))}
      </div>
    </div>
  );
}
