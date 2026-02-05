// User types
export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  height: number; // cm
  weight: number; // kg
  gender: 'male' | 'female' | 'other';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
  goal: 'lose' | 'maintain' | 'gain';
}

// Onboarding types
export interface OnboardingData {
  bodyMetrics: {
    age: number;
    height: number;
    weight: number;
    gender: 'male' | 'female' | 'other';
  };
  lifestyle: {
    activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very-active';
    goal: 'lose' | 'maintain' | 'gain';
  };
  eatingPatterns: {
    mealFrequency: number;
    dietaryPreferences: string[];
    typicalMeals: string[];
  };
}

// Calorie tracking types
export interface DailyCalories {
  current: number;
  target: number;
  remaining: number;
  date: string;
}

// Projection types
export interface Projection {
  weight: number;
  bmi: number;
  healthScore: number;
}

export interface Projections {
  '1month': Projection;
  '3months': Projection;
  '6months': Projection;
  '12months': Projection;
}

// Insight types
export interface Insight {
  id: string;
  type: 'coaching' | 'suggestion' | 'warning' | 'achievement';
  title: string;
  message: string;
  date: string;
}

// Meal types
export interface Meal {
  id: string
  name: string
  calories: number
  protein?: number
  carbs?: number
  fat?: number
  timestamp: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
}

export interface DailyMealLog {
  date: string
  meals: Meal[]
  totalCalories: number
  targetCalories: number
}