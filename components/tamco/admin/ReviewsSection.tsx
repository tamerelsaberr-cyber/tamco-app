"use client";
import React, { useState, useEffect } from "react";
import { ReviewsComplaintsPanel } from "./ReviewsComplaintsPanel";

type ReviewItem = {
  id: string;
  customer: string;
  productOrShowroom: string;
  rating: number;
  comment: string;
  reply?: string;
  approved: boolean;
};

const INITIAL_REVIEWS: ReviewItem[] = [
  { id: "rv-1", customer: "م. حسام الشربيني", productOrShowroom: "غرفة نوم كلاسيك زان", rating: 5, comment: "جودة الخشب والتشطيب ممتازة جداً والالتزام بالموعد رائع.", reply: "شكراً لثقتكم في تامكو للأثاث.", approved: true },
  { id: "rv-2", customer: "أ. منى السعيد", productOrShowroom: "ركنة مودرن قطيفة", rating: 4, comment: "الخامة مريحة جداً والتغليف ممتاز.", approved: false },
];

export function ReviewsSection({ onStatus }: { onStatus: (msg: string) => void }) {
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [view, setView] = useState<"reviews" | "complaints">("reviews");
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  useEffect(() => {
    try { const s = localStorage.getItem("tamco_reviews"); if (s) setReviews(JSON.parse(s)); } catch {}
  }, []);

  const saveReviews = (next: ReviewItem[]) => {
    setReviews(next);
    try { localStorage.setItem("tamco_reviews", JSON.stringify(next)); } catch {}
  };

  return (
    <div className="space-y-4 text-sm font-bold text-[#4A300D]">
      <div className="flex gap-2">
        <button type="button" onClick={() => setView("reviews")} className={`rounded-xl px-4 py-2 text-xs ${view === "reviews" ? "bg-[#754E1A] text-[#F9E7A0]" : "border border-[#C5A059] bg-[#FFFDF9]"}`}>
          تقييمات العملاء ({reviews.length})
        </button>
        <button type="button" onClick={() => setView("complaints")} className={`rounded-xl px-4 py-2 text-xs ${view === "complaints" ? "bg-[#754E1A] text-[#F9E7A0]" : "border border-[#C5A059] bg-[#FFFDF9]"}`}>
          الشكاوى ومؤشرات الأداء
        </button>
      </div>

      {view === "complaints" ? (
        <ReviewsComplaintsPanel onStatus={onStatus} />
      ) : (
        <div className="space-y-3 rounded-2xl border border-[#C5A059]/60 bg-[#FFFDF9] p-4 shadow-sm">
          {reviews.map((rv) => (
            <div key={rv.id} className="space-y-2 rounded-xl border border-[#C5A059]/40 bg-[#F7F3EB] p-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold">{rv.customer} <span className="text-amber-600">{"★".repeat(rv.rating)}</span> — <span className="text-[#7A624D]">{rv.productOrShowroom}</span></p>
                <button type="button" onClick={() => { saveReviews(reviews.map((r) => (r.id === rv.id ? { ...r, approved: !r.approved } : r))); onStatus("تم تحديث حالة التقييم."); }} className={`rounded-full px-3 py-0.5 text-[11px] ${rv.approved ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                  {rv.approved ? "منشور" : "بانتظار الاعتماد"}
                </button>
              </div>
              <p className="rounded-lg bg-[#FFFDF9] p-2.5 text-xs">"{rv.comment}"</p>
              {rv.reply ? (
                <p className="rounded-lg bg-[#EFE6D5] px-3 py-1.5 text-xs text-[#5C3D14]">رد الإدارة: {rv.reply}</p>
              ) : (
                <div className="flex gap-2">
                  <input type="text" placeholder="اكتب رداً..." value={replyText[rv.id] || ""} onChange={(e) => setReplyText((p) => ({ ...p, [rv.id]: e.target.value }))} className="flex-1 rounded-lg px-3 py-1 text-xs" />
                  <button type="button" onClick={() => { const t = replyText[rv.id]?.trim(); if (!t) return; saveReviews(reviews.map((r) => (r.id === rv.id ? { ...r, reply: t, approved: true } : r))); setReplyText((p) => ({ ...p, [rv.id]: "" })); onStatus("تم نشر الرد."); }} className="rounded-lg bg-[#754E1A] px-3 py-1 text-xs text-[#F9E7A0]">رد</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}