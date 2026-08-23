import { Quote } from "@/lib/yahoo";
import { formatChange, formatChangePercent, formatPrice, trendClass } from "@/lib/format";

export default function QuoteCard({
  label,
  quote,
  multiplier = 1,
  decimals,
}: {
  label: string;
  quote: Quote | undefined;
  multiplier?: number;
  decimals?: number;
}) {
  const changePercent = quote?.changePercent ?? null;
  const arrow = changePercent == null || changePercent === 0 ? "" : changePercent > 0 ? "▲" : "▼";
  const price = quote?.price != null ? quote.price * multiplier : null;
  const change = quote?.change != null ? quote.change * multiplier : null;

  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm">
      <div className="text-sm text-text-muted">{label}</div>
      <div className="mt-1.5 font-serif text-2xl font-semibold tabular-nums">
        {formatPrice(price, quote?.currency ?? null, decimals)}
      </div>
      <div className={`mt-1 flex items-center gap-1.5 text-sm font-medium tabular-nums ${trendClass(changePercent)}`}>
        <span>{arrow}</span>
        <span>{formatChange(change, quote?.currency ?? null, decimals)}</span>
        <span>({formatChangePercent(changePercent)})</span>
      </div>
    </div>
  );
}
