/* ============================================================================
 * BTC 하이브리드 차트 — 사이트 설정 파일 (config.js)
 * ----------------------------------------------------------------------------
 * 이 파일 하나만 수정해서 저장·배포하면 광고와 제휴 배너가 바로 바뀝니다.
 *
 *  · 구글 애드센스  : ads.adsense.enabled = true, client("ca-pub-..."), slots
 *  · 카카오 애드핏  : ads.adfit.enabled = true, units("DAN-...")
 *  · 거래소 레퍼럴  : ads.referrals.items[].enabled / href
 *  · 직접 만든 HTML : ads.customHtml.top / mid / bottom
 *  · 광고 끄기      : ads.enabled = false
 *
 * 슬롯 우선순위(위에서 하나만 표시): 애드센스 → 애드핏 → customHtml
 *                                     → referrals(지정 슬롯) → 미리보기 자리
 * 자세한 사용법은 README.md를 참고하세요.
 * ========================================================================== */
window.BTC_HYBRID_CONFIG = {
  site: {
    name: "BTC 하이브리드 차트",
    shortName: "BTC 차트",
    description:
      "비트코인 실시간 시세와 일봉 MA120, EMA 20·60, 볼린저밴드, RSI(14), ATR 기반 하이브리드 필터를 한 화면에서 보는 기술적 지표 대시보드입니다."
  },

  ads: {
    // false → 상단·중단·하단 광고 슬롯을 모두 숨깁니다.
    enabled: true,

    // 실제 광고가 설정되지 않은 슬롯에 "광고 배너 자리" 미리보기를 표시합니다.
    // 실제 광고를 꽂은 뒤에는 false로 바꾸면 빈 자리가 깔끔하게 사라집니다.
    showPlaceholders: true,

    // ── 1) 구글 애드센스 (AdSense) ─────────────────────────────────────────
    adsense: {
      enabled: false,
      client: "", // 예: "ca-pub-1234567890123456"
      // 각 슬롯의 광고 단위 ID (data-ad-slot). 비워 둔 슬롯은 다음 순서로 넘어갑니다.
      slots: {
        top: "",
        mid: "",
        bottom: ""
      },
      // true면 애드센스 자동 광고(Auto ads) 스크립트만 로드합니다.
      // 이 경우 slots를 비워 두세요.
      autoAds: false,
      format: "auto" // "auto" | "fluid" | "rectangle" 등 data-ad-format 값
    },

    // ── 2) 카카오 애드핏 (AdFit) ───────────────────────────────────────────
    adfit: {
      enabled: false,
      units: {
        top: "", // 예: "DAN-xxxxxxxxxxxxxxxx"
        mid: "",
        bottom: ""
      },
      sizes: {
        top: { width: 320, height: 100 },
        mid: { width: 320, height: 100 },
        bottom: { width: 320, height: 100 }
      }
    },

    // ── 3) 직접 작성한 배너 HTML (애드센스 수동 코드 등) ─────────────────
    customHtml: {
      top: "",
      mid: "",
      bottom: ""
    },

    // ── 4) 거래소 수수료 할인 · 레퍼럴 배너 ────────────────────────────────
    // enabled: true + href 입력 → 지정한 슬롯(slot)에 카드 배너로 표시됩니다.
    // 기본값은 모두 미리보기용(enabled: false)이라 실제 링크는 연결되지 않습니다.
    referrals: {
      enabled: true,
      slot: "mid", // "top" | "mid" | "bottom"
      title: "거래소 제휴 · 수수료 할인 링크",
      disclosure: "제휴 링크를 통한 가입·거래 시 사이트 운영자가 수수료를 받을 수 있습니다.",
      items: [
        {
          enabled: false,
          name: "바이낸스",
          desc: "선물 수수료 할인 + 레퍼럴 코드",
          badge: "제휴",
          href: "", // 예: "https://www.binance.com/referral/..."
          accent: "#FFB800"
        },
        {
          enabled: false,
          name: "업비트",
          desc: "원화 입출금 · 국내 거래소",
          badge: "제휴",
          href: "",
          accent: "#3B82F6"
        },
        {
          enabled: false,
          name: "OKX",
          desc: "무기한 선물 · 펀딩비 기준",
          badge: "제휴",
          href: "",
          accent: "#22D3EE"
        }
      ]
    }
  }
};
