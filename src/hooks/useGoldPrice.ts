import { useState, useEffect, useRef } from 'react';
import { invoke } from '@tauri-apps/api/core';
import type { MetalPrice } from '../types';

const METAL_ICONS: Record<string, { icon: string; color: string }> = {
  '黄金': { icon: '🥇', color: '#ffd700' },
  '白银': { icon: '🥈', color: '#c0c0c0' },
  '铂金': { icon: '💎', color: '#e5e4e2' },
};

// 默认数据（当 API 失败时使用）
const DEFAULT_DATA = [
  { name: '黄金', price: 2650.00, change: 12.50, change_percent: 0.47 },
  { name: '白银', price: 31.25, change: 0.15, change_percent: 0.48 },
  { name: '铂金', price: 1015.00, change: -5.20, change_percent: -0.51 },
];

interface RustMetalData {
  name: string;
  price: number;
  change: number;
  change_percent: number;
}

interface UseGoldPriceResult {
  prices: MetalPrice[];
  isLoading: boolean;
  error: string | null;
  lastUpdate: Date | null;
  refresh: () => void;
}

function convertToMetalPrice(data: RustMetalData[]): MetalPrice[] {
  return data.map((item) => {
    const iconConfig = METAL_ICONS[item.name] || { icon: '💰', color: '#888' };
    return {
      symbol: item.name === '黄金' ? 'XAU' : item.name === '白银' ? 'XAG' : 'XPT',
      name: item.name,
      nameEn: item.name === '黄金' ? 'Gold' : item.name === '白银' ? 'Silver' : 'Platinum',
      price: item.price,
      prevPrice: item.price - item.change,
      change: item.change,
      changePercent: item.change_percent,
      currency: 'USD',
      timestamp: Date.now(),
      history: [],
      icon: iconConfig.icon,
      color: iconConfig.color,
    };
  });
}

export function useGoldPrice(refreshInterval = 1000): UseGoldPriceResult {
  const [prices, setPrices] = useState<MetalPrice[]>(() => convertToMetalPrice(DEFAULT_DATA));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(new Date());
  const mountedRef = useRef(true);

  const fetchPrices = async () => {
    try {
      const data = await invoke<RustMetalData[]>('fetch_metals_data');
      
      if (!mountedRef.current) return;
      
      if (data && data.length > 0) {
        setPrices(convertToMetalPrice(data));
        setError(null);
      }
      setLastUpdate(new Date());
    } catch (err) {
      console.error('API 错误:', err);
      // API 失败时保持当前数据，只更新时间
      setLastUpdate(new Date());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    
    // 立即获取
    fetchPrices();
    
    // 每秒刷新
    const timer = setInterval(fetchPrices, refreshInterval);

    return () => {
      mountedRef.current = false;
      clearInterval(timer);
    };
  }, [refreshInterval]);

  return {
    prices,
    isLoading,
    error,
    lastUpdate,
    refresh: fetchPrices,
  };
}
