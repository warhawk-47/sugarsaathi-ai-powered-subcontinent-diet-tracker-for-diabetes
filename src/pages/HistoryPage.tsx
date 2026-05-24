import React, { useMemo } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useFoodStore } from '@/store/useFoodStore';
import { format, parseISO, isToday } from 'date-fns';
import { MealCard } from '@/components/MealCard';
import { CalendarIcon } from '@/components/icons/IllustrativeIcons';
import { History } from 'lucide-react';
export default function HistoryPage() {
  const meals = useFoodStore(s => s.meals);
  const history = useFoodStore(s => s.history);
  const groupedHistory = useMemo(() => {
    const allMeals = [...meals, ...history];
    const groups: Record<string, typeof allMeals> = {};
    allMeals.forEach(meal => {
      if (!groups[meal.date]) groups[meal.date] = [];
      groups[meal.date].push(meal);
    });
    return Object.entries(groups)
      .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
      .map(([date, items]) => ({
        date,
        items,
        totalCarbs: items.reduce((sum, i) => sum + i.carbs, 0),
        totalGL: items.reduce((sum, i) => sum + i.glycemicLoad, 0)
      }));
  }, [meals, history]);
  return (
    <AppLayout container className="bg-paper">
      <div className="space-y-10 animate-fade-in">
        <header className="flex items-center gap-4">
          <div className="w-12 h-12 bg-teal/10 rounded-2xl flex items-center justify-center sketchy-border">
            <History className="w-6 h-6 text-teal" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-teal">Meal History</h1>
            <p className="text-muted-foreground italic">Relive your nutritional journey</p>
          </div>
        </header>
        {groupedHistory.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="w-32 h-32 opacity-20">
              <CalendarIcon />
            </div>
            <p className="text-xl font-display text-muted-foreground">No history logged yet. Start by logging today's meals!</p>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedHistory.map((group) => (
              <div key={group.date} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-dashed border-muted pb-2 gap-2">
                  <div>
                    <h2 className="text-2xl font-bold font-display text-saffron">
                      {isToday(parseISO(group.date)) ? 'Today' : format(parseISO(group.date), 'EEEE, MMMM do')}
                    </h2>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                      {format(parseISO(group.date), 'yyyy')}
                    </p>
                  </div>
                  <div className="flex gap-4 text-sm font-bold">
                    <span className="text-saffron">Total Carbs: {group.totalCarbs}g</span>
                    <span className="text-teal">Avg GL: {Math.round(group.totalGL / group.items.length)}</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.items.map((meal) => (
                    <MealCard key={meal.id} {...meal} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}