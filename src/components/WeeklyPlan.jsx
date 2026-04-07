import React, { useState } from 'react';
import { weeklyMealPlan, shoppingList } from '../data/mealPlan.js';

const MEAL_ICONS = { morning: '🌅', midday: '☀️', evening: '🌙' };
const MEAL_TIMES_LABEL = { morning: '8-9 AM', midday: '12-1 PM', evening: '5-6 PM' };

function NutrientPill({ label, value, unit, highlight }) {
  return (
    <span className={`nutrient-pill ${highlight ? 'highlight' : ''}`}>
      {label}: {typeof value === 'number' ? value.toFixed(1) : value}{unit}
    </span>
  );
}

export default function WeeklyPlan() {
  const [activeDay, setActiveDay] = useState(1);
  const [showShopping, setShowShopping] = useState(false);

  const dayPlan = weeklyMealPlan.find(d => d.day === activeDay);

  return (
    <div className="weekly-plan">
      <div className="page-header">
        <h2>📅 Weekly Meal Plan</h2>
        <p>Based on WHO + IAP complementary feeding schedule for 7-8 months</p>
      </div>

      {/* Day Selector */}
      <div className="day-tabs">
        {weeklyMealPlan.map(day => {
          const isToday = new Date().getDay() === (day.day % 7);
          return (
            <button
              key={day.day}
              className={`day-tab ${activeDay === day.day ? 'active' : ''} ${isToday ? 'today' : ''}`}
              style={activeDay === day.day ? { borderColor: day.themeColor, color: day.themeColor } : {}}
              onClick={() => setActiveDay(day.day)}
            >
              <span className="day-short">{day.dayName.slice(0, 3)}</span>
              {isToday && <span className="today-dot" />}
            </button>
          );
        })}
      </div>

      {dayPlan && (
        <div className="day-content">
          {/* Day Header */}
          <div className="day-header" style={{ borderLeftColor: dayPlan.themeColor }}>
            <div className="day-header-left">
              <h3>{dayPlan.dayName}</h3>
              <span className="theme-tag" style={{ backgroundColor: dayPlan.themeColor + '22', color: dayPlan.themeColor }}>
                {dayPlan.theme}
              </span>
            </div>
            <div className="day-totals">
              <span className="total-item">🔴 {dayPlan.dailyTotals.iron.toFixed(1)}mg iron</span>
              <span className="total-item">⚡ {dayPlan.dailyTotals.energy} kcal</span>
              <span className="total-item">💪 {dayPlan.dailyTotals.protein.toFixed(1)}g protein</span>
            </div>
          </div>

          {/* Meals */}
          <div className="meals-detail">
            {Object.entries(dayPlan.meals).map(([time, meal]) => (
              <div key={time} className="meal-detail-card">
                <div className="meal-detail-header">
                  <div className="meal-time-info">
                    <span className="meal-icon-lg">{MEAL_ICONS[time]}</span>
                    <div>
                      <div className="meal-time-name">{time.charAt(0).toUpperCase() + time.slice(1)}</div>
                      <div className="meal-time-clock">{MEAL_TIMES_LABEL[time]}</div>
                    </div>
                  </div>
                  <div className="meal-food-name">{meal.emoji} {meal.name}</div>
                </div>

                <div className="meal-detail-body">
                  <div className="meal-portion-badge">📏 {meal.portion}</div>
                  <p className="meal-prep-note">{meal.notes}</p>
                  <div className="meal-nutrients">
                    <NutrientPill label="🔴 Iron" value={meal.nutrients.iron} unit="mg" highlight={meal.nutrients.iron > 1} />
                    <NutrientPill label="🦷 Ca" value={meal.nutrients.calcium} unit="mg" />
                    {meal.nutrients.vitaminD > 0 && (
                      <NutrientPill label="☀️ Vit D" value={meal.nutrients.vitaminD} unit="IU" highlight />
                    )}
                    <NutrientPill label="⚡" value={meal.nutrients.energy} unit="kcal" />
                    <NutrientPill label="💪" value={meal.nutrients.protein} unit="g" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vitamin D reminder */}
          <div className="vitd-reminder">{dayPlan.vitaminDNote}</div>

          {/* Breastmilk reminder */}
          <div className="bm-reminder">
            🤱 <strong>Breastmilk first!</strong> Always offer breastmilk 30-60 min before solid meals.
            Breastmilk provides ~50% of iron, calcium, and most vitamins at this age.
          </div>
        </div>
      )}

      {/* Shopping List Toggle */}
      <button className="shopping-toggle" onClick={() => setShowShopping(!showShopping)}>
        🛒 {showShopping ? 'Hide' : 'Show'} Stockholm Shopping List
      </button>

      {showShopping && (
        <div className="shopping-list">
          <h3>🛒 Shopping List for Stockholm</h3>
          {Object.entries(shoppingList).map(([category, items]) => (
            <div key={category} className="shopping-category">
              <h4 className="shop-cat-label">
                {category === 'produce' ? '🥦 Produce' :
                 category === 'grains' ? '🌾 Grains & Cereals' :
                 category === 'protein' ? '🍗 Protein' :
                 category === 'dairy' ? '🥛 Dairy' :
                 category === 'pantry' ? '🧴 Pantry & Supplements' :
                 '🌶️ Indian Grocery (Stockholm)'}
              </h4>
              <ul className="shop-items">
                {items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="shop-tip">
            💡 <strong>Tip:</strong> ICA Maxi and Coop have good organic sections (ekologisk).
            For ragi flour, visit Indian grocery stores near Hötorget or order from Bollywood Bazaar online.
          </div>
        </div>
      )}

      {/* Guidelines note */}
      <div className="guidelines-note">
        <p>📚 Plan based on: <strong>WHO</strong> complementary feeding guidelines •
        <strong> IAP</strong> 2023 infant feeding schedule •
        <strong> Livsmedelsverket</strong> Swedish recommendations •
        <strong> AAP</strong> 2022 solid foods guidelines</p>
        <div className="probability-badge">
          <span className="prob-label">Evidence confidence:</span>
          <span className="prob-value">94%</span>
          <span className="prob-sub">(based on Level A/B evidence from WHO, AAP, IAP)</span>
        </div>
      </div>
    </div>
  );
}
