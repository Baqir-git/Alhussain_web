"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { PROPERTY_TYPES, PROPERTY_PURPOSES, CITY_OPTIONS } from "@/lib/constants";

export default function FilterSidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [customCity, setCustomCity] = useState("");

  useEffect(() => {
    const currentCity = searchParams.get("city") || "";
    const isKnownCity = CITY_OPTIONS.some((city) => city.value.toLowerCase() === currentCity.toLowerCase());
    setCustomCity(isKnownCity ? "" : currentCity);
  }, [searchParams]);

  function updateFilter(key, value) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <aside className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h3 className="text-sm font-semibold text-slate-900">City</h3>
        <div className="mt-3 space-y-2">
          {CITY_OPTIONS.map((city) => (
            <label key={city.value} className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition ${searchParams.get("city") === city.value ? "border-primary bg-primary/10 text-primary" : "border-slate-200 text-slate-600"}`}>
              <input
                type="radio"
                name="city"
                checked={searchParams.get("city") === city.value}
                onChange={() => updateFilter("city", city.value)}
              />
              {city.label}
            </label>
          ))}
        </div>
        <form
          className="mt-3 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            updateFilter("city", customCity.trim());
          }}
        >
          <input
            type="text"
            value={customCity}
            onChange={(event) => setCustomCity(event.target.value)}
            placeholder="Other city"
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-primary"
          />
          <button type="submit" className="rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-primary-dark">
            Apply
          </button>
        </form>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900">Purpose</h3>
        <div className="mt-3 space-y-2">
          {PROPERTY_PURPOSES.map((p) => (
            <label key={p.value} className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition ${searchParams.get("purpose") === p.value ? "border-primary bg-primary/10 text-primary" : "border-slate-200 text-slate-600"}`}>
              <input
                type="radio"
                name="purpose"
                checked={searchParams.get("purpose") === p.value}
                onChange={() => updateFilter("purpose", p.value)}
              />
              {p.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-slate-900">Property Type</h3>
        <div className="mt-3 space-y-2">
          {PROPERTY_TYPES.map((t) => (
            <label key={t.value} className={`flex items-center gap-2 rounded-2xl border px-3 py-2 text-sm transition ${searchParams.get("type") === t.value ? "border-primary bg-primary/10 text-primary" : "border-slate-200 text-slate-600"}`}>
              <input
                type="radio"
                name="type"
                checked={searchParams.get("type") === t.value}
                onChange={() => updateFilter("type", t.value)}
              />
              {t.label}
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          const params = new URLSearchParams();
          const city = searchParams.get("city");
          if (city) params.set("city", city);
          const query = params.toString();
          router.push(query ? `/properties?${query}` : "/properties");
        }}
        className="w-full rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        Clear filters
      </button>
    </aside>
  );
}
