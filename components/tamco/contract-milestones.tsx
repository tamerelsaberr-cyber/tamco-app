"use client";

import React, { useState } from "react";
import { CheckCircle2, Camera, Video, Lock } from "lucide-react";

export interface MilestoneStage {
  id: string;
  title: string;
  percent: number;
  mediaPreview: string | null;
  mediaType: "image" | "video" | null;
  approved: boolean;
}

interface ContractMilestonesProps {
  totalAmount: number;
  isDownPaymentPaid: boolean;
  onApproveStage: (stageTitle: string, stageAmount: number) => void;
}

const INITIAL_STAGES: MilestoneStage[] = [
  { id: "st-1", title: "المرحلة 1: النجارة وتجميع الهيكل الخشبي", percent: 20, mediaPreview: null, mediaType: null, approved: false },
  { id: "st-2", title: "المرحلة 2: التنجيد والدهان والتشطيب", percent: 20, mediaPreview: null, mediaType: null, approved: false },
  { id: "st-3", title: "المرحلة 3: التغليف النهائي وجاهزية الشحن", percent: 10, mediaPreview: null, mediaType: null, approved: false },
];

export function ContractMilestones({
  totalAmount,
  isDownPaymentPaid,
  onApproveStage,
}: ContractMilestonesProps) {
  const [stages, setStages] = useState<MilestoneStage[]>(INITIAL_STAGES);

  const handleUploadProof = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const type = file.type.startsWith("video/") ? "video" : "image";
    setStages((prev) =>
      prev.map((s) => (s.id === id ? { ...s, mediaPreview: url, mediaType: type } : s))
    );
  };

  const handleApprove = (stage: MilestoneStage) => {
    if (!stage.mediaPreview) return;
    const amount = Number(((totalAmount * stage.percent) / 100).toFixed(2));
    setStages((prev) =>
      prev.map((s) => (s.id === stage.id ? { ...s, approved: true } : s))
    );
    onApproveStage(stage.title, amount);
  };

  return (
    <div className="mt-4 pt-4 border-t border-[#5C3A21]/15 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <h3 className="text-sm font-bold text-[#5C3A21]">
          مراحل التصنيع والشحن الموثقة (50% المتبقية من العقد)
        </h3>
        <span className="text-[11px] font-bold text-[#065439]">
          لا تُخصم الدفعة إلا بعد إرفاق صور/فيديو وتصديق العميل
        </span>
      </div>

      {!isDownPaymentPaid && (
        <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span>يتم فتح مراحل التنفيذ والخصم المرحلي فور سداد الدفعة المقدمة (50%).</span>
        </div>
      )}

      <div className="space-y-2.5">
        {stages.map((stage, idx) => {
          const prevApproved = idx === 0 ? isDownPaymentPaid : stages[idx - 1].approved;
          const stageAmount = Number(((totalAmount * stage.percent) / 100).toFixed(2));

          return (
            <div
              key={stage.id}
              className={`p-3 rounded-xl border ${
                stage.approved
                  ? "bg-emerald-50/70 border-emerald-300"
                  : prevApproved
                  ? "bg-[#FAF7F4] border-[#D8C7B4]"
                  : "bg-gray-50 border-gray-200 opacity-60"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-xs text-[#3D2414]">{stage.title}</div>
                  <div className="text-[11px] text-[#6B5344]">
                    النسبة: <strong>{stage.percent}%</strong> ({stageAmount} Pi)
                  </div>
                </div>

                {stage.approved ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>مصدّق ومخصوم من العقد</span>
                  </span>
                ) : (
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#D8C7B4] text-[11px] font-bold text-[#3D2414] hover:bg-amber-50">
                      <Camera className="w-3.5 h-3.5 text-[#C88A4B]" />
                      <Video className="w-3.5 h-3.5 text-[#05C3A2]" />
                      <span>{stage.mediaPreview ? "تغيير التوثيق" : "رفع صورة / فيديو"}</span>
                      <input
                        type="file"
                        accept="image/*,video/*"
                        disabled={!prevApproved}
                        onChange={(e) => handleUploadProof(stage.id, e)}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      disabled={!prevApproved || !stage.mediaPreview}
                      onClick={() => handleApprove(stage)}
                      className="px-3 py-1.5 rounded-lg bg-[#065439] disabled:bg-gray-300 text-white text-[11px] font-bold"
                    >
                      تصديق وخصم ({stageAmount} Pi)
                    </button>
                  </div>
                )}
              </div>

              {stage.mediaPreview && (
                <div className="mt-2">
                  {stage.mediaType === "video" ? (
                    <video src={stage.mediaPreview} controls className="h-28 rounded-lg border" />
                  ) : (
                    <img src={stage.mediaPreview} alt={stage.title} className="h-28 rounded-lg object-cover border" />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}