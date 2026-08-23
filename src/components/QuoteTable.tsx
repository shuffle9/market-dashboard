import { TickerDef } from "@/lib/tickers";
import { Quote } from "@/lib/yahoo";
import { formatChangePercent, formatPrice, trendClass } from "@/lib/format";

export default function QuoteTable({
  tickers,
  quotes,
}: {
  tickers: TickerDef[];
  quotes: Record<string, Quote>;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-left text-xs text-text-muted">
            <th className="px-4 py-3 font-medium">종목</th>
            <th className="px-4 py-3 text-right font-medium">현재가</th>
            <th className="px-4 py-3 text-right font-medium">등락률</th>
          </tr>
        </thead>
        <tbody>
          {tickers.map((t) => {
            const q = quotes[t.symbol];
            const changePercent = q?.changePercent ?? null;
            return (
              <tr key={t.symbol} className="border-b border-border last:border-0">
                <td className="px-4 py-3">
                  <div className="font-medium">{t.label}</div>
                  <div className="text-xs text-text-muted">{t.symbol}</div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {formatPrice(q?.price ?? null, q?.currency ?? null)}
                </td>
                <td className={`px-4 py-3 text-right font-medium tabular-nums ${trendClass(changePercent)}`}>
                  {formatChangePercent(changePercent)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
