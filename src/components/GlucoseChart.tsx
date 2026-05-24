import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Meal } from '@/store/useFoodStore';
import { parse, format, addMinutes, startOfDay, isValid } from 'date-fns';
interface GlucoseChartProps {
  meals: Meal[];
}
export function GlucoseChart({ meals }: GlucoseChartProps) {
  const data = useMemo(() => {
    const baseline = 95;
    const points = [];
    const today = startOfDay(new Date());
    // Generate data points for every 30 minutes of the day
    for (let i = 0; i < 24 * 2; i++) {
      const currentTime = addMinutes(today, i * 30);
      let value = baseline;
      // Add "bumps" for meals
      meals.forEach(meal => {
        try {
          if (!meal.time) return;
          const mealTime = parse(meal.time, 'hh:mm a', today);
          if (!isValid(mealTime)) return;
          const minutesDiff = (currentTime.getTime() - mealTime.getTime()) / (1000 * 60);
          // Glucose spike model: peaks at 60 mins, fades by 180 mins
          if (minutesDiff > 0 && minutesDiff < 180) {
            const intensity = (meal.glycemicLoad || 0) * 2.5;
            // Simplified Gaussian-ish curve
            const spike = intensity * Math.exp(-Math.pow(minutesDiff - 60, 2) / 2000);
            value += spike;
          }
        } catch (e) {
          console.error("Error parsing meal time for chart", e);
        }
      });
      points.push({
        time: format(currentTime, 'ha').toLowerCase(),
        fullTime: format(currentTime, 'hh:mm a'),
        value: Math.round(value),
      });
    }
    return points;
  }, [meals]);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2A9D8F" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#2A9D8F" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis
          dataKey="time"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 10, fill: '#666' }}
          interval={3}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 10, fill: '#666' }}
          domain={[70, 'auto']}
        />
        <Tooltip
          labelFormatter={(_, payload) => payload[0]?.payload?.fullTime || ''}
          contentStyle={{
            borderRadius: '8px',
            border: '2px solid #333',
            boxShadow: '4px 4px 0px rgba(0,0,0,0.1)',
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px'
          }}
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#2A9D8F"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorValue)"
          animationDuration={1500}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}