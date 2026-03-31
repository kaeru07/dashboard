import { StockItem } from '@/lib/types/stock';

export const mockStocks: StockItem[] = [
  {
    symbol: '日経225',
    name: '日経平均株価',
    price: 38547.23,
    change: 312.45,
    changePercent: 0.82,
    currency: 'JPY',
  },
  {
    symbol: 'TOPIX',
    name: 'トピックス',
    price: 2721.56,
    change: -8.32,
    changePercent: -0.30,
    currency: 'JPY',
  },
  {
    symbol: 'S&P500',
    name: 'S&P 500',
    price: 5218.64,
    change: 28.91,
    changePercent: 0.56,
    currency: 'USD',
  },
  {
    symbol: 'NASDAQ',
    name: 'ナスダック総合',
    price: 16421.80,
    change: -45.23,
    changePercent: -0.27,
    currency: 'USD',
  },
  {
    symbol: 'USD/JPY',
    name: 'ドル円',
    price: 151.24,
    change: 0.38,
    changePercent: 0.25,
    currency: 'JPY',
  },
];
