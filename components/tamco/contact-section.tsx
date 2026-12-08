"use client";

import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle, Languages } from "lucide-react";
import { translateLiveText } from "@/app/tamcoLang";

interface ChatMessage {
  id: string;
  senderName: string;
  originalText: string;
  translatedToArabic: string;
  translatedToClient: string;
  clientLang: string;
  timestamp: string;
}

export function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [activeLang, setActiveLang] = useState("ar");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("tamco_lang") || "ar";
      setActiveLang(savedLang);

      const savedMsgs = localStorage.getItem("tamco_live_messages");
      if (savedMsgs) setMessages(JSON.parse(savedMsgs));
    } catch {}

    const handleLangChange = (e: any) => {
      if (e?.detail) setActiveLang(e.detail);
    };
    window.addEventListener("tamco_lang_change", handleLangChange);
    return () => window.removeEventListener("tamco_lang_change", handleLangChange);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.message.trim()) return;

    setIsTranslating(true);
    try {
      const currentLang = localStorage.getItem("tamco_lang") || activeLang || "ar";

      const [toArabic, toClient] = await Promise.all([
        translateLiveText(form.message, "ar", "auto"),
        translateLiveText(form.message, currentLang, "auto"),
      ]);

      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        senderName: form.name,
        originalText: form.message,
        translatedToArabic: toArabic || form.message,
        translatedToClient: toClient || form.message,
        clientLang: currentLang,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      const updated = [newMessage, ...messages];
      setMessages(updated);
      localStorage.setItem("tamco_live_messages", JSON.stringify(updated));

      setSent(true);
      setForm({ name: "", phone: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <section id="contact" className="mx-4 mb-24 max-w-4xl lg:mx-auto">
      <h2 className="text-base font-bold text-foreground mb-3">تواصل معنا</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
        {[
          { icon: Phone, label: "+966 5X XXX XXXX", href: "tel:+966500000000" },
          { icon: Mail, label: "info@tamco.sa", href: "mailto:info@tamco.sa" },
          { icon: MapPin, label: "دمياط - مصر", href: "#" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 shadow-sm"
            >
              <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <Icon size={16} className="text-primary" />
              </div>
              <span className="text-sm text-foreground">{item.label}</span>
            </a>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-foreground">أرسل لنا رسالة</p>
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">
            <Languages size={14} />
            <span>ترجمة فورية تلقائية</span>
          </span>
        </div>

        <input
          type="text"
          placeholder="الاسم الكامل"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-start"
        />
        <input
          type="tel"
          placeholder="رقم الجوال"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-start"
        />
        <textarea
          placeholder="نص الرسالة..."
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
          rows={3}
          className="w-full bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-start resize-none"
        />
        <button
          type="submit"
          disabled={isTranslating}
          className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold text-sm py-3 rounded-xl active:scale-[0.98] transition-transform disabled:opacity-60"
        >
          {isTranslating ? (
            <span>جاري الترجمة والإرسال...</span>
          ) : sent ? (
            <><CheckCircle size={16} /> تم الإرسال والترجمة بنجاح!</>
          ) : (
            <><Send size={16} /> إرسال</>
          )}
        </button>
      </form>

      {messages.length > 0 && (
        <div className="mt-4 bg-card border border-border rounded-2xl p-4 shadow-sm space-y-3">
          <p className="text-xs font-bold text-muted-foreground">سجل الرسائل المترجمة فورياً</p>
          {messages.map((msg) => (
            <div key={msg.id} className="bg-secondary/60 border border-border rounded-xl p-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between font-bold text-foreground">
                <span>{msg.senderName}</span>
                <span dir="ltr" className="text-muted-foreground">{msg.timestamp}</span>
              </div>
              <p className="text-foreground">
                {activeLang === "ar" ? msg.translatedToArabic : msg.translatedToClient}
              </p>
              {msg.originalText !== (activeLang === "ar" ? msg.translatedToArabic : msg.translatedToClient) && (
                <p className="text-[11px] text-muted-foreground border-t border-border/60 pt-1">
                  النص الأصلي: {msg.originalText}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
