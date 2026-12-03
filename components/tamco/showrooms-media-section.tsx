"use client";

import { useState } from "react";
import {
  Store,
  Video,
  Megaphone,
  MapPin,
  FileCheck2,
  Sparkles,
  CheckCircle2,
  Radio,
  Globe,
  ShieldCheck,
} from "lucide-react";

interface Showroom {
  id: string;
  name: string;
  city: string;
  country: string;
  category: string;
  isLive: boolean;
  smartCommission: number;
  liveFeePi: number;
}

const PARTICIPATING_SHOWROOMS: Showroom[] = [
  {
    id: "sh-damietta-01",
    name: "معارض دمياط الملكية للأثاث",
    city: "دمياط",
    country: "مصر",
    category: "غرف نوم وصالونات كلاسيك",
    isLive: true,
    smartCommission: 30,
    liveFeePi: 0.0005,
  },
  {
    id: "sh-cairo-02",
    name: "مودرن هوم جاليري",
    city: "القاهرة",
    country: "مصر",
    category: "أثاث مودرن وركنات",
    isLive: true,
    smartCommission: 30,
    liveFeePi: 0.0005,
  },
  {
    id: "sh-global-03",
    name: "TAMCO Global Partners",
    city: "الرياض / دبي",
    country: "عالمي",
    category: "تصدير وتجهيز فنادق ومكاتب",
    isLive: false,
    smartCommission: 30,
    liveFeePi: 0.0008,
  },
];

const AD_PACKAGES = [
  {
    id: "ad-banner",
    title: "مساحة إعلانية رئيسية",
    desc: "ظهور شعار المعرض ومنتجاته في الواجهة الرئيسية عالمياً",
    pricePer: 0.002,
    duration: "شهرياً",
  },
  {
    id: "ad-media",
    title: "باقة الدعم الإعلامي والترويج",
    desc: "إنتاج فيديو ترويجي + حملة إعلانية ممولة للمعرض",
    pricePer: 0.005,
    duration: "للحملة",
  },
  {
    id: "ad-sponsor",
    title: "رعاية قسم كامل + بث لايف",
    desc: "رعاية حصرية لأحد أقسام التطبيق مع أولوية البث المباشر",
    pricePer: 0.01,
    duration: "شهرياً",
  },
];

