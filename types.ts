
export interface UserProfile {
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  height: number; // cm
  weight: number; // kg
  activityLevel: 'Sedentary' | 'Light' | 'Moderate' | 'Active' | 'Very Active';
  goal: string;
  dietType: string;
  allergies: string[];
  cuisinePreference: string;
}

export interface MacroNutrients {
  protein: number;
  carbs: number;
  fats: number;
}

export interface Meal {
  id: string;
  type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  name: string;
  description?: string;
  calories: number;
  macros: MacroNutrients;
  ingredients: string[];
  recipeInstructions: string[];
  prepTime: string;
}

export interface DailyPlan {
  day: number;
  dayName: string; // e.g., "Monday"
  totalCalories: number;
  meals: Meal[];
}

export interface WeeklyPlan {
  summary: string;
  averageCalories: number;
  days: DailyPlan[];
  shoppingList: string[];
}

export interface SavedPlan {
  id: string;
  user_id: string;
  created_at: string;
  plan_data: WeeklyPlan;
  name: string;
}
