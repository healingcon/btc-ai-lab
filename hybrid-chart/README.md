# BTC 하이브리드 차트 (PWA)

비트코인 실시간 시세와 기술적 지표를 한 화면에서 보는 **서버 없는(100% 클라이언트 사이드) 정적 웹사이트**입니다.
호종승 님의 Pickle 미니앱 `BTC 실시간 대시보드`의 인터랙티브 차트를 공개 사이트·PWA로 옮긴 버전입니다.

- 배포 주소: https://healingcon.github.io/btc-ai-lab/hybrid-chart/
- 저장소: https://github.com/healingcon/btc-ai-lab/tree/main/hybrid-chart (기존 사이트 루트는 그대로, 이 폴더만 하위 경로로 배포)

## 주요 기능

- **실시간 시세 (WebSocket)**: 화면이 보이는 동안 Binance WebSocket(`btcusdt@miniTicker` + 현재 타임프레임 `kline` 스트림)으로 현재가·24h 변동률·김프·진행 중 캔들·ATR 손절/익절 플랜을 약 0.5초 스로틀로 갱신합니다. 상단 시세 카드에 연결 상태(LIVE / 5초 갱신 / 재연결)가 표시됩니다. Binance WS가 실패·차단되면 `data-stream.binance.vision` → OKX WebSocket(`BTC-USDT` tickers) → 4초 간격 REST 폴링 순으로 자동 폴백하고, 45초마다 Binance WS 재연결을 시도합니다.
- **인터랙티브 캔들 차트** (Canvas): 15분 / 1시간 / 4시간 / 일봉, EMA 20·60, 볼린저밴드(20, 2), 일봉 MA120 기준선, 투자 설정(현물·선물 격리·교차, 1~20배)에 연동되는 ATR 손절/익절선(SL·TP1~3·참고 청산가), RSI(14), 터치·드래그 크로스헤어
- **투자 설정(현물 1x / 선물·격리 / 선물·교차 · 1~20x 배율)**: 상단 배지·차트 SL/TP·플랜 탭·계산기가 함께 연동됩니다. 손절 폭은 현물 ATR×2.0, 선물 1~5배 ATR×1.5, 6~20배 1.5×√(5÷배율)(10배 ≈ ×1.06, 20배 ≈ ×0.75)이고 익절 TP1~3은 1:1/1:2/1:3입니다. 선택값은 localStorage(`btc_invest_cfg`)에 저장되며 기본값은 `격리 5x`입니다.
- **하이브리드 필터 배너**: 일봉 MA120 대세선(현재가 위치·괴리율) + 24시간 변동폭 3% 횡보장 필터
- **현재 시황 한눈에 보기**: 실시간 데이터에 맞춰 자동 갱신되는 시황 요약 문단
- **핵심 지표 & 하이브리드 필터 가이드**: 지표 설명 글, 활용법, 면책 조항
- **김치프리미엄 · OKX 펀딩비**: 업비트 KRW-BTC, open.er-api.com 환율, OKX 무기한 선물 펀딩비
- **손익·청산가 계산기(투자 설정과 배율 연동), 물타기 평단 계산, 진입 체크리스트, 매매일지(localStorage)**
- **PWA**: 매니페스트·서비스워커·PNG 아이콘, “📱 앱 설치” 버튼(안드로이드 설치 프롬프트 + 아이폰 공유→홈 화면 추가 안내)
- **광고·제휴 배너 슬롯**: 상단 / 중단 / 하단 (`config.js` 하나만 수정)

## 데이터 출처 (브라우저에서 직접 호출)

| 용도 | API |
|---|---|
| 실시간 시세 (1차) | WebSocket `wss://stream.binance.com:9443` (`:443`, `wss://data-stream.binance.vision` 순 폴백) — `btcusdt@miniTicker` + `btcusdt@kline_{1h,tf}` |
| 실시간 시세 (2차 폴백) | WebSocket `wss://ws.okx.com:8443/ws/v5/public` (`:443` 폴백) — `tickers` 채널 `BTC-USDT` |
| 실시간 시세 (최종 폴백) | WS 불가 시 4초 간격 REST 폴링 (`/ticker/24hr` → OKX `/market/ticker`) |
| 캔들·24h 시세 | `https://data-api.binance.vision/api/v3` (실패 시 `api.binance.com`, `api1.binance.com` → 그래도 실패하면 OKX `BTC-USDT` 캔들·시세로 자동 폴백) |
| 김치프리미엄 | `https://api.upbit.com/v1/ticker?markets=KRW-BTC` |
| 환율 | `https://open.er-api.com/v6/latest/USD` |
| 펀딩비 | `https://www.okx.com/api/v5/public/funding-rate?instId=BTC-USDT-SWAP` |

