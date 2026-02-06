"use client";

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

interface ChartProps {
  data: {
    day_name: string;
    count: number;
  }[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 border border-white/20 p-3 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] backdrop-blur-md">
        <p className="text-zinc-400 text-xs mb-1 uppercase tracking-wider">{label}</p>
        <p className="text-white font-bold text-lg">
          {payload[0].value} <span className="text-xs font-normal text-zinc-500">Visitor</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function VisitorChart({ data }: ChartProps) {
  const formattedData = data.map(item => ({
    ...item,
    day_name: item.day_name.trim().slice(0, 3) 
  }));

  return (
    <div className="w-full h-75">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={formattedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ffffff" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
          
          <XAxis 
            dataKey="day_name" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#71717a', fontSize: 12 }} 
            dy={10}
          />
          
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#71717a', fontSize: 12 }} 
          />
          
          <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} content={<CustomTooltip />} />
          
          <Bar 
            dataKey="count" 
            fill="url(#colorCount)" 
            radius={[4, 4, 0, 0]} 
            barSize={40}
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}