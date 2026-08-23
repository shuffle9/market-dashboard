import { NextResponse } from "next/server";
import { ALL_GROUPS, GroupKey } from "@/lib/tickers";
import { fetchQuotes, Quote } from "@/lib/yahoo";

export const dynamic = "force-dynamic";

export async function GET() {
  const groupKeys = Object.keys(ALL_GROUPS) as GroupKey[];

  const results = await Promise.allSettled(
    groupKeys.map((key) => fetchQuotes(ALL_GROUPS[key].map((t) => t.symbol)))
  );

  const quotes: Record<string, Quote> = {};
  let hadError = false;

  results.forEach((result) => {
    if (result.status === "fulfilled") {
      Object.assign(quotes, result.value);
    } else {
      hadError = true;
    }
  });

  return NextResponse.json({
    quotes,
    updatedAt: new Date().toISOString(),
    partial: hadError,
  });
}
