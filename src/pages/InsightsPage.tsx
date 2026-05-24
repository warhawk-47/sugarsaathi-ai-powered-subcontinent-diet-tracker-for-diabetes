import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { WeeklyTrendChart } from '@/components/WeeklyTrendChart';
import { useFoodStore } from '@/store/useFoodStore';
import { getInsights } from '@/store/useFoodStore';
import { Sparkles, Lightbulb, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
export default function InsightsPage() {
  const history = useFoodStore(s => s.history);
  const todaysMeals = useFoodStore(s => s.meals);
  const profileName = useFoodStore(s => s.userProfile.name);
  const insights = getInsights(todaysMeals);
  return (
    <AppLayout container className="bg-paper">
      <div className="space-y-10 animate-fade-in">
        <header>
          <h1 className="text-4xl md:text-5xl font-bold text-teal mb-2">Weekly Insights</h1>
          <p className="text-muted-foreground italic">Empathetic analysis for {profileName}</p>
        </header>
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart Card */}
          <Card className="lg:col-span-2 sketchy-border bg-white shadow-none overflow-hidden">
            <CardHeader className="border-b-2 border-dashed border-muted pb-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-saffron" />
                <CardTitle>Carbohydrate & GL Trends</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="h-[300px] w-full">
                <WeeklyTrendChart history={history} />
              </div>
            </CardContent>
          </Card>
          {/* Quick Stats Sidebar */}
          <div className="space-y-6">
            <div className="sketchy-border bg-saffron/5 p-6 space-y-4">
              <h3 className="font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-saffron" />
                Saathi's Daily Tips
              </h3>
              <div className="space-y-4">
                {insights.map((tip, i) => (
                  <div key={i} className="flex gap-3 p-3 bg-white/80 rounded-lg border border-saffron/20 text-sm italic">
                    <Lightbulb className="w-4 h-4 text-warmSand shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="sketchy-border bg-teal/5 p-6">
              <h3 className="font-bold text-teal mb-2">Weekly Summary</h3>
              <p className="text-sm text-muted-foreground">
                Your average Glycemic Load this week was <span className="font-bold text-teal">14.5</span>, which is within your healthy target range.
              </p>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="sketchy-border bg-white shadow-none">
            <CardHeader>
              <CardTitle className="text-xl">Common Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {['Whole Wheat Roti', 'Dal', 'Brown Rice', 'Curd', 'Salad'].map(item => (
                  <span key={item} className="px-3 py-1 rounded-full bg-muted text-xs font-semibold text-muted-foreground border border-muted-foreground/20">
                    {item}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="sketchy-border bg-warmSand/5 shadow-none border-warmSand/30">
            <CardHeader>
              <CardTitle className="text-xl">Smart Swap Suggestion</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-white rounded-xl border-2 border-dashed border-warmSand/30">
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Instead of</p>
                  <p className="font-bold text-red-400">White Rice</p>
                </div>
                <div className="h-0.5 w-10 bg-muted-foreground/30" />
                <div className="text-center">
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Try</p>
                  <p className="font-bold text-teal">Dalia (Bulgur)</p>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed italic">
                Swapping rice for dalia can reduce the meal's Glycemic Index by nearly 20% while keeping you full longer.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppLayout>
  );
}