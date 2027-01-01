"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

interface PiAuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  hasPiWalletBalance: boolean;
  setHasPiWalletBalance: (val: boolean) => void;
  verifyPiAccount: () => Promise<boolean>;
  logoutPiAccount: () => void;
  error: string | null;
  retry: () => void;
}

const PiAuthContext = createContext<PiAuthContextType>({
  isAuthenticated: false,
  username: null,
  hasPiWalletBalance: true,
  setHasPiWalletBalance: () => {},
  verifyPiAccount: async () => false,
  logoutPiAccount: () => {},
  error: null,
  retry: () => {},
});

export function PiAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string | null>(null);
  const [hasPiWalletBalance, setHasPiWalletBalance] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // مزامنة حالة الدخول من localStorage (سواء تم الدخول من الهيدر أو من زر التحقق)
  const syncFromStorage = useCallback(() => {
    if (typeof window === "undefined") return false;
    try {
      const saved = localStorage.getItem("tamco_user");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.name && parsed.name !== "دخول") {
          const formattedName = parsed.name.startsWith("@") ? parsed.name : `@${parsed.name}`;
          setUsername(formattedName);
          setIsAuthenticated(true);
          return true;
        }
      }
    } catch {}
    return false;
  }, []);

  const verifyPiAccount = useCallback(async (): Promise<boolean> => {
    setError(null);
    if (typeof window !== "undefined" && (window as any).Pi) {
      try {
        (window as any).Pi.init({ version: "2.0", sandbox: false });
        const auth = await (window as any).Pi.authenticate(["username", "payments"], () => {});
        if (auth?.user?.username) {
          const piUser = `@${auth.user.username}`;
          setUsername(piUser);
          setIsAuthenticated(true);
          try {
            localStorage.setItem("tamco_user", JSON.stringify({ name: piUser, type: "pi" }));
            window.dispatchEvent(new CustomEvent("tamco_auth_change", { detail: { name: piUser, type: "pi" } }));
          } catch {}
          return true;
        }
      } catch {
        setError("تعذر إتمام التحقق من حساب Pi. يرجى المحاولة مرة أخرى.");
        return false;
      }
    } else {
      setError("يرجى فتح التطبيق من داخل متصفح Pi Browser الرسمي للتحقق من حسابك.");
      return false;
    }
    return false;
  }, []);

  const initAuth = useCallback(() => {
    // 1. التحقق أولاً من وجود جلسة محفوظة في المتصفح
    const hasSavedUser = syncFromStorage();

    // 2. إذا كان داخل متصفح باي ولم يسجل بعد، حاول المصادقة التلقائية
    if (!hasSavedUser && typeof window !== "undefined") {
      if ((window as any).Pi) {
        verifyPiAccount();
      } else {
        // انتظار تحميل سكربت pi-sdk.js لمدة ثانية
        const timer = setTimeout(() => {
          if ((window as any).Pi) verifyPiAccount();
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [syncFromStorage, verifyPiAccount]);

  const logoutPiAccount = useCallback(() => {
    setIsAuthenticated(false);
    setUsername(null);
    try {
      localStorage.removeItem("tamco_user");
      window.dispatchEvent(new CustomEvent("tamco_auth_change", { detail: null }));
    } catch {}
  }, []);

  useEffect(() => {
    initAuth();

    // الاستماع لأي تسجيل دخول أو خروج يحدث من زر الهيدر (AuthModal)
    const handleAuthChange = () => {
      const stillLoggedIn = syncFromStorage();
      if (!stillLoggedIn) {
        setIsAuthenticated(false);
        setUsername(null);
      }
    };

    window.addEventListener("tamco_auth_change", handleAuthChange);
    return () => window.removeEventListener("tamco_auth_change", handleAuthChange);
  }, [initAuth, syncFromStorage]);

  return (
    <PiAuthContext.Provider
      value={{
        isAuthenticated,
        username,
        hasPiWalletBalance,
        setHasPiWalletBalance,
        verifyPiAccount,
        logoutPiAccount,
        error,
        retry: initAuth,
      }}
    >
      {children}
    </PiAuthContext.Provider>
  );
}

export function usePiAuth() {
  return useContext(PiAuthContext);
}