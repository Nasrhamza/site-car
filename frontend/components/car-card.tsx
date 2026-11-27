"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Gauge,
  Fuel,
  GitCompareArrows,
  Heart,
  MessageCircle,
  ShieldCheck,
  Settings2
} from "lucide-react";
import { getBadgeLabel, getFuelTypeLabel, getStatusLabel } from "@/lib/company";
import { buildWhatsAppLink, cn, currencyTnd, formatCurrency, formatNumber, resolveMediaUrl } from "@/lib/utils";
import { useGarageStore } from "@/store/favorites";
import { translateVehicleValue, useLanguage } from "@/lib/site-language";
import { useAedToTndRate } from "@/hooks/use-exchange-rate";
import { MobileCarCard } from "@/components/mobile-car-card";

type CarImage = {
  url: string;
  alt?: string;
};

export type CarFront = {
  _id: string;
  slug: string;
  name: string;
  brand: string;
  model: string;
  category?: string;
  year: number;
  mileage?: number | null;
  price?: number | null;
  priceType?: string;
  status?: string;
  availability?: string;
  fuelType?: string;
  gearbox?: string;
  transmission?: string;
  engineCapacity?: number | null;
  regionalSpecs?: string;
  seats?: number | null;
  location?: string;
  exportStatus?: string;
  badges?: string[];
  images?: CarImage[];
};

type CarCardProps = {
  car: CarFront;
  variant?: "grid" | "list";
};

export function CarCard(props: CarCardProps) {
  return (
    <>
      <DesktopCarCard {...props} />
      <MobileCarCard {...props} />
    </>
  );
}

