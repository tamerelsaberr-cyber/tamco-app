"use client";

import { useState, useEffect } from "react";
import { Hammer, Lock, Camera, Mic, CheckCircle2, Wallet, Ruler } from "lucide-react";

interface WorkshopOrder {
  id: string;
  title: string;
  specialty: "نجارة" | "تنجيد" | "دهانات";
  dimensions: string;
  notes: string;
  status: "جديد" | "قيد التنفيذ" | "جاهز للتسليم";
  agreedFeeEgp: number;
}

const DEMO_ORDERS: WorkshopOrder[] = [
  {
    id: "DM-104",
    title: "غرفة نوم مودرن - خشب زان",
    specialty: "نجارة",
    dimensions: "سرير 180×200 سم + دولاب 240×220 سم",
    notes: "تشطيب كبس قشرة قرو طبيعي حسب مخطط العميل",
    status: "قيد التنفيذ",
    agreedFeeEgp: 14500,
  },
  {
    id: "DM-105",
    title: "طقم صالون نيو كلاسيك",
    specialty: "تنجيد",
    dimensions: "كنبة 220 سم + 2 فوتيه 85 سم",
    notes: "إسفنج سوفت كثافة 35 + قماش كتان معالج",
    status: "جديد",
    agreedFeeEgp: 8200,
  },
];

