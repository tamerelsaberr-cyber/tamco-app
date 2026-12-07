"use client";

import React from "react";

export const AuthBrandSidebar: React.FC = () => {
  return (
    <div className="text-center space-y-1 pt-1 pb-5">
      <span className="text-[11px] font-bold tracking-[0.2em] text-[#B87A3D] uppercase block">
        TAMCO
      </span>
      <h2 className="text-xl font-extrabold text-[#23150C]">
        تسجيل الدخول
      </h2>
      <p className="text-xs text-stone-500">
        أدخل بياناتك لحفظ تصميماتك ومتابعة طلباتك
      </p>
    </div>
  );
};