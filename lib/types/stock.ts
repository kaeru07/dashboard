export interface StockItem {
  symbol: string;
  name: string;
  price: number;
  change: number;       // absolute change
  changePercent: number;
  currency: string;
}
