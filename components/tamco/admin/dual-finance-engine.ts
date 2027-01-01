export type ClientType = "pi_network" | "external_cash";

export type DualSettlementInput = {
  clientType: ClientType;
  sectionName: string;
  grossAmountEgp: number;
  manufacturingCostEgp: number;
  piRateEgp: number;
  userAppWalletPi: number;
  platformCommissionPct: number;
};

export type DualSettlementResult = {
  clientType: ClientType;
  showPiDetails: boolean;
  totalPriceEgp: number;
  totalPricePi: number;
  deductedFromWalletPi: number;
  externalPiTopUpNeeded: number;
  platformCommissionPi: number;
  netProfitEgp: number;
  piNetworkShare30PctInPi: number;
  cashCollectedEgp: number;
};

export function calculateDualSettlement(input: DualSettlementInput): DualSettlementResult {
  const rate = Math.max(1, input.piRateEgp);
  const netProfitEgp = Math.max(0, input.grossAmountEgp - input.manufacturingCostEgp);

  if (input.clientType === "external_cash") {
    return {
      clientType: "external_cash",
      showPiDetails: false,
      totalPriceEgp: input.grossAmountEgp,
      totalPricePi: 0,
      deductedFromWalletPi: 0,
      externalPiTopUpNeeded: 0,
      platformCommissionPi: 0,
      netProfitEgp,
      piNetworkShare30PctInPi: 0,
      cashCollectedEgp: input.grossAmountEgp,
    };
  }

  const totalPricePi = Number((input.grossAmountEgp / rate).toFixed(4));
  const deductedFromWalletPi = Number(Math.min(input.userAppWalletPi, totalPricePi).toFixed(4));
  const externalPiTopUpNeeded = Number(Math.max(0, totalPricePi - deductedFromWalletPi).toFixed(4));
  const platformCommissionPi = Number(((totalPricePi * input.platformCommissionPct) / 100).toFixed(4));
  const piNetworkShare30PctInPi = Number(((netProfitEgp * 0.3) / rate).toFixed(4));

  return {
    clientType: "pi_network",
    showPiDetails: true,
    totalPriceEgp: input.grossAmountEgp,
    totalPricePi,
    deductedFromWalletPi,
    externalPiTopUpNeeded,
    platformCommissionPi,
    netProfitEgp,
    piNetworkShare30PctInPi,
    cashCollectedEgp: 0,
  };
}