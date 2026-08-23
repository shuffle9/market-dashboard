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
    <div className="rounded-2xl border border-border bg-surface p-3 shadow-sm sm:p-5">
      <div className="truncate text-xs text-text-muted sm:text-sm">{label}</div>
      <div className="mt-1.5 truncate font-serif text-lg font-semibold tabular-nums sm:text-2xl">
        {formatPrice(price, quote?.currency ?? null, decimals)}
      </div>
      <div
        className={`mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-medium tabular-nums sm:text-sm ${trendClass(
          changePercent
        )}`}
      >
        <span>{arrow}</span>
        <span>{formatChange(change, quote?.currency ?? null, decimals)}</span>
        <span>({formatChangePercent(changePercent)})</span>
      </div>
    </div>
  );
}
