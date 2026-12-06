export interface PiMarketConfig {
  internalNetworkRateUsd: number;
  globalExchangeRateUsd: number;
  usdToEgpRate: number;
  appWalletPiBalance: number;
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

const MARKET_CONFIG_KEY = "tamco_pi_market_config";

export const DEFAULT_MARKET_CONFIG: PiMarketConfig = {
  internalNetworkRateUsd: 30,
  globalExchangeRateUsd: 1.5,
  usdToEgpRate: 50,
  appWalletPiBalance: 250,
};

export function getPiMarketConfig(): PiMarketConfig {
  if (typeof window === "undefined") return DEFAULT_MARKET_CONFIG;
  const saved = localStorage.getItem(MARKET_CONFIG_KEY);
  if (!saved) return DEFAULT_MARKET_CONFIG;
  try {
    return { ...DEFAULT_MARKET_CONFIG, ...JSON.parse(saved) };
  } catch {
    return DEFAULT_MARKET_CONFIG;
  }
}

export function savePiMarketConfig(cfg: PiMarketConfig): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(MARKET_CONFIG_KEY, JSON.stringify(cfg));
}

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

function baseUsdValue(usd: number, rate: number): number {
  return usd * rate;
}