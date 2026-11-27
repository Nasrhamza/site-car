"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { ReadonlyURLSearchParams } from "next/navigation";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { CarCard } from "@/components/car-card";
import { SearchFilters } from "@/components/search-filters";
import { VEHICLE_BRANDS, buildWhatsAppUrl, getVehicleModelSuggestions } from "@/lib/company";
import { useLanguage } from "@/lib/site-language";

type CatalogueParams = {
  page: number;
  limit: number;
  sort: string;
  search: string;
  brand: string;
  model: string;
  category: string;
  bodyType: string;
  fuelType: string;
  minPrice: string;
  maxPrice: string;
  yearFrom: string;
  yearTo: string;
  minMileage: string;
  maxMileage: string;
  transmission: string;
  engineCapacity: string;
  regionalSpecs: string;
  trim: string;
  exteriorColor: string;
  interiorColor: string;
  cylinders: string;
  minPowerHp: string;
  maxPowerHp: string;
  steeringSide: string;
  doors: string;
  seats: string;
  wheelSize: string;
  location: string;
  exportStatus: string;
  serviceHistory: string;
  availability: string;
  safety: string;
};

function parseSearchParams(searchParams: ReadonlyURLSearchParams): CatalogueParams {
  return {
    page: Number(searchParams.get("page") || 1),
    limit: Number(searchParams.get("limit") || 9),
    sort: searchParams.get("sort") || "-createdAt",
    search: searchParams.get("search") || "",
    brand: searchParams.get("brand") || "",
    model: searchParams.get("model") || "",
    category: searchParams.get("category") || "",
    bodyType: searchParams.get("bodyType") || "",
    fuelType: searchParams.get("fuelType") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    yearFrom: searchParams.get("yearFrom") || "",
    yearTo: searchParams.get("yearTo") || "",
    minMileage: searchParams.get("minMileage") || "",
    maxMileage: searchParams.get("maxMileage") || "",
    transmission: searchParams.get("transmission") || "",
    engineCapacity: searchParams.get("engineCapacity") || "",
    regionalSpecs: searchParams.get("regionalSpecs") || "",
    trim: searchParams.get("trim") || "",
    exteriorColor: searchParams.get("exteriorColor") || "",
    interiorColor: searchParams.get("interiorColor") || "",
    cylinders: searchParams.get("cylinders") || "",
    minPowerHp: searchParams.get("minPowerHp") || "",
    maxPowerHp: searchParams.get("maxPowerHp") || "",
    steeringSide: searchParams.get("steeringSide") || "",
    doors: searchParams.get("doors") || "",
    seats: searchParams.get("seats") || "",
    wheelSize: searchParams.get("wheelSize") || "",
    location: searchParams.get("location") || "",
    exportStatus: searchParams.get("exportStatus") || "",
    serviceHistory: searchParams.get("serviceHistory") || "",
    availability: searchParams.get("availability") || "",
    safety: searchParams.get("safety") || ""
  };
}

function serializeParams(params: CatalogueParams) {
  return JSON.stringify(params);
}

