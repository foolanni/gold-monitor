import type { MetalPrice } from '../types';

interface PriceTableProps {
  prices: MetalPrice[];
}

export function PriceTable({ prices }: PriceTableProps) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#1e293b', borderRadius: '4px', overflow: 'hidden' }}>
      {/* 表头 */}
      <div style={{ display: 'flex', background: '#334155', padding: '6px 10px', fontSize: '11px', color: '#94a3b8', fontWeight: 500 }}>
        <div style={{ flex: 2 }}>名称</div>
        <div style={{ flex: 2, textAlign: 'right' }}>最新</div>
        <div style={{ flex: 1.5, textAlign: 'right' }}>涨跌额</div>
        <div style={{ flex: 1.5, textAlign: 'right' }}>涨跌幅</div>
      </div>

      {/* 数据行 - 黄金、白银、铂金 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {prices.map((metal, index) => {
          const isUp = metal.change >= 0;
          const changeColor = isUp ? '#22c55e' : '#ef4444';
          const changeSign = isUp ? '+' : '';
          const rowBg = index % 2 === 0 ? '#1e293b' : '#273549';

          return (
            <div 
              key={metal.symbol}
              style={{ 
                flex: 1, 
                display: 'flex', 
                alignItems: 'center',
                padding: '0 10px',
                background: rowBg,
                borderTop: index > 0 ? '1px solid #334155' : 'none',
                fontSize: '12px'
              }}
            >
              {/* 名称 */}
              <div style={{ flex: 2, color: 'white', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>{metal.icon}</span>
                <span>{metal.name}</span>
              </div>
              
              {/* 最新价格 */}
              <div style={{ flex: 2, textAlign: 'right', fontFamily: 'monospace', color: 'white', fontWeight: 'bold' }}>
                {metal.price.toFixed(2)}
              </div>
              
              {/* 涨跌额 */}
              <div style={{ flex: 1.5, textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold', color: changeColor }}>
                {changeSign}{metal.change.toFixed(2)}
              </div>
              
              {/* 涨跌幅 */}
              <div style={{ flex: 1.5, textAlign: 'right', fontFamily: 'monospace', fontWeight: 'bold', color: changeColor }}>
                {changeSign}{metal.changePercent.toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
