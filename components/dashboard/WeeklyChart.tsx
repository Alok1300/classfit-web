'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';

interface DataPoint {
  day: string;
  calories?: number;
  weight?: number;
}

interface WeeklyChartProps {
  data: DataPoint[];
  dataKey: 'calories' | 'weight';
  color?: string;
  label?: string;
}

export default function WeeklyChart({ data, dataKey, color = '#3b82f6', label }: WeeklyChartProps) {
  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,170,255,0.08)" />
          <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: '#141d2e',
              border: '1px solid rgba(99,170,255,0.15)',
              borderRadius: '12px',
              color: '#f1f5f9',
              fontSize: '13px',
            }}
            labelStyle={{ color: '#94a3b8' }}
          />
          <Line
            type="monotone"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2.5}
            dot={{ fill: color, r: 4, strokeWidth: 0 }}
            activeDot={{ r: 6, fill: color }}
            name={label ?? dataKey}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
