export interface MetalPrice {
  symbol: string;
  name: string;
  nameEn: string;
  price: number;
  prevPrice: number;
  change: number;
  changePercent: number;
  high?: number;
  low?: number;
  currency: string;
  timestamp: number;
  history: PricePoint[];
  icon: string;
  color: string;
}

export interface PricePoint {
  time: number;
  price: number;
}
