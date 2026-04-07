// ─── Weekly Meal Plan Data ────────────────────────────────────────────────────
// Based on WHO complementary feeding guidelines, IAP schedule
// Age: 7-8 months | 2-3 meals/day | Breastmilk remains primary
// Portion: 2-4 tablespoons per meal, ~100-120ml consistency

export const MEAL_TIMES = {
  morning: { label: 'Morning', icon: '🌅', time: '8:00 - 9:00 AM', note: 'After morning breastfeed' },
  midday: { label: 'Midday', icon: '☀️', time: '12:00 - 1:00 PM', note: 'Main meal of day' },
  evening: { label: 'Evening', icon: '🌙', time: '5:00 - 6:00 PM', note: 'Light meal before bath' },
};

// Weekly plan: designed for nutritional variety and balance
// Key principles:
//   1. Iron-rich food EVERY day (depleted at 6m)
//   2. Pair iron with Vitamin C for max absorption
//   3. Healthy fat every day (brain development)
//   4. Introduce one new food every 3 days
//   5. Rotate South Indian + Western to expose to both cultures

export const weeklyMealPlan = [
  // ─── DAY 1 (Monday) ──────────────────────────────────────────────────────
  {
    day: 1,
    dayName: 'Monday',
    theme: 'Iron Start',
    themeColor: '#e74c3c',
    meals: {
      morning: {
        foodId: 'ragi_porridge',
        name: 'Ragi Porridge',
        emoji: '🌾',
        portion: '3 tbsp',
        notes: 'Iron + Calcium powerhouse. Thin with expressed breastmilk.',
        nutrients: { iron: 1.8, calcium: 144, vitaminD: 0, energy: 40, protein: 1.1 },
      },
      midday: {
        foodId: 'moong_dal_khichdi',
        name: 'Moong Dal Khichdi',
        emoji: '🍲',
        portion: '4 tbsp',
        notes: 'Add tiny drop of ghee. Complete protein + complex carbs.',
        nutrients: { iron: 0.9, calcium: 18, vitaminD: 0, energy: 55, protein: 2.1 },
      },
      evening: {
        foodId: 'banana_puree',
        name: 'Banana Puree',
        emoji: '🍌',
        portion: '2 tbsp',
        notes: 'Sweet end to the day. Easy to digest.',
        nutrients: { iron: 0.2, calcium: 5, vitaminD: 0, energy: 42, protein: 0.4 },
      },
    },
    dailyTotals: { iron: 2.9, calcium: 167, vitaminD: 0, energy: 137, protein: 3.6 },
    vitaminDNote: '⚠️ Give Vitamin D3 drops (400 IU) daily — critical in Stockholm!',
  },

  // ─── DAY 2 (Tuesday) ─────────────────────────────────────────────────────
  {
    day: 2,
    dayName: 'Tuesday',
    theme: 'Western Intro',
    themeColor: '#3498db',
    meals: {
      morning: {
        foodId: 'oat_porridge',
        name: 'Oat Porridge + Pear',
        emoji: '🥣',
        portion: '3 tbsp',
        notes: 'Iron-fortified Swedish baby oats (Semper). Mix in 1 tbsp pear puree.',
        nutrients: { iron: 1.3, calcium: 17, vitaminD: 0, energy: 83, protein: 1.7 },
      },
      midday: {
        foodId: 'carrot_puree',
        name: 'Carrot + Sweet Potato Puree',
        emoji: '🥕',
        portion: '4 tbsp',
        notes: 'Mix equal parts. Beta-carotene for immunity. Add 1/4 tsp ghee.',
        nutrients: { iron: 0.9, calcium: 35, vitaminD: 0, energy: 68, protein: 1.2 },
      },
      evening: {
        foodId: 'banana_ragi',
        name: 'Banana Ragi Porridge',
        emoji: '🌿',
        portion: '2 tbsp',
        notes: 'Comforting evening porridge. Can serve slightly warm.',
        nutrients: { iron: 1.9, calcium: 149, vitaminD: 0, energy: 75, protein: 1.4 },
      },
    },
    dailyTotals: { iron: 4.1, calcium: 201, vitaminD: 0, energy: 226, protein: 4.3 },
    vitaminDNote: '⚠️ Vitamin D3 drops (400 IU) today!',
  },

  // ─── DAY 3 (Wednesday) ───────────────────────────────────────────────────
  {
    day: 3,
    dayName: 'Wednesday',
    theme: 'Salmon Day 🐟',
    themeColor: '#e67e22',
    meals: {
      morning: {
        foodId: 'banana_ragi',
        name: 'Ragi Banana Porridge',
        emoji: '🌾',
        portion: '3 tbsp',
        notes: 'Start with familiar food before introducing salmon.',
        nutrients: { iron: 1.9, calcium: 149, vitaminD: 0, energy: 75, protein: 1.4 },
      },
      midday: {
        foodId: 'salmon_puree',
        name: 'Salmon + Sweet Potato',
        emoji: '🐟',
        portion: '3 tbsp total',
        notes: 'VITAMIN D BOOST! Natural Omega-3. Blend very smooth. First fish introduction.',
        nutrients: { iron: 0.8, calcium: 32, vitaminD: 360, energy: 105, protein: 5.3 },
      },
      evening: {
        foodId: 'pear_puree',
        name: 'Pear Puree',
        emoji: '🍐',
        portion: '2 tbsp',
        notes: 'Gentle evening snack. Soothing after new food day.',
        nutrients: { iron: 0.2, calcium: 9, vitaminD: 0, energy: 38, protein: 0.3 },
      },
    },
    dailyTotals: { iron: 2.9, calcium: 190, vitaminD: 360, energy: 218, protein: 7.0 },
    vitaminDNote: '✅ Salmon provides Vitamin D today! Still give drops if cloudy day.',
  },

  // ─── DAY 4 (Thursday) ────────────────────────────────────────────────────
  {
    day: 4,
    dayName: 'Thursday',
    theme: 'Iron + Vitamin C Duo',
    themeColor: '#27ae60',
    meals: {
      morning: {
        foodId: 'oat_porridge',
        name: 'Oat Porridge + Avocado',
        emoji: '🥣',
        portion: '3 tbsp',
        notes: 'Mix 1 tbsp mashed avocado into warm porridge. Healthy fats + iron.',
        nutrients: { iron: 1.3, calcium: 15, vitaminD: 0, energy: 120, protein: 2.2 },
      },
      midday: {
        foodId: 'spinach_dal',
        name: 'Spinach Moong Dal + Tomato drop',
        emoji: '🥬',
        portion: '4 tbsp',
        notes: 'Add 3-4 drops fresh tomato juice for Vitamin C → 3x iron absorption!',
        nutrients: { iron: 1.5, calcium: 35, vitaminD: 0, energy: 40, protein: 2.0 },
      },
      evening: {
        foodId: 'banana_puree',
        name: 'Banana + Yogurt',
        emoji: '🍌',
        portion: '3 tbsp',
        notes: 'Mix mashed banana with 1 tbsp plain full-fat yogurt (Arla Naturell).',
        nutrients: { iron: 0.3, calcium: 115, vitaminD: 0, energy: 87, protein: 3.9 },
      },
    },
    dailyTotals: { iron: 3.1, calcium: 165, vitaminD: 0, energy: 247, protein: 8.1 },
    vitaminDNote: '⚠️ Vitamin D3 drops (400 IU) today!',
  },

  // ─── DAY 5 (Friday) ──────────────────────────────────────────────────────
  {
    day: 5,
    dayName: 'Friday',
    theme: 'Protein Power',
    themeColor: '#9b59b6',
    meals: {
      morning: {
        foodId: 'ragi_porridge',
        name: 'Ragi Porridge',
        emoji: '🌾',
        portion: '3 tbsp',
        notes: 'Consistent iron delivery. Most important single food!',
        nutrients: { iron: 1.8, calcium: 144, vitaminD: 0, energy: 40, protein: 1.1 },
      },
      midday: {
        foodId: 'chicken_puree',
        name: 'Chicken + Carrot Puree',
        emoji: '🍗',
        portion: '3 tbsp',
        notes: 'Blend very smooth. Heme iron — best absorbed. Introduce 3 days after salmon.',
        nutrients: { iron: 0.9, calcium: 23, vitaminD: 0, energy: 63, protein: 5.9 },
      },
      evening: {
        foodId: 'butternut_squash',
        name: 'Butternut Squash Puree',
        emoji: '🎃',
        portion: '3 tbsp',
        notes: 'Smooth, sweet, naturally filling. Can batch cook and freeze.',
        nutrients: { iron: 0.7, calcium: 21, vitaminD: 0, energy: 35, protein: 0.7 },
      },
    },
    dailyTotals: { iron: 3.4, calcium: 188, vitaminD: 0, energy: 138, protein: 7.7 },
    vitaminDNote: '⚠️ Vitamin D3 drops (400 IU) today!',
  },

  // ─── DAY 6 (Saturday) ────────────────────────────────────────────────────
  {
    day: 6,
    dayName: 'Saturday',
    theme: 'Fusion Saturday',
    themeColor: '#e74c3c',
    meals: {
      morning: {
        foodId: 'soft_idli',
        name: 'Soft Idli + Sambar water',
        emoji: '🫓',
        portion: '1 small idli',
        notes: 'Mash well with a few drops of plain sambar (no salt/spice). Probiotic!',
        nutrients: { iron: 0.6, calcium: 15, vitaminD: 0, energy: 48, protein: 1.9 },
      },
      midday: {
        foodId: 'egg_yolk',
        name: 'Egg Yolk + Avocado',
        emoji: '🥚',
        portion: '1 yolk + 2 tbsp avocado',
        notes: 'Hard-boil egg. Mash yolk with avocado. Choline + DHA for brain!',
        nutrients: { iron: 1.4, calcium: 29, vitaminD: 44, energy: 135, protein: 3.7 },
      },
      evening: {
        foodId: 'oat_porridge',
        name: 'Oat + Pear Porridge',
        emoji: '🥣',
        portion: '3 tbsp',
        notes: 'Cozy Swedish evening gröt. Mix in 1 tbsp pear puree.',
        nutrients: { iron: 1.3, calcium: 21, vitaminD: 0, energy: 83, protein: 1.7 },
      },
    },
    dailyTotals: { iron: 3.3, calcium: 65, vitaminD: 44, energy: 266, protein: 7.3 },
    vitaminDNote: '⚠️ Vitamin D3 drops (400 IU) today! (Egg yolk adds a little)',
  },

  // ─── DAY 7 (Sunday) ──────────────────────────────────────────────────────
  {
    day: 7,
    dayName: 'Sunday',
    theme: 'Review & Reset',
    themeColor: '#f39c12',
    meals: {
      morning: {
        foodId: 'banana_ragi',
        name: 'Banana Ragi Porridge',
        emoji: '🌿',
        portion: '3 tbsp',
        notes: 'Baby\'s favorite combo. Reward the week of trying new foods!',
        nutrients: { iron: 1.9, calcium: 149, vitaminD: 0, energy: 75, protein: 1.4 },
      },
      midday: {
        foodId: 'moong_dal_khichdi',
        name: 'Khichdi + Spinach',
        emoji: '🍲',
        portion: '4 tbsp',
        notes: 'Classic Indian comfort food. Add 1 tbsp pureed spinach for iron boost.',
        nutrients: { iron: 2.0, calcium: 40, vitaminD: 0, energy: 65, protein: 2.8 },
      },
      evening: {
        foodId: 'yogurt',
        name: 'Yogurt + Banana',
        emoji: '🥛',
        portion: '3 tbsp',
        notes: 'Probiotic end to the week. Use full-fat plain yogurt only.',
        nutrients: { iron: 0.3, calcium: 115, vitaminD: 0, energy: 87, protein: 3.9 },
      },
    },
    dailyTotals: { iron: 4.2, calcium: 304, vitaminD: 0, energy: 227, protein: 8.1 },
    vitaminDNote: '⚠️ Vitamin D3 drops (400 IU) today!',
  },
];

