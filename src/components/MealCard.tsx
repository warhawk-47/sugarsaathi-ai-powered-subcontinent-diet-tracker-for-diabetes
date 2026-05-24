import React from 'react';
import { Clock } from 'lucide-react';
import { BowlIcon, LeafIcon } from '@/components/icons/IllustrativeIcons';
interface MealCardProps {
  time: string;
  name: string;
  items: string[];
  carbs: number;
  glycemicLoad: number;
  type: 'veg' | 'non-veg';
}
export function MealCard({ time, name, items, carbs, glycemicLoad, type }: MealCardProps) {
  return (
    <div className="sketchy-border bg-white p-5 hover:-translate-y-1 transition-all group flex flex-col h-full">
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
      <ul className="space-y-1 mb-4 flex-grow">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-teal/40 mr-2 shrink-0" />
            {item}
          </li>
        ))}
      </ul>
      <div className="pt-3 border-t border-dashed border-muted flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Est. Carbs</span>
          <span className="text-lg font-bold text-saffron">{carbs}g</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Glycemic Load</span>
          <span className="text-lg font-bold text-teal">{glycemicLoad}</span>
        </div>
      </div>
    </div>
  );
}