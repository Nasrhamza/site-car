"use client";

import Link from "next/link";
import { Armchair, ArrowUpRight, CalendarDays, Cog, Fuel, Gauge, GitCompareArrows, Heart, MapPin, MessageCircle, Ship } from "lucide-react";
import { useAedToTndRate } from "@/hooks/use-exchange-rate";
import { getBadgeLabel, getFuelTypeLabel, getStatusLabel, getTransmissionLabel } from "@/lib/company";
import { translateVehicleValue, useLanguage } from "@/lib/site-language";
import { buildWhatsAppLink, cn, currencyTnd, formatCurrency, resolveMediaUrl } from "@/lib/utils";
import { useGarageStore } from "@/store/favorites";

import type { CarFront } from "@/components/car-card";

const iconButton = "grid size-11 shrink-0 place-items-center rounded-md border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-safe:active:scale-95";

export function MobileCarCard({ car, variant = "grid" }: { car: CarFront; variant?: "grid" | "list" }) {
  const { favorites, compare, toggleFavorite, toggleCompare } = useGarageStore();
  const { language, t } = useLanguage();
  const { rate: aedToTndRate } = useAedToTndRate();
  const isArabic = language === "ar";
  const isList = variant === "list";
  const isFavorite = favorites.includes(car._id);
  const isCompared = compare.includes(car._id);
  const formatCount = new Intl.NumberFormat(isArabic ? "ar-AE" : "en-AE");
  const price = Number(car.price);
  const isPriceOnRequest = car.priceType === "Sur demande" || !Number.isFinite(price) || price <= 0;
  const gearbox = car.gearbox?.trim() || car.transmission?.trim();
  const fuel = car.fuelType && (isArabic
    ? getFuelTypeLabel(car.fuelType)
    : translateVehicleValue(car.fuelType, language));
  const location = car.location?.trim();
  const isDubai = location && /^duba[iï](?:\s*,?\s*(?:uae|united arab emirates))?$/i.test(location);
  const locationLabel = isDubai ? isArabic ? "دبي" : "Dubai" : location;
  const status = car.availability || car.status;
  const specialStatus = status && !/^(available|disponible|متوفر[ة]?)$/i.test(status.trim());
  const listingBadge = specialStatus
    ? isArabic ? getStatusLabel(status) : translateVehicleValue(status, language)
    : car.badges?.some((badge) => /^(new|nouveau|جديد)$/i.test(badge.trim()))
      ? isArabic ? getBadgeLabel("Nouveau") : "New"
      : "";
  const canExport = car.exportStatus === "Can be exported";
  const seats = typeof car.seats === "number" && car.seats > 0 ? car.seats : null;
  const year = car.year && String(car.year);
  const imageSrc = resolveMediaUrl(car.images?.[0]?.url);
  const carHref = `/voitures/${car.slug}`;
  const detailsLabel = `${t.details}: ${car.name}`;
  const specs = [
    {
      label: isArabic ? "الكيلومترات" : "Kilometers",
      value: typeof car.mileage === "number" && Number.isFinite(car.mileage)
        ? `${formatCount.format(car.mileage)} ${isArabic ? "كم" : "km"}`
        : "",
      icon: Gauge
    },
    { label: isArabic ? "ناقل الحركة" : "Gearbox", value: isArabic ? getTransmissionLabel(gearbox) : translateVehicleValue(gearbox, language), icon: Cog },
    { label: t.fuel, value: fuel, icon: Fuel },
    seats !== null ? {
      label: isArabic ? "عدد المقاعد" : "Seats",
      value: isArabic ? `${formatCount.format(seats)} مقاعد` : `${seats} ${seats === 1 ? "seat" : "seats"}`,
      icon: Armchair
    } : { label: t.year, value: year, icon: CalendarDays }
  ].filter(({ value }) => value);

  return (
    <article
      data-car-card={variant}
      className={cn(
        "group min-w-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-900",
        "transition-colors hover:border-zinc-300 dark:hover:border-white/20",
        "mobile-inventory-card flex flex-col sm:hidden"
      )}
    >
      <div className={cn("relative isolate aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-800", isList && "aspect-[2/1]")}>
        <Link
          href={carHref}
          aria-label={detailsLabel}
          tabIndex={-1}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src={imageSrc || "/guide-import.svg"}
            alt={imageSrc ? car.images?.[0]?.alt || car.name : ""}
            className={cn("h-full w-full", imageSrc ? "object-cover" : "object-contain p-8")}
            loading="lazy"
            decoding="async"
          />
        </Link>
        {listingBadge ? (
          <span className="pointer-events-none absolute bottom-2.5 start-2.5 rounded-md bg-white px-2 py-1 text-xs font-semibold text-zinc-800">
            {listingBadge}
          </span>
        ) : null}
        <div className="absolute end-2.5 top-2.5 flex gap-1.5">
          <button
            type="button"
            aria-label={`${t.favourite}: ${car.name}`}
            aria-pressed={isFavorite}
            onClick={() => toggleFavorite(car._id)}
            className={cn(iconButton, "size-10", isFavorite ? "border-brand bg-brand text-white" : "border-zinc-900/10 bg-white text-zinc-800 hover:text-brand")}
          >
            <Heart aria-hidden="true" className={cn("size-[17px]", isFavorite && "fill-current")} />
          </button>
          <button
            type="button"
            aria-label={`${t.compare}: ${car.name}`}
            aria-pressed={isCompared}
            onClick={() => toggleCompare(car._id)}
            className={cn(iconButton, "size-10", isCompared ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-900/10 bg-white text-zinc-800 hover:text-brand")}
          >
            <GitCompareArrows aria-hidden="true" className="size-[17px]" />
          </button>
        </div>
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col p-4", isList && "p-3")}>
        <div>
          <h3 dir="auto" className="break-words text-base font-bold leading-snug text-zinc-950 dark:text-white">
            <Link className="rounded-sm transition-colors hover:text-brand focus-visible:outline-brand dark:hover:text-red-300" href={carHref}>
              {car.name}
            </Link>
          </h3>
          {locationLabel || canExport || (year && seats !== null) ? (
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-5 text-zinc-600 dark:text-zinc-300">
              {locationLabel ? <span className="inline-flex min-w-0 items-center gap-1.5"><MapPin aria-hidden="true" className="size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" /><bdi className="break-words">{locationLabel}</bdi></span> : null}
              {year && seats !== null ? <bdi>{year}</bdi> : null}
              {canExport ? (
                <span className="inline-flex items-center gap-1.5">
                  <Ship aria-hidden="true" className="size-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  {isArabic ? "قابلة للتصدير" : "Export available"}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>

        {specs.length ? (
          <dl className="my-3.5 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-zinc-200 pt-3.5 dark:border-white/10">
            {specs.map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex min-w-0 items-center gap-2 text-[13px] font-medium leading-4 text-zinc-700 dark:text-zinc-200">
                <dt className="sr-only">{label}</dt>
                <dd className="flex min-w-0 items-center gap-2">
                  <Icon aria-hidden="true" strokeWidth={1.75} className="size-[17px] shrink-0 text-brand dark:text-red-300" />
                  <bdi className="min-w-0 break-words">{value}</bdi>
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-zinc-200 pt-2.5 dark:border-white/10">
          <div className="min-w-0">
            <p className={cn("font-bold leading-tight text-zinc-950 dark:text-white", isPriceOnRequest ? "text-sm" : "text-lg tracking-tight")}>
              {isPriceOnRequest ? translateVehicleValue("Sur demande", language) : <bdi dir="ltr">{formatCurrency(price)}</bdi>}
            </p>
            {!isPriceOnRequest ? (
              <p className="mt-0.5 text-xs leading-4 text-zinc-600 dark:text-zinc-400">
                <bdi dir="ltr">≈ {currencyTnd(price, aedToTndRate)}</bdi>
              </p>
            ) : null}
          </div>
          <div className="ms-auto flex shrink-0 items-center gap-1.5">
            <Link
              href={carHref}
              aria-label={detailsLabel}
              className="mobile-action mobile-action--primary min-h-11"
            >
              <ArrowUpRight aria-hidden="true" className="size-3.5 rtl:-scale-x-100" />
              {t.details}
            </Link>
            <a
              href={buildWhatsAppLink({ ...car, mileage: car.mileage ?? undefined })}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.whatsapp}: ${car.name}`}
              className="mobile-action mobile-action--contact mobile-action--icon size-11"
            >
              <MessageCircle aria-hidden="true" className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