export function ShowroomsMediaSection() {
  const [activeTab, setActiveTab] = useState<"showrooms" | "live" | "ads">("showrooms");
  const [selectedShowroom, setSelectedShowroom] = useState<Showroom>(PARTICIPATING_SHOWROOMS[0]);
  const [contractNotice, setContractNotice] = useState<string>("");

  const handleTriggerSmartContract = async (actionTitle: string, amountPi: number, details: string) => {
    setContractNotice("");
    try {
      const piSdk = typeof window !== "undefined" ? (window as any).Pi : null;

      if (piSdk) {
        await piSdk.authenticate(["payments"], () => {});
        await piSdk.createPayment(
          {
            amount: amountPi,
            memo: `TAMCO Smart Contract: ${actionTitle}`,
            metadata: {
              type: "smart_showroom_contract",
              commissionRate: "30%",
              details,
            },
          },
          {
            onReadyForServerApproval: (paymentId: string) => {
              console.log("Smart contract approval:", paymentId);
            },
            onReadyForServerCompletion: (paymentId: string, txid: string) => {
              setContractNotice(
                `تم توثيق العقد الذكي بنجاح (${actionTitle}) - معرّف العملية: ${txid.slice(0, 10)}...`
              );
            },
            onCancel: () => {
              setContractNotice("تم إلغاء عملية التعاقد الذكي.");
            },
            onError: (err: any) => {
              setContractNotice(`تعذر إتمام العقد الذكي: ${err?.message || "خطأ غير متوقع"}`);
            },
          }
        );
      } else {
        setContractNotice(
          `تم تجهيز مسودة العقد الذكي (${actionTitle}) بخصم تلقائي 30% — افتح التطبيق في Pi Browser للتنفيذ الفوري.`
        );
      }
    } catch (error: any) {
      setContractNotice(error?.message || "يرجى المحاولة من داخل متصفح Pi.");
    }
  };

  return (
    <section id="showrooms-media" className="mx-4 mb-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Store className="w-5 h-5 text-[#5C3A21]" />
          <h2 className="text-lg font-bold text-[#3D2414]">
            المعارض المشاركة والدعم الإعلامي
          </h2>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-[#5C3A21] text-white px-2.5 py-1 rounded-full">
          <FileCheck2 className="w-3.5 h-3.5 text-[#E5B87B]" />
          عقود ذكية 30%
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 bg-[#EAE1D8] p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setActiveTab("showrooms")}
          className={`py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === "showrooms"
              ? "bg-[#5C3A21] text-white shadow-sm"
              : "text-[#5C3A21] hover:bg-white/50"
          }`}
        >
          <Store className="w-3.5 h-3.5" />
          <span>المعارض</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("live")}
          className={`py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === "live"
              ? "bg-[#5C3A21] text-white shadow-sm"
              : "text-[#5C3A21] hover:bg-white/50"
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span>تواصل لايف</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("ads")}
          className={`py-2 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
            activeTab === "ads"
              ? "bg-[#5C3A21] text-white shadow-sm"
              : "text-[#5C3A21] hover:bg-white/50"
          }`}
        >
          <Megaphone className="w-3.5 h-3.5" />
          <span>الدعاية والرعاية</span>
        </button>
      </div>

      {activeTab === "showrooms" && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E6DCD3] space-y-3">
          <div className="flex items-center justify-between text-xs text-[#6B5344]">
            <span className="flex items-center gap-1 font-semibold">
              <Globe className="w-4 h-4 text-[#C88A4B]" />
              معارض دمياط، مصر والعالم المعتمدة
            </span>
            <span className="text-[11px] text-emerald-700 font-bold">
              عمولة العقد الذكي: 30%
            </span>
          </div>

          <div className="space-y-2.5">
            {PARTICIPATING_SHOWROOMS.map((room) => (
              <div
                key={room.id}
                className="p-3 rounded-xl bg-[#FAF7F4] border border-[#E6DCD3] flex flex-col gap-2"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#3D2414]">{room.name}</h3>
                    <p className="text-xs text-[#8C6D59] flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C88A4B]" />
                      {room.city} - {room.country} • {room.category}
                    </p>
                  </div>
                  {room.isLive ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-red-600 text-white px-2 py-0.5 rounded-full animate-pulse">
                      <Radio className="w-3 h-3" />
                      مباشر الآن
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold bg-[#E6DCD3] text-[#5C3A21] px-2 py-0.5 rounded-full">
                      حجز مسبق
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#E6DCD3]/70">
                  <span className="text-[11px] text-[#6B5344]">
                    يُطبق عقد ذكي بخصم <strong>30%</strong> تلقائياً عند الشراء
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedShowroom(room);
                      setActiveTab("live");
                    }}
                    className="text-xs font-bold bg-[#C88A4B] hover:bg-[#B5783A] text-white px-3 py-1.5 rounded-lg transition-colors"
                  >
                    دخول المعرض لايف
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "live" && (
        <div className="bg-gradient-to-br from-[#3D2414] to-[#5C3A21] text-white rounded-2xl p-4 shadow-md space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 px-2.5 py-1 rounded-full">
              <Video className="w-4 h-4 text-[#E5B87B]" />
              جولة تسوق حية من مكانك
            </span>
            <span className="text-xs font-bold text-[#E5B87B]">
              {selectedShowroom.name}
            </span>
          </div>

          <p className="text-xs text-white/90 leading-relaxed">
            تواصل بالصوت والصورة مباشرة مع المعرض في <strong>{selectedShowroom.city}</strong> لمعاينة جودة الأخشاب، الدهانات، والأبعاد على الطبيعة دون عناء السفر.
          </p>

          <div className="bg-black/25 rounded-xl p-3 text-xs space-y-1.5 border border-white/10">
            <div className="flex items-center justify-between">
              <span className="text-white/80">رسوم حجز البث المباشر (للعميل):</span>
              <span className="font-bold text-[#E5B87B]">{selectedShowroom.liveFeePi} Pi</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-white/80">نسبة العقد الذكي من مشتريات المعرض:</span>
              <span className="font-bold text-emerald-300">30% تلقائياً</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              handleTriggerSmartContract(
                `بث مباشر - ${selectedShowroom.name}`,
                selectedShowroom.liveFeePi,
         `Live session with ${selectedShowroom.id} - 30% smart commission`
              )
            }
            className="w-full py-3 rounded-xl bg-[#C88A4B] hover:bg-[#B5783A] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Video className="w-4 h-4" />
            <span>بدء جلسة البث المباشر وتفعيل العقد الذكي</span>
          </button>
        </div>
      )}

      {activeTab === "ads" && (
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E6DCD3] space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#5C3A21]">
            <Sparkles className="w-4 h-4 text-[#C88A4B]" />
            <span>باقات الدعاية والرعاية للمعارض والمصانع</span>
          </div>

          <div className="space-y-2.5">
            {AD_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="p-3 rounded-xl bg-[#FDF6EE] border border-[#C88A4B]/40 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-sm font-bold text-[#3D2414]">{pkg.title}</h4>
                  <p className="text-[11px] text-[#6B5344] mt-0.5">{pkg.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleTriggerSmartContract(pkg.title, pkg.pricePer, `Ad Package: ${pkg.id}`)
                  }
                  className="shrink-0 bg-[#5C3A21] hover:bg-[#4A2E1A] text-white text-xs font-bold px-3 py-2 rounded-xl text-center"
                >
                  <div>{pkg.pricePer} Pi</div>
                  <div className="text-[10px] font-normal text-[#E5B87B]">{pkg.duration}</div>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {contractNotice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>{contractNotice}</span>
        </div>
      )}

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#8C6D59]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#5C3A21]" />
        <span>جميع التعاملات والبث المباشر موثقة بعقود ذكية لحفظ حقوق العميل والمعرض</span>
      </div>
    </section>
  );
}       