export default function CataloguePage() {
  const { language } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlParams = useMemo(() => parseSearchParams(searchParams), [searchParams]);

  const [params, setParams] = useState<CatalogueParams>(urlParams);
  const [cars, setCars] = useState<any[]>([]);
  const [filterCars, setFilterCars] = useState<any[]>([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1 });
  const [view, setView] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setParams((prev) => {
      if (serializeParams(prev) === serializeParams(urlParams)) {
        return prev;
      }

      return urlParams;
    });
  }, [urlParams]);

  useEffect(() => {
    const query = new URLSearchParams();

    if (params.page > 1) query.set("page", String(params.page));
    if (params.limit !== 9) query.set("limit", String(params.limit));
    if (params.sort && params.sort !== "-createdAt") query.set("sort", params.sort);
    if (params.search) query.set("search", params.search);
    if (params.brand) query.set("brand", params.brand);
    if (params.model) query.set("model", params.model);
    if (params.category) query.set("category", params.category);
    if (params.bodyType) query.set("bodyType", params.bodyType);
    if (params.fuelType) query.set("fuelType", params.fuelType);
    if (params.minPrice) query.set("minPrice", params.minPrice);
    if (params.maxPrice) query.set("maxPrice", params.maxPrice);
    if (params.yearFrom) query.set("yearFrom", params.yearFrom);
    if (params.yearTo) query.set("yearTo", params.yearTo);
    if (params.minMileage) query.set("minMileage", params.minMileage);
    if (params.maxMileage) query.set("maxMileage", params.maxMileage);
    if (params.transmission) query.set("transmission", params.transmission);
    if (params.engineCapacity) query.set("engineCapacity", params.engineCapacity);
    if (params.regionalSpecs) query.set("regionalSpecs", params.regionalSpecs);
    if (params.trim) query.set("trim", params.trim);
    if (params.exteriorColor) query.set("exteriorColor", params.exteriorColor);
    if (params.interiorColor) query.set("interiorColor", params.interiorColor);
    if (params.cylinders) query.set("cylinders", params.cylinders);
    if (params.minPowerHp) query.set("minPowerHp", params.minPowerHp);
    if (params.maxPowerHp) query.set("maxPowerHp", params.maxPowerHp);
    if (params.steeringSide) query.set("steeringSide", params.steeringSide);
    if (params.doors) query.set("doors", params.doors);
    if (params.seats) query.set("seats", params.seats);
    if (params.wheelSize) query.set("wheelSize", params.wheelSize);
    if (params.location) query.set("location", params.location);
    if (params.exportStatus) query.set("exportStatus", params.exportStatus);
    if (params.serviceHistory) query.set("serviceHistory", params.serviceHistory);
    if (params.availability) query.set("availability", params.availability);
    if (params.safety) query.set("safety", params.safety);

    const nextUrl = query.toString() ? `${pathname}?${query.toString()}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [params, pathname, router]);

  useEffect(() => {
    let mounted = true;
    api.get("/cars/filters/options").then(({ data }) => {
      if (mounted) setFilterCars(data.items || []);
    }).catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    setLoading(true);

    api
      .get("/cars", { params })
      .then(({ data }) => {
        if (!mounted) return;

        setCars((prev) =>
          params.page > 1 ? [...prev, ...data.items] : data.items
        );

        setMeta({
          total: data.total,
          page: data.page,
          pages: data.pages
        });
        setError("");
      })
      .catch((requestError) => {
        console.error("Erreur chargement catalogue :", requestError);
        if (!mounted) return;

        if (params.page === 1) {
          setCars([]);
        }

        setError(requestError?.response?.data?.message || (language === "ar" ? "المعرض غير متاح مؤقتًا. حاول مرة أخرى بعد قليل." : "The inventory is temporarily unavailable. Please try again shortly."));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [params, language]);

  const suggestions = useMemo(() => {
    const names = (filterCars.length ? filterCars : cars).flatMap((car) => [car.name, car.brand, car.model]);
    return Array.from(new Set(names)).slice(0, 10);
  }, [cars, filterCars]);
  const brands = useMemo(() => Array.from(new Set([...VEHICLE_BRANDS, ...filterCars.map((car) => car.brand).filter(Boolean)])).sort(), [filterCars]);
  const models = useMemo(() => Array.from(new Set([
    ...getVehicleModelSuggestions(params.brand),
    ...filterCars.filter((car) => !params.brand || car.brand === params.brand).map((car) => car.model).filter(Boolean)
  ])).sort(), [filterCars, params.brand]);
  const availableOptions = useMemo(() => {
    const unique = (field: string) => Array.from(new Set(filterCars.flatMap((car) => Array.isArray(car?.[field]) ? car[field] : [car?.[field]]).filter(Boolean).map(String))).sort();
    return { interiorColor: unique("interiorColor"), wheelSize: unique("wheelSize"), location: unique("location"), safety: unique("safety") };
  }, [filterCars]);

  return (
    <div className="container-premium section-spacing mobile-inventory-section">
      <div className="mb-5 max-w-3xl sm:mb-10">
        <p className="gradient-text hidden text-sm font-semibold uppercase tracking-[0.3em] sm:block">{language === "ar" ? "المعرض" : "Inventory"}</p>
        <h1 className="mobile-editorial-heading text-3xl font-bold max-sm:tracking-tight sm:mt-3 sm:font-serif sm:text-5xl">{language === "ar" ? "المركبات المتوفرة" : "Available vehicles"}</h1>
      </div>

      <SearchFilters
        params={params}
        setParams={setParams}
        view={view}
        setView={setView}
        total={meta.total}
        suggestions={suggestions}
        brands={brands}
        models={models}
        availableOptions={availableOptions}
      />

      {error ? (
        <div className="mt-8 rounded-[28px] border border-amber-300/60 bg-amber-50 p-6 text-amber-900 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-100">
          <p className="font-semibold">{language === "ar" ? "الخدمة غير متاحة مؤقتًا" : "Service temporarily unavailable"}</p>
          <p className="mt-2 text-sm opacity-90">{error}</p>
        </div>
      ) : null}

      {loading ? (
        <div aria-hidden="true" className={`mt-5 grid grid-cols-1 gap-4 sm:mt-6 ${view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" : ""}`}>
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className={`animate-pulse rounded-[24px] border bg-zinc-100 dark:bg-white/5 sm:h-[360px] ${view === "grid" ? "h-[380px]" : "h-56"}`} />
          ))}
        </div>
      ) : (
        <div data-car-grid className={`mt-5 grid grid-cols-1 gap-4 sm:mt-6 ${view === "grid" ? "sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4" : ""}`}>
          {cars.map((car) => <CarCard key={car._id} car={car} variant={view} />)}
        </div>
      )}

      {!loading && cars.length === 0 && !error && (
        <section className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[28px] border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:p-12">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand/10 text-3xl" aria-hidden="true">
            🚘
          </div>
          <h2 className="mt-5 text-2xl font-black text-zinc-950 dark:text-white">
            {language === "ar" ? "هذه المركبة غير متوفرة حالياً" : "This vehicle is not available yet"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-zinc-500 dark:text-zinc-400">
            {language === "ar"
              ? "هذه المركبة ستتوفر قريباً. يمكنك تجربة بحث آخر أو التواصل معنا للمساعدة."
              : "This vehicle will be available soon. Try another search or contact us for assistance."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/catalogue" className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-brand dark:bg-white dark:text-zinc-950">
              {language === "ar" ? "عرض كل السيارات" : "View all vehicles"}
            </Link>
            <a href={buildWhatsAppUrl(language === "ar" ? "مرحباً، أبحث عن مركبة غير متوفرة حالياً." : "Hello, I am looking for a vehicle that is not currently available.")} target="_blank" rel="noreferrer" className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-600">
              {language === "ar" ? "تواصل معنا على واتساب" : "Contact us on WhatsApp"}
            </a>
          </div>
        </section>
      )}

      {meta.page < meta.pages && !loading && !error && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setParams((prev) => ({ ...prev, page: prev.page + 1 }))}
            className="mobile-action mobile-action--primary rounded-full bg-brand px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5"
          >
            <ChevronDown aria-hidden="true" className="size-4 sm:hidden" />
            {language === "ar" ? "تحميل المزيد" : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}
