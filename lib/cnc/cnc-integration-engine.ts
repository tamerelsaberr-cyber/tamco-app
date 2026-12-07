import { CncQuoteResult } from "./cnc-pricing";
import { WoodType, RouterBitType, WOOD_SPECS, ROUTER_BITS } from "./cnc-types";

export interface CncAccountingLedger {
  workOrderId: string;
  workshopSharePi: number;
  designerRoyaltyPi: number;
  platformFeePi: number;
  netTotalPi: number;
}

export interface CncContractMilestone {
  step: number;
  titleAr: string;
  percentage: number;
  amountPi: number;
  status: "pending" | "in_progress" | "completed";
}

export function buildCncAccountingAndContract(params: {
  designTitle: string;
  wood: WoodType;
  bit: RouterBitType;
  widthMm: number;
  heightMm: number;
  depthMm: number;
  quote: CncQuoteResult;
}) {
  const { quote } = params;
  const workOrderId = `CNC-${Date.now().toString().slice(-6)}`;

  const platformAdminFee = Number((quote.machineCostPi * 0.05).toFixed(2));
  const workshopSharePi = Number((quote.machineCostPi - platformAdminFee).toFixed(2));
  const designerRoyaltyPi = Number((quote.designFilePricePi * 0.7).toFixed(2));
  const platformDesignFee = Number((quote.designFilePricePi * 0.3).toFixed(2));
  const platformFeePi = Number((platformAdminFee + platformDesignFee).toFixed(2));

  const ledger: CncAccountingLedger = {
    workOrderId,
    workshopSharePi,
    designerRoyaltyPi,
    platformFeePi,
    netTotalPi: quote.totalPricePi,
  };

  const m1 = Number((quote.totalPricePi * 0.2).toFixed(2));
  const m2 = Number((quote.totalPricePi * 0.5).toFixed(2));
  const m3 = Number((quote.totalPricePi - m1 - m2).toFixed(2));

  const milestones: CncContractMilestone[] = [
    { step: 1, titleAr: "اعتماد الرسم وتجهيز لوح الخشب", percentage: 20, amountPi: m1, status: "pending" },
    { step: 2, titleAr: "إتمام الحفر على الماكينة ورفع صورة المعاينة", percentage: 50, amountPi: m2, status: "pending" },
    { step: 3, titleAr: "التسليم النهائي والإفراج عن المستحقات", percentage: 30, amountPi: m3, status: "pending" },
  ];

  return {
    ledger,
    milestones,
    woodNameAr: WOOD_SPECS[params.wood].nameAr,
    bitNameAr: ROUTER_BITS[params.bit].nameAr,
  };
}