import { TitleBar } from './components/TitleBar';
import { PriceTable } from './components/PriceTable';
import { useGoldPrice } from './hooks/useGoldPrice';
import './index.css';

function App() {
  const { prices, isLoading, error, lastUpdate, refresh } = useGoldPrice(1000);

  const formatTime = (date: Date | null) => {
    if (!date) return '--:--:--';
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a', fontSize: '12px' }}>
      <TitleBar onRefresh={refresh} isLoading={isLoading} />

      <div style={{ flex: 1, overflow: 'auto', padding: '8px', display: 'flex', flexDirection: 'column' }}>
        {error && (
          <div style={{ fontSize: '11px', padding: '4px 8px', marginBottom: '6px', background: '#78350f', border: '1px solid #d97706', borderRadius: '3px', color: '#fef3c7' }}>
            {error}
          </div>
        )}

        {isLoading && prices.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#94a3b8' }}>加载中...</span>
          </div>
        ) : (
          <PriceTable prices={prices} />
        )}
      </div>

      <div style={{ padding: '4px 8px', background: '#1e293b', borderTop: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: isLoading ? '#fbbf24' : '#4ade80' }}></span>
          <span style={{ color: '#94a3b8' }}>实时</span>
        </div>
        <span style={{ color: '#64748b', fontFamily: 'monospace' }}>{formatTime(lastUpdate)}</span>
      </div>
    </div>
  );
}

export default App;
