"use client";

import Link from "next/link";
import { ArrowRight, Code2, Globe2, MapPin, MessageCircle } from "lucide-react";
import { FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { BrandLogo } from "@/components/brand-logo";
import {
  BODY_TYPE_OPTIONS,
  COMPANY_FACEBOOK_URL,
  COMPANY_NAME,
  COMPANY_WHATSAPP_DISPLAY,
  DEVELOPER_FACEBOOK_URL,
  DEVELOPER_NAME,
  DEVELOPER_NAME_AR,
  DEVELOPER_WHATSAPP_DISPLAY,
  DEVELOPER_WHATSAPP_PHONE,
  buildWhatsAppUrl
} from "@/lib/company";
import { translateVehicleValue, useLanguage } from "@/lib/site-language";

export function Footer() {
  const { language } = useLanguage();
  const ar = language === "ar";
  const companyLinks = [
    { href: "/a-propos", en: "About us", ar: "من نحن" },
    { href: "/contact", en: "Contact us", ar: "تواصل معنا" },
    { href: "/guide", en: "Buying & export guide", ar: "دليل الشراء والتصدير" },
    { href: "/mentions-legales", en: "Legal notice", ar: "البيانات القانونية" },
    { href: "/confidentialite", en: "Privacy policy", ar: "سياسة الخصوصية" },
    { href: "/cookies", en: "Cookies", ar: "ملفات الارتباط" }
  ];
  const fuelLinks = [
    { value: "Essence", en: "Petrol", ar: "بنزين" },
    { value: "Diesel", en: "Diesel", ar: "ديزل" },
    { value: "Hybride", en: "Hybrid", ar: "هجين" },
    { value: "Électrique", en: "Electric", ar: "كهربائي" },
    { value: "PHEV", en: "PHEV", ar: "PHEV" },
    { value: "REEV", en: "REEV", ar: "REEV" }
  ];

  return (
    <footer className="border-t border-white/10 bg-gradient-to-br from-[#1c1523] via-[#100c15] to-[#0b090f] text-white max-sm:bg-[#15111b] max-sm:bg-none">
      <div className="container-premium py-12 max-sm:py-7 sm:py-14">
        <div className="grid gap-8 border-b border-white/15 pb-10 max-sm:gap-5 max-sm:pb-5 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-4 max-sm:gap-3"><BrandLogo className="h-16 w-16 max-sm:h-12 max-sm:w-12 max-sm:shrink-0" /><div className="min-w-0"><p className="text-lg font-black max-sm:text-base">{COMPANY_NAME}</p><p className="text-sm text-white/60 max-sm:text-xs max-sm:leading-5 max-sm:text-white/75">{ar ? "سوق سيارات وتصدير عالمي من دبي" : "Dubai vehicle marketplace & worldwide export"}</p></div></div>
            <p className="mt-5 text-sm leading-7 text-white/70 max-sm:mt-3 max-sm:leading-6">{ar ? "سيارات مختارة ومعلومات واضحة ودعم مباشر في الوثائق والتصدير والشحن إلى مختلف دول العالم." : "Selected vehicles, clear information, and direct support with documents, export, and worldwide shipping."}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5 max-sm:rounded-xl max-sm:p-4">
            <p className="flex items-center gap-2 text-sm font-extrabold"><Globe2 aria-hidden="true" className="h-5 w-5 shrink-0 text-brand-gold" />{ar ? "هل تريد شحن سيارة إلى بلدك؟" : "Shipping a vehicle to your country?"}</p>
            <a href={buildWhatsAppUrl(ar ? "مرحباً، أريد عرض سعر لتصدير وشحن سيارة إلى بلدي." : "Hello, I would like a quote to export and ship a vehicle to my country.")} target="_blank" rel="noreferrer" className="mobile-action mobile-action--contact mt-4 inline-flex items-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-extrabold transition hover:bg-brand-dark max-sm:mt-2 max-sm:py-2.5">{ar ? "اطلب عرض شحن" : "Request shipping quote"}<ArrowRight aria-hidden="true" className="h-4 w-4 max-sm:order-first rtl:rotate-180" /></a>
          </div>
        </div>

        <div data-footer-columns className="grid gap-8 py-10 max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:gap-y-5 max-sm:py-5 sm:grid-cols-2 lg:grid-cols-5">
          <FooterColumn title={ar ? "الشركة" : "Company"}>{companyLinks.map((item) => <Link key={item.href} href={item.href}>{ar ? item.ar : item.en}</Link>)}</FooterColumn>
          <FooterColumn title={ar ? "نوع الهيكل" : "Body type"}>{BODY_TYPE_OPTIONS.slice(0, 8).map((item) => <Link key={item} href={`/catalogue?bodyType=${encodeURIComponent(item)}`}>{translateVehicleValue(item, language)}</Link>)}</FooterColumn>
          <FooterColumn title={ar ? "نوع الوقود" : "Fuel type"}>{fuelLinks.map((item) => <Link key={item.value} href={`/catalogue?fuelType=${encodeURIComponent(item.value)}`}>{ar ? item.ar : item.en}</Link>)}</FooterColumn>
          <FooterColumn title={ar ? "روابط سريعة" : "Quick links"}>
            <Link href="/catalogue">{ar ? "كل السيارات" : "All vehicles"}</Link>
            <Link href="/catalogue?sort=-createdAt">{ar ? "أحدث السيارات" : "Latest vehicles"}</Link>
            <Link href="/guide">{ar ? "خطوات التصدير" : "Export process"}</Link>
            <Link href="/contact">{ar ? "اطلب سيارة" : "Request a vehicle"}</Link>
          </FooterColumn>
          <FooterColumn title={ar ? "تواصل معنا" : "Contact us"} className="max-sm:col-span-2 max-sm:border-t max-sm:border-white/15 max-sm:pt-4">
            <span className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{ar ? "دبي، الإمارات العربية المتحدة" : "Dubai, United Arab Emirates"}</span>
            <span className="flex items-center gap-2"><MessageCircle className="h-4 w-4 shrink-0" />{COMPANY_WHATSAPP_DISPLAY}</span>
            <div className="mt-2 flex gap-2">
              <a href={COMPANY_FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#1877f2] max-sm:h-11 max-sm:w-11"><FaFacebookF aria-hidden="true" /></a>
              <a href={buildWhatsAppUrl(ar ? "مرحباً، أريد معلومات عن السيارات المتوفرة." : "Hello, I would like information about the available vehicles.")} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#25D366] max-sm:h-11 max-sm:w-11"><FaWhatsapp aria-hidden="true" className="h-5 w-5" /></a>
            </div>
          </FooterColumn>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-premium flex flex-col items-center gap-4 py-6 text-center max-sm:gap-3 max-sm:pt-5 sm:flex-row sm:justify-between sm:text-start">
          <p className="text-xs text-white/55">&copy; {new Date().getFullYear()} {COMPANY_NAME}. {ar ? "جميع الحقوق محفوظة." : "All rights reserved."}</p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-white/70">
              <Code2 aria-hidden="true" className="h-4 w-4 text-brand-gold" />
              <span>{ar ? "تصميم وتطوير" : "Designed & developed by"}</span>
              <Link href="/developer" className="font-extrabold text-white transition hover:text-brand-gold">{ar ? DEVELOPER_NAME_AR : DEVELOPER_NAME}</Link>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a href={`https://wa.me/${DEVELOPER_WHATSAPP_PHONE}`} target="_blank" rel="noopener noreferrer" aria-label={ar ? "تواصل مع المطور عبر واتساب" : "Contact the developer on WhatsApp"} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-white/80 transition hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-white"><FaWhatsapp aria-hidden="true" className="h-4 w-4 text-emerald-400" /><span dir="ltr">{DEVELOPER_WHATSAPP_DISPLAY}</span></a>
              <a href={DEVELOPER_FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label={ar ? "صفحة المطور على فيسبوك" : "Developer Facebook profile"} className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-white"><FaFacebookF aria-hidden="true" className="h-3.5 w-3.5" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return <div className={className}><h3 className="mobile-editorial-heading text-sm font-extrabold text-white max-sm:text-base">{title}</h3><div className="mt-4 grid gap-2.5 text-sm text-white/65 [&_a]:transition [&_a:hover]:text-white max-sm:mt-2 max-sm:gap-1 max-sm:text-white/75">{children}</div></div>;
}
