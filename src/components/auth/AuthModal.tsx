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
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  // Prevent background scroll when auth modal is open
  React.useEffect(() => {
    if (isAuthModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isAuthModalOpen]);

  // Strictly reset registration and login fields when modal opens or tab changes so no autofilled admin credentials linger
  React.useEffect(() => {
    if (isAuthModalOpen) {
      setRegAddress("");
      setRegPassword("");
      setLoginIdentifier("");
      setLoginPassword("");
      setRegError("");
      setLoginError("");
    }
  }, [isAuthModalOpen, authModalTab]);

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

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsSubmitting(true);
    try {
      const res = await login(loginIdentifier, loginPassword);
      if (!res.success) {
        setLoginError(res.error || "Giriş uğursuz oldu");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");
    setIsSubmitting(true);
    try {
      const res = await register({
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
    } finally {
      setIsSubmitting(false);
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
    <div
      className="fixed inset-0 z-[101] flex items-center justify-center p-[13px] sm:p-[21px] bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={closeAuthModal}
    >
      <div
        className="bg-white rounded-[21px] sm:rounded-[34px] shadow-2xl border-2 border-[#E5A83B] w-full max-w-[500px] overflow-hidden flex flex-col max-h-[89vh] my-auto animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#FAF8F5] border-b border-[#EAE2D5] px-[21px] sm:px-[34px] py-[13px] sm:py-[21px] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-[13px] min-w-0">
            <div className="w-[42px] h-[42px] rounded-[13px] bg-[#1E2B3A] text-white flex items-center justify-center font-bold shadow-xs shrink-0">
              {user ? (
                <span className="text-sm uppercase tracking-wider">
                  {user.name.slice(0, 2)}
                </span>
              ) : (
                <User className="w-5 h-5 text-[#E5A83B]" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="text-[18px] sm:text-[21px] font-black text-[#1E2B3A] leading-tight truncate">
                {user
                  ? t.profileTitle
                  : authModalTab === "register"
                  ? t.regTitle
                  : t.loginTitle}
              </h3>
              <p className="text-[13px] font-medium text-[#5A6E82] truncate mt-0.5">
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
            className="p-[8px] text-[#8A9BA8] hover:text-[#1E2B3A] hover:bg-white rounded-[8px] transition-colors cursor-pointer shrink-0"
            aria-label="Bağla"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-[21px] sm:p-[34px] overflow-y-auto flex-1">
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
            <form onSubmit={handleRegisterSubmit} className="space-y-[13px]" autoComplete="off">
              {/* Decoy hidden inputs to prevent browser password managers from auto-filling credentials */}
              <input
                type="text"
                name="fake_user_prevent_autofill"
                style={{ position: "absolute", opacity: 0, height: 0, width: 0, pointerEvents: "none" }}
                tabIndex={-1}
                autoComplete="off"
              />
              <input
                type="password"
                name="fake_pass_prevent_autofill"
                style={{ position: "absolute", opacity: 0, height: 0, width: 0, pointerEvents: "none" }}
                tabIndex={-1}
                autoComplete="new-password"
              />

              {regError && (
                <div className="p-[13px] bg-red-50 border border-red-200 text-red-800 text-[13px] font-semibold rounded-[13px] flex items-center gap-[8px]">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.fullName} *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="sunpak_reg_fullname"
                    id="sunpak_reg_fullname"
                    autoComplete="off"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Məs: Rəşad Əliyev"
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.phone} *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    name="sunpak_reg_phone"
                    id="sunpak_reg_phone"
                    autoComplete="off"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="+994 50 123 45 67"
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.email}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    name="sunpak_reg_email"
                    id="sunpak_reg_email"
                    autoComplete="off"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="nümunə@shirket.az"
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.company}
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="sunpak_reg_company"
                    id="sunpak_reg_company"
                    autoComplete="off"
                    value={regCompany}
                    onChange={(e) => setRegCompany(e.target.value)}
                    placeholder="Kafe, restoran və ya şirkət adı"
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.address}
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="sunpak_client_delivery_address"
                    id="sunpak_client_delivery_address"
                    autoComplete="new-password"
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    placeholder="Bakı ş., Nərimanov r."
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.password}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    name="sunpak_client_secret_code"
                    id="sunpak_client_secret_code"
                    autoComplete="new-password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Minimum 6 simvol"
                    minLength={6}
                    required
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[50px] bg-[#C93B2B] hover:bg-[#B02E20] disabled:opacity-60 text-white font-extrabold text-[15px] px-[21px] rounded-[13px] shadow-md transition-all cursor-pointer text-center mt-[8px] active:scale-[0.99]"
              >
                {isSubmitting ? "..." : t.registerBtn}
              </button>

              <div className="text-center pt-[5px] text-[13px] text-[#5A6E82]">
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
            <form onSubmit={handleLoginSubmit} className="space-y-[13px]" autoComplete="off">
              {loginError && (
                <div className="p-[13px] bg-red-50 border border-red-200 text-red-800 text-[13px] font-semibold rounded-[13px] flex items-center gap-[8px]">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.phone} / {t.email}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="sunpak_login_user"
                    id="sunpak_login_user"
                    autoComplete="off"
                    value={loginIdentifier}
                    onChange={(e) => setLoginIdentifier(e.target.value)}
                    placeholder="+994 50 123 45 67 və ya email"
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-[#1E2B3A] mb-[5px]">
                  {t.password}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#8A9BA8] absolute left-[13px] top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    name="sunpak_login_secret"
                    id="sunpak_login_secret"
                    autoComplete="current-password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full pl-[42px] pr-[16px] py-[10px] text-[14px] bg-[#FAF8F5] border border-[#EAE2D5] rounded-[13px] focus:bg-white focus:border-[#C93B2B] focus:ring-1 focus:ring-[#C93B2B] outline-none transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[50px] bg-[#1E2B3A] hover:bg-[#2B3A4E] disabled:opacity-60 text-white font-extrabold text-[15px] px-[21px] rounded-[13px] shadow-md transition-all cursor-pointer text-center mt-[8px] active:scale-[0.99]"
              >
                {isSubmitting ? "..." : t.loginBtn}
              </button>

              <div className="text-center pt-[5px] text-[13px] text-[#5A6E82]">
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