function DesktopCarCard({
  car,
  variant = "grid"
}: CarCardProps) {
  const { favorites, compare, toggleFavorite, toggleCompare } = useGarageStore();
  const { language, t } = useLanguage();
  const { rate: aedToTndRate } = useAedToTndRate();
  const isList = variant === "list";
  const isPriceOnRequest = car.priceType === "Sur demande" || !(Number(car.price) > 0);
  const isFavorite = favorites.includes(car._id);
  const isCompared = compare.includes(car._id);
  const availability = translateVehicleValue(car.availability || car.status || "Available", language) || getStatusLabel(car.availability || car.status || "Available");
  const availabilityKey = (car.availability || car.status || "").toLowerCase();
  const availabilityStyle = availabilityKey.includes("vend") || availabilityKey.includes("sold")
    ? "bg-zinc-700 text-white"
    : availabilityKey.includes("reserv")
      ? "bg-amber-400 text-amber-950"
      : "bg-emerald-500 text-white";
  const imageSrc = resolveMediaUrl(car.images?.[0]?.url) || "/guide-import.svg";
  const imageAlt = car.images?.[0]?.alt || car.name;
  const whatsappHref = buildWhatsAppLink({
    name: car.name,
    slug: car.slug,
    price: car.price,
    mileage: car.mileage ?? undefined,
    year: car.year
  });
  const specs = [
    {
      label: t.mileage,
      value: `${formatNumber(car.mileage || 0)} km`,
      icon: Gauge,
      image: null
    },
    {
      label: t.year,
      value: String(car.year || "-"),
      icon: ShieldCheck,
      image: null
    },
    {
      label: t.fuel,
      value: car.fuelType
        ? translateVehicleValue(car.fuelType, language) || getFuelTypeLabel(car.fuelType)
        : "",
      icon: Fuel,
      image: null
    },
    {
      label: language === "ar" ? "سعة المحرك" : "Engine",
      value: car.engineCapacity ? `${Number(car.engineCapacity).toFixed(1)} L` : "",
      icon: Settings2,
      image: null
    }
  ].filter((spec) => String(spec.value || "").trim());

  return (
    <article
      data-desktop-car-card={variant}
      className={cn(
        "group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-zinc-900",
        isList ? "hidden gap-0 sm:grid md:grid-cols-[320px_1fr]" : "car-card-grid hidden min-w-0 flex-col sm:flex"
      )}
    >
      <div className={cn("car-card-photo relative overflow-hidden bg-zinc-100 dark:bg-zinc-800", isList ? "h-64 md:h-full" : "h-56")}>
        <Link
          href={`/voitures/${car.slug}`}
          className="absolute inset-0 block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/40 focus-visible:ring-inset"
          aria-label={`${t.details}: ${car.name}`}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </Link>

        <div className="car-card-overlays pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-between p-3">
          <div className="car-card-badges flex flex-wrap gap-1.5">
            {car.badges?.slice(0, 2).map((badge) => (
              <span
                key={badge}
                className="car-card-extra-badge rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-zinc-800 shadow-sm"
              >
                {translateVehicleValue(getBadgeLabel(badge), language)}
              </span>
            ))}
            <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-semibold shadow-sm", availabilityStyle)}>
              {availability}
            </span>
          </div>

          <div className="pointer-events-auto flex gap-1.5">
            <button
              type="button"
              onClick={() => toggleFavorite(car._id)}
              className={cn(
                "rounded-full border p-2 shadow-sm transition",
                isFavorite ? "border-rose-500 bg-rose-500 text-white" : "border-white/30 bg-white/90 text-zinc-700"
              )}
              aria-label={`${t.favourite}: ${car.name}`}
              aria-pressed={isFavorite}
            >
              <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(car._id)}
              className={cn(
                "rounded-full border p-2 shadow-sm transition",
                isCompared ? "border-zinc-900 bg-zinc-900 text-white" : "border-white/30 bg-white/90 text-zinc-700"
              )}
              aria-label={`${t.compare}: ${car.name}`}
              aria-pressed={isCompared}
            >
              <GitCompareArrows className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="car-card-content flex flex-1 flex-col p-4">
        <div className="car-card-heading flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {car.brand} {car.model ? `- ${car.model}` : ""}
            </p>
            <h3 className="mt-1 truncate text-lg font-semibold text-zinc-950 dark:text-white"><Link href={`/voitures/${car.slug}`} className="hover:text-brand focus-visible:outline-brand">{car.name}</Link></h3>
          </div>

          <div className="car-card-price shrink-0 text-right">
            <p className="car-card-price-label text-xs text-zinc-400">{t.price}</p>
            {isPriceOnRequest ? (
              <p className="car-card-primary-price price-attention mt-1 text-base font-bold text-brand dark:text-rose-400">
                {language === "ar" ? "السعر عند الطلب" : "Price on request"}
              </p>
            ) : (
              <>
                <p className="car-card-primary-price price-attention mt-1 text-lg font-bold text-brand dark:text-rose-400">{formatCurrency(Number(car.price))}</p>
                <p className="mt-0.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300"><bdi dir="ltr">≈ {currencyTnd(Number(car.price), aedToTndRate)}</bdi></p>
                <p className="mt-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">{language === "ar" ? "السعر شامل كل شيء" : "All costs included"}</p>
              </>
            )}
          </div>
        </div>

        <div className="car-card-specs mt-4 grid grid-cols-4 gap-2 text-[11px] text-zinc-600 dark:text-zinc-300">
          {specs.map((spec) => {
            const Icon = spec.icon;

            return (
              <div key={spec.label} title={`${spec.label}: ${spec.value}`} className="rounded-xl border border-zinc-200 bg-zinc-50 p-2 dark:border-white/10 dark:bg-white/5">
                <div className="flex h-7 items-center justify-center gap-1 text-zinc-400">
                  {spec.image ? (
                    <span className="relative h-7 w-10 overflow-hidden">
                      <Image src={spec.image} alt="" fill className="object-contain" sizes="40px" />
                    </span>
                  ) : Icon ? (
                    <Icon className="h-3.5 w-3.5" />
                  ) : null}
                </div>
                <p dir="auto" className="mt-1 flex min-h-5 items-center justify-center truncate text-center font-semibold text-zinc-950 dark:text-white">{spec.value}</p>
              </div>
            );
          })}
        </div>

        <div className="car-card-verification mt-3 flex items-center justify-between text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />{language === "ar" ? "إعلان موثّق" : "Verified listing"}</span>
          {car.regionalSpecs ? <span>{translateVehicleValue(car.regionalSpecs, language)}</span> : null}
        </div>

        <div className="car-card-actions mt-4 grid grid-cols-2 gap-2">
          <Link
            href={`/voitures/${car.slug}`}
            className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand"
          >
            {t.details}
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.whatsapp}: ${car.name}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-green-500/20 bg-green-500/10 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-500/15 dark:text-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.whatsapp}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
