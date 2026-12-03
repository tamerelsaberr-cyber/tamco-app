"use client";

import { useState, useEffect } from "react";
import { X, ShieldCheck, UserCheck, Compass, LogOut, Loader2, CheckCircle2 } from "lucide-react";
import { TamcoUser, getSavedUser, persistUserSession, authenticateWithPiNetwork } from "./auth-service";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (user: TamcoUser) => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [piUsername, setPiUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [savedAccount, setSavedAccount] = useState<TamcoUser | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStatusMsg("");
    const existing = getSavedUser();
    setSavedAccount(existing);
    if (existing?.type === "pi" && existing.name) {
      setPiUsername(existing.name);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const completeLogin = (userObj: TamcoUser) => {
    persistUserSession(userObj);
    onSuccess?.(userObj);
    onClose();
  };

  const handlePiLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg("");
    setIsLoading(true);
    try {
      const piUser = await authenticateWithPiNetwork(piUsername);
      completeLogin(piUser);
    } catch (err: any) {
      if (err?.message === "EMPTY_USERNAME") {
        setStatusMsg("يرجى كتابة معرّف Pi الخاص بك (مثال: @username)");
      } else {
        setStatusMsg("تعذر الربط التلقائي بمحفظة Pi؛ اكتب معرّف @username يدوياً للدخول.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleExternalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) {
      setStatusMsg("يرجى إدخال الاسم ورقم الواتساب أو البريد الإلكتروني.");
      return;
    }
    completeLogin({
      name: fullName.trim(),
      type: "external",
      identifier: contact.trim(),
      contact: contact.trim(),
    });
  };

  const handleLogout = () => {
    persistUserSession(null);
    setSavedAccount(null);
    setPiUsername("");
    onSuccess?.({ name: "دخول", type: "guest" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="bg-white w-full max-w-md rounded-2xl p-5 border border-[#E6DCD3] shadow-2xl relative">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-4 end-4 p-1.5 rounded-lg text-[#6B5344] hover:bg-[#FAF7F4]">
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-lg font-extrabold text-[#3D2414] mb-1">تسجيل الدخول إلى تامكو</h2>
        <p className="text-xs text-[#8C6D59] mb-4">اختر طريقة الدخول لحفظ تصميماتك وعقودك:</p>

        {savedAccount && savedAccount.type !== "guest" && (
          <div className="mb-3.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-emerald-900 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>مسجل حالياً: <strong dir="ltr" translate="no">{savedAccount.name}</strong></span>
            </div>
            <button type="button" onClick={handleLogout} className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:bg-red-100 px-2.5 py-1 rounded-lg transition">
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج</span>
            </button>
          </div>
        )}

        <form onSubmit={handlePiLogin} className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-3.5 mb-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#3D2414] mb-2">
            <ShieldCheck className="w-4 h-4 text-[#C88A4B]" />
            <span>1. لمشتركي شبكة Pi Network (دخول بالمعرّف):</span>
          </div>
          <div className="flex gap-2">
            <input type="text" dir="ltr" translate="no" placeholder="@username" value={piUsername} onChange={(e) => setPiUsername(e.target.value)} className="flex-1 bg-white border border-[#E6DCD3] focus:border-[#C88A4B] outline-none rounded-xl px-3 py-2 text-xs font-mono text-[#3D2414]" />
            <button type="submit" disabled={isLoading} className="shrink-0 bg-[#3D2414] hover:bg-[#2C1810] disabled:opacity-60 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1.5 transition">
              {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>دخول Pi</span>
            </button>
          </div>
        </form>

        <form onSubmit={handleExternalLogin} className="space-y-2.5 border-t border-[#E6DCD3] pt-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#3D2414]">
            <UserCheck className="w-4 h-4 text-[#05C3A2]" />
            <span>2. للعملاء والمعارض من خارج شبكة Pi:</span>
          </div>
          <input type="text" placeholder="الاسم الكامل أو اسم المعرض" value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full bg-[#FAF7F4] border border-[#E6DCD3] focus:border-[#C88A4B] outline-none rounded-xl px-3 py-2 text-xs text-[#3D2414]" />
          <input type="text" placeholder="البريد الإلكتروني أو رقم الواتساب" value={contact} onChange={(e) => setContact(e.target.value)} className="w-full bg-[#FAF7F4] border border-[#E6DCD3] focus:border-[#C88A4B] outline-none rounded-xl px-3 py-2 text-xs text-[#3D2414]" />
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button type="submit" className="bg-[#C88A4B] hover:bg-[#b5783a] text-white text-xs font-bold py-2.5 rounded-xl transition">تسجيل الدخول</button>
            <button type="button" onClick={() => completeLogin({ name: "زائر تامكو", type: "guest" })} className="bg-[#FAF7F4] hover:bg-[#EFE6DD] text-[#3D2414] border border-[#E6DCD3] text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1 transition">
              <Compass className="w-3.5 h-3.5 text-[#C88A4B]" />
              <span>تصفح كزائر</span>
            </button>
          </div>
        </form>

        {statusMsg && (
          <p className="mt-2.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">{statusMsg}</p>
        )}
      </div>
    </div>
  );
}
