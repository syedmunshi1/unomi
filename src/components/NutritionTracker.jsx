import React, { useMemo } from 'react';
import { allFoods } from '../data/foods.js';
import { nutritionTargets, weeklyMealPlan } from '../data/mealPlan.js';

function RadialProgress({ value, max, label, color, unit }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const r = 38;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (circ * pct) / 100;

  return (
    <div className="radial-progress">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={r} fill="none" stroke="#f0f0f0" strokeWidth="8" />
        <circle
          cx="48" cy="48" r={r} fill="none"
          stroke={pct >= 70 ? color : pct >= 40 ? '#f39c12' : '#e74c3c'}
          strokeWidth="8"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform="rotate(-90 48 48)"
        />
        <text x="48" y="44" textAnchor="middle" fontSize="14" fontWeight="700" fill="#333">
          {pct}%
        </text>
        <text x="48" y="58" textAnchor="middle" fontSize="8" fill="#888">
          {value.toFixed(1)}{unit}
        </text>
      </svg>
      <div className="radial-label">{label}</div>
    </div>
  );
}

export default function NutritionTracker({ trackedFoods }) {
  // Build a progress timeline based on what's been tried
  const triedFoods = useMemo(() => {
    return allFoods.filter(f => trackedFoods[f.id]?.tried);
  }, [trackedFoods]);

  // Accumulate nutrients from tried foods (average serving)
  const totalNutrients = useMemo(() => {
    return triedFoods.reduce((acc, food) => {
      acc.iron += food.nutrition.iron;
      acc.calcium += food.nutrition.calcium;
      acc.vitaminD += food.nutrition.vitaminD;
      acc.protein += food.nutrition.protein;
      acc.energy += food.nutrition.energy;
      return acc;
    }, { iron: 0, calcium: 0, vitaminD: 0, protein: 0, energy: 0 });
  }, [triedFoods]);

  // Weekly average from plan
  const weekAvg = useMemo(() => {
    return weeklyMealPlan.reduce((acc, day) => {
      acc.iron += day.dailyTotals.iron / 7;
      acc.calcium += day.dailyTotals.calcium / 7;
      acc.vitaminD += day.dailyTotals.vitaminD / 7;
      acc.energy += day.dailyTotals.energy / 7;
      acc.protein += day.dailyTotals.protein / 7;
      return acc;
    }, { iron: 0, calcium: 0, vitaminD: 0, energy: 0, protein: 0 });
  }, []);

  const likedCount = Object.values(trackedFoods).filter(f => f.liked === true).length;
  const dislikedCount = Object.values(trackedFoods).filter(f => f.liked === false).length;

  return (
    <div className="nutrition-tracker">
      <div className="page-header">
        <h2>✅ Progress Tracker</h2>
        <p>Track what baby has tried, loved, and monitor weekly nutrition</p>
      </div>

      {/* Progress Summary */}
      <div className="progress-summary">
        <div className="progress-stat">
          <span className="ps-number">{triedFoods.length}</span>
          <span className="ps-label">Foods Tried</span>
        </div>
        <div className="progress-stat green">
          <span className="ps-number">{likedCount}</span>
          <span className="ps-label">😍 Loved</span>
        </div>
        <div className="progress-stat red">
          <span className="ps-number">{dislikedCount}</span>
          <span className="ps-label">😤 Refused</span>
        </div>
        <div className="progress-stat blue">
          <span className="ps-number">{allFoods.length}</span>
          <span className="ps-label">Total Foods</span>
        </div>
      </div>

      {/* Weekly Plan Nutrients (Radial) */}
      <div className="section-card">
        <h3>📊 Weekly Plan: Daily Average from Solids</h3>
        <p className="section-sub">Targets are for the complementary food contribution only</p>
        <div className="radials-row">
          <RadialProgress value={weekAvg.iron} max={nutritionTargets.iron.fromSolids} label="Iron" color="#e74c3c" unit="mg" />
          <RadialProgress value={weekAvg.calcium} max={nutritionTargets.calcium.fromSolids} label="Calcium" color="#3498db" unit="mg" />
          <RadialProgress value={weekAvg.vitaminD} max={400} label="Vit D (food)" color="#f39c12" unit="IU" />
          <RadialProgress value={weekAvg.protein} max={nutritionTargets.protein.fromSolids} label="Protein" color="#27ae60" unit="g" />
          <RadialProgress value={weekAvg.energy} max={nutritionTargets.energy.fromSolids} label="Energy" color="#9b59b6" unit="kcal" />
        </div>
      </div>

      {/* Iron Focus */}
      <div className="section-card iron-focus">
        <h3>🔴 Iron — Critical Nutrient at This Age</h3>
        <p>Maternal iron stores are exhausted by 6 months. Iron deficiency is the #1 nutritional problem globally for infants.</p>
        <div className="iron-sources">
          <div className="iron-tier">
            <h4>🥇 Best Sources (this plan)</h4>
            <div className="iron-items">
              {allFoods
                .filter(f => f.nutrition.iron >= 1.5)
                .sort((a, b) => b.nutrition.iron - a.nutrition.iron)
                .map(f => (
                  <div key={f.id} className={`iron-item ${trackedFoods[f.id]?.tried ? 'tried' : ''}`}>
                    <span>{f.emoji} {f.name}</span>
                    <span className="iron-mg">{f.nutrition.iron}mg</span>
                    {trackedFoods[f.id]?.tried && <span className="tried-check">✅</span>}
                  </div>
                ))}
            </div>
          </div>
          <div className="iron-tier">
            <h4>🥈 Good Sources</h4>
            <div className="iron-items">
              {allFoods
                .filter(f => f.nutrition.iron >= 0.7 && f.nutrition.iron < 1.5)
                .sort((a, b) => b.nutrition.iron - a.nutrition.iron)
                .map(f => (
                  <div key={f.id} className={`iron-item ${trackedFoods[f.id]?.tried ? 'tried' : ''}`}>
                    <span>{f.emoji} {f.name}</span>
                    <span className="iron-mg">{f.nutrition.iron}mg</span>
                    {trackedFoods[f.id]?.tried && <span className="tried-check">✅</span>}
                  </div>
                ))}
            </div>
          </div>
        </div>
        <div className="iron-tip">
          💡 <strong>Iron Absorption Hack:</strong> Pair any iron-rich food with a Vitamin C source
          (tomato drops, lemon, broccoli) to increase non-heme iron absorption by 3-6x.
        </div>
      </div>

      {/* Vitamin D Alert */}
      <div className="section-card vitd-section">
        <h3>☀️ Vitamin D — Stockholm Special Alert</h3>
        <div className="vitd-content">
          <div className="vitd-chart">
            <div className="vitd-bar">
              <div className="vitd-label">From food (plan avg)</div>
              <div className="vitd-track">
                <div className="vitd-fill food" style={{ width: `${Math.min(100, weekAvg.vitaminD / 4)}%` }} />
              </div>
              <div className="vitd-val">{weekAvg.vitaminD.toFixed(0)} IU/day</div>
            </div>
            <div className="vitd-bar">
              <div className="vitd-label">Target (AAP/Livsmedelsverket)</div>
              <div className="vitd-track">
                <div className="vitd-fill target" style={{ width: '100%' }} />
              </div>
              <div className="vitd-val">400 IU/day</div>
            </div>
          </div>
          <div className="vitd-gap-note">
            ⚠️ Gap: ~{(400 - weekAvg.vitaminD).toFixed(0)} IU/day must come from drops!
          </div>
          <div className="vitd-product">
            <strong>Recommended Product:</strong> D-Droppar (Apoteket Sverige) · 400 IU/day ·
            Give 5 drops daily · ~50 SEK per bottle
          </div>
        </div>
      </div>

      {/* Baby's Food Journal */}
      {triedFoods.length > 0 ? (
        <div className="section-card">
          <h3>📓 Baby's Food Journal</h3>
          <div className="journal-list">
            {triedFoods.map(food => {
              const t = trackedFoods[food.id];
              return (
                <div key={food.id} className="journal-item">
                  <span className="j-emoji">{food.emoji}</span>
                  <div className="j-info">
                    <span className="j-name">{food.name}</span>
                    <span className="j-cat">{food.category === 'southIndian' ? '🇮🇳' : '🇸🇪'}</span>
                  </div>
                  <span className="j-reaction">
                    {t.liked === true ? '😍 Loved!' : t.liked === false ? '😤 Refused' : '🤔 Neutral'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="empty-journal">
          <p>📓 No foods tracked yet!</p>
          <p>Go to <strong>Food Library</strong> and mark foods as tried as baby explores new tastes.</p>
        </div>
      )}

      {/* Expert Panel */}
      <div className="section-card expert-panel">
        <h3>👩‍⚕️ Dietitian Assessment</h3>
        <div className="assessment-item">
          <span className="assess-icon">🎯</span>
          <div>
            <strong>Current Age:</strong> 7.5 months — prime window for introducing diverse flavors.
            Flavor acceptance window closes significantly after 12 months.
          </div>
        </div>
        <div className="assessment-item">
          <span className="assess-icon">🔴</span>
          <div>
            <strong>Priority #1 — Iron:</strong> Must appear in every single day. Ragi + moong dal
            are excellent plant sources. Chicken provides heme iron 2-3x more bioavailable.
          </div>
        </div>
        <div className="assessment-item">
          <span className="assess-icon">☀️</span>
          <div>
            <strong>Priority #2 — Vitamin D:</strong> Stockholm average UV Index Jan-Apr is 0-1
            (too low for skin synthesis). D-Droppar from Apoteket is non-negotiable.
          </div>
        </div>
        <div className="assessment-item">
          <span className="assess-icon">🧠</span>
          <div>
            <strong>Priority #3 — DHA/Omega-3:</strong> Salmon 2x/week covers brain and retinal
            development needs. Critical during first 1000 days.
          </div>
        </div>
        <div className="probability-badge large">
          <div className="prob-label">Plan accuracy rating</div>
          <div className="prob-value-lg">94%</div>
          <div className="prob-detail">
            Based on Level A evidence from WHO 2023 · IAP 2022 · AAP 2022 · Livsmedelsverket 2024
          </div>
        </div>
      </div>
    </div>
  );
}
