export interface DailyCurrencyRates {
  USD: number;
  EGP: number;
  SAR: number;
  AED: number;
  KWD: number;
  EUR: number;
}

export interface PiMarketConfig {
  internalNetworkRateUsd: number;
  globalExchangeRateUsd: number;
  usdToEgpRate: number;
  appWalletPiBalance: number;
  appTreasuryPiBalance: number; // متطابق مع appWalletPiBalance لدعم مكونات الطباعة
  dailyRates: DailyCurrencyRates;
}

export interface SettlementPlan {
  customerType: "pi_member" | "external_or_cash";
  requiredPi: number;
  fromAppWalletPi: number;
  buyFromExchangePi: number;
  totalUsd: number;
  totalEgp: number;
  rateUsedUsd: number;
}

export type PiSettlementMethod =
  | "INTERNAL_PI_WALLET"
  | "APP_TREASURY_SWAP"
  | "EXTERNAL_EXCHANGE_BUY";

export interface SettlementCalculation {
  method: PiSettlementMethod;
  methodTitleAr: string;
  piRequired: number;
  appliedPiRateUsd: number;
  totalUsd: number;
  currenciesBreakdown: {
    egp: string;
    sar: string;
    aed: string;
    eur: string;
  };
}

const MARKET_CONFIG_KEY = "tamco_pi_market_config";

export const DEFAULT_MARKET_CONFIG: PiMarketConfig = {
  internalNetworkRateUsd: 30,
  globalExchangeRateUsd: 1.5,
  usdToEgpRate: 50,
  appWalletPiBalance: 250,
  appTreasuryPiBalance: 250,
  dailyRates: {
    USD: 1,
    EGP: 50,
    SAR: 3.75,
    AED: 3.67,
    KWD: 0.31,
    EUR: 0.92,
  },
};

export function getPiMarketConfig(): PiMarketConfig {
  if (typeof window === "undefined") return DEFAULT_MARKET_CONFIG;
  const saved = localStorage.getItem(MARKET_CONFIG_KEY);
  if (!saved) return DEFAULT_MARKET_CONFIG;
  try {
    const parsed = JSON.parse(saved);
    const mergedBalance = parsed.appWalletPiBalance ?? DEFAULT_MARKET_CONFIG.appWalletPiBalance;
    const mergedEgp = parsed.usdToEgpRate ?? DEFAULT_MARKET_CONFIG.usdToEgpRate;

    return {
      ...DEFAULT_MARKET_CONFIG,
      ...parsed,
      appWalletPiBalance: mergedBalance,
      appTreasuryPiBalance: mergedBalance,
      dailyRates: {
        ...DEFAULT_MARKET_CONFIG.dailyRates,
        ...(parsed.dailyRates || {}),
        EGP: mergedEgp,
      },
    };
  } catch {
    return DEFAULT_MARKET_CONFIG;
  }
}

export function savePiMarketConfig(cfg: PiMarketConfig): void {
  if (typeof window === "undefined") return;
  const syncedConfig: PiMarketConfig = {
    ...cfg,
    appTreasuryPiBalance: cfg.appWalletPiBalance,
    dailyRates: {
      ...DEFAULT_MARKET_CONFIG.dailyRates,
      ...(cfg.dailyRates || {}),
      EGP: cfg.usdToEgpRate,
    },
  };
  localStorage.setItem(MARKET_CONFIG_KEY, JSON.stringify(syncedConfig));
}

// 1. دالتك الأصلية (تعمل مع لوحة تحكم الأدمن وباقي ملفات المشروع القديمة)
export function calculateSettlementPlan(
  baseValueUsd: number,
  hasEnoughUserPi: boolean
): SettlementPlan {
  const cfg = getPiMarketConfig();

  if (hasEnoughUserPi) {
    const requiredPi = Number((baseValueUsd / cfg.internalNetworkRateUsd).toFixed(2));
    return {
      customerType: "pi_member",
      requiredPi,
      fromAppWalletPi: 0,
      buyFromExchangePi: 0,
      totalUsd: Number(baseValueUsd.toFixed(2)),
      totalEgp: Math.round(baseUsdValue(baseValueUsd, cfg.usdToEgpRate)),
      rateUsedUsd: cfg.internalNetworkRateUsd,
    };
  }

  const requiredPi = Number((baseValueUsd / cfg.globalExchangeRateUsd).toFixed(2));
  const fromAppWalletPi = Math.min(cfg.appWalletPiBalance, requiredPi);
  const buyFromExchangePi = Number(Math.max(0, requiredPi - fromAppWalletPi).toFixed(2));

  return {
    customerType: "external_or_cash",
    requiredPi,
    fromAppWalletPi,
    buyFromExchangePi,
    totalUsd: Number(baseValueUsd.toFixed(2)),
    totalEgp: Math.round(baseUsdValue(baseValueUsd, cfg.usdToEgpRate)),
    rateUsedUsd: cfg.globalExchangeRateUsd,
  };
}

// 2. دالة التسوية والموافقة اللحظية للطباعة والعقود
export function resolvePiContractSettlement(
  baseInternalPiPrice: number,
  clientWalletPiBalance: number,
  payCashIfInsufficient: boolean
): SettlementCalculation {
  const cfg = getPiMarketConfig();
  const baseUsdValue = baseInternalPiPrice * cfg.internalNetworkRateUsd;

  let method: PiSettlementMethod = "INTERNAL_PI_WALLET";
  let methodTitleAr = "تسوية مباشرة من محفظة العميل (السعر التوافقي الداخلي لشبكة Pi)";
  let piRequired = baseInternalPiPrice;
  let appliedPiRateUsd = cfg.internalNetworkRateUsd;

  if (clientWalletPiBalance < baseInternalPiPrice && payCashIfInsufficient) {
    piRequired = Number((baseUsdValue / cfg.globalExchangeRateUsd).toFixed(2));
    appliedPiRateUsd = cfg.globalExchangeRateUsd;

    if (cfg.appWalletPiBalance >= piRequired) {
      method = "APP_TREASURY_SWAP";
      methodTitleAr = "سداد نقدي (كاش) + تغطية وشراء Pi من محفظة التطبيق بسعر المنصات اليومي";
    } else {
      method = "EXTERNAL_EXCHANGE_BUY";
      methodTitleAr = "سداد نقدي (كاش) + أمر شراء فوري للـ Pi من المنصات العالمية بسعر اليوم";
    }
  }

  const totalUsd = Number(baseUsdValue.toFixed(2));

  return {
    method,
    methodTitleAr,
    piRequired,
    appliedPiRateUsd,
    totalUsd,
    currenciesBreakdown: {
      egp: Math.round(totalUsd * cfg.usdToEgpRate).toLocaleString("en-US"),
      sar: Math.round(totalUsd * cfg.dailyRates.SAR).toLocaleString("en-US"),
      aed: Math.round(totalUsd * cfg.dailyRates.AED).toLocaleString("en-US"),
      eur: Number((totalUsd * cfg.dailyRates.EUR).toFixed(2)).toLocaleString("en-US"),
    },
  };
}

function baseUsdValue(usd: number, rate: number): number {
  return usd * rate;
}