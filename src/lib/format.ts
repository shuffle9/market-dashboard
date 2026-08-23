export function formatPrice(
  value: number | null,
  currency: string | null,
  decimalsOverride?: number
): string {
  if (value == null) return "—";
  const decimals = decimalsOverride ?? (currency === "KRW" ? 0 : 2);
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatChangePercent(value: number | null): string {
  if (value == null) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

export function formatChange(
  value: number | null,
  currency: string | null,
  decimalsOverride?: number
): string {
  if (value == null) return "—";
  const sign = value > 0 ? "+" : "";
  const decimals = decimalsOverride ?? (currency === "KRW" ? 0 : 2);
  return `${sign}${value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export function trendClass(value: number | null): string {
  if (value == null || value === 0) return "text-flat";
  return value > 0 ? "text-up" : "text-down";
}

export function formatTime(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
