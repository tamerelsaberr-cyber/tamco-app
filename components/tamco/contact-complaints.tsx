"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ExternalLink,
  MessageSquareWarning,
  CheckCircle2,
} from "lucide-react";

type MessageCategory = "استفسار" | "شكوى" | "اقتراح";

export function ContactComplaints() {
  const [msgType, setMsgType] = useState<MessageCategory>("استفسار");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setName("");
      setPhone("");
      setMessage("");
    }, 4000);
  };

  return (
    <section id="contact" className="max-w-3xl mx-auto mb-6">
      <div className="bg-white border border-[#E6DCD3] rounded-2xl p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E6DCD3]">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#3D2414]">
            <a
              href="mailto:tamerelsaberr@gmail.com"
              className="flex items-center gap-1.5 font-bold hover:text-[#C88A4B] transition"
            >
              <Mail className="w-4 h-4 text-[#C88A4B]" />
              <span dir="ltr">tamerelsaberr@gmail.com</span>
            </a>

            <a
              href="tel:+201002983878"
              className="flex items-center gap-1.5 font-bold hover:text-[#C88A4B] transition"
            >
              <Phone className="w-4 h-4 text-[#05C3A2]" />
              <span dir="ltr">+20 1002983878</span>
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowMap(!showMap)}
              className="flex items-center gap-1 text-xs font-bold bg-[#FAF7F4] hover:bg-[#EFE6DD] text-[#3D2414] border border-[#E6DCD3] px-2.5 py-1.5 rounded-xl transition"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C88A4B]" />
              <span>
                {showMap ? "إخفاء الخريطة" : "دمياط، مصر (الموقع)"}
              </span>
            </button>
            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              title="فتح موقع دمياط على خرائط جوجل"
              className="p-1.5 rounded-xl bg-[#3D2414] text-white hover:bg-[#2C1810] transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {showMap && (
          <div className="mb-3 rounded-xl overflow-hidden border border-[#E6DCD3]">
            <iframe
              title="معارض وورش تامكو - دمياط، مصر"
              src="https://openstreetmap.org"
              className="w-full h-48 border-0"
              loading="lazy"
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#3D2414]">
              <MessageSquareWarning className="w-4 h-4 text-[#C88A4B]" />
              <span>الدعم والاستفسارات والشكاوى</span>
            </span>

            <div className="flex gap-1">
              {(["استفسار", "شكوى", "اقتراح"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setMsgType(type)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    msgType === type
                      ? "bg-[#3D2414] text-white"
                      : "bg-[#FAF7F4] text-[#6B5344] border border-[#E6DCD3]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              required
              placeholder="الاسم الكامل"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]"
            />
            <input
              type="tel"
              dir="ltr"
              placeholder="+20 100 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]"
            />
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              required
              placeholder={`اكتب تفاصيل الـ ${msgType} هنا...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]"
            />
            <button
              type="submit"
              className="shrink-0 bg-[#05C3A2] hover:bg-[#049E8A] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>إرسال</span>
            </button>
          </div>

          {sent && (
            <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                تم استلام رسالتك ({msgType}) بنجاح. سيتواصل معك فريق دعم تامكو دمياط قريباً.
              </span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
