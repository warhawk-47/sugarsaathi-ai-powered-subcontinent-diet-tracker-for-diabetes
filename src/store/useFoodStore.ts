import { create } from 'zustand';
export interface Meal {
  id: string;
  time: string;
  name: string;
  items: string[];
  carbs: number;
  glycemicLoad: number;
  type: 'veg' | 'non-veg';
  date: string; // ISO string YYYY-MM-DD
}
interface FoodState {
  meals: Meal[];
  dailyGoals: {
    carbs: number;
    glycemicLoad: number;
  };
  addMeal: (meal: Omit<Meal, 'id' | 'time' | 'date'>) => void;
}
export const useFoodStore = create<FoodState>((set) => ({
  meals: [
    { 
      id: '1', 
      time: '08:30 AM', 
      name: 'Standard Breakfast', 
      items: ['2 Whole Wheat Roti', 'Moong Dal', 'Tea (No Sugar)'], 
      carbs: 45, 
      glycemicLoad: 12,
      type: 'veg',
      date: new Date().toISOString().split('T')[0]
    },
    { 
      id: '2', 
      time: '01:15 PM', 
      name: 'Lunch Special', 
      items: ['1 Katori Brown Rice', 'Chicken Curry', 'Cucumber Raita'], 
      carbs: 55, 
      glycemicLoad: 18,
      type: 'non-veg',
      date: new Date().toISOString().split('T')[0]
    },
  ],
  dailyGoals: {
    carbs: 200,
    glycemicLoad: 100
  },
  addMeal: (mealData) => set((state) => ({
    meals: [
      ...state.meals,
      {
        ...mealData,
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toISOString().split('T')[0]
      }
    ]
  }))
}));