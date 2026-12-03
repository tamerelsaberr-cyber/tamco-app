export type SupportedCurrency = "PI" | "USD" | "EGP" | "SAR" | "AED" | "EUR";
export type PaymentSettlementType = "DIRECT_PI" | "CASH_FROM_POOL" | "CASH_EXCHANGE_BUY" | "SPLIT_50_50";

export interface LiveRates {
  piToUsd: number;
  usdToCurrency: Record<SupportedCurrency, number>;
  bufferPercent: number;
  updatedAt: string;
}

export interface SettlementCalculation {
  currency: SupportedCurrency;
  piRequired: number;
  effectivePiRateInCurrency: number;
  totalCustomerCashAmount: number;
  settlementSource: PaymentSettlementType;
  rateLockedUntil: string;
  netProfitBreakdown: {
    grossAmountPi: number;
    manufacturingCostPi: number;
    netProfitPi: number;
    appShare70Pi: number;
    piNetworkShare30Pi: number;
  };
}

export const DEFAULT_RATES: LiveRates = {
  piToUsd: 1.0,
  usdToCurrency: {
    PI: 1.0,
    USD: 1.0,
    EGP: 50.0,
    SAR: 3.75,
    AED: 3.67,
    EUR: 0.92,
  },
  bufferPercent: 1.5,
  updatedAt: new Date().toISOString(),
};

export function calculateHybridSettlement(params: {
  amountInPi: number;
  manufacturingCostInPi: number;
  selectedCurrency: SupportedCurrency;
  payWithCash: boolean;
  isSplit5050?: boolean;
  appWalletPiBalance: number;
  rates?: LiveRates;
}): SettlementCalculation {
  const rates = params.rates || DEFAULT_RATES;
  const {
    amountInPi,
    manufacturingCostInPi,
    selectedCurrency,
    payWithCash,
    isSplit5050 = false,
    appWalletPiBalance,
  } = params;

  const basePiPriceInCurrency = rates.piToUsd * rates.usdToCurrency[selectedCurrency];
  const bufferMultiplier =
    selectedCurrency === "PI" || !payWithCash ? 1 : 1 + rates.bufferPercent / 100;
  const effectivePiRateInCurrency = Number(
    (basePiPriceInCurrency * bufferMultiplier).toFixed(4)
  );

  let settlementSource: PaymentSettlementType = "DIRECT_PI";
  if (isSplit5050) {
    settlementSource = "SPLIT_50_50";
  } else if (payWithCash || selectedCurrency !== "PI") {
    settlementSource =
      appWalletPiBalance >= amountInPi ? "CASH_FROM_POOL" : "CASH_EXCHANGE_BUY";
  }

  const totalCustomerCashAmount = Number(
    (amountInPi * effectivePiRateInCurrency).toFixed(2)
  );

  const rateLockedUntil = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  const netProfitPi = Math.max(0, Number((amountInPi - manufacturingCostInPi).toFixed(4)));
  const appShare70Pi = Number((netProfitPi * 0.7).toFixed(4));
  const piNetworkShare30Pi = Number((netProfitPi * 0.3).toFixed(4));

  return {
    currency: selectedCurrency,
    piRequired: amountInPi,
    effectivePiRateInCurrency,
    totalCustomerCashAmount,
    settlementSource,
    rateLockedUntil,
    netProfitBreakdown: {
      grossAmountPi: amountInPi,
      manufacturingCostPi: manufacturingCostInPi,
      netProfitPi,
      appShare70Pi,
      piNetworkShare30Pi,
    },
  };
}
