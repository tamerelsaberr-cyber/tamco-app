export type MilestoneItem = {
  id: string;
  title: string;
  paymentPct: number;
  materialSpecs: string;
  clientApproved: boolean;
  paid: boolean;
};

export type ChangeOrderItem = {
  id: string;
  description: string;
  costEgp: number;
  bearer: "client" | "app_error";
  addedDays: number;
  createdAt: string;
};

export type SmartContractRecord = {
  id: string;
  clientName: string;
  clientType: "pi" | "cash";
  totalEgp: number;
  deliveryDate: string;
  milestones: MilestoneItem[];
  changeOrders: ChangeOrderItem[];
};

export const INITIAL_CONTRACT: SmartContractRecord = {
  id: "CNT-2027-01",
  clientName: "أحمد محمود (@ahmed_pi)",
  clientType: "pi",
  totalEgp: 40000,
  deliveryDate: "2027-02-15",
  milestones: [
    { id: "ms-1", title: "1. توقيع العقد واعتماد التصميم (50% مقدم)", paymentPct: 50, materialSpecs: "خشب زان أحمر مبخر + أبلكاش سيه", clientApproved: true, paid: true },
    { id: "ms-2", title: "2. مرحلة النجارة وتجميع الهيكل", paymentPct: 15, materialSpecs: "فحص التجميع والكبس قبل الدهان", clientApproved: false, paid: false },
    { id: "ms-3", title: "3. الدهان والتنجيد والإكسسوارات", paymentPct: 15, materialSpecs: "دهان دوكو فرن + مقابض نحاس تركي + قماش كتان", clientApproved: false, paid: false },
    { id: "ms-4", title: "4. التغليف الآمن بالورشة", paymentPct: 10, materialSpecs: "تغليف بابلز وكرتون مقوى + صور وفيديو قبل التحميل", clientApproved: false, paid: false },
    { id: "ms-5", title: "5. الشحن والاستلام النهائي", paymentPct: 10, materialSpecs: "معاينة العميل عند الاستلام", clientApproved: false, paid: false },
  ],
  changeOrders: [],
};