"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AI_STOCKS,
  FX,
  KR_ETF,
  KR_INDEXES,
  KR_TOP10,
  US_INDEXES,
  US_TOP20,
} from "@/lib/tickers";
import { Quote } from "@/lib/yahoo";
import { formatTime } from "@/lib/format";
import QuoteCard from "./QuoteCard";
import QuoteTable from "./QuoteTable";
import Section from "./Section";

const REFRESH_MS = 30_000;

type ApiResponse = {
  quotes: Record<string, Quote>;
  updatedAt: string;
  partial: boolean;
};

export default function Dashboard() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const load = useCallback(async (ignore: { current: boolean }) => {
    try {
      const res = await fetch("/api/quotes", { cache: "no-store" });
      if (!res.ok) throw new Error(`요청 실패 (${res.status})`);
      const json = (await res.json()) as ApiResponse;
      if (ignore.current) return;
      setData(json);
      setError(null);
    } catch {
      if (ignore.current) return;
      setError("데이터를 불러오지 못했습니다. 잠시 후 다시 시도합니다.");
    } finally {
      if (!ignore.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const ignore = { current: false };
    // Polling data fetch: setState calls inside `load` only run after an
    // await and are guarded by `ignore`, so this is safe despite the rule.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load(ignore);
    timerRef.current = setInterval(() => load(ignore), REFRESH_MS);
    return () => {
      ignore.current = true;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [load]);

  const quotes = data?.quotes ?? {};

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-text">마켓 대시보드</h1>
          <p className="mt-1 text-sm text-text-muted">
            환율 · 국내외 증시 · ETF · AI 관련주를 30초마다 갱신합니다
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span
            className={`inline-block h-2 w-2 rounded-full ${
              loading ? "bg-flat" : error ? "bg-down" : "bg-up"
            }`}
          />
          {data ? `업데이트 ${formatTime(data.updatedAt)}` : loading ? "불러오는 중..." : "대기 중"}
        </div>
      </header>

      {error && (
        <div className="mb-6 rounded-xl border border-border bg-accent-soft px-4 py-3 text-sm text-accent">
          {error}
        </div>
      )}

      <Section title="환율">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {FX.map((t) => (
            <QuoteCard
              key={t.symbol}
              label={t.label}
              quote={quotes[t.symbol]}
              multiplier={t.symbol === "JPYKRW=X" ? 100 : 1}
              decimals={t.symbol === "JPYKRW=X" ? 2 : undefined}
            />
          ))}
        </div>
      </Section>

      <Section title="국내 증시" subtitle="지수 및 시가총액 상위 10종목">
        <div className="mb-4 grid grid-cols-2 gap-3 sm:gap-4">
          {KR_INDEXES.map((t) => (
            <QuoteCard key={t.symbol} label={t.label} quote={quotes[t.symbol]} />
          ))}
        </div>
        <QuoteTable tickers={KR_TOP10} quotes={quotes} />
      </Section>

      <Section title="국내 ETF">
        <QuoteTable tickers={KR_ETF} quotes={quotes} />
      </Section>

      <Section title="미국 증시" subtitle="지수 및 시가총액 상위 20종목">
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1">
          {US_INDEXES.map((t) => (
            <QuoteCard key={t.symbol} label={t.label} quote={quotes[t.symbol]} />
          ))}
        </div>
        <QuoteTable tickers={US_TOP20} quotes={quotes} />
      </Section>

      <Section title="AI 관련 기업" subtitle="20종목 · 미국 시총 상위 20종목과 중복 제외 (Anthropic 예외)">
        <QuoteTable tickers={AI_STOCKS} quotes={quotes} />
      </Section>

      <footer className="mt-12 border-t border-border pt-6 text-xs text-text-muted">
        데이터 출처: Yahoo Finance (실시간 시세와 15~20분 지연될 수 있습니다). 시가총액 상위
        종목은 주기적으로 갱신되는 고정 목록입니다.
      </footer>
    </div>
  );
}
