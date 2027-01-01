export type StaffMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  code: string;
  active: boolean;
};

export type SupportTicket = {
  id: string;
  customerName: string;
  clientType: "pi" | "cash";
  subject: string;
  assignedTo: string;
  status: "open" | "in_progress" | "resolved";
  createdAt: string;
};

export const INITIAL_STAFF: StaffMember[] = [
  { id: "st-1", name: "أ. كريم عبد الله", role: "مدير المبيعات", department: "الطلبات ومدفوعات Pi", code: "TAMCO-SALES-01", active: true },
  { id: "st-2", name: "م. نورهان عادل", role: "مشرفة التصميم و 3D", department: "استوديو 3D و CNC", code: "TAMCO-3D-02", active: true },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  { id: "TCK-104", customerName: "أحمد محمود (Pi)", clientType: "pi", subject: "تعديل مقاس دولاب غرفة النوم قبل الدهان", assignedTo: "أ. كريم عبد الله", status: "open", createdAt: "10:15 ص" },
  { id: "TCK-103", customerName: "شركة النور", clientType: "cash", subject: "تأكيد موعد شحن طقم المكتب للقاهرة", assignedTo: "م. نورهان عادل", status: "in_progress", createdAt: "أمس" },
];