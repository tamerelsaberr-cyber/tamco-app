"use client";

import { useState } from "react";
import {
  X, Trash2, Plus, Minus, ShoppingBag, Coins,
  Banknote, ShieldCheck, FileText, Printer, ArrowRight, Eye,
} from "lucide-react";
import { createSafePiPayment, isPiBrowser } from "../../lib/pi-sdk";
import { DEFAULT_RATES } from "../../lib/exchange-engine";
import { InvoiceView } from "./invoice-view";
import { CartItemPreview } from "./cart-item-preview";

interface CartModalProps {
  isOpen: boolean;
  items: any[];
  onClose: () => void;
  onUpdateQty: (id: any, delta: number) => void;
  onRemove: (id: any) => void;
  selectedCurrency?: string;
  appWalletPiBalance?: number;
  onCheckout?: (payment: any) => void;
}

const PROVIDERS = [
  "\u0627\u0646\u0633\u062a\u0627\u0628\u0627\u064a (InstaPay) / \u062a\u062d\u0648\u064a\u0644 \u0628\u0646\u0643\u064a \u0645\u062d\u0644\u064a",
  "\u0641\u0648\u062f\u0627\u0641\u0648\u0646 \u0643\u0627\u0634 / \u0645\u062d\u0627\u0641\u0638 \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629",
  "\u0628\u0637\u0627\u0642\u0629 \u062f\u0648\u0644\u064a\u0629 (Visa / Mastercard)",
  "\u062a\u062d\u0648\u064a\u0644 \u0628\u0646\u0643\u064a \u062f\u0648\u0644\u064a (SWIFT / IBAN)",
  "\u0633\u062f\u0627\u062f \u0646\u0642\u062f\u064a (\u0643\u0627\u0634) \u0628\u0645\u0642\u0631 \u062a\u0627\u0645\u0643\u0648 - \u062f\u0645\u064a\u0627\u0637",
];

