import React from 'react';
import { motion } from 'framer-motion';
interface DailyProgressProps {
  label: string;
  value: number;
  max: number;
  color: string;
  unit: string;
}
export function DailyProgress({ label, value, max, color, unit }: DailyProgressProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / max, 1);
  const offset = circumference - progress * circumference;
  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="relative w-24 h-24">
        {/* Background Sketchy Circle */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="#eee"
            strokeWidth="8"
            strokeDasharray="5,3"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ strokeDasharray: circumference }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold leading-none">{value}</span>
          <span className="text-[10px] uppercase font-semibold text-muted-foreground">{unit}</span>
        </div>
      </div>
      <span className="text-sm font-medium text-center leading-tight">{label}</span>
    </div>
  );
}