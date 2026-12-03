"use client";

import { useState } from "react";
import { X, Upload, Store, ShieldCheck, Loader2 } from "lucide-react";
import { createSafePiPayment, isPiBrowser } from "../../lib/pi-sdk";
import { PaidAd } from "./showrooms-data";
import { AdBookingPayment } from "./ad-booking-payment";

interface AdBookingModalProps {
  onClose: () => void;
  onSuccess?: (newAd: PaidAd) => void;
}

export function AdBookingModal({ onClose, onSuccess }: AdBookingModalProps) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("مصر");
  const [city, setCity] = useState("دمياط");
  const [tagline, setTagline] = useState("");
  const [imagePreview, setImagePreview] = useState("/images/classic-sofa.jpg");
  const [plan, setPlan] = useState<"standard" | "vip">("vip");
  const [paymentMethod, setPaymentMethod] = useState<"pi" | "cash">("pi");
  const [cashSubMethod, setCashSubMethod] = useState("انستاباي / تحويل بنكي");
  const [receiptRef, setReceiptRef] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const pricePer = plan === "vip" ? 0.003 : 0.001;
  const priceEgp = plan === "vip" ? 500 : 200;

  const buildNewShowroom = (): PaidAd => ({
    id: `ad-custom-${Date.now()}`,
    showroomName: name.trim(),
    city,
    country,
    region: country === "مصر" ? (city.includes("دمياط") ? "damietta" : "egypt") : "gulf",
    headline: tagline.trim() || "أرقى تشكيلات الأثاث الدمياطي الفاخر بضمان معتمد",
    offerTag: plan === "vip" ? "راعي VIP • بث مباشر" : "معرض معتمد",
    coverImage: imagePreview,
    isLiveNow: plan === "vip",
    liveFeePi: pricePer,
    zones: [
      {
        id: `z-${Date.now()}`,
        title: "صالة العرض الرئيسية",
        image: imagePreview,
        description: tagline.trim() || "تشكيلة متنوعة من الأثاث الدمياطي الفاخر.",
        woodDetails: "خشب زان طبيعي • ضمان 10 سنوات",
      },
    ],
  });

  const handleConfirmAndPay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setStatusMsg("يرجى إدخال اسم المعرض أو المصنع.");
      return;
    }

    if (paymentMethod === "pi") {
      setIsPaying(true);
      setStatusMsg("جاري تجهيز معاملة الدفع عبر Pi Network...");
      const result: any = await createSafePiPayment(
        {
          amount: pricePer,
          memo: `حجز إعلان معرض: ${name} (${plan === "vip" ? "VIP" : "قياسية"})`,
          metadata: { type: "showroom_ad", name, country, city, plan },
        },
        (msg) => setStatusMsg(msg)
      );
      setIsPaying(false);

      if (result?.ok) {
        onSuccess?.(buildNewShowroom());
        onClose();
      } else if (!isPiBrowser()) {
        setStatusMsg("للدفع بعملة Pi افتح التطبيق داخل Pi Browser، أو اختر الدفع بالعملة الورقية / كاش.");
      }
      return;
    }

    if (!receiptRef.trim()) {
      setStatusMsg("يرجى إدخال رقم هاتف التواصل أو مرجع التحويل لتأكيد الحجز النقدي.");
      return;
    }
    onSuccess?.(buildNewShowroom());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="bg-white w-full max-w-md rounded-2xl p-5 border border-[#E6DCD3] shadow-xl relative max-h-[90vh] overflow-y-auto">
        <button type="button" onClick={onClose} aria-label="إغلاق" className="absolute top-4 left-4 p-1.5 rounded-lg text-[#6B5344] hover:bg-[#FAF7F4]">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-3">
          <Store className="w-5 h-5 text-[#C88A4B]" />
          <h2 className="text-base font-extrabold text-[#3D2414]">إضافة معرض للوحة الإعلانية</h2>
        </div>

        <form onSubmit={handleConfirmAndPay} className="space-y-3">
          <input type="text" required placeholder="اسم المعرض أو المصنع" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]" />

          <div className="grid grid-cols-2 gap-2">
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]">
              <option value="مصر">مصر</option>
              <option value="السعودية">السعودية</option>
              <option value="الإمارات">الإمارات</option>
              <option value="الكويت">الكويت</option>
              <option value="دولي">شحن دولي</option>
            </select>
            <input type="text" placeholder="المدينة (مثل: دمياط)" value={city} onChange={(e) => setCity(e.target.value)} className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]" />
          </div>

          <label className="flex items-center justify-center gap-2 w-full bg-[#FAF7F4] hover:bg-[#EFE6DD] border border-dashed border-[#C88A4B] rounded-xl py-2 text-xs font-bold text-[#3D2414] cursor-pointer transition">
            <Upload className="w-4 h-4 text-[#C88A4B]" />
            <span>رفع صورة واجهة المعرض</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => typeof reader.result === "string" && setImagePreview(reader.result);
                reader.readAsDataURL(file);
              }}
              className="hidden"
            />
          </label>

          <textarea rows={2} placeholder="نبذة مختصرة عن منتجات المعرض والعروض المتاحة..." value={tagline} onChange={(e) => setTagline(e.target.value)} className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]" />

          <AdBookingPayment
            plan={plan}
            onPlanChange={setPlan}
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
            cashSubMethod={cashSubMethod}
            onCashSubMethodChange={setCashSubMethod}
            receiptRef={receiptRef}
            onReceiptRefChange={setReceiptRef}
          />

          {statusMsg && (
            <p className="text-[11px] font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
              {statusMsg}
            </p>
          )}

          <button type="submit" disabled={isPaying} className="w-full py-2.5 rounded-xl bg-[#3D2414] hover:bg-[#2C1810] disabled:opacity-60 text-white text-xs font-bold flex items-center justify-center gap-2 transition">
            {isPaying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#C88A4B]" />
                <span>جاري التنفيذ...</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#05C3A2]" />
                <span>{paymentMethod === "pi" ? `تأكيد الحجز والدفع (${pricePer} Pi)` : `تأكيد الحجز النقدي (${priceEgp} ج.م)`}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
