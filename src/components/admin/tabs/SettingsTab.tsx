"use client";

import React, { useState } from "react";
import { SiteContent } from "@/lib/defaultContent";
import {
  Settings,
  Lock,
  Download,
  Upload,
  RotateCcw,
  ShieldCheck,
  Check,
  AlertTriangle,
} from "lucide-react";

interface SettingsTabProps {
  content: SiteContent;
  onUpdateContent: (content: SiteContent) => void;
  onResetContent: () => void;
}

export function SettingsTab({
  content,
  onUpdateContent,
  onResetContent,
}: SettingsTabProps) {
  const [newPassword, setNewPassword] = useState("");
  const [passwordStatus, setPasswordStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [savingPassword, setSavingPassword] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setPasswordStatus({ ok: false, msg: "Şifrə ən azı 6 simvoldan ibarət olmalıdır." });
      return;
    }

    setSavingPassword(true);
    setPasswordStatus(null);
    try {
      const res = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setPasswordStatus({
          ok: true,
          msg: "Şifrə təhlükəsiz şəkildə hash olunaraq Supabase bazasında yeniləndi!",
        });
        setNewPassword("");
      } else {
        setPasswordStatus({
          ok: false,
          msg: data.error || "Şifrə yenilənə bilmədi.",
        });
      }
    } catch {
      setPasswordStatus({ ok: false, msg: "Bağlantı xətası baş verdi." });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleExportBackup = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(content, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `sunpak-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.contacts && parsed.products) {
          if (confirm("Bu fayldakı məlumatlar cari sayt məlumatlarının üzərinə yazılacaq. Davam edilsin?")) {
            onUpdateContent(parsed);
            alert("Bərpalanma uğurla tamamlandı! Zəhmət olmasa yuxarıdakı 'Dəyişiklikləri saxla' düyməsinə klikləyin.");
          }
        } else {
          alert("Fayl formatı düzgün deyil.");
        }
      } catch {
        alert("Fayl oxunarkən xəta baş verdi.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Password Change Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#E5A83B]" />
            <span>Admin Giriş Şifrəsinin Dəyişdirilməsi</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            İdarəetmə panelinə daxil olmaq üçün yeni şifrə təyin edin.
          </p>
        </div>

        {passwordStatus && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-bold flex items-center gap-2 ${
              passwordStatus.ok
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-red-50 border-red-200 text-red-800"
            }`}
          >
            {passwordStatus.ok ? (
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{passwordStatus.msg}</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
          <div>
            <label className="block text-xs font-bold text-[#2B3A4E] mb-1.5">
              Yeni Şifrə (Yeni parol)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Ən azı 6 simvol"
              className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#EAE2D5] text-xs font-bold text-[#2B3A4E] focus:outline-none focus:ring-2 focus:ring-[#E5A83B]"
            />
          </div>

          <button
            type="submit"
            disabled={savingPassword}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2B3A4E] hover:bg-[#1E2B3A] disabled:opacity-60 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer"
          >
            <span>{savingPassword ? "Yenilənir..." : "Şifrəni yenilə"}</span>
          </button>
        </form>
      </div>

      {/* Backup & Restore */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#EAE2D5] shadow-xs space-y-6">
        <div>
          <h3 className="text-lg font-black text-[#2B3A4E] flex items-center gap-2">
            <Download className="w-5 h-5 text-[#E5A83B]" />
            <span>Məlumatların Yedəklənməsi və Bərpası (Backup & Restore)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Bütün saytın verilənlər bazasını (məhsullar, mətnlər, qiymətlər) kompüterinizə JSON fayl kimi yükləyin və ya əvvəlki nüsxəni geri yükləyin.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportBackup}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F5] border-2 border-[#E5A83B] text-[#2B3A4E] font-extrabold text-xs shadow-xs hover:bg-[#FAF3E3] transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#E5A83B]" />
            <span>Bütün Məlumatları Yüklə (Backup JSON)</span>
          </button>

          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#EAE2D5] hover:border-[#E5A83B] text-slate-700 font-bold text-xs transition-all cursor-pointer">
            <Upload className="w-4 h-4 text-slate-500" />
            <span>Fayldan Bərpa Et (Restore JSON)</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportBackup}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Reset to Factory Defaults */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-red-200 shadow-xs space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-black text-red-700">
              İlkin Zavod Parametrlərinə Sıfırlama
            </h4>
            <p className="text-xs text-slate-600 mt-1">
              Bütün dəyişiklikləri ləğv edərək saytın standart ilkin vəziyyətini bərpa edir.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={() => {
              if (confirm("DİQQƏT: Bütün fərdi dəyişikliklər silinəcək və sayt ilkin vəziyyətinə qayıdacaq. Davam edilsin?")) {
                onResetContent();
              }
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Zavod parametrlərinə sıfırla</span>
          </button>
        </div>
      </div>
    </div>
  );
}

