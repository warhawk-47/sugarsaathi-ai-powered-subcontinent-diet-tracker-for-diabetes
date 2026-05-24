import React, { useState } from 'react';
import { Plus, Info } from 'lucide-react';
import { DailyProgress } from '@/components/DailyProgress';
import { GlucoseChart } from '@/components/GlucoseChart';
import { MealCard } from '@/components/MealCard';
import { FoodLoggerSheet } from '@/components/FoodLoggerSheet';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useFoodStore } from '@/store/useFoodStore';
export function HomePage() {
  const [isLoggerOpen, setIsLoggerOpen] = useState(false);
  // Zustand Zero-Tolerance Selectors
  const meals = useFoodStore(s => s.meals);
  const dailyGoals = useFoodStore(s => s.dailyGoals);
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysMeals = meals.filter(m => m.date === todayStr);
  const totalCarbs = todaysMeals.reduce((acc, m) => acc + m.carbs, 0);
  const totalGL = todaysMeals.reduce((acc, m) => acc + m.glycemicLoad, 0);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12 space-y-10">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-saffron">SugarSaathi</h1>
            <p className="text-muted-foreground italic">Your empathetic diabetes diet guide</p>
          </div>
          <div className="flex gap-2">
            <ThemeToggle className="relative top-0 right-0" />
            <Button variant="ghost" size="icon" className="sketchy-border rounded-full w-10 h-10">
              <Info className="w-5 h-5" />
            </Button>
          </div>
        </header>
        {/* Daily Summary Rings */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="sketchy-border bg-white p-6 flex flex-col items-center justify-center space-y-4">
            <h3 className="text-xl font-semibold">Today's Load</h3>
            <div className="flex gap-8">
              <DailyProgress label="Carbs" value={totalCarbs} max={dailyGoals.carbs} color="#E76F51" unit="g" />
              <DailyProgress label="Glycemic Load" value={totalGL} max={dailyGoals.glycemicLoad} color="#2A9D8F" unit="GL" />
            </div>
          </div>
          <div className="sketchy-border bg-white p-6">
            <h3 className="text-xl font-semibold mb-4">Glucose Trends (Est.)</h3>
            <div className="h-48 w-full">
              <GlucoseChart />
            </div>
          </div>
        </section>
        {/* Meal Timeline */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Today's Meals</h2>
            <Button
              onClick={() => setIsLoggerOpen(true)}
              className="bg-saffron hover:bg-saffron/90 text-white sketchy-border h-12 px-6"
            >
              <Plus className="mr-2 h-5 w-5" /> Log Meal
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {todaysMeals.map((meal) => (
              <MealCard key={meal.id} {...meal} />
            ))}
            <button
              onClick={() => setIsLoggerOpen(true)}
              className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-muted-foreground/30 rounded-xl hover:border-saffron/50 hover:bg-saffron/5 transition-colors group min-h-[220px]"
            >
              <Plus className="h-10 w-10 text-muted-foreground/50 group-hover:text-saffron mb-2" />
              <span className="text-muted-foreground font-medium group-hover:text-saffron">Add another meal</span>
            </button>
          </div>
        </section>
        <footer className="pt-12 text-center text-sm text-muted-foreground">
          <p className="max-w-2xl mx-auto">
            SugarSaathi provides nutritional estimates for subcontinent diets. This is not medical advice.
            AI usage limits apply across all user apps.
          </p>
        </footer>
      </div>
      <FoodLoggerSheet open={isLoggerOpen} onOpenChange={setIsLoggerOpen} />
    </div>
  );
}