import { FinanceCurrenciesSection } from "./FinanceCurrenciesSection";
import React from "react";
import { MediaSection } from "./MediaSection";
import { OrdersSection } from "./OrdersSection";
import { AdsSection } from "./AdsSection";
import { OperationsLinks } from "./ContractsSection";
import { SectionLock, AuditEntry } from "./SectionLock";
import { ApprovalQueue, PendingAction } from "./ApprovalQueue";
import { AdminInbox, InboxMessage } from "./AdminInbox";
import { ShowroomsSection } from "./ShowroomsSection";
import { CncPackagesSection } from "./CncPackagesSection";
import { BannersSection } from "./BannersSection";
import { CustomOrdersSection } from "./CustomOrdersSection";
import { DesignersSection } from "./DesignersSection";
import { ShippingWarrantySection } from "./ShippingWarrantySection";
import { StaffRolesSection } from "./StaffRolesSection";
import { ReviewsSection } from "./ReviewsSection";
import { Studio3dSection } from "./Studio3dSection";
import { SmartContractsSection } from "./SmartContractsSection";
import WorkshopsPortalSection from "./WorkshopsPortalSection";
import { PaidAdsSection } from "./PaidAdsSection";
import { DualWalletPanel } from "./DualWalletPanel";
import { SocialLinksSection } from "./SocialLinksSection";

export function AdminTabsContent(props: {
  tab: string;
  tabsList: readonly { id: string; label: string }[];
  setTab: (id: any) => void;
  secret: string;
  isSuperAdmin: boolean;
  unlocked: Record<string, string>;
  onUnlock: (id: string, label: string, staff: string, role: string) => void;
  onAction: (label: string, msg: string) => void;
  pending: PendingAction[];
  onApprove: (item: PendingAction) => void;
  onReject: (item: PendingAction) => void;
  messages: InboxMessage[];
  sender: string;
  onSend: (sub: string, body: string) => void;
  onRead: (id: string) => void;
  onReply: (id: string, txt: string) => void;
  logs: AuditEntry[];
}) {
  const { tab, secret, isSuperAdmin, unlocked, onUnlock, onAction } = props;

  if (tab === "dashboard") {
    return (
      <div className="space-y-4">
        <ApprovalQueue
          items={props.pending}
          isSuperAdmin={isSuperAdmin}
          onApprove={props.onApprove}
          onReject={props.onReject}
        />
        <AdminInbox
          messages={props.messages}
          isSuperAdmin={isSuperAdmin}
          activeSender={props.sender}
          onSend={props.onSend}
          onMarkRead={props.onRead}
          onReply={props.onReply}
        />
        <div className="rounded-2xl border border-[#C5A059]/50 bg-[#FFFDF9] p-5 text-sm font-bold shadow-sm">
          <h3 className="mb-3 text-sm font-bold text-[#754E1A]">
            سجل الرقابة المباشر (Audit Log)
          </h3>
          {props.logs.length === 0 ? (
            <p className="text-[#7A624D]">لا توجد حركات مسجلة حالياً.</p>
          ) : (
            <ul className="space-y-2">
              {props.logs.map((log, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-[#C5A059]/30 bg-[#F7F3EB] px-3.5 py-2.5 text-[#4A300D]"
                >
                  <span className="font-bold text-[#754E1A]">[{log.time}]</span>{" "}
                  <strong>{log.staff}</strong> — ({log.section}): {log.action}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    );
  }

  const sectionMap: Record<string, { label: string; node: React.ReactNode }> = {
    products: { label: "الأقسام والمنتجات", node: <MediaSection adminSecret={secret} onStatus={(m) => onAction("الأقسام والمنتجات", m)} /> },
    social_links: { label: "روابط التواصل", node: <SocialLinksSection onStatus={(m) => onAction("روابط التواصل", m)} /> },
    showrooms: { label: "معارض دمياط", node: <ShowroomsSection onStatus={(m) => onAction("معارض دمياط", m)} /> },
    paid_ads: { label: "الإعلانات المدفوعة", node: <PaidAdsSection onStatus={(m) => onAction("الإعلانات المدفوعة", m)} /> },
    custom_manufacturing: { label: "التصنيع والمقاولات", node: <CustomOrdersSection onStatus={(m) => onAction("التصنيع والمقاولات", m)} /> },
    designers: { label: "المصممون", node: <DesignersSection onStatus={(m) => onAction("المصممون", m)} /> },
    reviews: { label: "تقييمات العملاء", node: <ReviewsSection onStatus={(m) => onAction("تقييمات العملاء", m)} /> },
    studio_3d: { label: "استوديو 3D", node: <Studio3dSection onStatus={(m) => onAction("استوديو 3D", m)} /> },
    ai_assistant: { label: "المساعد الذكي AI", node: <OperationsLinks group="studio_cnc" /> },
    cnc_packages: { label: "باقات وملفات CNC", node: <CncPackagesSection onStatus={(m) => onAction("باقات وملفات CNC", m)} /> },
    orders: { label: "الطلبات والمشتريات", node: <OrdersSection onStatus={(m) => onAction("الطلبات والمشتريات", m)} /> },
    finance_currencies: { label: "المحاسبة والعملات", node: <FinanceCurrenciesSection onStatus={(m) => onAction("المحاسبة والعملات", m)} /> },
    carpentry_tools: { label: "بوابة الورش والنجارين", node: <WorkshopsPortalSection /> },
    pi_payments: { label: "مدفوعات Pi", node: <FinanceCurrenciesSection onStatus={(m) => onAction("مدفوعات Pi", m)} /> },
    smart_contracts: { label: "العقود الذكية", node: <SmartContractsSection onStatus={(m) => onAction("العقود الذكية", m)} /> },
    shipping_warranty: { label: "الشحن والضمان", node: <ShippingWarrantySection onStatus={(m) => onAction("الشحن والضمان", m)} /> },
  };

  const current = sectionMap[tab];
  if (!current) return null;

  return (
    <SectionLock
      sectionId={tab}
      sectionLabel={current.label}
      unlockedBy={unlocked[tab] || null}
      onUnlock={(s, r) => onUnlock(tab, current.label, s, r)}
    >
      {current.node}
    </SectionLock>
  );
}