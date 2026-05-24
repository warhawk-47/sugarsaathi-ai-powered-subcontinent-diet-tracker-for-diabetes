import React from 'react';
import { Sparkles, Info, ChefHat } from 'lucide-react';
import { MealSuggestion } from '@/store/useFoodStore';
import { IdeaIcon } from '@/components/icons/IllustrativeIcons';
interface MealSuggestionsProps {
  suggestions: MealSuggestion[];
  title?: string;
}
export function MealSuggestions({ suggestions, title = "Saathi's Recommendations" }: MealSuggestionsProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-saffron" />
        <h3 className="text-xl font-bold font-display">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suggestions.map((s) => (
          <div key={s.id} className="sketchy-card p-5 hover:scale-[1.02] transition-transform flex flex-col h-full group">
            <div className="flex justify-between items-start mb-3">
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal/10 text-teal font-bold uppercase tracking-widest border border-teal/20">
                {s.category}
              </span>
              <div className="w-8 h-8 text-warmSand opacity-60 group-hover:opacity-100 transition-opacity">
                <IdeaIcon />
              </div>
            </div>
            <h4 className="text-lg font-bold mb-1">{s.name}</h4>
            <p className="text-xs text-muted-foreground italic mb-4">Portion: {s.portion}</p>
            <div className="flex gap-4 mb-4 pb-4 border-b border-dashed border-muted">
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground">Carbs</p>
                <p className="text-sm font-bold text-saffron">{s.carbs}g</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-muted-foreground">GL</p>
                <p className="text-sm font-bold text-teal">{s.glycemicLoad}</p>
              </div>
            </div>
            <div className="space-y-3 flex-grow">
              <div className="flex gap-2 items-start">
                <ChefHat className="w-4 h-4 text-warmSand shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-foreground/80">{s.prepTip}</p>
              </div>
              <div className="flex gap-2 items-start p-2 bg-muted/30 rounded-lg">
                <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed italic text-muted-foreground">{s.culturalNote}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}