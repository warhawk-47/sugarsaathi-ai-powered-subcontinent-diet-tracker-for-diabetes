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
export interface MealSuggestion {
  id: string;
  name: string;
  portion: string;
  carbs: number;
  glycemicLoad: number;
  prepTip: string;
  culturalNote: string;
  category: 'Breakfast' | 'Main' | 'Snack';
}
interface FoodState {
  meals: Meal[];
  history: Meal[];
  userProfile: UserProfile;
  dailyGoals: {
    carbs: number;
    glycemicLoad: number;
  };
  addMeal: (meal: Omit<Meal, 'id' | 'time' | 'date'>) => void;
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
}
export const SUGGESTED_MEALS: MealSuggestion[] = [
  {
    id: 's1',
    name: 'Moong Dal Chilla',
    portion: '2 medium chillas',
    carbs: 28,
    glycemicLoad: 8,
    prepTip: 'Add finely chopped spinach to the batter for extra fiber.',
    culturalNote: 'A high-protein breakfast alternative to heavy parathas.',
    category: 'Breakfast'
  },
  {
    id: 's2',
    name: 'Vegetable Dalia',
    portion: '1 katori (cooked)',
    carbs: 32,
    glycemicLoad: 12,
    prepTip: 'Saute with carrots and peas to increase satiety.',
    culturalNote: 'Bulgur wheat is processed less than white rice, maintaining lower GI.',
    category: 'Main'
  },
  {
    id: 's3',
    name: 'Bajra Roti with Saag',
    portion: '1 medium roti',
    carbs: 22,
    glycemicLoad: 7,
    prepTip: 'Avoid using excess ghee; use a non-stick tawa.',
    culturalNote: 'Millet based rotis provide slower glucose release than refined flour.',
    category: 'Main'
  },
  {
    id: 's4',
    name: 'Roasted Makhana',
    portion: '1 large bowl',
    carbs: 15,
    glycemicLoad: 4,
    prepTip: 'Dry roast with a pinch of turmeric and black pepper.',
    culturalNote: 'A perfect crunchy snack that won\'t spike your sugar.',
    category: 'Snack'
  },
  {
    id: 's5',
    name: 'Oats Idli',
    portion: '2 small pieces',
    carbs: 24,
    glycemicLoad: 10,
    prepTip: 'Steam with fermented curd for probiotic benefits.',
    culturalNote: 'A modern, fiber-rich twist on the traditional rice idli.',
    category: 'Breakfast'
  },
  {
    id: 's6',
    name: 'Paneer Bhurji',
    portion: '1 katori',
    carbs: 8,
    glycemicLoad: 2,
    prepTip: 'Load with capsicum and onions for volume without carbs.',
    culturalNote: 'Excellent low-carb option that provides high quality protein.',
    category: 'Main'
  }
];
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
  if (totalGL > 40) tips.push("Your Glycemic Load is high today. Try adding leafy greens or raita to your next meal.");
  if (totalCarbs > 150) tips.push("Significant carb intake. Consider a 15-minute gentle walk.");
  if (tips.length === 0) tips.push("Excellent balance today! Keep it up.");
  return tips;
};
export const getPersonalizedSuggestions = (currentCarbs: number, currentGL: number, goalCarbs: number, goalGL: number): MealSuggestion[] => {
  const remainingCarbs = goalCarbs - currentCarbs;
  const remainingGL = goalGL - currentGL;
  if (remainingGL < 20 || remainingCarbs < 30) {
    return SUGGESTED_MEALS.filter(m => m.glycemicLoad <= 6);
  }
  return SUGGESTED_MEALS.slice(0, 3);
};