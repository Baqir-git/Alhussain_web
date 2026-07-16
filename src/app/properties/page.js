import { createClient } from "@/lib/supabase/server";
import PropertyGrid from "@/components/PropertyGrid";
import EmptyState from "@/components/EmptyState";
import SearchBar from "@/components/SearchBar";
import FilterSidebar from "@/components/FilterSidebar";
import CitySelector from "@/components/CitySelector";
import { PROPERTY_PURPOSES } from "@/lib/constants";

export const metadata = { title: "Browse Properties" };

function buildHref(params, purpose) {
  const nextParams = new URLSearchParams(params);
  if (purpose) {
    nextParams.set("purpose", purpose);
  } else {
    nextParams.delete("purpose");
  }
  const query = nextParams.toString();
  return query ? `/properties?${query}` : "/properties";
}

function getSelectedCity(rawCity) {
  const city = String(rawCity || "").trim();
  return city || "Lahore";
}

export default async function PropertiesPage({ searchParams }) {
  const params = await searchParams;
  const selectedCity = getSelectedCity(params?.city);
  const supabase = await createClient();

  let query = supabase
    .from("properties")
    .select("*")
    .eq("city", selectedCity)
    .order("created_at", { ascending: false });

  if (params?.q) {
    query = query.ilike("title", `%${params.q}%`);
  }

  if (params?.type) {
    query = query.eq("property_type", params.type);
  }

  if (params?.purpose) {
    query = query.eq("purpose", params.purpose);
  }

  const { data: properties, error } = await query;

  if (error) console.error("Error fetching properties:", error.message);

  const currentParams = new URLSearchParams(params ? Object.entries(params).flatMap(([key, value]) => (value ? [[key, String(value)]] : [])) : []);

  return (
    <div className="section-shell py-10">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Marketplace</p>
            <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Browse Properties</h1>
            <p className="mt-2 text-slate-600">{properties?.length || 0} properties available for sale and rent in {selectedCity}.</p>
          </div>
          <div className="w-full max-w-xl">
            <SearchBar initialValue={params?.q || ""} />
          </div>
        </div>

        <div className="mt-4">
          <CitySelector
            basePath="/properties"
            currentCity={selectedCity}
            title="Filter by city"
            inputPlaceholder="Search any city in Pakistan"
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {PROPERTY_PURPOSES.map((item) => {
            const href = buildHref(currentParams, item.value);
            const active = params?.purpose === item.value;
            return (
              <a
                key={item.value}
                href={href}
                className={`rounded-full border px-3 py-2 text-sm transition ${active ? "border-primary bg-primary/10 text-primary" : "border-slate-200 text-slate-600 hover:border-primary/40 hover:text-primary"}`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
        <FilterSidebar />

        <div>
          {properties && properties.length > 0 ? (
            <PropertyGrid properties={properties} />
          ) : (
            <EmptyState message="No properties found for the current filters." />
          )}
        </div>
      </div>
    </div>
  );
}
