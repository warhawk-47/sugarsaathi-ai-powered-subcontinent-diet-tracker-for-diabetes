import React from 'react';
import { Clock } from 'lucide-react';
import { BowlIcon, RotiIcon, LeafIcon } from '@/components/icons/IllustrativeIcons';
interface MealCardProps {
  time: string;
  name: string;
  items: string[];
  carbs: number;
  type: string;
}
export function MealCard({ time, name, items, carbs, type }: MealCardProps) {
  return (
    <div className="sketchy-border bg-white p-5 hover:-translate-y-1 transition-all group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center text-muted-foreground text-xs font-medium">
          <Clock className="w-3 h-3 mr-1" />
          {time}
        </div>
        <div className="w-10 h-10 text-warmSand opacity-80 group-hover:scale-110 transition-transform">
          {type === 'veg' ? <LeafIcon /> : <BowlIcon />}
        </div>
      </div>
      <h4 className="text-lg font-bold mb-2">{name}</h4>
      <ul className="space-y-1 mb-4">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-teal/40 mr-2" />
            {item}
          </li>
        ))}
      </ul>
      <div className="pt-3 border-t border-dashed border-muted flex justify-between items-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Est. Carbs</span>
        <span className="text-xl font-bold text-saffron">{carbs}g</span>
      </div>
    </div>
  );
}