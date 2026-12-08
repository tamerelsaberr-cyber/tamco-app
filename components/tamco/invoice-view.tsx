"use client";

import { MapPin, Phone } from "lucide-react";
import { DEFAULT_RATES } from "../../lib/exchange-engine";

export function InvoiceView(props: any) {
  const { items, invoiceNumber, city, clientPhone, payMethod, cashProvider, paymentPlan, totalPrice, totalUsd, totalEgp, dueNowPi, dueNowEgp } = props;
  return (
    <div className="relative p-5 sm:p-8 overflow-y-auto bg-white text-[#2C1810] space-y-5">
      <img src="/images/banners/banners.png" alt="Watermark" className="pointer-events-none select-none fixed sm:absolute inset-0 m-auto w-72 h-72 object-contain opacity-[0.07]" />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#3D2414] pb-4">
        <div className="flex items-center gap-3">
          <img src="/images/banners/banners.png" alt="TAMCO" className="w-16 h-16 rounded-full object-contain bg-[#1E1108] p-1 border-2 border-[#D4AF37]" />
          <div>
            <h3 className="text-xl font-black text-[#3D2414]">TAMCO FURNITURE</h3>
            <p className="text-xs font-bold text-[#8C6D59]">Damietta, Egypt | support@tamco-furniture.com | +20 100 000 0000</p>
          </div>
        </div>
        <div className="text-left bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl px-3.5 py-2">
          <div className="text-[11px] font-bold text-[#8C6D59]">INVOICE NO.</div>
          <div className="text-sm font-black font-mono text-[#3D2414]">{invoiceNumber}</div>
          <div className="text-[11px] text-[#5C3A21]">{new Date().toLocaleDateString("en-GB")}</div>
        </div>
      </div>
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-3 text-xs">
        <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-[#C88A4B]" /><span className="font-bold">{city}</span></div>
        <div className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-[#C88A4B]" /><span className="font-mono font-bold">{clientPhone || "Pi Verified User"}</span></div>
        <div className="font-extrabold text-[#005C3B]">{payMethod === "pi" ? "Paid via Pi Smart Contract" : `Cash / Transfer: ${cashProvider}`}</div>
      </div>
      <div className="relative z-10 overflow-x-auto border border-[#E6DCD3] rounded-xl">
        <table className="w-full text-right text-xs">
          <thead className="bg-[#3D2414] text-white">
            <tr><th className="p-2.5 text-center"># / SKU</th><th className="p-2.5">Product & Specs</th><th className="p-2.5 text-center">Qty</th><th className="p-2.5 text-center">Pi</th><th className="p-2.5 text-center">USD / EGP</th></tr>
          </thead>
          <tbody className="divide-y divide-[#E6DCD3]">
            {items.map((item: any) => {
              const qty = item.qty ?? item.quantity ?? 1;
              const rowPi = Number(((item.price ?? 0) * qty).toFixed(4));
              const rowUsd = Number((rowPi * DEFAULT_RATES.piToUsd).toFixed(2));
              const rowEgp = Math.round(rowUsd * (DEFAULT_RATES.usdToCurrency.EGP || 50));
              return (
                <tr key={item.id} className="bg-white/90">
                  <td className="p-2.5 text-center w-24">
                    <img src={item.image || "/images/classic-sofa.jpg"} alt={item.name} className="w-16 h-16 mx-auto rounded-lg object-cover border border-[#E6DCD3]" />
                    <div className="mt-1 font-mono text-[10px] font-black bg-[#FAF7F4] border border-[#E6DCD3] rounded px-1.5 py-0.5">TMC-{String(item.id).padStart(4, "0")}</div>
                  </td>
                  <td className="p-2.5"><div className="font-extrabold text-sm">{item.name}</div><div className="text-[11px] text-[#5C3A21]">{item.woodType} | {item.dimensions}</div></td>
                  <td className="p-2.5 text-center font-bold">{qty}</td>
                  <td className="p-2.5 text-center font-extrabold text-[#C88A4B]">{rowPi} Pi</td>
                  <td className="p-2.5 text-center font-bold"><div>${rowUsd}</div><div className="text-[11px] text-[#8C6D59]">{rowEgp.toLocaleString()} EGP</div></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 bg-[#FAF7F4] border-2 border-[#3D2414] rounded-xl p-4">
        <div className="text-xs"><div className="font-bold">{paymentPlan === "split" ? "50% Deposit + 40% + 10%" : "100% Full Settlement"}</div><div className="text-[11px] text-[#8C6D59]">Total: {totalPrice} Pi (${totalUsd} / {totalEgp.toLocaleString()} EGP)</div></div>
        <div className="text-left"><div className="text-[11px] font-bold text-[#8C6D59]">{paymentPlan === "split" ? "Due Now (50%):" : "Total Due:"}</div><div className="text-lg font-black text-[#005C3B]">{payMethod === "pi" ? `${dueNowPi} Pi` : `${dueNowEgp.toLocaleString()} EGP`}</div></div>
      </div>
    </div>
  );
}``
