"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { CheckCircle2, X } from "lucide-react";

export function ToastNotification() {
  const { notification, dismissNotification, setIsCartOpen } = useCart();

  if (!notification) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-bounce-in">
      <div className="bg-[#2B3A4E] text-white px-4 py-3 rounded-2xl shadow-2xl border-2 border-[#E5A83B] flex items-center gap-3 max-w-sm">
        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <div className="text-xs font-bold leading-tight flex-1">
          {notification}
        </div>
        <button
          onClick={() => {
            dismissNotification();
            setIsCartOpen(true);
          }}
          className="text-xs font-black text-[#E5A83B] hover:underline shrink-0 cursor-pointer"
        >
          Səbətə bax
        </button>
        <button
          onClick={dismissNotification}
          className="text-slate-400 hover:text-white p-1 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

