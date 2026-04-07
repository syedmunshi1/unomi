import React, { useState } from 'react';
import { southIndianFoods, westernFoods, foodsToAvoid } from '../data/foods.js';

const STARS = [1, 2, 3, 4, 5];
const RISK_LABELS = {
  very_low: { label: 'Very Low Risk', color: '#27ae60' },
  low: { label: 'Low Risk', color: '#2ecc71' },
  medium: { label: 'Moderate Risk', color: '#f39c12' },
  high: { label: 'Introduce carefully', color: '#e74c3c' },
};

function FoodCard({ food, trackedFoods, onTrack }) {
  const tracked = trackedFoods[food.id] || {};
  const risk = RISK_LABELS[food.allergenRisk] || RISK_LABELS.low;

  return (
    <div className={`food-card ${tracked.tried ? 'tried' : ''}`}>
      <div className="food-card-header">
        <span className="food-emoji">{food.emoji}</span>
        <div className="food-title">
          <h4>{food.name}</h4>
          {food.localName && <p className="food-local">{food.localName}</p>}
        </div>
        <div className="food-rating">
          {STARS.map(s => (
            <span key={s} className={s <= food.rating ? 'star filled' : 'star'}>★</span>
          ))}
        </div>
      </div>

      <div className="food-meta">
        <span className="age-badge">From {food.ageStart}m+</span>
        <span className="texture-badge">{food.texture.replace('_', ' ')}</span>
        <span className="risk-badge" style={{ color: risk.color, borderColor: risk.color + '44' }}>
          {risk.label}
        </span>
      </div>

      <div className="food-nutrients-row">
        <div className="fn-item">
          <span className="fn-icon">🔴</span>
          <span className="fn-val">{food.nutrition.iron}mg</span>
          <span className="fn-label">Iron</span>
        </div>
        <div className="fn-item">
          <span className="fn-icon">🦷</span>
          <span className="fn-val">{food.nutrition.calcium}mg</span>
          <span className="fn-label">Calcium</span>
        </div>
        {food.nutrition.vitaminD > 0 && (
          <div className="fn-item highlight-fn">
            <span className="fn-icon">☀️</span>
            <span className="fn-val">{food.nutrition.vitaminD}IU</span>
            <span className="fn-label">Vit D</span>
          </div>
        )}
        <div className="fn-item">
          <span className="fn-icon">⚡</span>
          <span className="fn-val">{food.nutrition.energy}kcal</span>
          <span className="fn-label">Energy</span>
        </div>
        <div className="fn-item">
          <span className="fn-icon">💪</span>
          <span className="fn-val">{food.nutrition.protein}g</span>
          <span className="fn-label">Protein</span>
        </div>
      </div>

      <div className="food-benefits">
        {food.benefits.map((b, i) => (
          <span key={i} className="benefit-tag">✓ {b}</span>
        ))}
      </div>

      <div className="food-prep">
        <strong>Preparation:</strong>
        <p>{food.preparation}</p>
      </div>

      {food.tip && (
        <div className="food-tip">
          💡 <em>{food.tip}</em>
        </div>
      )}

      {food.pairWith && food.pairWith.length > 0 && (
        <div className="food-pairs">
          <strong>Pairs well with:</strong>
          <div className="pair-tags">
            {food.pairWith.map((p, i) => <span key={i} className="pair-tag">{p}</span>)}
          </div>
        </div>
      )}

      <div className="food-source">Source: {food.source}</div>

      {/* Tracking Buttons */}
      <div className="food-track-row">
        <button
          className={`track-btn ${tracked.tried ? 'active' : ''}`}
          onClick={() => onTrack(food.id, 'tried', !tracked.tried)}
        >
          {tracked.tried ? '✅ Tried' : '+ Mark as Tried'}
        </button>
        {tracked.tried && (
          <>
            <button
              className={`react-btn ${tracked.liked === true ? 'liked' : ''}`}
              onClick={() => onTrack(food.id, 'liked', tracked.liked === true ? null : true)}
            >😍</button>
            <button
              className={`react-btn ${tracked.liked === false ? 'disliked' : ''}`}
              onClick={() => onTrack(food.id, 'liked', tracked.liked === false ? null : false)}
            >😤</button>
          </>
        )}
      </div>
    </div>
  );
}

export default function FoodLibrary({ trackedFoods, onTrack }) {
  const [filter, setFilter] = useState('all');
  const [showAvoid, setShowAvoid] = useState(false);

  const foods = filter === 'southIndian' ? southIndianFoods
    : filter === 'western' ? westernFoods
    : [...southIndianFoods, ...westernFoods];

  return (
    <div className="food-library">
      <div className="page-header">
        <h2>🍽️ Food Library</h2>
        <p>Age-appropriate foods for 6-9 months · Tap a food to see details & track</p>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {[
          { key: 'all', label: '🌍 All Foods', count: southIndianFoods.length + westernFoods.length },
          { key: 'southIndian', label: '🇮🇳 South Indian', count: southIndianFoods.length },
          { key: 'western', label: '🇸🇪 Western/Swedish', count: westernFoods.length },
        ].map(tab => (
          <button
            key={tab.key}
            className={`filter-tab ${filter === tab.key ? 'active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            {tab.label} <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="lib-stats">
        <span>✅ Tried: {Object.values(trackedFoods).filter(f => f.tried).length}</span>
        <span>😍 Loved: {Object.values(trackedFoods).filter(f => f.liked === true).length}</span>
        <span>📋 Total: {foods.length} foods</span>
      </div>

      {/* Food Grid */}
      <div className="foods-grid">
        {foods.map(food => (
          <FoodCard
            key={food.id}
            food={food}
            trackedFoods={trackedFoods}
            onTrack={onTrack}
          />
        ))}
      </div>

      {/* Foods to Avoid */}
      <button className="avoid-toggle" onClick={() => setShowAvoid(!showAvoid)}>
        🚫 {showAvoid ? 'Hide' : 'Show'} Foods to AVOID (7-9 months)
      </button>

      {showAvoid && (
        <div className="avoid-section">
          <h3>🚫 Foods to Avoid at This Age</h3>
          <div className="avoid-grid">
            {foodsToAvoid.map((item, i) => (
              <div key={i} className={`avoid-card severity-${item.severity}`}>
                <div className="avoid-header">
                  <span className="avoid-item">{item.item}</span>
                  <span className={`severity-tag ${item.severity}`}>
                    {item.severity === 'critical' ? '🔴 Critical' :
                     item.severity === 'high' ? '🟠 High' : '🟡 Medium'}
                  </span>
                </div>
                <p className="avoid-reason">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
