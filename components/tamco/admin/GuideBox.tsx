import React from "react";
import { SectionGuide } from "./admin-guides";

export function GuideBox({ guide }: { guide: SectionGuide }) {
  if (!guide) return null;

  return (
    <section className="mb-4 rounded-xl border border-[#d4b16a]/30 bg-[#fffdf9]/85 p-4 text-sm font-bold">
      <h2 className="mb-2 text-sm font-bold text-[#754E1A]]">{guide.title}</h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <p className="mb-1 font-semibold text[#1C120C]">المتطلبات:</p>
          <ul className="list-inside list-disc space-y-1 text[#1C120C]/80">
            {guide.requirements.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-1 font-semibold text[#1C120C]">خطوات التشغيل بالترتيب:</p>
          <ol className="list-inside list-decimal space-y-1 text[#1C120C]/80">
            {guide.steps.map((step, idx) => (
              <li key={idx}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      <p className="mt-3 rounded-lg bg-[#f7f3eb] px-3 py-2 text-[11px] text-[#754E1A]]">
        <strong>قاعدة Pi Network:</strong> {guide.piRule}
      </p>
    </section>
  );
}