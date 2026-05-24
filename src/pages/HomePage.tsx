import React, { useState, useMemo } from 'react';
import { Plus, LayoutDashboard, Settings, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DailyProgress } from '@/components/DailyProgress';
import { GlucoseChart } from '@/components/GlucoseChart';
import { MealCard } from '@/components/MealCard';
import { FoodLoggerSheet } from '@/components/FoodLoggerSheet';
import { MealSuggestions } from '@/components/MealSuggestions';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useFoodStore, getPersonalizedSuggestions } from '@/store/useFoodStore';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProfileModal } from '@/components/ProfileModal';
export function HomePage() {
  const [isLoggerOpen, setIsLoggerOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const meals = useFoodStore(s => s.meals);
  const dailyGoals = useFoodStore(s => s.dailyGoals);
  const profileName = useFoodStore(s => s.userProfile.name);
  const todaysMeals = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return meals.filter(m => m.date === todayStr);
  }, [meals]);
  const totalCarbs = useMemo(() => todaysMeals.reduce((acc, m) => acc + m.carbs, 0), [todaysMeals]);
  const totalGL = useMemo(() => todaysMeals.reduce((acc, m) => acc + m.glycemicLoad, 0), [todaysMeals]);
  const personalizedSuggestions = useMemo(() => 
    getPersonalizedSuggestions(totalCarbs, totalGL, dailyGoals.carbs, dailyGoals.glycemicLoad).slice(0, 2),
    [totalCarbs, totalGL, dailyGoals]
  );
  return (
    <AppLayout container className="bg-paper">
      <div className="space-y-10 animate-fade-in">
        <header className="flex justify-between items-center">
          <div className="cursor-pointer group" onClick={() => setIsProfileOpen(true)}>
            <div className="flex items-center gap-3 mb-1">
              <LayoutDashboard className="w-6 h-6 text-saffron" />
              <h1 className="text-4xl md:text-5xl font-bold text-saffron group-hover:underline decoration-dashed">
                Namaste, {profileName.split(' ')[0]}
              </h1>
            </div>
            <p className="text-muted-foreground italic">Your empathetic diabetes diet guide</p>
          </div>
          <div className="flex gap-3">
            <ThemeToggle className="relative top-0 right-0" />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsProfileOpen(true)}
              className="sketchy-border rounded-full w-10 h-10 bg-white"
            >
              <Settings className="w-5 h-5 text-teal" />
            </Button>
          </div>
        </header>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="sketchy-border bg-white p-6 flex flex-col items-center justify-center space-y-4">
            <h3 className="text-xl font-bold font-display">Today's Load</h3>
            <div className="flex gap-12">
              <DailyProgress label="Carbs" value={totalCarbs} max={dailyGoals.carbs} color="#E76F51" unit="g" />
              <DailyProgress label="Glycemic Load" value={totalGL} max={dailyGoals.glycemicLoad} color="#2A9D8F" unit="GL" />
            </div>
          </div>
          <div className="sketchy-border bg-white p-6">
            <h3 className="text-xl font-bold font-display mb-4">Glucose Impact (Est.)</h3>
            <div className="h-48 w-full">
              <GlucoseChart meals={todaysMeals} />
            </div>
          </div>
        </section>
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-display border-b-4 border-dashed border-warmSand/30 pb-1">Today's Meals</h2>
            <Button
              onClick={() => setIsLoggerOpen(true)}
              className="bg-saffron hover:bg-saffron/90 text-white sketchy-border h-12 px-6 font-bold"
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
              className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-muted-foreground/30 rounded-xl hover:border-saffron/50 hover:bg-saffron/5 transition-all group min-h-[220px] bg-white/50"
            >
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-muted-foreground/40 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:border-saffron transition-all">
                <Plus className="h-6 w-6 text-muted-foreground/50 group-hover:text-saffron" />
              </div>
              <span className="text-muted-foreground font-bold group-hover:text-saffron">Add another meal</span>
            </button>
          </div>
        </section>
        <section className="space-y-6 pt-4">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold font-display text-teal">Thinking about your next meal?</h2>
              <p className="text-sm text-muted-foreground">Quick suggestions based on your progress</p>
            </div>
            <Link to="/suggestions" className="text-teal font-bold flex items-center gap-1 hover:underline text-sm">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <MealSuggestions suggestions={personalizedSuggestions} title="" />
        </section>
        <footer className="pt-12 text-center text-xs text-muted-foreground">
          <div className="max-w-2xl mx-auto space-y-2">
            <p className="font-medium">
              SugarSaathi provides nutritional estimates for subcontinent diets. This is not medical advice.
            </p>
            <p className="opacity-70">
              AI usage limits apply across all user apps to ensure fair access.
            </p>
          </div>
        </footer>
      </div>
      <FoodLoggerSheet open={isLoggerOpen} onOpenChange={setIsLoggerOpen} />
      <ProfileModal open={isProfileOpen} onOpenChange={setIsProfileOpen} />
    </AppLayout>
  );
}