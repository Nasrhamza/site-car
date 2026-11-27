"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Globe2, Search, ShieldCheck, Truck } from "lucide-react";
import { useLanguage } from "@/lib/site-language";

function HeroTypewriter({ text }: { text: string }) {
  const [visible, setVisible] = useState(text);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Keep Arabic diacritics attached to their letters while typing.
    const letters = Array.from(text).reduce<string[]>((result, letter) => {
      if (/\p{M}/u.test(letter) && result.length) result[result.length - 1] += letter;
      else result.push(letter);
      return result;
    }, []);
    let frame = 0;
    let startedAt: number | undefined;
    let lastCount = -1;

    const tick = (now: number) => {
      if (startedAt === undefined) startedAt = now;
      const count = Math.min(letters.length, Math.max(0, Math.floor((now - startedAt - 280) / 45)));
      if (count !== lastCount) {
        setVisible(letters.slice(0, count).join(""));
        lastCount = count;
      }
      if (count < letters.length) frame = window.requestAnimationFrame(tick);
    };
    const start = () => {
      window.cancelAnimationFrame(frame);
      if (preference.matches) {
        setVisible(text);
        return;
      }
      startedAt = undefined;
      lastCount = -1;
      setVisible("");
      frame = window.requestAnimationFrame(tick);
    };

    start();
    preference.addEventListener("change", start);
    return () => {
      window.cancelAnimationFrame(frame);
      preference.removeEventListener("change", start);
    };
  }, [text]);

  return <h2 aria-label={text} className="mobile-editorial-heading home-hero-enter relative mt-4 max-w-2xl text-3xl font-black leading-[1.12] tracking-[-.04em] sm:mt-6 sm:text-6xl">
    {/* Reserve the final height so typing never moves the content below. */}
    <span aria-hidden="true" className="invisible block">{text}</span>
    <span aria-hidden="true" className="absolute inset-0">{visible}</span>
  </h2>;
}

export function MarketplaceValue() {
  const { language, t } = useLanguage();
  const ar = language === "ar";
  const copy = ar ? {
    eyebrow: "من دبي إلى جميع أنحاء العالم", title: "نصدّر سيارتك من دبي إلى وجهتك أينما كنت.", body: "سيارات مختارة، معلومات دقيقة، صور واضحة ودعم كامل في الوثائق والتصدير والشحن إلى مختلف دول العالم.", cta: "استكشف السيارات", link: "اطلب عرض شحن", points: ["إعلانات موثقة", "تصدير عالمي", "دعم الشحن والوثائق"]
  } : {
    eyebrow: "From Dubai to the world", title: "We export your next vehicle worldwide.", body: "Explore carefully selected vehicles in Dubai with clear information and end-to-end support for documents, export, and shipping to destinations around the world.", cta: "Explore vehicles", link: "Request shipping quote", points: ["Verified listings", "Worldwide export", "Shipping and document support"]
  };
  const icons = [BadgeCheck, ShieldCheck, Truck];

  return <section className="relative isolate min-h-[480px] overflow-hidden bg-zinc-950 text-white shadow-[0_24px_70px_rgba(15,23,42,.12)] sm:mb-12 sm:min-h-[700px]">
      <div className="absolute inset-0">
        <Image src="/brand/alhadunicars-marketplace-hero-2026.webp" alt="Premium vehicles presented by ALHADUNICARS in Dubai" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/10 rtl:bg-gradient-to-l" />
      </div>

      <div className="container-premium absolute inset-x-0 top-5 z-20 sm:top-7">
        <form action="/catalogue" method="get" className="mx-auto w-full max-w-5xl rounded-[22px] border border-white/20 bg-black/65 p-2 shadow-[0_16px_45px_rgba(0,0,0,.32)] backdrop-blur-xl">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400 rtl:left-auto rtl:right-4" />
              <input name="search" aria-label={t.search} placeholder={t.search} className="h-12 w-full rounded-2xl border-0 bg-white px-12 text-base font-medium text-zinc-950 outline-none ring-0 placeholder:text-zinc-400 focus:ring-2 focus:ring-brand/40 sm:h-14" />
            </label>
            <button type="submit" aria-label={t.searchButton} className="mobile-action mobile-action--icon mobile-action--primary button-glow inline-flex h-12 min-w-12 items-center justify-center gap-2 rounded-2xl bg-brand px-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark max-sm:shadow-none sm:h-14 sm:px-7"><span className="hidden sm:inline">{t.searchButton}</span><Search aria-hidden="true" className="h-5 w-5 sm:hidden" /><ArrowRight aria-hidden="true" className="hidden h-4 w-4 rtl:rotate-180 sm:block" /></button>
          </div>
        </form>
      </div>

      <div className="container-premium relative flex min-h-[480px] items-center pb-8 pt-28 sm:min-h-[700px] sm:pb-16 sm:pt-36">
        <div className="w-full max-w-5xl">
          <span className="home-hero-enter inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[.18em] backdrop-blur"><Globe2 className="h-4 w-4 text-brand" />{copy.eyebrow}</span>
          <HeroTypewriter key={language} text={copy.title} />
          <p className="home-hero-enter home-hero-enter-description mt-4 max-w-xl text-sm leading-6 text-white/85 sm:mt-5 sm:text-lg sm:leading-8">{copy.body}</p>
        <div className="mt-4 flex flex-wrap gap-3"><Link href="/catalogue" className="mobile-action mobile-action--primary inline-flex items-center gap-2 rounded-2xl bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark">{copy.cta}<ArrowUpRight aria-hidden="true" className="h-4 w-4 max-sm:order-first max-sm:rtl:-scale-x-100" /></Link><Link href="/contact" className="mobile-action mobile-action--secondary inline-flex items-center rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold backdrop-blur transition hover:bg-white/20"><Truck aria-hidden="true" className="size-4 sm:hidden" />{copy.link}</Link></div>
        <div className="mt-8 hidden gap-3 sm:grid sm:grid-cols-3">{copy.points.map((point, index) => { const Icon = icons[index]; return <div key={point} className="flex items-center gap-2 rounded-2xl border border-white/15 bg-black/25 px-3 py-3 text-xs font-bold backdrop-blur"><Icon className="h-4 w-4 shrink-0 text-emerald-400" />{point}</div>; })}</div>
        </div>
      </div>
    </section>;
}
