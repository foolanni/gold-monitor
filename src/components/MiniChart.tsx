import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';
import type { PricePoint } from '../types';

interface MiniChartProps {
  data: PricePoint[];
  color: string;
  isUp: boolean;
}

export function MiniChart({ data, color, isUp }: MiniChartProps) {
  const gradientId = `chart-gradient-${color.replace('#', '')}-${isUp ? 'up' : 'down'}`;
  
  if (!data || data.length === 0) {
    return (
      <div className="h-14 flex items-center justify-center text-slate-500 text-sm">
        暂无走势数据
      </div>
    );
  }

  const chartData = data.map((point) => ({
    time: point.time,
    price: point.price,
  }));

  const prices = chartData.map((d) => d.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const padding = (maxPrice - minPrice) * 0.15 || 1;

  const strokeColor = isUp ? '#34d399' : '#f87171';

  return (
    <div className="h-14 w-full bg-slate-900/50 rounded-lg">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 8, right: 4, left: 4, bottom: 8 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity={0.4} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <YAxis domain={[minPrice - padding, maxPrice + padding]} hide />
          <Area
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
