import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
const data = [
  { time: '8am', value: 95 },
  { time: '10am', value: 145 },
  { time: '12pm', value: 110 },
  { time: '2pm', value: 160 },
  { time: '4pm', value: 130 },
  { time: '6pm', value: 120 },
];
export function GlucoseChart() {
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
          tick={{ fontSize: 12, fill: '#666' }} 
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#666' }} 
        />
        <Tooltip 
          contentStyle={{ 
            borderRadius: '8px', 
            border: '2px solid #333', 
            boxShadow: '4px 4px 0px rgba(0,0,0,0.1)' 
          }}
        />
        <Area 
          type="monotone" 
          dataKey="value" 
          stroke="#2A9D8F" 
          strokeWidth={3}
          fillOpacity={1} 
          fill="url(#colorValue)" 
          animationDuration={2000}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}