// ─── NUTRITION TARGETS (7-8 months) ──────────────────────────────────────────
// Note: Breastmilk provides ~50-60% of nutritional needs
// Complementary foods need to fill the gap
export const nutritionTargets = {
  iron: { daily: 11, fromSolids: 7, unit: 'mg', critical: true, source: 'WHO/IAP' },
  calcium: { daily: 270, fromSolids: 100, unit: 'mg', critical: false, source: 'IAP' },
  vitaminD: { daily: 400, fromSolids: 0, unit: 'IU', critical: true, source: 'AAP/Livsmedelsverket', note: 'Must supplement in Stockholm' },
  zinc: { daily: 3, fromSolids: 2, unit: 'mg', critical: false, source: 'WHO' },
  protein: { daily: 11, fromSolids: 5, unit: 'g', critical: false, source: 'IAP' },
  energy: { daily: 700, fromSolids: 200, unit: 'kcal', critical: false, source: 'WHO' },
};

// ─── SHOPPING LIST (Stockholm) ────────────────────────────────────────────────
export const shoppingList = {
  produce: [
    'Carrots (ekologisk)', 'Sweet potatoes', 'Butternut squash (ICA)',
    'Ripe bananas', 'Pears (Konferens)', 'Apples (Aroma)',
    'Spinach (fresh or frozen)', 'Broccoli', 'Avocados (ripe)',
    'Parsnips (palsternacka)', 'Fresh tomatoes',
  ],
  grains: [
    'Ragi flour (Indian grocery: Spice Market, Frukt & Grönt)',
    'Semper baby oats (iron-fortified)',
    'Organic basmati rice',
    'Split moong dal (yellow)',
  ],
  protein: [
    'Norwegian salmon fillet (fresh from ICA/Coop)',
    'Free-range chicken breast (KRAV-märkt)',
    'Organic eggs',
  ],
  dairy: [
    'Arla Naturell plain yogurt (full-fat)',
  ],
  pantry: [
    'Pure ghee (Indian grocery or Hemköp)',
    'Vitamin D3 drops (D-Droppar — Apoteket)',
  ],
  indianGrocery: [
    'Try: Spice Market (Hötorget), Bollywood Bazaar (online), Asia Supermarket',
  ],
};

export default weeklyMealPlan;
