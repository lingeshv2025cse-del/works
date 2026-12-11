/**
 * Matches backend trackControllers.myTrackDate formatting:
 * userdate.getDate() + "/" + (userdate.getMonth() + 1) + "/" + userdate.getFullYear()
 */
export function formatBackendTrackDate(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

/**
 * Formats a date as YYYY-MM-DDT12:00:00 so `new Date(req.params.date)`
 * in Express always resolves to the exact calendar day across timezones.
 */
export function formatDateParamForBackend(dateInput = new Date()) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}T12:00:00`;
}

export function scaleFoodNutrients(food, quantity) {
  if (!food) {
    return {
      calories: 0,
      protein: 0,
      carbs: 0,
      fats: 0,
      fiber: 0,
      sugar: 0,
    };
  }
  const baseServing = Number(food.servingSize) || 100;
  const qty = Number(quantity) || 0;
  const factor = qty / baseServing;

  return {
    calories: Math.round((Number(food.calories) || 0) * factor),
    protein: Number(((Number(food.protein) || 0) * factor).toFixed(1)),
    carbs: Number(((Number(food.carbs) || 0) * factor).toFixed(1)),
    fats: Number(((Number(food.fats) || 0) * factor).toFixed(1)),
    fiber: Number(((Number(food.fiber) || 0) * factor).toFixed(1)),
    sugar: Number(((Number(food.sugar) || 0) * factor).toFixed(1)),
  };
}

export function sumTrackNutrients(tracks = []) {
  return tracks.reduce(
    (acc, item) => {
      const food = typeof item.foodId === "object" ? item.foodId : null;
      const scaled = scaleFoodNutrients(food, item.quantity);
      acc.calories += scaled.calories;
      acc.protein = Number((acc.protein + scaled.protein).toFixed(1));
      acc.carbs = Number((acc.carbs + scaled.carbs).toFixed(1));
      acc.fats = Number((acc.fats + scaled.fats).toFixed(1));
      acc.fiber = Number((acc.fiber + scaled.fiber).toFixed(1));
      acc.sugar = Number((acc.sugar + scaled.sugar).toFixed(1));
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0, fiber: 0, sugar: 0 }
  );
}

export function computeHealthMetrics({ age = 25, height = 170, weight = 68, activity = 1.45, goal = "maintain" }) {
  const hMeters = Number(height) / 100;
  const bmi = hMeters > 0 ? Number((Number(weight) / (hMeters * hMeters)).toFixed(1)) : 0;

  let bmiCategory = "Healthy";
  if (bmi < 18.5) bmiCategory = "Underweight";
  else if (bmi >= 25 && bmi < 30) bmiCategory = "Overweight";
  else if (bmi >= 30) bmiCategory = "Obese";

  // Mifflin-St Jeor balanced baseline
  const bmr = Math.round(10 * Number(weight) + 6.25 * Number(height) - 5 * Number(age) - 78);
  const tdee = Math.round(bmr * Number(activity));
  const goalOffset = goal === "lose" ? -400 : goal === "gain" ? 350 : 0;
  const targetCalories = Math.max(1200, tdee + goalOffset);

  return {
    bmi,
    bmiCategory,
    bmr,
    targetCalories,
    proteinTarget: Math.round((targetCalories * 0.25) / 4),
    carbsTarget: Math.round((targetCalories * 0.45) / 4),
    fatsTarget: Math.round((targetCalories * 0.3) / 9),
    fiberTarget: 30,
  };
}

export const SAMPLE_FOOD_CATALOG = [
  {
    _id: "sample-paneer-tikka",
    name: "Grilled Paneer Tikka Bowl",
    category: "Indian Dishes",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
    servingSize: 100,
    servingUnit: "g",
    calories: 215,
    protein: 14.5,
    carbs: 6.2,
    fats: 14.8,
    fiber: 1.4,
    sugar: 2.1,
    saturatedFat: 7.4,
    cholesterol: 38,
    sodium: 390,
    potassium: 210,
    vitaminC: 12,
    calcium: 260,
    iron: 1.1,
    foodType: "vegetarian",
    isSamplePreview: true,
  },
  {
    _id: "sample-masala-oats",
    name: "Spiced Rolled Oats & Seeds",
    category: "Grains",
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=800&q=80",
    servingSize: 100,
    servingUnit: "g",
    calories: 368,
    protein: 13.2,
    carbs: 62.4,
    fats: 7.1,
    fiber: 9.8,
    sugar: 1.5,
    saturatedFat: 1.3,
    cholesterol: 0,
    sodium: 185,
    potassium: 362,
    vitaminC: 2.5,
    calcium: 54,
    iron: 4.2,
    foodType: "vegetarian",
    isSamplePreview: true,
  },
  {
    _id: "sample-pomegranate-bowl",
    name: "Fresh Pomegranate & Kiwi Medley",
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80",
    servingSize: 100,
    servingUnit: "g",
    calories: 72,
    protein: 1.4,
    carbs: 16.8,
    fats: 0.8,
    fiber: 3.6,
    sugar: 11.4,
    saturatedFat: 0.1,
    cholesterol: 0,
    sodium: 3,
    potassium: 274,
    vitaminC: 54,
    calcium: 22,
    iron: 0.4,
    foodType: "vegetarian",
    isSamplePreview: true,
  },
  {
    _id: "sample-tandoori-chicken",
    name: "Herb Tandoori Chicken Breast",
    category: "Indian Dishes",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
    servingSize: 100,
    servingUnit: "g",
    calories: 174,
    protein: 26.8,
    carbs: 3.1,
    fats: 5.6,
    fiber: 0.6,
    sugar: 0.9,
    saturatedFat: 1.5,
    cholesterol: 78,
    sodium: 410,
    potassium: 315,
    vitaminC: 4.2,
    calcium: 24,
    iron: 1.3,
    foodType: "non-vegetarian",
    isSamplePreview: true,
  },
];
