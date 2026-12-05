import React from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ProductLoading() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Header />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-pulse">
        <div className="h-5 w-64 bg-[#EAE2D5] rounded-lg mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-6 aspect-square sm:aspect-4/3 bg-white border-2 border-[#EAE2D5] rounded-3xl" />
          <div className="lg:col-span-6 space-y-5">
            <div className="h-6 w-36 bg-[#EAE2D5] rounded-full" />
            <div className="h-10 w-3/4 bg-[#EAE2D5] rounded-xl" />
            <div className="h-20 w-full bg-white border border-[#EAE2D5] rounded-2xl" />
            <div className="h-52 w-full bg-white border-2 border-[#EAE2D5] rounded-2xl" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
