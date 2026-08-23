export type Quote = {
  symbol: string;
  name: string;
  price: number | null;
  previousClose: number | null;
  change: number | null;
  changePercent: number | null;
  currency: string | null;
};

const SPARK_URL = "https://query1.finance.yahoo.com/v7/finance/spark";

type SparkResponse = {
  spark?: {
    result?: Array<{
      symbol: string;
      response?: Array<{
        meta?: {
          symbol?: string;
          longName?: string;
          shortName?: string;
          regularMarketPrice?: number;
          chartPreviousClose?: number;
          previousClose?: number;
          currency?: string;
        };
      }>;
    }>;
  };
};

export async function fetchQuotes(symbols: string[]): Promise<Record<string, Quote>> {
  if (symbols.length === 0) return {};

  const url = `${SPARK_URL}?symbols=${encodeURIComponent(
    symbols.join(",")
  )}&range=1d&interval=15m`;

  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Yahoo Finance request failed: ${res.status}`);
  }

  const data = (await res.json()) as SparkResponse;
  const out: Record<string, Quote> = {};

  for (const entry of data.spark?.result ?? []) {
    const meta = entry.response?.[0]?.meta;
    const symbol = meta?.symbol ?? entry.symbol;
    if (!symbol) continue;

    const price = meta?.regularMarketPrice ?? null;
    const previousClose = meta?.chartPreviousClose ?? meta?.previousClose ?? null;
    const change = price != null && previousClose != null ? price - previousClose : null;
    const changePercent =
      change != null && previousClose ? (change / previousClose) * 100 : null;

    out[symbol] = {
      symbol,
      name: meta?.longName ?? meta?.shortName ?? symbol,
      price,
      previousClose,
      change,
      changePercent,
      currency: meta?.currency ?? null,
    };
  }

  return out;
}
