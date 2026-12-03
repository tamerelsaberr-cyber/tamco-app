"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface PiAuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  error: string | null;
  retry: () => void;
}

const PiAuthContext = createContext<PiAuthContextType>({
  isAuthenticated: true,
  username: "TAMCO_Pioneer",
  error: null,
  retry: () => {},
});

export function PiAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [username, setUsername] = useState<string | null>("TAMCO_Pioneer");
  const [error, setError] = useState<string | null>(null);

  const initAuth = () => {
    setError(null);
    setIsAuthenticated(true);
    if (typeof window !== "undefined" && (window as any).Pi) {
      (window as any).Pi.authenticate(["username"], () => {})
        .then((auth: any) => {
          if (auth?.user?.username) setUsername(auth.user.username);
        })
        .catch(() => {});
    }
  };

  useEffect(() => {
    initAuth();
  }, []);

  return (
    <PiAuthContext.Provider value={{ isAuthenticated, username, error, retry: initAuth }}>
      {children}
    </PiAuthContext.Provider>
  );
}

export function usePiAuth() {
  return useContext(PiAuthContext);
}
