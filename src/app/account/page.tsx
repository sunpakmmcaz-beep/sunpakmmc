"use client";

import React, { useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CheckoutModal } from "@/components/cart/CheckoutModal";
import { WishlistModal } from "@/components/cart/WishlistModal";
import { AuthModal } from "@/components/auth/AuthModal";
import { ToastNotification } from "@/components/ui/ToastNotification";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  User,
  ShoppingBag,
  Package,
  Calendar,
  LogOut,
  Phone,
  Mail,
  Building2,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function AccountPage() {
  const { user, orders, openAuthModal, logout, updateProfile } = useUser();
  const { language } = useLanguage();

  const [editName, setEditName] = React.useState(user?.name || "");
  const [editPhone, setEditPhone] = React.useState(user?.phone || "");
  const [editEmail, setEditEmail] = React.useState(user?.email || "");
  const [editCompany, setEditCompany] = React.useState(user?.company || "");
  const [editAddress, setEditAddress] = React.useState(user?.address || "");
  const [savedSuccess, setSavedSuccess] = React.useState(false);

  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditPhone(user.phone);
      setEditEmail(user.email);
      setEditCompany(user.company || "");
      setEditAddress(user.address || "");
    }
  }, [user]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      phone: editPhone,
      email: editEmail,
      company: editCompany,
      address: editAddress,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] pb-16 md:pb-0">
      <Header />
      <CartDrawer />
      <CheckoutModal />
      <WishlistModal />
      <AuthModal />
      <ToastNotification />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 sm:py-12">
        {!user ? (
          /* Not Logged In View */
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EAE2D5] shadow-sm text-center max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-[#FAF8F5] border border-[#EAE2D5] flex items-center justify-center text-[#1E2B3A] mx-auto mb-4">
              <User className="w-8 h-8 text-[#C93B2B]" />
            </div>
            <h1 className="text-2xl font-black text-[#1E2B3A]">
              {language === "az"
                ? "Şəxsi Kabinet"
                : language === "ru"
                ? "Личный кабинет"
                : "Customer Account"}
            </h1>
            <p className="text-sm text-[#5A6E82] mt-2 mb-6">
              {language === "az"
                ? "Sifarişlərinizi izləmək, çatdırılma ünvanınızı yadda saxlamaq üçün qeydiyyatdan keçin və ya daxil olun."
                : language === "ru"
                ? "Войдите или зарегистрируйтесь, чтобы отслеживать заказы и сохранять адрес доставки."
                : "Sign in or create an account to track your orders and manage shipping details."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={() => openAuthModal("register")}
                className="bg-[#C93B2B] hover:bg-[#B02E20] text-white font-bold text-sm py-3 px-6 rounded-xl shadow-md transition-all cursor-pointer"
              >
                {language === "az" ? "Qeydiyyatdan keç" : language === "ru" ? "Регистрация" : "Register"}
              </button>
              <button
                type="button"
                onClick={() => openAuthModal("login")}
                className="bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white font-bold text-sm py-3 px-6 rounded-xl shadow-md transition-all cursor-pointer"
              >
                {language === "az" ? "Daxil ol" : language === "ru" ? "Войти" : "Sign in"}
              </button>
            </div>
          </div>
        ) : (
          /* Logged In Dashboard View */
          <div className="space-y-6">
            {/* User Greeting Banner */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE2D5] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#1E2B3A] text-white flex items-center justify-center font-black text-xl uppercase shadow-sm">
                  {user.name.slice(0, 2)}
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-[#1E2B3A]">
                    {user.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#5A6E82] flex items-center gap-2 mt-0.5">
                    <span>{user.phone}</span>
                    {user.company && <span>• {user.company}</span>}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#C93B2B] bg-red-50 hover:bg-red-100 rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{language === "az" ? "Çıxış et" : language === "ru" ? "Выйти" : "Log out"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Details Form */}
              <div className="lg:col-span-1 bg-white rounded-3xl p-6 border border-[#EAE2D5] shadow-xs space-y-4">
                <h2 className="text-base font-extrabold text-[#1E2B3A] flex items-center gap-2">
                  <User className="w-4 h-4 text-[#C93B2B]" />
                  <span>{language === "az" ? "Profil Məlumatları" : language === "ru" ? "Данные профиля" : "Profile Details"}</span>
                </h2>

                {savedSuccess && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{language === "az" ? "Saxlanıldı!" : language === "ru" ? "Сохранено!" : "Saved!"}</span>
                  </div>
                )}

                <form onSubmit={handleSave} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {language === "az" ? "Ad, Soyad" : language === "ru" ? "Имя, Фамилия" : "Full Name"}
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#EAE2D5] rounded-xl outline-none focus:border-[#C93B2B]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {language === "az" ? "Telefon" : language === "ru" ? "Телефон" : "Phone"}
                    </label>
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#EAE2D5] rounded-xl outline-none focus:border-[#C93B2B]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {language === "az" ? "E-mail" : language === "ru" ? "Электронная почта" : "Email"}
                    </label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#EAE2D5] rounded-xl outline-none focus:border-[#C93B2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {language === "az" ? "Şirkət / Obyekt" : language === "ru" ? "Компания / Заведение" : "Company"}
                    </label>
                    <input
                      type="text"
                      value={editCompany}
                      onChange={(e) => setEditCompany(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#EAE2D5] rounded-xl outline-none focus:border-[#C93B2B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {language === "az" ? "Çatdırılma Ünvanı" : language === "ru" ? "Адрес доставки" : "Address"}
                    </label>
                    <textarea
                      rows={2}
                      value={editAddress}
                      onChange={(e) => setEditAddress(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-[#EAE2D5] rounded-xl outline-none focus:border-[#C93B2B] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
                  >
                    {language === "az" ? "Məlumatları Saxla" : language === "ru" ? "Сохранить данные" : "Save Changes"}
                  </button>
                </form>
              </div>

              {/* Order History */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#EAE2D5] shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-extrabold text-[#1E2B3A] flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[#C93B2B]" />
                    <span>{language === "az" ? "Sifariş Tarixçəsi" : language === "ru" ? "История заказов" : "Order History"}</span>
                  </h2>
                  <span className="text-xs font-bold text-[#5A6E82]">
                    {orders.length} {language === "az" ? "sifariş" : language === "ru" ? "заказов" : "orders"}
                  </span>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-[#EAE2D5] rounded-2xl">
                    <Package className="w-12 h-12 text-[#8A9BA8] mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-bold text-[#1E2B3A]">
                      {language === "az" ? "Hələ ki, sifarişiniz yoxdur" : language === "ru" ? "Заказов пока нет" : "No orders placed yet"}
                    </p>
                    <p className="text-xs text-[#5A6E82] mt-1 mb-4">
                      {language === "az"
                        ? "Kataloqa keçid edərək kağız stəkanlar və qutular üçün sifariş verə bilərsiniz."
                        : language === "ru"
                        ? "Перейдите в каталог для заказа бумажных стаканов и упаковки."
                        : "Browse our packaging products and place your first order."}
                    </p>
                    <a
                      href="/#catalog"
                      className="inline-flex items-center gap-2 text-xs font-bold bg-[#C93B2B] hover:bg-[#B02E20] text-white py-2 px-4 rounded-xl transition-colors"
                    >
                      <span>{language === "az" ? "Kataloqa Bax" : language === "ru" ? "В каталог" : "View Catalog"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-4 bg-[#FAF8F5] border border-[#EAE2D5] rounded-2xl space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-xs text-[#1E2B3A]">
                              #{ord.id}
                            </span>
                            <span className="text-[11px] text-[#5A6E82] flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {ord.date}
                            </span>
                          </div>
                          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            {ord.status}
                          </span>
                        </div>

                        <div className="space-y-1 text-xs text-[#1E2B3A]">
                          {ord.items.map((it, i) => (
                            <div key={i} className="flex items-center justify-between">
                              <span className="text-[#5A6E82]">
                                {it.quantity}x {it.title} {it.size ? `(${it.size})` : ""}
                              </span>
                              <span className="font-semibold text-[#1E2B3A]">
                                {(it.price * it.quantity).toFixed(2)} ₼
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-[#EAE2D5] pt-2 flex items-center justify-between text-xs">
                          <span className="text-[#5A6E82]">
                            {language === "az" ? "Ümumi məbləğ:" : language === "ru" ? "Итого:" : "Total:"}
                          </span>
                          <span className="font-black text-[#1FA65D] text-sm">
                            {ord.totalAmount.toFixed(2)} ₼
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