외부 API 하나가 실패해도 나머지 차트·지표는 계속 동작하며, 실패한 항목만 `--`로 표시됩니다. Binance API가 지역 제한(HTTP 451)에 걸리는 환경에서도 OKX 공개 시세로 차트가 그려집니다.

## 광고·제휴 배너 설정 — `config.js`

`config.js`의 `window.BTC_HYBRID_CONFIG.ads`만 수정하면 됩니다. 슬롯은 `top`(상단) · `mid`(중단) · `bottom`(하단) 세 개입니다.

**슬롯 우선순위 (한 슬롯에 위에서부터 하나만 표시)**

1. `adsense` — 구글 애드센스
2. `adfit` — 카카오 애드핏
3. `customHtml` — 직접 작성한 HTML/스크립트
4. `referrals` — 거래소 레퍼럴·수수료 할인 배너 (`referrals.slot`으로 위치 지정)
5. 미리보기 플레이스홀더 (`showPlaceholders: true`일 때)

### 1) 구글 애드센스

```js
ads: {
  enabled: true,
  showPlaceholders: false,       // 실제 광고를 꽂은 뒤 미리보기 자리 숨김
  adsense: {
    enabled: true,
    client: "ca-pub-1234567890123456",
    slots: { top: "1111111111", mid: "2222222222", bottom: "3333333333" },
    autoAds: false,
    format: "auto"
  },
  ...
}
```

- 광고 단위 ID(`data-ad-slot`)는 애드센스 → 광고 → 광고 단위별로 확인합니다.
- `autoAds: true`로 두면 자동 광고 스크립트만 로드하고 슬롯 자리표시는 자동으로 숨겨집니다.
- 애드센스 승인 전에는 `ads.txt`에 게시자 ID를 추가하세요(예: `google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0`).

### 2) 카카오 애드핏

```js
adfit: {
  enabled: true,
  units: { top: "DAN-xxxxxxxx", mid: "DAN-yyyyyyyy", bottom: "DAN-zzzzzzzz" },
  sizes: { top: {width: 320, height: 100}, mid: {width: 320, height: 100}, bottom: {width: 320, height: 100} }
}
```

### 3) 거래소 수수료 할인 · 레퍼럴 배너

```js
referrals: {
  enabled: true,
  slot: "mid",
  title: "거래소 제휴 · 수수료 할인 링크",
  disclosure: "제휴 링크를 통한 가입·거래 시 사이트 운영자가 수수료를 받을 수 있습니다.",
  items: [
    { enabled: true, name: "바이낸스", desc: "선물 수수료 할인 + 레퍼럴 코드", badge: "제휴", href: "https://www.binance.com/referral/...", accent: "#FFB800" }
  ]
}
```

`enabled: true` + `href`가 있는 항목만 카드 배너로 표시되며 `rel="sponsored noopener noreferrer"`가 자동으로 붙습니다.

### 4) 광고 모두 끄기 / 직접 HTML

```js
ads: { enabled: false }              // 모든 광고 슬롯 숨김
ads: { customHtml: { top: "<div>...</div>" } }  // 직접 만든 배너 HTML
```

## 포함 위치

이 폴더는 [healingcon/btc-ai-lab](https://github.com/healingcon/btc-ai-lab) 저장소의 `hybrid-chart/` 하위 폴더에 배포되어 있습니다. 기존 루트 `index.html`(BTC Futures AI Assistant)은 변경하지 않았습니다.

## 로컬에서 실행·확인

```bash
cd hybrid-chart
python3 -m http.server 8080
# http://localhost:8080/
```

서비스워커는 `https://` 또는 `localhost`에서만 등록됩니다.

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 대시보드 본체 (HTML/CSS/JS 단일 파일) |
| `config.js` | 광고·제휴 배너 설정 |
| `manifest.webmanifest` | PWA 매니페스트 |
| `sw.js` | 서비스워커 (앱 셸 캐시, 외부 API는 통과) |
| `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` / `apple-touch-icon.png` | PWA·애플 터치 아이콘 |
| `privacy.html` | 개인정보처리방침 |
| `robots.txt` / `sitemap.xml` | 검색엔진용 |

> `sw.js`의 앱 셸 파일을 수정해 배포할 때는 `CACHE_VERSION`을 올려 주세요.

## 면책

본 사이트는 기술적 지표 참고용 대시보드이며 투자 권유나 자문이 아닙니다. 개인 민감 정보·토큰·API 키는 이 저장소에 포함되어 있지 않습니다.