export function WorkshopPortal() {
  const [pinCode, setPinCode] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [specialty, setSpecialty] = useState<"الكل" | "نجارة" | "تنجيد" | "دهانات">("الكل");
  const [orders, setOrders] = useState<WorkshopOrder[]>(DEMO_ORDERS);
  const [uploadedMedia, setUploadedMedia] = useState<Record<string, string>>({});
  const [voiceNoteStatus, setVoiceNoteStatus] = useState<Record<string, string>>({});
  const [latestClientRoom, setLatestClientRoom] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("tamco_room_measurements");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.length && parsed.width) {
          setLatestClientRoom(`${parsed.roomType}: ${parsed.length}×${parsed.width} سم`);
        }
      } catch {}
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinCode.trim().length >= 4) {
      setIsAuthenticated(true);
    }
  };

  const handleMediaUpload = (orderId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedMedia((prev) => ({ ...prev, [orderId]: URL.createObjectURL(file) }));
  };

  const toggleVoiceNote = (orderId: string) => {
    setVoiceNoteStatus((prev) => ({
      ...prev,
      [orderId]:
        prev[orderId] === "recording"
          ? "تم إرسال الرسالة الصوتية للعميل والإدارة ✓"
          : "recording",
    }));
  };

  const advanceStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: o.status === "جديد" ? "قيد التنفيذ" : "جاهز للتسليم" }
          : o
      )
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-2xl p-5 border border-[#E6DCD3] shadow-sm my-6">
        <div className="flex items-center gap-2 text-[#3D2414] font-bold mb-2">
          <Lock className="w-5 h-5 text-[#C88A4B]" />
          <h2>بوابة ورش دمياط المغلقة (دخول الحرفيين)</h2>
        </div>
        <p className="text-xs text-[#6B5344] mb-4">
          هذه البوابة مخصصة لورش التصنيع المعتمدة لدى نامكو. أدخل كود الورشة المكون من 4 أرقام:
        </p>
        <form onSubmit={handleLogin} className="space-y-3">
          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            placeholder="أدخل كود الورشة (مثال: 1234)"
            value={pinCode}
            onChange={(e) => setPinCode(e.target.value)}
            className="w-full text-center tracking-widest text-lg font-bold bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl py-2.5"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#3D2414] text-white font-bold text-sm hover:bg-[#2C1810]"
          >
            دخول الورشة
          </button>
        </form>
      </div>
    );
  }

  const visibleOrders =
    specialty === "الكل" ? orders : orders.filter((o) => o.specialty === specialty);

  return (
    <section className="max-w-2xl mx-auto bg-white rounded-2xl p-4 border border-[#E6DCD3] shadow-sm my-4">
      <div className="flex items-center justify-between border-b border-[#E6DCD3] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Hammer className="w-5 h-5 text-[#C88A4B]" />
          <div>
            <h2 className="text-base font-bold text-[#3D2414]">بوابة ورشة دمياط</h2>
            <p className="text-[11px] text-[#8C6D59]">واجهة متابعة التصنيع والتسوية المالية</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsAuthenticated(false)}
          className="text-xs text-red-700 font-bold px-2.5 py-1 rounded-lg bg-red-50"
        >
          خروج
        </button>
      </div>

      {/* تنبيه بالمقاسات القادمة من الاستوديو */}
      {latestClientRoom && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 mb-3 flex items-center gap-2 text-xs text-amber-900">
          <Ruler className="w-4 h-4 text-[#C88A4B] shrink-0" />
          <span>مقاس عميل جديد وارد من الاستوديو: <strong>{latestClientRoom}</strong></span>
        </div>
      )}

      {/* تصفية حسب تخصص الورشة */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto">
        {(["الكل", "نجارة", "تنجيد", "دهانات"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setSpecialty(tab)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              specialty === tab
                ? "bg-[#3D2414] text-white"
                : "bg-[#FAF7F4] text-[#6B5344] border border-[#E6DCD3]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* قائمة أوامر الشغل */}
      <div className="space-y-3">
        {visibleOrders.map((order) => (
          <div key={order.id} className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-3.5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-extrabold text-[#C88A4B]">
                أمر شغل #{order.id} • {order.specialty}
              </span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white border border-[#E6DCD3] text-[#3D2414]">
                {order.status}
              </span>
            </div>

            <h3 className="text-sm font-bold text-[#3D2414] mb-1">{order.title}</h3>
            <p className="text-xs text-[#6B5344] mb-1">
              <strong>المقاسات الصافية:</strong> {order.dimensions}
            </p>
            <p className="text-xs text-[#6B5344] mb-3">
              <strong>ملاحظات الحرفي:</strong> {order.notes}
            </p>

            {/* معاينة الصورة/الفيديو المرفوع من الورشة */}
            {uploadedMedia[order.id] && (
              <img
                src={uploadedMedia[order.id]}
                alt="توثيق الورشة"
                className="w-full h-32 object-cover rounded-lg mb-2.5 border border-[#E6DCD3]"
              />
            )}

            {/* أزرار الحرفي السريعة (صور/فيديو + تسجيل صوتي) */}
            <div className="grid grid-cols-2 gap-2 mb-2.5">
              <label className="cursor-pointer flex items-center justify-center gap-1.5 bg-white border border-[#E6DCD3] hover:border-[#C88A4B] text-[#3D2414] text-xs font-bold py-2 rounded-lg">
                <Camera className="w-4 h-4 text-[#C88A4B]" />
                <span>رفع صورة / فيديو</span>
                <input
                  type="file"
                  accept="image/*,video/*"
                  capture="environment"
                  onChange={(e) => handleMediaUpload(order.id, e)}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => toggleVoiceNote(order.id)}
                className={`flex items-center justify-center gap-1.5 text-xs font-bold py-2 rounded-lg border ${
                  voiceNoteStatus[order.id] === "recording"
                    ? "bg-red-600 text-white border-red-600"
                    : "bg-white border-[#E6DCD3] text-[#3D2414]"
                }`}
              >
                <Mic className="w-4 h-4 text-[#C88A4B]" />
                <span>
                  {voiceNoteStatus[order.id] === "recording" ? "إيقاف وإرسال" : "تسجيل صوتي"}
                </span>
              </button>
            </div>

            {voiceNoteStatus[order.id] && voiceNoteStatus[order.id] !== "recording" && (
              <p className="text-[11px] font-bold text-emerald-700 mb-2">
                {voiceNoteStatus[order.id]}
              </p>
            )}

            {/* التسوية المالية وتحديث الحالة */}
            <div className="flex items-center justify-between pt-2.5 border-t border-[#E6DCD3]">
              <span className="flex items-center gap-1 text-xs font-bold text-[#3D2414]">
                <Wallet className="w-3.5 h-3.5 text-[#05C3A2]" />
                المستحق: {order.agreedFeeEgp.toLocaleString()} ج.م
              </span>

              {order.status !== "جاهز للتسليم" ? (
                <button
                  type="button"
                  onClick={() => advanceStatus(order.id)}
                  className="bg-[#05C3A2] hover:bg-[#049E8A] text-white text-xs font-bold px-3 py-1.5 rounded-lg"
                >
                  تحديث المرحلة ←
                </button>
              ) : (
                <span className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  مُسلّم للإدارة
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
