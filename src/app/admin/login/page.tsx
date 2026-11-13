"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Eye, EyeOff, ShieldCheck, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Giriş uğursuz oldu");
        setIsLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Bağlantı xətası baş verdi. Yenidən cəhd edin.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E2B3A] via-[#2B3A4E] to-[#121B24] flex items-center justify-center p-4 selection:bg-[#E5A83B] selection:text-[#1E2B3A]">
      <div className="w-full max-w-md">
        {/* Logo and Brand Title */}
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E5A83B] to-[#C88D25] text-[#1E2B3A] shadow-xl shadow-[#E5A83B]/20 mb-2">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            SUNPAK <span className="text-[#E5A83B]">MMC</span>
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#E5A83B] font-extrabold">
            İdarəetmə Paneli · Админ-панель
          </p>
        </div>

        {/* Login Form Box */}
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-9 shadow-2xl border border-white/20">
          <div className="mb-6">
            <h2 className="text-xl font-black text-[#2B3A4E]">
              Sistemə Giriş
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Saytın məzmununu, məhsullarını və əlaqə məlumatlarını idarə etmək üçün daxil olun.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] uppercase tracking-wider mb-1.5">
                İstifadəçi adı (Логин)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white font-medium transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2B3A4E] uppercase tracking-wider mb-1.5">
                Şifrə (Пароль)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-sm text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B] focus:bg-white font-medium transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#2B3A4E] hover:bg-[#1E2B3A] text-white font-extrabold text-sm py-3.5 px-6 rounded-xl shadow-lg shadow-[#2B3A4E]/30 hover:shadow-xl transition-all cursor-pointer active:scale-[0.99] disabled:opacity-70"
            >
              <span>{isLoading ? "Yoxlanılır..." : "Daxil ol"}</span>
              <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 text-center">
            <div className="text-[11px] text-slate-400">
              İlkin giriş: istifadəçi: <code className="text-[#2B3A4E] font-bold">admin</code> · şifrə: <code className="text-[#2B3A4E] font-bold">sunpak2026!</code>
            </div>
            <a
              href="/"
              className="inline-block mt-3 text-xs font-bold text-slate-500 hover:text-[#2B3A4E] transition-colors"
            >
              ← Əsas səhifəyə qayıt (На главную)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

