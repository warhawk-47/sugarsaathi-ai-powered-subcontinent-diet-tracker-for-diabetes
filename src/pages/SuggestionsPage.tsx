import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { MealSuggestions } from '@/components/MealSuggestions';
import { SUGGESTED_MEALS, useFoodStore, getPersonalizedSuggestions } from '@/store/useFoodStore';
import { Sparkles, Lightbulb } from 'lucide-react';
export default function SuggestionsPage() {
  const meals = useFoodStore(s => s.meals);
  const dailyGoals = useFoodStore(s => s.dailyGoals);
  const totalCarbs = meals.reduce((acc, m) => acc + m.carbs, 0);
  const totalGL = meals.reduce((acc, m) => acc + m.glycemicLoad, 0);
  const personalized = getPersonalizedSuggestions(
    totalCarbs,
    totalGL,
    dailyGoals.carbs,
    dailyGoals.glycemicLoad
  );
  const breakfastItems = SUGGESTED_MEALS.filter(m => m.category === 'Breakfast');
  const mainItems = SUGGESTED_MEALS.filter(m => m.category === 'Main');
  const snackItems = SUGGESTED_MEALS.filter(m => m.category === 'Snack');
  return (
    <AppLayout container className="bg-paper">
      <div className="space-y-12 animate-fade-in">
        <header className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-saffron/10 rounded-2xl flex items-center justify-center sketchy-border">
              <Sparkles className="w-6 h-6 text-saffron" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-saffron">Saathi's Menu</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Personalized meal ideas tailored to your subcontinent tastes and diabetes management goals.
          </p>
          <div className="flex gap-3 p-4 bg-teal/5 border-2 border-dashed border-teal/20 rounded-2xl">
            <Lightbulb className="w-6 h-6 text-teal shrink-0" />
            <p className="text-sm italic text-teal-800">
              "Portion control is your best friend. Even a healthy Bajra Roti should be measured to ensure your glucose stays steady!"
            </p>
          </div>
        </header>
        <section>
          <MealSuggestions suggestions={personalized} title="Tailored for You Right Now" />
        </section>
        <section className="space-y-12 pt-8 border-t-2 border-dashed border-muted">
          <MealSuggestions suggestions={breakfastItems} title="Subcontinent Breakfast Classics" />
          <MealSuggestions suggestions={mainItems} title="Balanced Main Meals" />
          <MealSuggestions suggestions={snackItems} title="Safe Snacking" />
        </section>
        <footer className="py-10 text-center">
          <p className="text-xs text-muted-foreground italic">
            All values are estimates. Always consult with your dietitian for precise clinical meal planning.
          </p>
        </footer>
      </div>
    </AppLayout>
  );
}