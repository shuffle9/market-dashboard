# 마켓 대시보드

환율, 국내외 증시, ETF, AI 관련주를 한 화면에서 실시간으로 확인하는 대시보드입니다.

## 표시 항목

- 환율: USD/KRW, JPY/KRW
- 국내 증시: KOSPI, KOSDAQ 지수 및 시가총액 상위 10종목
- 국내 ETF: KODEX 200(069500), 히어로즈 K-반도체(395270), KODEX 미국AI전력핵심인프라(487230)
- 미국 증시: Dow Jones, S&P 500, NASDAQ 지수 및 시가총액 상위 20종목
- AI 관련 기업 20종목 (미국 시총 상위 20종목과 중복 제외, Anthropic은 예외로 포함)

시세는 [Yahoo Finance](https://finance.yahoo.com)에서 가져오며, 클라이언트가 30초마다 자동 갱신합니다.

## 개발

```bash
npm install
npm run dev
```

## 종목 구성 변경

시가총액 상위 종목 등은 시간에 따라 바뀌므로 [`src/lib/tickers.ts`](src/lib/tickers.ts)에서 목록을 직접 수정하세요.

## 배포

Vercel에 배포하도록 구성되어 있습니다. GitHub 저장소를 Vercel 프로젝트로 연결하면 자동으로 빌드/배포됩니다.
