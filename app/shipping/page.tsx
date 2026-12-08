import Link from "next/link";

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F0] text-[#3D2414] py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 border border-[#E6DCD3] shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-[#5C3A21]">Shipping &amp; Delivery Policy</h1>
        <p className="text-sm leading-relaxed text-[#6B5344]">
          TAMCO provides insured domestic delivery across Egypt and international export shipping from Damietta to the Gulf and Europe using multi-layer protective packaging and wooden crates.
        </p>
        <p className="text-sm leading-relaxed text-[#6B5344]">
          Standard manufacturing lead time is 14 to 28 business days depending on custom specifications.
        </p>
        <div className="pt-4 border-t border-[#E6DCD3]">
          <Link href="/" className="text-xs font-bold text-[#C88A4B] hover:underline">
            &larr; Back to TAMCO Store
          </Link>
        </div>
      </div>
    </main>
  );
}

