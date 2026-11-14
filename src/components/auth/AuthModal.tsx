"use client";

import React, { useState } from "react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import {
  X,
  User,
  ShoppingBag,
  LogOut,
  Phone,
  Mail,
  Building2,
  MapPin,
  Lock,
  CheckCircle2,
  Package,
  Calendar,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

export function AuthModal() {
  const {
    user,
    orders,
    isAuthModalOpen,
    authModalTab,
    openAuthModal,
    closeAuthModal,
    login,
    register,
    logout,
    updateProfile,
  } = useUser();
  const { language } = useLanguage();

  // Active view: "profile" | "login" | "register" | "orders"
  const [activeTab, setActiveTab] = useState<"details" | "orders">("details");

  // Form states
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [regName, setRegName] = useState("");
  const [regPhone, setRegPhone] = useState("+994 ");
  const [regEmail, setRegEmail] = useState("");
  const [regCompany, setRegCompany] = useState("");
  const [regAddress, setRegAddress] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regError, setRegError] = useState("");

  // Edit profile states
  const [editName, setEditName] = useState(user?.name || "");
  const [editPhone, setEditPhone] = useState(user?.phone || "");
  const [editEmail, setEditEmail] = useState(user?.email || "");
  const [editCompany, setEditCompany] = useState(user?.company || "");
  const [editAddress, setEditAddress] = useState(user?.address || "");
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync edit profile fields when user loads
  React.useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditPhone(user.phone);
      setEditEmail(user.email);
      setEditCompany(user.company || "");
      setEditAddress(user.address || "");
    }
  }, [user]);

  if (!isAuthModalOpen) return null;

  const t = {
    az: {
      profileTitle: "Şəxsi Kabinet",
      profileSubtitle: "Müştəri profili və sifarişlərin izlənməsi",
      tabDetails: "Şəxsi Məlumatlar",
      tabOrders: "Sifarişlərim",
      loginTitle: "Hesaba Giriş",
      loginSubtitle: "Sifarişlərinizi və profilinizi idarə etmək üçün daxil olun",
      regTitle: "Yeni Qeydiyyat",
      regSubtitle: "SUNPAK MMC müştərisi olmaq üçün qeydiyyatdan keçin",
      fullName: "Ad və Soyad",
      phone: "Əlaqə nömrəsi",
      email: "E-poçt ünvanı",
      company: "Şirkət / Obyekt adı (B2B)",
      address: "Çatdırılma ünvanı",
      password: "Şifrə",
      loginBtn: "Daxil ol",
      registerBtn: "Qeydiyyatı Tamamla",
      saveBtn: "Dəyişiklikləri Saxla",
      savedMsg: "Məlumatlarınız uğurla yeniləndi!",
      logoutBtn: "Çıxış et",
      noAccount: "Hesabınız yoxdur?",
      haveAccount: "Artıq hesabınız var?",
      regLink: "Qeydiyyatdan keçin",
      loginLink: "Daxil olun",
      noOrders: "Hələ ki, heç bir sifarişiniz yoxdur",
      noOrdersSub: "Səbətinizə məhsul əlavə edərək ilk sifarişinizi verin",
      orderStatus: "Status",
      orderTotal: "Məbləğ",
      orderDate: "Tarix",
    },
    ru: {
      profileTitle: "Личный кабинет",
      profileSubtitle: "Профиль клиента и история заказов",
      tabDetails: "Личные данные",
      tabOrders: "Мои заказы",
      loginTitle: "Вход в аккаунт",
      loginSubtitle: "Войдите для управления заказами и данными",
      regTitle: "Регистрация",
      regSubtitle: "Зарегистрируйтесь как клиент SUNPAK MMC",
      fullName: "Имя и Фамилия",
      phone: "Номер телефона",
      email: "Электронная почта",
      company: "Компания / Заведение (B2B)",
      address: "Адрес доставки",
      password: "Пароль",
      loginBtn: "Войти",
      registerBtn: "Завершить регистрацию",
      saveBtn: "Сохранить изменения",
      savedMsg: "Данные успешно обновлены!",
      logoutBtn: "Выйти из аккаунта",
      noAccount: "Нет аккаунта?",
      haveAccount: "Уже есть аккаунт?",
      regLink: "Зарегистрироваться",
      loginLink: "Войти",
      noOrders: "У вас пока нет заказов",
      noOrdersSub: "Добавьте товары в корзину и оформите первый заказ",
      orderStatus: "Статус",
      orderTotal: "Сумма",
      orderDate: "Дата",
    },
    en: {
      profileTitle: "My Account",
      profileSubtitle: "Customer profile and order tracking",
      tabDetails: "Personal Info",
      tabOrders: "My Orders",
      loginTitle: "Sign In",
      loginSubtitle: "Sign in to manage your orders and profile",
      regTitle: "Create Account",
      regSubtitle: "Register as a SUNPAK MMC customer",
      fullName: "Full Name",
      phone: "Phone Number",
      email: "Email Address",
      company: "Company / Business Name",
      address: "Delivery Address",
      password: "Password",
      loginBtn: "Sign In",
      registerBtn: "Create Account",
      saveBtn: "Save Changes",
      savedMsg: "Profile updated successfully!",
      logoutBtn: "Log Out",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      regLink: "Register now",
      loginLink: "Sign in",
      noOrders: "No orders yet",
      noOrdersSub: "Add packaging products to your cart to place an order",
      orderStatus: "Status",
      orderTotal: "Total",
      orderDate: "Date",
    },
  }[language];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = login(loginIdentifier, loginPassword);
    if (!res.success) {
      setLoginError(res.error || "Giriş uğursuz oldu");
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");
    const res = register({
      name: regName,
      phone: regPhone,
      email: regEmail,
      company: regCompany,
      address: regAddress,
      password: regPassword,
    });
    if (!res.success) {
      setRegError(res.error || "Qeydiyyat uğursuz oldu");
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      phone: editPhone,
      email: editEmail,
      company: editCompany,
      address: editAddress,
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl shadow-2xl border border-[#EAE2D5] w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#FAF8F5] border-b border-[#EAE2D5] p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1E2B3A] text-white flex items-center justify-center font-bold shadow-xs">
              {user ? (
                <span className="text-sm uppercase tracking-wider">
                  {user.name.slice(0, 2)}
                </span>
              ) : (
                <User className="w-5 h-5 text-[#E5A83B]" />
              )}
            </div>
            <div>
              <h3 className="text-base font-extrabold text-[#1E2B3A]">
                {user
                  ? t.profileTitle
                  : authModalTab === "register"
                  ? t.regTitle
                  : t.loginTitle}
              </h3>
              <p className="text-xs text-[#5A6E82]">
                {user
                  ? user.name
                  : authModalTab === "register"
                  ? t.regSubtitle
                  : t.loginSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeAuthModal}
            className="p-2 text-[#5A6E82] hover:text-[#1E2B3A] hover:bg-white rounded-lg transition-colors cursor-pointer"
            aria-label="Bağla"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {user ? (
            /* ================= LOGGED IN: PROFILE & ORDERS ================= */
            <div className="space-y-5">
              {/* Profile Navigation Tabs */}
              <div className="flex border-b border-[#EAE2D5] gap-6 text-sm font-bold">
                <button
                  type="button"
                  onClick={() => setActiveTab("details")}
                  className={`pb-2.5 transition-colors cursor-pointer flex items-center gap-2 ${
                    activeTab === "details"
                      ? "text-[#C93B2B] border-b-2 border-[#C93B2B]"
                      : "text-[#5A6E82] hover:text-[#1E2B3A]"
                  }`}
                >
                  <User className="w-4 h-4" />
                  <span>{t.tabDetails}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("orders")}
                  className={`pb-2.5 transition-colors cursor-pointer flex items-center gap-2 ${
                    activeTab === "orders"
                      ? "text-[#C93B2B] border-b-2 border-[#C93B2B]"
                      : "text-[#5A6E82] hover:text-[#1E2B3A]"
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{t.tabOrders}</span>
                  {orders.length > 0 && (
                    <span className="bg-[#1FA65D] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {orders.length}
                    </span>
                  )}
                </button>
              </div>

              {activeTab === "details" ? (
                /* Profile Edit Form */
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  {saveSuccess && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-xl flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{t.savedMsg}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {t.fullName}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                        {t.phone}
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          value={editPhone}
                          onChange={(e) => setEditPhone(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                        {t.email}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={editEmail}
                          onChange={(e) => setEditEmail(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {t.company}
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={editCompany}
                        onChange={(e) => setEditCompany(e.target.value)}
                        placeholder="Məs: Gloria Jean's Coffees"
                        className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                      {t.address}
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-3" />
                      <textarea
                        rows={2}
                        value={editAddress}
                        onChange={(e) => setEditAddress(e.target.value)}
                        placeholder="Məs: Nizami küç. 45, Bakı"
                        className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none resize-none"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-[#1FA65D] hover:bg-[#178C4D] text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-xs transition-colors cursor-pointer text-center"
                    >
                      {t.saveBtn}
                    </button>

                    <button
                      type="button"
                      onClick={logout}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#C93B2B] bg-red-50 hover:bg-red-100 rounded-xl transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t.logoutBtn}</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Orders List */
                <div className="space-y-3">
                  {orders.length === 0 ? (
                    <div className="text-center py-8">
                      <Package className="w-12 h-12 text-[#8A9BA8] mx-auto mb-2 opacity-50" />
                      <p className="text-sm font-bold text-[#1E2B3A]">{t.noOrders}</p>
                      <p className="text-xs text-[#5A6E82] mt-1">{t.noOrdersSub}</p>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div
                        key={order.id}
                        className="p-3.5 bg-[#FAF8F5] border border-[#EAE2D5] rounded-xl space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono font-bold text-[#1E2B3A]">
                            #{order.id}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                            {order.status}
                          </span>
                        </div>

                        <div className="text-xs text-[#5A6E82] flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{order.date}</span>
                        </div>

                        <div className="border-t border-[#EAE2D5] pt-2 space-y-1">
                          {order.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="text-xs flex items-center justify-between text-[#1E2B3A]"
                            >
                              <span className="truncate max-w-[200px]">
                                {item.quantity}x {item.title}
                              </span>
                              <span className="font-bold text-[#C88D25]">
                                {(item.price * item.quantity).toFixed(2)} ₼
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-[#EAE2D5] pt-1.5 flex items-center justify-between text-xs font-bold text-[#1E2B3A]">
                          <span>{t.orderTotal}:</span>
                          <span className="text-sm text-[#1FA65D]">
                            {order.totalAmount.toFixed(2)} ₼
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          ) : authModalTab === "register" ? (
            /* ================= NOT LOGGED IN: REGISTRATION ================= */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              {regError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.fullName} *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Məs: Rəşad Əliyev"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.phone} *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+994 50 123 45 67"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.email}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="nümunə@shirket.az"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.company}
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={regCompany}
                    onChange={(e) => setRegCompany(e.target.value)}
                    placeholder="Kafe, restoran və ya şirkət adı"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.address}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    placeholder="Bakı ş., Nərimanov r."
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.password}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#C93B2B] hover:bg-[#B02E20] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all cursor-pointer text-center mt-2"
              >
                {t.registerBtn}
              </button>

              <div className="text-center pt-2 text-xs text-[#5A6E82]">
                {t.haveAccount}{" "}
                <button
                  type="button"
                  onClick={() => openAuthModal("login")}
                  className="font-bold text-[#C93B2B] hover:underline cursor-pointer"
                >
                  {t.loginLink}
                </button>
              </div>
            </form>
          ) : (
            /* ================= NOT LOGGED IN: LOGIN ================= */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.phone} / {t.email}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="+994 50 123 45 67 və ya email"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1E2B3A] mb-1">
                  {t.password}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8A9BA8] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#EAE2D5] rounded-xl focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1E2B3A] hover:bg-[#2B3A4E] text-white font-bold text-sm py-3 px-4 rounded-xl shadow-md transition-all cursor-pointer text-center"
              >
                {t.loginBtn}
              </button>

              <div className="text-center pt-2 text-xs text-[#5A6E82]">
                {t.noAccount}{" "}
                <button
                  type="button"
                  onClick={() => openAuthModal("register")}
                  className="font-bold text-[#C93B2B] hover:underline cursor-pointer"
                >
                  {t.regLink}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

