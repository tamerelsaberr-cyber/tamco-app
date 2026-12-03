import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F0] text-[#3D2414] py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 border border-[#E6DCD3] shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-[#5C3A21]">Terms &amp; Conditions</h1>
        <p className="text-sm leading-relaxed text-[#6B5344]">
          All custom furniture orders manufactured in Damietta, Egypt follow TAMCO Smart Escrow milestones: 50% design and raw material deposit, 40% upon live video frame inspection, and 10% upon safe delivery.
        </p>
        <p className="text-sm leading-relaxed text-[#6B5344]">
          Solid wood frames carry a 10-year structural warranty against manufacturing defects.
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