export function CartModal({
  isOpen, items = [], onClose, onUpdateQty, onRemove, onCheckout,
}: CartModalProps) {
  const [payMethod, setPayMethod] = useState<"pi" | "cash">("pi");
  const [cashProvider, setCashProvider] = useState(PROVIDERS[0]);
  const [paymentPlan, setPaymentPlan] = useState<"split" | "full">("split");
  const [city, setCity] = useState("\u062f\u0645\u064a\u0627\u0637 / \u0627\u0644\u0642\u0627\u0647\u0631\u0629");
  const [clientPhone, setClientPhone] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [previewItem, setPreviewItem] = useState<any | null>(null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [invoiceNumber] = useState(() => `TMC-${Date.now().toString().slice(-6)}`);

  if (!isOpen) return null;

  const totalPrice = Number(
    items.reduce((sum, item) => sum + (item.price ?? item.pricePer ?? 0) * (item.qty ?? item.quantity ?? 1), 0).toFixed(4)
  );
  const dueNowPi = paymentPlan === "split" ? Number((totalPrice * 0.5).toFixed(4)) : totalPrice;
  const totalUsd = Number((totalPrice * DEFAULT_RATES.piToUsd).toFixed(2));
  const totalEgp = Math.round(totalPrice * DEFAULT_RATES.piToUsd * (DEFAULT_RATES.usdToCurrency.EGP || 50));
  const dueNowEgp = paymentPlan === "split" ? Math.round(totalEgp * 0.5) : totalEgp;

  const handleConfirmOrder = async () => {
    if (items.length === 0) return;
    if (payMethod === "pi") {
      setStatusMsg("Connecting to Pi Smart Contract...");
      const res: any = await createSafePiPayment(
        { amount: dueNowPi, memo: `TAMCO Order (${items.length})`, metadata: { city, paymentPlan, invoiceNumber } },
        (msg) => setStatusMsg(msg)
      );
      if (res?.ok) {
        setStatusMsg("Smart Contract Verified");
        setShowInvoice(true);
        onCheckout?.({ method: "DIRECT_PI", amount: dueNowPi, city, paymentPlan });
      } else if (!isPiBrowser()) {
        setStatusMsg("Open in Pi Browser for Pi transaction, or select Cash/Transfer.");
      }
      return;
    }
    if (!clientPhone.trim()) {
      setStatusMsg("Please enter phone or WhatsApp number.");
      return;
    }
    setStatusMsg("Order recorded and official invoice generated.");
    setShowInvoice(true);
    onCheckout?.({ method: "CASH", provider: cashProvider, amountEgp: dueNowEgp, phone: clientPhone, city });
  };
  return (
    <div translate="no" dir="rtl" className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 sm:p-4 backdrop-blur-xs">
      <div className="bg-white w-full max-w-3xl rounded-2xl border border-[#E6DCD3] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div className="bg-[#3D2414] text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {showInvoice ? <FileText className="w-5 h-5 text-[#F5D77F]" /> : <ShoppingBag className="w-5 h-5 text-[#C88A4B]" />}
            <h2 className="text-sm sm:text-base font-extrabold">
              {showInvoice ? "\u0641\u0627\u062a\u0648\u0631\u0629 \u0631\u0633\u0645\u064a\u0629 \u0648\u0639\u0642\u062f \u062a\u0648\u0631\u064a\u062f" : "\u0633\u0644\u0629 \u0627\u0644\u062a\u0633\u0648\u0642 \u0648\u0627\u0644\u0639\u0642\u062f \u0627\u0644\u0630\u0643\u064a"}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {showInvoice && (
              <>
                <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1 bg-[#D4AF37] text-[#2C1810] px-2.5 py-1.5 rounded-lg text-xs font-extrabold">
                  <Printer className="w-3.5 h-3.5" />
                  <span>{"\u0637\u0628\u0627\u0639\u0629 / PDF"}</span>
                </button>
                <button type="button" onClick={() => setShowInvoice(false)} className="inline-flex items-center gap-1 bg-white/15 text-white px-2.5 py-1.5 rounded-lg text-xs font-bold">
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>{"\u0639\u0648\u062f\u0629"}</span>
                </button>
              </>
            )}
            <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {showInvoice ? (
          <InvoiceView
            items={items} invoiceNumber={invoiceNumber} city={city} clientPhone={clientPhone}
            payMethod={payMethod} cashProvider={cashProvider} paymentPlan={paymentPlan}
            totalPrice={totalPrice} totalUsd={totalUsd} totalEgp={totalEgp} dueNowPi={dueNowPi} dueNowEgp={dueNowEgp}
          />
        ) : (
          <div className="p-4 overflow-y-auto space-y-4">
            {items.length === 0 ? (
              <div className="py-10 text-center text-sm font-bold text-[#3D2414]">
                {"\u0633\u0644\u0629 \u0627\u0644\u062a\u0633\u0648\u0642 \u0641\u0627\u0631\u063a\u0629 \u062d\u0627\u0644\u064a\u0627\u064b"}
              </div>
            ) : (
              <>
                <CartItemPreview item={previewItem} onClose={() => setPreviewItem(null)} />

                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} onClick={() => setPreviewItem(item)} className="cursor-pointer flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3ECE4] border border-[#E6DCD3]">
                      <div className="flex items-center gap-3">
                        <img src={item.image || "/images/classic-sofa.jpg"} alt={item.name} className="w-14 h-14 rounded-xl object-cover border border-[#E6DCD3]" />
                        <div>
                          <h3 className="text-xs sm:text-sm font-extrabold text-[#3E2723]">{item.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-extrabold text-[#005C3B]">{item.price} Pi</span>
                            <span className="inline-flex items-center gap-1 text-[10px] text-[#C88A4B] font-bold">
                              <Eye className="w-3 h-3" />{"\u0645\u0639\u0627\u064a\u0646\u0629"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-1">
                        <button type="button" onClick={() => onUpdateQty(item.id, -1)} className="p-1.5 rounded-lg bg-white text-[#3E2723]"><Minus className="w-3.5 h-3.5" /></button>
                        <span className="w-6 text-center text-xs font-bold">{item.qty}</span>
                        <button type="button" onClick={() => onUpdateQty(item.id, 1)} className="p-1.5 rounded-lg bg-white text-[#3E2723]"><Plus className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => onRemove(item.id)} className="p-1.5 rounded-lg text-red-600"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select value={paymentPlan} onChange={(e) => setPaymentPlan(e.target.value as "split" | "full")} className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs font-bold text-[#3D2414]">
                    <option value="split">50% Deposit + 40% + 10%</option>
                    <option value="full">100% Full Settlement</option>
                  </select>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3 py-2 text-xs text-[#3D2414]" />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setPayMethod("pi")} className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${payMethod === "pi" ? "bg-[#3D2414] text-white border-[#3D2414]" : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"}`}>
                    <Coins className="w-4 h-4 text-[#C88A4B]" /><span>Pi Network</span>
                  </button>
                  <button type="button" onClick={() => setPayMethod("cash")} className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 ${payMethod === "cash" ? "bg-[#05C3A2] text-white border-[#05C3A2]" : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"}`}>
                    <Banknote className="w-4 h-4" /><span>Cash / Transfer</span>
                  </button>
                </div>

                {payMethod === "cash" && (
                  <div className="space-y-2 bg-[#FAF7F4] p-2.5 rounded-xl border border-[#E6DCD3]">
                    <select value={cashProvider} onChange={(e) => setCashProvider(e.target.value)} className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]">
                      {PROVIDERS.map((prov) => (<option key={prov} value={prov}>{prov}</option>))}
                    </select>
                    <input type="tel" placeholder="Phone / WhatsApp" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]" />
                  </div>
                )}

                {statusMsg && <p className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">{statusMsg}</p>}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button type="button" onClick={() => setShowInvoice(true)} className="py-3 rounded-xl bg-[#FAF7F4] border border-[#3D2414] text-[#3D2414] text-xs font-extrabold flex items-center justify-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#C88A4B]" /><span>{"\u0645\u0639\u0627\u064a\u0646\u0629 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629"}</span>
                  </button>
                  <button type="button" onClick={handleConfirmOrder} className="py-3 rounded-xl bg-[#3D2414] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow">
                    <ShieldCheck className="w-4 h-4 text-[#05C3A2]" />
                    <span>{payMethod === "pi" ? `${dueNowPi} Pi` : `${dueNowEgp.toLocaleString()} EGP`}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
