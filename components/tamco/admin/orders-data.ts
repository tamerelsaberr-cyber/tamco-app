export type ClientChannel = "pi" | "cash";

export type OrderRecord = {
  id: string;
  customer: string;
  channel: ClientChannel;
  product: string;
  amount: string;
  stage: "مراجعة العقد" | "التصنيع والنجارة" | "التغليف والشحن" | "تم التسليم";
  piTxId?: string;
  date: string;
};

export const INITIAL_ORDERS_LIST: OrderRecord[] = [
  {
    id: "ORD-2027-01",
    customer: "أحمد محمود (@ahmed_pi)",
    channel: "pi",
    product: "غرفة نوم ماستر زان + تسريحة",
    amount: "450 Pi",
    stage: "التصنيع والنجارة",
    piTxId: "pi_tx_994812",
    date: "2027-01-01",
  },
  {
    id: "ORD-2027-02",
    customer: "م. سارة المنصوري (عميل خارجي)",
    channel: "cash",
    product: "طقم أنتريه مودرن 4 قطع",
    amount: "28,500 ج.م",
    stage: "التغليف والشحن",
    date: "2026-12-30",
  },
  {
    id: "ORD-2027-03",
    customer: "طارق العتيبي (@tariq_ksa)",
    channel: "pi",
    product: "سفرة طعام 8 كراسي قشرة أرو",
    amount: "380 Pi",
    stage: "مراجعة العقد",
    piTxId: "pi_tx_994905",
    date: "2027-01-01",
  },
];