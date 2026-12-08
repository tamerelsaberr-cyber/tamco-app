import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F0] text-[#3D2414] py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-6 border border-[#E6DCD3] shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-[#5C3A21]">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-[#6B5344]">
          TAMCO Furniture &amp; 3D Design Studio (Damietta, Egypt) respects your privacy. We only collect necessary Pi Network authentication identifiers, room dimensions, and delivery addresses to fulfill custom furniture contracts.
        </p>
        <p className="text-sm leading-relaxed text-[#6B5344]">
          Payment transactions are processed securely through the official Pi Network SDK. We never store private wallet keys or sell user data to third parties.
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

