import { useState, useEffect } from 'react';
import { getCurrentWindow } from '@tauri-apps/api/window';

interface TitleBarProps {
  onRefresh?: () => void;
  isLoading?: boolean;
}

export function TitleBar({ onRefresh, isLoading }: TitleBarProps) {
  const [isAlwaysOnTop, setIsAlwaysOnTop] = useState(true);
  const appWindow = getCurrentWindow();

  useEffect(() => {
    appWindow.isAlwaysOnTop().then(setIsAlwaysOnTop);
  }, []);

  const toggleAlwaysOnTop = async () => {
    const newState = !isAlwaysOnTop;
    await appWindow.setAlwaysOnTop(newState);
    setIsAlwaysOnTop(newState);
  };

  const handleMinimize = () => appWindow.minimize();
  const handleClose = () => appWindow.close();

  const handleDragStart = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.no-drag')) return;
    appWindow.startDragging();
  };

  const btnStyle = { width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '3px' };

  return (
    <div
      className="drag-region"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 8px', background: '#1e293b', borderBottom: '1px solid #334155' }}
      onMouseDown={handleDragStart}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <span style={{ fontSize: '14px' }}>💰</span>
        <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'white' }}>贵金属监控</span>
      </div>
      
      <div className="no-drag" style={{ display: 'flex', alignItems: 'center' }}>
        <button onClick={onRefresh} disabled={isLoading} style={btnStyle} title="刷新">
          <svg style={{ width: '12px', height: '12px', color: '#cbd5e1' }} className={isLoading ? 'animate-spin' : ''} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>

        <button onClick={toggleAlwaysOnTop} style={{ ...btnStyle, color: isAlwaysOnTop ? '#fbbf24' : '#64748b' }} title="置顶">
          <svg style={{ width: '12px', height: '12px' }} fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
          </svg>
        </button>

        <button onClick={handleMinimize} style={{ ...btnStyle, color: '#cbd5e1' }} title="最小化">
          <svg style={{ width: '12px', height: '12px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>

        <button onClick={handleClose} style={{ ...btnStyle, color: '#cbd5e1' }} title="关闭">
          <svg style={{ width: '12px', height: '12px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
