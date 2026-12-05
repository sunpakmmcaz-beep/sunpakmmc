import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function CategoryLoading() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-[21px] sm:px-[34px] py-[34px] animate-pulse space-y-6">
        <div className="h-28 w-full bg-white border border-[#EAE2D5] rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-80 bg-white border border-[#EAE2D5] rounded-[21px]" />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
