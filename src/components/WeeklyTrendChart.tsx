import React from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Meal } from '@/store/useFoodStore';
import { format, parseISO } from 'date-fns';
interface WeeklyTrendChartProps {
  history: Meal[];
}
export function WeeklyTrendChart({ history }: WeeklyTrendChartProps) {
  // Aggregate daily totals
  const dailyData = history.reduce((acc: any[], meal) => {
    const existing = acc.find(d => d.date === meal.date);
    if (existing) {
      existing.carbs += meal.carbs;
      existing.gl += meal.glycemicLoad;
    } else {
      acc.push({ 
        date: meal.date, 
        carbs: meal.carbs, 
        gl: meal.glycemicLoad,
        label: format(parseISO(meal.date), 'EEE')
      });
    }
    return acc;
  }, []).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart
        data={dailyData}
        margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
        <XAxis 
          dataKey="label" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#666', fontWeight: 600 }}
        />
        <YAxis 
          yAxisId="left"
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#666' }}
        />
        <YAxis 
          yAxisId="right"
          orientation="right"
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#666' }}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: '2px solid #333',
            boxShadow: '4px 4px 0px rgba(0,0,0,0.1)',
            backgroundColor: '#fff',
            fontFamily: 'Inter, sans-serif'
          }}
        />
        <Legend verticalAlign="top" height={36}/>
        <Bar 
          yAxisId="left"
          dataKey="carbs" 
          name="Carbs (g)" 
          fill="#F4A261" 
          radius={[6, 6, 0, 0]} 
          barSize={24}
        />
        <Line
          yAxisId="right"
          type="monotone"
          dataKey="gl"
          name="Glycemic Load"
          stroke="#2A9D8F"
          strokeWidth={4}
          dot={{ r: 6, fill: '#2A9D8F', strokeWidth: 2, stroke: '#fff' }}
          activeDot={{ r: 8, strokeWidth: 0 }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}