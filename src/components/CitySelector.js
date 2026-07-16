"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CITY_OPTIONS } from "@/lib/constants";

function isKnownCity(city) {
  return CITY_OPTIONS.some((option) => option.value.toLowerCase() === String(city || "").trim().toLowerCase());
}

export default function CitySelector({
  basePath,
  currentCity,
  title = "Browse by city",
  inputLabel = "Other city",
  inputPlaceholder = "Enter another city",
  light = false,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [customCity, setCustomCity] = useState("");

  useEffect(() => {
    setCustomCity(isKnownCity(currentCity) ? "" : currentCity || "");
  }, [currentCity]);

  const cities = useMemo(() => CITY_OPTIONS, []);

  function buildHref(city) {
    const params = new URLSearchParams(searchParams.toString());
    if (city?.trim()) {
      params.set("city", city.trim());
    } else {
      params.delete("city");
    }

    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  }

  function submitCustomCity(event) {
    event.preventDefault();
    const nextCity = customCity.trim();
    if (!nextCity) return;
    router.push(buildHref(nextCity));
  }

  return (
    <div className="space-y-3">
      <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${light ? "text-slate-300" : "text-slate-500"}`}>
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {cities.map((city) => {
          const active = String(currentCity || "").trim().toLowerCase() === city.value.toLowerCase();
          return (
            <button
              key={city.value}
              type="button"
              onClick={() => router.push(buildHref(city.value))}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${light
                ? active
                  ? "bg-white text-slate-900"
                  : "border border-white/30 text-white hover:bg-white/20"
                : active
                  ? "border border-primary bg-primary/10 text-primary"
                  : "border border-slate-200 text-slate-600 hover:border-primary/40 hover:text-primary"}`}
            >
              {city.label}
            </button>
          );
        })}
      </div>
      <form onSubmit={submitCustomCity} className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={customCity}
          onChange={(event) => setCustomCity(event.target.value)}
          placeholder={inputPlaceholder}
          className={`w-full rounded-xl border px-3 py-2 text-sm outline-none transition ${light
            ? "border-white/20 bg-white/10 text-white placeholder:text-slate-300"
            : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"}`}
          aria-label={inputLabel}
        />
        <button
          type="submit"
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${light
            ? "bg-white text-slate-900 hover:bg-slate-100"
            : "bg-primary text-white hover:bg-primary-dark"}`}
        >
          Apply City
        </button>
      </form>
    </div>
  );
}