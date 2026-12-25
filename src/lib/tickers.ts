// Editable ticker configuration. Market-cap rankings drift over time —
// update these symbol lists periodically to keep the dashboard accurate.

export type TickerDef = {
  symbol: string;
  label: string;
};

export const FX: TickerDef[] = [
  { symbol: "KRW=X", label: "USD/KRW" },
  { symbol: "JPYKRW=X", label: "JPY/KRW (100엔)" },
];

export const KR_INDEXES: TickerDef[] = [
  { symbol: "^KS11", label: "KOSPI" },
  { symbol: "^KQ11", label: "KOSDAQ" },
];

// Korean market cap top 10 (large-cap, mostly KOSPI-listed).
export const KR_TOP10: TickerDef[] = [
  { symbol: "005930.KS", label: "삼성전자" },
  { symbol: "000660.KS", label: "SK하이닉스" },
  { symbol: "373220.KS", label: "LG에너지솔루션" },
  { symbol: "207940.KS", label: "삼성바이오로직스" },
  { symbol: "005380.KS", label: "현대차" },
  { symbol: "068270.KS", label: "셀트리온" },
  { symbol: "035420.KS", label: "NAVER" },
  { symbol: "006400.KS", label: "삼성SDI" },
  { symbol: "000270.KS", label: "기아" },
  { symbol: "105560.KS", label: "KB금융" },
];

export const KR_ETF: TickerDef[] = [
  { symbol: "069500.KS", label: "KODEX 200" },
  { symbol: "395270.KS", label: "히어로즈 K-반도체" },
  { symbol: "487230.KS", label: "KODEX 미국AI전력핵심인프라" },
];

export const US_INDEXES: TickerDef[] = [
  { symbol: "^DJI", label: "Dow Jones" },
  { symbol: "^GSPC", label: "S&P 500" },
  { symbol: "^IXIC", label: "NASDAQ" },
];

// US-based companies ranked by market cap (snapshot taken 2026-12-26, Yahoo
// Finance). TSM is excluded because it is Taiwan-based (listed under AI_STOCKS).
export const US_TOP20: TickerDef[] = [
  { symbol: "AAPL", label: "Apple" },
  { symbol: "GOOGL", label: "Alphabet" },
  { symbol: "MSFT", label: "Microsoft" },
  { symbol: "NVDA", label: "Nvidia" },
  { symbol: "AMZN", label: "Amazon" },
  { symbol: "SPCX", label: "SpaceX" },
  { symbol: "ANT", label: "Anthropic" },
  { symbol: "AVGO", label: "Broadcom" },
  { symbol: "META", label: "Meta Platforms" },
  { symbol: "TSLA", label: "Tesla" },
  { symbol: "BRK-B", label: "Berkshire Hathaway" },
  { symbol: "LLY", label: "Eli Lilly" },
  { symbol: "WMT", label: "Walmart" },
  { symbol: "MU", label: "Micron" },
  { symbol: "V", label: "Visa" },
  { symbol: "JPM", label: "JPMorgan Chase" },
  { symbol: "AMD", label: "AMD" },
  { symbol: "XOM", label: "ExxonMobil" },
  { symbol: "JNJ", label: "Johnson & Johnson" },
  { symbol: "MA", label: "Mastercard" },
];

// 20 AI-related companies not already covered in US_TOP20. Anthropic is
// included here on purpose even though it also ranks in US_TOP20.
export const AI_STOCKS: TickerDef[] = [
  { symbol: "ANT", label: "Anthropic" },
  { symbol: "PLTR", label: "Palantir" },
  { symbol: "TSM", label: "TSMC" },
  { symbol: "ORCL", label: "Oracle" },
  { symbol: "ASML", label: "ASML" },
  { symbol: "ARM", label: "Arm Holdings" },
  { symbol: "INTC", label: "Intel" },
  { symbol: "QCOM", label: "Qualcomm" },
  { symbol: "ANET", label: "Arista Networks" },
  { symbol: "DELL", label: "Dell Technologies" },
  { symbol: "IBM", label: "IBM" },
  { symbol: "CRM", label: "Salesforce" },
  { symbol: "SNOW", label: "Snowflake" },
  { symbol: "NOW", label: "ServiceNow" },
  { symbol: "ADBE", label: "Adobe" },
  { symbol: "SNPS", label: "Synopsys" },
  { symbol: "VRT", label: "Vertiv" },
  { symbol: "SMCI", label: "Super Micro Computer" },
  { symbol: "CRWV", label: "CoreWeave" },
  { symbol: "NBIS", label: "Nebius" },
];

export const ALL_GROUPS = {
  fx: FX,
  krIndexes: KR_INDEXES,
  krTop10: KR_TOP10,
  krEtf: KR_ETF,
  usIndexes: US_INDEXES,
  usTop20: US_TOP20,
  aiStocks: AI_STOCKS,
} as const;

export type GroupKey = keyof typeof ALL_GROUPS;
