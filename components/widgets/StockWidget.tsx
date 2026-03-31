import { Card } from '@/components/ui/Card';
import { mockStocks } from '@/lib/mock/stocks';
import { StockItem } from '@/lib/types/stock';

function formatPrice(price: number, currency: string): string {
  if (currency === 'JPY') {
    if (price >= 10000) {
      return price.toLocaleString('ja-JP', { maximumFractionDigits: 2 });
    }
    return price.toFixed(2);
  }
  return price.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function StockCard({ stock }: { stock: StockItem }) {
  const isPositive = stock.change >= 0;
  const changeColor = isPositive
    ? 'text-green-600 dark:text-green-400'
    : 'text-red-500 dark:text-red-400';
  const changeBg = isPositive
    ? 'bg-green-50 dark:bg-green-900/20'
    : 'bg-red-50 dark:bg-red-900/20';

  return (
    <div className="
      bg-slate-50 dark:bg-slate-700/40
      rounded-xl p-3
      border border-slate-100 dark:border-slate-700/50
    ">
      <div className="flex items-start justify-between gap-1 mb-1">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 truncate">
            {stock.symbol}
          </p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate leading-tight">
            {stock.name}
          </p>
        </div>
        <span className={`shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${changeBg} ${changeColor}`}>
          {isPositive ? '▲' : '▼'} {Math.abs(stock.changePercent).toFixed(2)}%
        </span>
      </div>

      <p className="text-base font-bold text-slate-900 dark:text-white leading-tight">
        {formatPrice(stock.price, stock.currency)}
      </p>
      <p className={`text-xs font-medium mt-0.5 ${changeColor}`}>
        {isPositive ? '+' : ''}{stock.change >= 0 ? stock.change.toFixed(2) : stock.change.toFixed(2)}
      </p>
    </div>
  );
}

export function StockWidget() {
  const stocks = mockStocks;

  return (
    <Card title="株価">
      <div className="grid grid-cols-2 gap-2.5">
        {stocks.map((stock) => (
          <StockCard key={stock.symbol} stock={stock} />
        ))}
      </div>
      <p className="text-[10px] text-slate-300 dark:text-slate-600 text-right mt-3">
        ※ モックデータ（15分遅延）
      </p>
    </Card>
  );
}
