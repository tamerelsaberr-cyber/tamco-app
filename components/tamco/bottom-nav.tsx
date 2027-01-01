"use client";

import { Home, Grid3X3, Box, Heart, User } from "lucide-react";

const tabs = [
  { id: "home", label: "الرئيسية", icon: Home },
  { id: "catalog", label: "المنتجات", icon: Grid3X3 },
  { id: "studio", label: "التصميم", icon: Box },
  { id: "favorites", label: "المفضلة", icon: Heart },
  { id: "profile", label: "حسابي", icon: User },
];

interface BottomNavProps {
  active?: string;
  onTabChange?: (tab: string) => void;
}

export function BottomNav({ active = "home", onTabChange }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E6DCD3] shadow-[0_-4px_16px_rgba(61,36,20,0.08)]">
      <div className="max-w-lg mx-auto flex items-center justify-around h-14 px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange?.(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 flex-1 py-1 rounded-xl transition-all active:scale-95 ${
                isActive ? "bg-[#F9F6F0]" : "hover:bg-stone-50"
              }`}
              aria-label={tab.label}
            >
              <Icon
                size={19}
                className={isActive ? "text-[#C88A4B]" : "text-[#5C3A21]/70"}
                strokeWidth={isActive ? 2.4 : 1.8}
              />
              <span
                className={`text-[10px] leading-tight ${
                  isActive
                    ? "font-extrabold text-[#3D2414]"
                    : "font-semibold text-[#5C3A21]/75"
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="w-1.5 h-1 rounded-full bg-[#C88A4B]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}