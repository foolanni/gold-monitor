import type { MetalPrice } from '../types';
import { MiniChart } from './MiniChart';

interface PriceCardProps {
  metal: MetalPrice;
  delay?: number;
}

// 金属对应的背景色配置
const METAL_COLORS: Record<string, { bg: string; border: string; icon: string }> = {
  XAU: {
    bg: 'bg-amber-950/50',
    border: 'border-amber-700/50',
    icon: 'bg-amber-500',
  },
  XAG: {
    bg: 'bg-slate-800/50',
    border: 'border-slate-600/50',
    icon: 'bg-slate-400',
  },
  XPT: {
    bg: 'bg-cyan-950/50',
    border: 'border-cyan-700/50',
    icon: 'bg-cyan-400',
  },
};

export function PriceCard({ metal, delay = 0 }: PriceCardProps) {
  const isUp = metal.changePercent >= 0;
  const changeColor = isUp ? 'text-emerald-400' : 'text-red-400';
  const changeBg = isUp ? 'bg-emerald-900/50' : 'bg-red-900/50';
  const changeSign = isUp ? '+' : '';
  const colors = METAL_COLORS[metal.symbol] || METAL_COLORS.XAU;

  return (
    <div 
      className={`
        ${colors.bg} ${colors.border}
        rounded-xl p-4 
        border
        transition-all duration-300
        hover:scale-[1.02]
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* 标题行 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          {/* 图标 */}
          <div className={`w-11 h-11 rounded-xl ${colors.icon} flex items-center justify-center shadow-lg`}>
            <span className="text-xl">{metal.icon}</span>
          </div>
          <div>
            <div className="text-base font-bold text-white">{metal.name}</div>
            <div className="text-xs text-slate-400 font-medium">{metal.symbol}/USD</div>
          </div>
        </div>
        
        {/* 价格 */}
        <div className="text-right">
          <div className="text-2xl font-bold text-white">
            <span className="text-slate-400 text-lg">$</span>
            {metal.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* 走势图 */}
      <div className="my-3">
        <MiniChart 
          data={metal.history} 
          color={metal.color} 
          isUp={isUp}
        />
      </div>

      {/* 底部信息 */}
      <div className="flex justify-between items-center pt-3 border-t border-slate-700/50">
        <div className={`${changeBg} ${changeColor} px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1`}>
          <span>{isUp ? '▲' : '▼'}</span>
          {changeSign}{metal.changePercent.toFixed(2)}%
        </div>
        <div className="text-slate-400 text-sm">
          <span className="text-slate-500">24h: </span>
          <span className={changeColor + ' font-medium'}>
            {changeSign}${Math.abs(metal.change).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
