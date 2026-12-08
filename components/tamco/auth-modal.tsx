"use client";

import { useState, useEffect, useRef } from "react";
import { X, Mail, KeyRound, LogOut, CheckCircle2, Lock } from "lucide-react";
import { TamcoUser, getSavedUser, persistUserSession, authenticateWithPiNetwork } from "./auth-service";
import { usePiAuth } from "../../contexts/pi-auth-context";
import { AuthBrandSidebar } from "./auth-brand-sidebar";
import { AuthFloatingActions } from "./auth-floating-actions";
import {
  checkAuthLockout,
  registerFailedLoginAttempt,
  auditLastTwoSecondsAndReset,
} from "../../lib/auth-security-guard";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (user: TamcoUser) => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const { verifyPiAccount, logoutPiAccount, username, isAuthenticated } = usePiAuth();
  const [identifierInput, setIdentifierInput] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [expectedHash, setExpectedHash] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input");
  const [statusMsg, setStatusMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPiBrowser, setIsPiBrowser] = useState(false);
  const [savedAccount, setSavedAccount] = useState<TamcoUser | null>(null);
  const [lockSeconds, setLockSeconds] = useState(0);
  const openedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (!isOpen) return;
    openedAtRef.current = Date.now();
    setStep("input");
    setOtpInput("");
    setStatusMsg("");
    setSavedAccount(getSavedUser());
    setIsPiBrowser(typeof window !== "undefined" && Boolean((window as any).Pi));
    const lock = checkAuthLockout();
    setLockSeconds(lock.isLocked ? lock.remainingSeconds : 0);
  }, [isOpen]);

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = setInterval(() => {
      const lock = checkAuthLockout();
      setLockSeconds(lock.isLocked ? lock.remainingSeconds : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [lockSeconds]);

  if (!isOpen) return null;

  const handleFailed = (reason: string) => {
    const res = registerFailedLoginAttempt();
    if (res.lockedOutNow) {
      persistUserSession(null);
      logoutPiAccount();
      setSavedAccount(null);
      setLockSeconds(checkAuthLockout().remainingSeconds);
      setStatusMsg("تم إيقاف الدخول ومسح البيانات مؤقتاً بعد 4 محاولات.");
    } else {
      setStatusMsg(`${reason} (متبقي ${res.attemptsLeft} محاولات).`);
    }
  };

  const finalizeSession = async (userObj: TamcoUser) => {
    setIsLoading(true);
    setStatusMsg("جاري الفحص الأمني لآخر ثانيتين...");
    const audit = await auditLastTwoSecondsAndReset();
    setIsLoading(false);
    if (!audit.passed) return setStatusMsg(audit.message);
    persistUserSession(userObj);
    onSuccess?.(userObj);
    onClose();
  };

  const handleVerifiedPiSdk = async () => {
    setIsLoading(true);
    const ok = await verifyPiAccount();
    setIsLoading(false);
    if (ok) {
      await finalizeSession({ name: username || "@Pioneer", type: "pi", identifier: username || "@Pioneer" });
    } else {
      handleFailed("تعذر توثيق حساب Pi من الشبكة");
    }
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot || Date.now() - openedAtRef.current < 1500) {
      return handleFailed("تم اكتشاف سلوك آلي غير بشري");
    }

    const val = identifierInput.trim();
    if (!val) return handleFailed("يرجى إدخال البريد الإلكتروني أو معرّف Pi");

    // 1. إذا كان المدخل معرّف شبكة Pi يبدأ بـ @ أو اسم مستخدم بدون نطاق بريد
    if (val.startsWith("@") || (!val.includes("@") && /^[a-zA-Z0-9_]{4,20}$/.test(val))) {
      setIsLoading(true);
      try {
        const piUser = await authenticateWithPiNetwork(val);
        setIsLoading(false);
        await finalizeSession(piUser);
      } catch {
        setIsLoading(false);
        handleFailed("معرّف شبكة Pi غير صالح أو تعذر التحقق منه");
      }
      return;
    }

    // 2. إذا كان المدخل بريداً إلكترونياً: إرسال رمز التحقق OTP
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: val, honeypot }),
      });
      const data = await res.json();
      setIsLoading(false);
      if (!res.ok) return handleFailed(data.error || "بريد إلكتروني غير صالح");
      setExpectedHash(data.hash);
      setStep("otp");
      setStatusMsg(data.devOtp ? `رمز التحقق المؤقت: ${data.devOtp}` : "أدخل الرمز المرسل لبريدك.");
    } catch {
      setIsLoading(false);
      handleFailed("خطأ في الاتصال بالخادم");
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const val = identifierInput.trim();
    if (btoa(`${val}:${otpInput.trim()}`) !== expectedHash) {
      return handleFailed("رمز التحقق غير صحيح");
    }
    await finalizeSession({
      name: val.split("@")[0],
      type: "external",
      identifier: val,
      contact: val,
    });
  };

  const handleLogout = () => {
    persistUserSession(null);
    logoutPiAccount();
    setSavedAccount(null);
    setIdentifierInput("");
    onSuccess?.({ name: "دخول", type: "guest" });
    onClose();
  };

  return (
    <div dir="rtl" className="fixed inset-0 z-50 flex items-center justify-center bg-[#3D2414]/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-[390px] rounded-3xl bg-[#F9F6F0] border border-[#D8C7B4] shadow-[0_24px_60px_rgba(61,36,20,0.25)] p-6 relative text-[#3D2414]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 left-5 w-8 h-8 rounded-full bg-white shadow-sm hover:scale-105 border border-[#E6DCD3] text-[#6B5344] flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <AuthBrandSidebar />

        {lockSeconds > 0 && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs text-center font-bold shadow-xs">
            <Lock className="w-4 h-4 mx-auto mb-1 text-red-600" />
            <p>تم قفل المحاولات مؤقتاً: {Math.floor(lockSeconds / 60)}:{String(lockSeconds % 60).padStart(2, "0")}</p>
          </div>
        )}

        {((savedAccount && savedAccount.type !== "guest") || isAuthenticated) && lockSeconds === 0 && (
          <div className="mb-4 px-3.5 py-2.5 rounded-2xl bg-[#F3FAF7] border border-[#065439]/30 flex items-center justify-between text-xs shadow-xs">
            <span className="font-bold text-[#065439] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <strong dir="ltr">{isAuthenticated ? username : savedAccount?.name}</strong>
            </span>
            <button type="button" onClick={handleLogout} className="text-red-700 font-bold flex items-center gap-1 cursor-pointer">
              <LogOut className="w-3.5 h-3.5" /> خروج
            </button>
          </div>
        )}

        {lockSeconds === 0 && (
          <form onSubmit={step === "input" ? handleInitialSubmit : handleVerifyOtp} className="space-y-3">
            <input type="text" tabIndex={-1} value={honeypot} onChange={(e) => setHoneypot(e.target.value)} className="hidden" />

            {step === "input" ? (
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8C6D59] absolute right-4 top-3.5" />
                <input
                  type="text"
                  dir="ltr"
                  required
                  placeholder="Email or @pi_username"
                  value={identifierInput}
                  onChange={(e) => setIdentifierInput(e.target.value)}
                  className="w-full bg-white border border-[#D8C7B4] focus:border-[#C88A4B] shadow-inner outline-none rounded-2xl pr-11 pl-4 py-3.5 text-xs font-mono text-[#3D2414]"
                />
              </div>
            ) : (
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#C88A4B] absolute right-4 top-3.5" />
                <input
                  type="text"
                  dir="ltr"
                  maxLength={6}
                  required
                  placeholder="000000"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="w-full bg-white border border-[#C88A4B] shadow-inner outline-none rounded-2xl pr-11 pl-4 py-3.5 text-center text-sm font-mono tracking-[0.4em] text-[#3D2414]"
                />
              </div>
            )}

            <AuthFloatingActions
              isLoading={isLoading}
              isPiBrowser={isPiBrowser && step === "input"}
              primaryLabel={step === "input" ? "تحقق ودخول" : "تأكيد الرمز والدخول"}
              onPiLogin={handleVerifiedPiSdk}
              onGuestBrowse={() => finalizeSession({ name: "زائر", type: "guest" })}
            />
          </form>
        )}

        {statusMsg && (
          <p className="mt-3 text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 p-2.5 rounded-xl text-center shadow-xs">
            {statusMsg}
          </p>
        )}
      </div>
    </div>
  );
}