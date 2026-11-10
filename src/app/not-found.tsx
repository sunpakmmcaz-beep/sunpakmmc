import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-[#EAE2D5] shadow-lg text-center space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-[#FAF3E3] border border-[#E5A83B]/40 flex items-center justify-center text-3xl font-black text-[#C88D25] shadow-inner">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B3A4E]">
            Səhifə tapılmadı
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Axtardığınız səhifə mövcud deyil və ya ünvanı dəyişdirilib. Kataloqa qayıdaraq məhsullarımızla tanış ola bilərsiniz.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/#products"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2B3A4E] text-[#E5A83B] font-bold text-sm hover:bg-[#1E2B3A] transition-all shadow-md"
          >
            <Home className="w-4 h-4 text-[#E5A83B]" />
            <span>Məhsul Kataloqu</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-[#2B3A4E] font-bold text-sm hover:bg-[#FAF3E3] hover:border-[#E5A83B] transition-all"
          >
            <ArrowLeft className="w-4 h-4 text-[#C88D25]" />
            <span>Əsas səhifə</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

