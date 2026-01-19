// Mock data for development before backend is ready

export const mockUser = {
    id: '1',
    email: 'user@example.com',
    name: 'John Doe',
    age: 30,
    height: 175, // cm
    weight: 75, // kg
    gender: 'male',
    activityLevel: 'moderate',
    goal: 'maintain',
  };
  
  export const mockDailyCalories = {
    current: 1850,
    target: 2000,
    remaining: 150,
    date: new Date().toISOString(),
  };
  
  export const mockProjections = {
    '1month': {
      weight: 73.5,
      bmi: 24.0,
      healthScore: 72,
    },
    '3months': {
      weight: 70.0,
      bmi: 22.9,
      healthScore: 85,
    },
    '6months': {
      weight: 68.0,
      bmi: 22.2,
      healthScore: 92,
    },
    '12months': {
      weight: 65.0,
      bmi: 21.2,
      healthScore: 95,
    },
  };
  
  export const mockInsights = [
    {
      id: '1',
      type: 'coaching',
      title: 'Great progress this week!',
      message: 'You\'ve been consistent with your meal timing. Keep it up!',
      date: new Date().toISOString(),
    },
    {
      id: '2',
      type: 'suggestion',
      title: 'Consider adding more protein',
      message: 'Your protein intake is below your target. Try adding a protein source to your next meal.',
      date: new Date().toISOString(),
    },
  ];