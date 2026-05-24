import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { subDays, format } from 'date-fns';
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
export interface UserProfile {
  name: string;
  dailyCarbLimit: number;
  dailyGLLimit: number;
}
interface FoodState {
  meals: Meal[];
  history: Meal[]; // Past 7 days
  userProfile: UserProfile;
  dailyGoals: {
    carbs: number;
    glycemicLoad: number;
  };
  addMeal: (meal: Omit<Meal, 'id' | 'time' | 'date'>) => void;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
const generateMockHistory = (): Meal[] => {
  const history: Meal[] = [];
  for (let i = 1; i <= 7; i++) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
    history.push({
      id: `h-${i}-1`,
      time: '01:00 PM',
      name: 'Lunch',
      items: ['Roti', 'Dal'],
      carbs: Math.floor(Math.random() * 40) + 30,
      glycemicLoad: Math.floor(Math.random() * 10) + 10,
      type: 'veg',
      date
    });
    history.push({
      id: `h-${i}-2`,
      time: '08:00 PM',
      name: 'Dinner',
      items: ['Sabzi', 'Roti'],
      carbs: Math.floor(Math.random() * 30) + 20,
      glycemicLoad: Math.floor(Math.random() * 8) + 8,
      type: 'veg',
      date
    });
  }
  return history;
};
export const useFoodStore = create<FoodState>()(
  persist(
    (set) => ({
      meals: [
        {
          id: '1',
          time: '08:30 AM',
          name: 'Standard Breakfast',
          items: ['2 Whole Wheat Roti', 'Moong Dal', 'Tea (No Sugar)'],
          carbs: 45,
          glycemicLoad: 12,
          type: 'veg',
          date: format(new Date(), 'yyyy-MM-dd')
        },
      ],
      history: generateMockHistory(),
      userProfile: {
        name: 'Saathi User',
        dailyCarbLimit: 200,
        dailyGLLimit: 100
      },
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
            date: format(new Date(), 'yyyy-MM-dd')
          }
        ]
      })),
      setProfile: (userProfile) => set({ 
        userProfile, 
        dailyGoals: { carbs: userProfile.dailyCarbLimit, glycemicLoad: userProfile.dailyGLLimit } 
      }),
      updateProfile: (updates) => set((state) => {
        const newProfile = { ...state.userProfile, ...updates };
        return {
          userProfile: newProfile,
          dailyGoals: {
            carbs: newProfile.dailyCarbLimit,
            glycemicLoad: newProfile.dailyGLLimit
          }
        };
      })
    }),
    {
      name: 'sugar-saathi-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
export const getInsights = (meals: Meal[]) => {
  const totalCarbs = meals.reduce((acc, m) => acc + m.carbs, 0);
  const totalGL = meals.reduce((acc, m) => acc + m.glycemicLoad, 0);
  const tips = [];
  if (totalGL > 40) {
    tips.push("Your Glycemic Load is high today. Try adding more leafy greens or yogurt (raita) to your next meal to slow down glucose absorption.");
  }
  if (totalCarbs > 150) {
    tips.push("You've had a significant carb intake. Consider a 15-minute gentle walk to help your body manage the blood sugar spike.");
  }
  if (meals.some(m => m.items.join('').toLowerCase().includes('roti') && !m.items.join('').toLowerCase().includes('salad'))) {
    tips.push("Pro-tip: When having Roti, always pair it with a fresh salad (kuchumber) to increase fiber and lower the overall meal GI.");
  }
  if (tips.length === 0) {
    tips.push("Excellent balance today! Keep maintaining this portion control.");
  }
  return tips;
};