"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  BookOpen,
  CarFront,
  ChevronDown,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  MessageCircle,
  Moon,
  PhoneCall,
  Sun,
  Store
} from "lucide-react";
import { clearSession, getStoredUser, isAdminRole, isSellerRole, type StoredUser } from "@/lib/auth";
import { BrandLogo } from "@/components/brand-logo";
import { AppInstallButton } from "@/components/app-install-button";
import { buildWhatsAppUrl } from "@/lib/company";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/site-language";
import { ENGINE_CAPACITY_OPTIONS, REGIONAL_SPECS_OPTIONS, VEHICLE_BRANDS, VEHICLE_CATEGORIES, getCategoryDisplayLabel } from "@/lib/company";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [sessionUser, setSessionUser] = useState<StoredUser | null>(null);
  const adminUser = sessionUser && isAdminRole(sessionUser.role) ? sessionUser : null;
  const sellerUser = sessionUser && isSellerRole(sessionUser.role) ? sessionUser : null;
  const [carsMenuOpen, setCarsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const isAdminRoute = pathname.startsWith("/admin");
  const isPublicSellerPage = pathname === "/seller/request-account";
  const showMobileDock = !isAdminRoute && pathname !== "/login"
    && (!pathname.startsWith("/seller") || isPublicSellerPage);
  const navLinks = [
    { href: "/", label: t.nav[0], mobileLabel: language === "ar" ? "الرئيسية" : "Home", icon: Home },
    { href: "/catalogue", label: t.nav[1], mobileLabel: language === "ar" ? "السيارات" : "Cars", icon: CarFront },
    { href: "/guide", label: language === "en" ? "Guide" : "الدليل", mobileLabel: language === "ar" ? "الدليل" : "Guide", icon: BookOpen },
    { href: "/seller/request-account", label: language === "en" ? "Sell with us" : "اعرض سيارتك معنا", mobileLabel: language === "ar" ? "بيع سيارتك" : "Sell", icon: Store },
    { href: "/contact", label: t.nav[2], mobileLabel: language === "ar" ? "تواصل" : "Contact", icon: MessageCircle }
  ];

  useEffect(() => {
    const syncSession = () => {
      setSessionUser(getStoredUser());
    };

    syncSession();
    window.addEventListener("storage", syncSession);
    return () => window.removeEventListener("storage", syncSession);
  }, [pathname]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setCarsMenuOpen(false);
  }, [pathname]);

  const whatsappHref = buildWhatsAppUrl(language === "ar" ? "مرحباً، أريد مزيداً من المعلومات عن السيارات المتوفرة." : "Hello, I would like more information about the available cars.");
  const authHref = adminUser ? "/admin" : sellerUser ? "/seller" : "/login";
  const authLabel = adminUser || sellerUser ? (language === "ar" ? "لوحة الإدارة" : "Dashboard") : (language === "ar" ? "تسجيل الدخول" : "Sign in");
  const AuthIcon = adminUser || sellerUser ? LayoutDashboard : LogIn;
  const isDarkTheme = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDarkTheme ? "light" : "dark");
  };

  const handleLogout = () => {
    clearSession();
    setSessionUser(null);
    router.push("/");
    router.refresh();
  };

  const renderMobileLinks = (dock = false) => navLinks.map((item) => {
    const accountTab = item.href === "/seller/request-account" && Boolean(adminUser || sellerUser);
    const href = accountTab ? authHref : item.href;
    const Icon = accountTab ? LayoutDashboard : item.icon;
    const label = accountTab ? (language === "ar" ? "حسابي" : "Account") : item.mobileLabel;
    const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`) || (href === "/catalogue" && (pathname.startsWith("/voitures/") || pathname.startsWith("/categorie/"))) || (href === "/seller/request-account" && pathname === "/seller/login");

    return (
      <Link
        key={item.href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex min-w-0 flex-col items-center justify-center px-1 text-[10px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand",
          dock ? "min-h-12 gap-0.5 rounded-lg py-1.5 font-semibold" : "min-h-14 gap-1 rounded-2xl py-2 font-bold sm:text-xs",
          active ? "bg-brand/10 text-brand dark:bg-brand/20 dark:text-rose-300" : "text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-white/5"
        )}
      >
        <Icon aria-hidden="true" className={cn("shrink-0", dock ? "size-[18px]" : "h-5 w-5")} strokeWidth={dock ? 1.75 : undefined} />
        <span className="max-w-full truncate">{label}</span>
      </Link>
    );
  });

  return (
    <>
    <header onMouseLeave={() => setCarsMenuOpen(false)} className={cn("mobile-app-header sticky top-0 z-50 lg:px-5 lg:pb-3", showMobileDock && "max-sm:fixed max-sm:inset-x-0")}>
      <div className="header-glass-shell mx-auto max-w-7xl lg:rounded-full">
      <div className={cn("app-header-content container-premium flex h-16 items-center justify-between gap-3 lg:h-[72px]", showMobileDock && "max-sm:h-[60px]")}>
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className={cn("flex min-w-0 items-center gap-3", showMobileDock && "max-sm:gap-1.5")}>
            <BrandLogo priority compact className={cn("h-11 w-11 shrink-0 sm:h-12 sm:w-12", showMobileDock && "max-sm:size-9")} />
            <div className={cn("hidden min-w-0 sm:block", showMobileDock && "min-[375px]:block")}>
              <p className="truncate text-sm font-semibold text-zinc-950 max-sm:text-[11px] lg:text-white dark:text-white">ALHADUNICARS</p>
              <p className="hidden text-xs text-zinc-500 sm:block lg:text-white/55 dark:text-zinc-400 dark:lg:text-white/55">{language === "ar" ? "سوق سيارات وتصدير من دبي" : "Dubai car marketplace"}</p>
            </div>
          </Link>
        </div>

        <nav aria-label={language === "ar" ? "التنقل الرئيسي" : "Main navigation"} className="glass-navigation hidden w-[clamp(280px,36vw,480px)] shrink-0 grid-cols-5 items-center gap-1 rounded-full p-1.5 lg:grid">
          {navLinks.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`) || (item.href === "/catalogue" && (pathname.startsWith("/voitures/") || pathname.startsWith("/categorie/")));
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                title={item.label}
                onMouseEnter={() => setCarsMenuOpen(item.href === "/catalogue")}
                onFocus={() => setCarsMenuOpen(false)}
                className={cn("glass-navigation-link", active && "glass-navigation-link-active")}
              >
                <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
                {item.href === "/catalogue" && <ChevronDown aria-hidden="true" className={`absolute right-1.5 h-3 w-3 transition ${carsMenuOpen ? "rotate-180" : ""}`} />}
              </Link>
            );
          })}
        </nav>

        <div className="header-glass-actions hidden items-center gap-2 lg:flex">
          {isAdminRoute && <Link
              href={authHref}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition hover:border-brand hover:text-brand dark:border-white/10 dark:bg-zinc-900 dark:text-white"
            >
              <AuthIcon className="h-4 w-4" />
              {authLabel}
            </Link>}

          {isAdminRoute && adminUser && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-500/30 dark:bg-zinc-900 dark:hover:bg-rose-500/10"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          )}

          <button
              type="button"
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="rounded-full border border-zinc-200 bg-white px-3 py-2.5 text-xs font-bold text-zinc-700 transition hover:border-brand hover:text-brand dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
              aria-label="Change language"
            >
              {language === "en" ? "العربية" : "EN"}
            </button>

          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="rounded-full border border-zinc-200 bg-white p-2.5 text-zinc-700 transition hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-white"
          >
            {isDarkTheme ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            <PhoneCall className="h-4 w-4" />
            {t.whatsapp}
          </a>
        </div>

        <div className="header-glass-actions flex shrink-0 items-center gap-1.5 lg:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label={t.whatsapp}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand text-sm font-semibold text-white max-sm:rounded-md sm:w-auto sm:px-4"
          >
            <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
            <span className="hidden sm:inline">{t.whatsapp}</span>
          </a>

          <button
              type="button"
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-zinc-200 bg-white text-xs font-bold text-zinc-700 max-sm:rounded-md dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-200"
              aria-label={language === "ar" ? "التغيير إلى الإنجليزية" : "Switch to Arabic"}
            >
              {language === "en" ? "العربية" : "EN"}
            </button>

          <AppInstallButton />

          <button
            onClick={toggleTheme}
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-900 max-sm:rounded-md dark:border-white/10 dark:bg-zinc-900 dark:text-white"
            aria-label={isDarkTheme ? (language === "ar" ? "الوضع الفاتح" : "Light mode") : (language === "ar" ? "الوضع الداكن" : "Dark mode")}
            title={isDarkTheme ? (language === "ar" ? "الوضع الفاتح" : "Light mode") : (language === "ar" ? "الوضع الداكن" : "Dark mode")}
          >
            {isDarkTheme ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav data-mobile-navigation aria-label={language === "ar" ? "التنقل الرئيسي" : "Mobile navigation"} className={cn("mobile-app-navigation grid-cols-5 gap-1 border-t border-zinc-100 pb-2 pt-1 lg:hidden dark:border-white/5", showMobileDock ? "hidden sm:grid" : "grid")}>
        {renderMobileLinks()}
      </nav>
      </div>

      <AnimatePresence>
        {carsMenuOpen ? <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .18 }} onMouseEnter={() => setCarsMenuOpen(true)} onMouseLeave={() => setCarsMenuOpen(false)} className="absolute inset-x-0 top-full hidden border-b border-zinc-200 bg-white shadow-2xl lg:block dark:border-white/10 dark:bg-zinc-950">
          <div className="container-premium grid grid-cols-4 gap-0 py-6">
            <MegaColumn title={language === "ar" ? "حسب الماركة" : "Browse by make"} links={VEHICLE_BRANDS.slice(0, 9).map((brand) => ({ label: brand, href: `/catalogue?brand=${encodeURIComponent(brand)}` }))} />
            <MegaColumn title={language === "ar" ? "موديلات مطلوبة" : "Popular models"} links={["Land Cruiser", "Patrol", "Prado", "Camry", "Hilux", "Range Rover", "Cayenne", "X5", "G-Class"].map((model) => ({ label: model, href: `/catalogue?model=${encodeURIComponent(model)}` }))} />
            <MegaColumn title={language === "ar" ? "نوع المركبة" : "Vehicle type"} links={VEHICLE_CATEGORIES.map((category) => ({ label: getCategoryDisplayLabel(category, language), href: `/catalogue?category=${encodeURIComponent(category)}` }))} />
            <div className="border-l border-zinc-200 px-6 dark:border-white/10 rtl:border-l-0 rtl:border-r">
              <p className="text-xs font-black uppercase tracking-[.18em] text-brand">{language === "ar" ? "بحث دقيق" : "Find the right car"}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {ENGINE_CAPACITY_OPTIONS.filter((_item, index) => index % 10 === 0).map((capacity) => <Link key={capacity} href={`/catalogue?engineCapacity=${capacity}`} className="rounded-xl bg-zinc-100 px-3 py-2 text-xs font-bold hover:bg-brand hover:text-white dark:bg-white/5">{capacity.toFixed(1)} L</Link>)}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">{REGIONAL_SPECS_OPTIONS.slice(0, 5).map((spec) => <Link key={spec} href={`/catalogue?regionalSpecs=${encodeURIComponent(spec)}`} className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-bold hover:border-brand hover:text-brand dark:border-white/10">{spec}</Link>)}</div>
              <Link href="/catalogue" className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-brand px-4 py-3 text-sm font-extrabold text-white">{language === "ar" ? "عرض كل المركبات" : "View all vehicles"}</Link>
            </div>
          </div>
        </motion.div> : null}
      </AnimatePresence>

    </header>
    {showMobileDock ? (
      <>
        <div className="site-header-spacer" aria-hidden="true" />
        <nav data-mobile-dock aria-label={language === "ar" ? "التنقل الرئيسي" : "Mobile navigation"} className="site-mobile-dock mobile-app-navigation fixed inset-x-0 bottom-0 z-[55] grid grid-cols-5 gap-1 border-t border-zinc-200 bg-white pt-1.5 dark:border-white/10 dark:bg-zinc-950 sm:hidden">
          {renderMobileLinks(true)}
        </nav>
      </>
    ) : null}
    </>
  );
}

function MegaColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return <div className="border-r border-zinc-200 px-6 dark:border-white/10 rtl:border-l rtl:border-r-0"><p className="text-xs font-black uppercase tracking-[.16em] text-zinc-950 dark:text-white">{title}</p><div className="mt-4 grid gap-1">{links.map((link) => <Link key={`${link.href}-${link.label}`} href={link.href} className="rounded-lg px-2 py-1.5 text-sm text-zinc-600 transition hover:bg-zinc-100 hover:text-brand dark:text-zinc-300 dark:hover:bg-white/5">{link.label}</Link>)}</div></div>;
}
