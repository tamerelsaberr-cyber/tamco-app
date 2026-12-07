import { WoodType, RouterBitType, WOOD_SPECS, ROUTER_BITS } from "./cnc-types";

export interface CncQuoteResult {
  estimatedMinutes: number;
  machineCostPi: number;
  designFilePricePi: number;
  totalPricePi: number;
  areaSqMeter: number;
}

export function calculateCncQuote(params: {
  widthMm: number;
  heightMm: number;
  depthMm: number;
  wood: WoodType;
  bit: RouterBitType;
  designBasePricePi: number;
  workshopHourlyRatePi?: number;
}): CncQuoteResult {
  const {
    widthMm,
    heightMm,
    depthMm,
    wood,
    bit,
    designBasePricePi,
    workshopHourlyRatePi = 15,
  } = params;

  const woodSpec = WOOD_SPECS[wood];
  const bitSpec = ROUTER_BITS[bit];

  const areaSqMeter = Number(((widthMm / 1000) * (heightMm / 1000)).toFixed(3));
  const depthPasses = Math.max(1, Math.ceil(depthMm / 4));

  const estimatedPathLengthMm = areaSqMeter * 45000 * depthPasses;
  const rawMinutes = (estimatedPathLengthMm / bitSpec.feedRateMmPerMin) * woodSpec.hardnessFactor;
  const estimatedMinutes = Math.max(5, Math.round(rawMinutes));

  const machineCostPi = Number(((estimatedMinutes / 60) * workshopHourlyRatePi).toFixed(2));
  const totalPricePi = Number((machineCostPi + designBasePricePi).toFixed(2));

  return {
    estimatedMinutes,
    machineCostPi,
    designFilePricePi: designBasePricePi,
    totalPricePi,
    areaSqMeter,
  };
}