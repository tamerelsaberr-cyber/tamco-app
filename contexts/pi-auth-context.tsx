"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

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

  const verifyPiAccount = async (): Promise<boolean> => {
    setError(null);
    if (typeof window !== "undefined" && (window as any).Pi) {
      try {
        (window as any).Pi.init({ version: "2.0", sandbox: false });
        const auth = await (window as any).Pi.authenticate(["username", "payments"], () => {});
        if (auth?.user?.username) {
          setUsername(`@${auth.user.username}`);
          setIsAuthenticated(true);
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
  };

  const initAuth = () => {
    if (typeof window !== "undefined" && (window as any).Pi) {
      verifyPiAccount();
    } else {
      setIsAuthenticated(false);
      setUsername(null);
    }
  };

  const logoutPiAccount = () => {
    setIsAuthenticated(false);
    setUsername(null);
  };

  useEffect(() => {
    initAuth();
  }, []);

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