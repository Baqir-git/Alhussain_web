import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { SITE_NAME } from "@/lib/constants";
import CitySelector from "@/components/CitySelector";
import PropertyCard from "@/components/PropertyCard";

const highlights = [
  {
    title: "Trusted dealer contact",
    text: "Connect directly through WhatsApp or email with no hidden fees.",
    icon: "✅",
  },
  {
    title: "Curated by society",
    text: "Browse listings grouped by trusted communities in Lahore and Gwadar.",
    icon: "🏘️",
  },
  {
    title: "Easy for buyers and investors",
    text: "Search, compare, and save properties without creating an account.",
    icon: "🔍",
  },
];

function getSelectedCity(rawCity) {
  const city = String(rawCity || "").trim();
  return city || "Lahore";
}

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const selectedCity = getSelectedCity(params?.city);
  const supabase = await createClient();

  const [{ data: featuredProperties }, { data: recentProperties }, { data: societies }] =
    await Promise.all([
      supabase
        .from("properties")
        .select("*")
        .eq("city", selectedCity)
        .eq("is_featured", true)
        .eq("status", "available")
        .limit(3),
      supabase
        .from("properties")
        .select("*")
        .eq("city", selectedCity)
        .eq("status", "available")
        .order("created_at", { ascending: false })
        .limit(6),
      supabase
        .from("societies")
        .select("id, name, slug, city, cover_image")
        .eq("city", selectedCity)
        .limit(4),
    ]);

  const displayProperties =
    featuredProperties?.length ? featuredProperties : recentProperties?.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-slate-950 px-4 py-24 text-white sm:py-28 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(15,76,129,0.75),_transparent_45%),linear-gradient(120deg,_rgba(3,7,18,0.95),_rgba(15,23,42,0.82))]" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero.svg')" }}
        />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-3xl rounded-3xl border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur sm:p-10 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
              {SITE_NAME}
            </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
              Find your next property in {selectedCity} with confidence.
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-200 sm:text-xl">
              Browse verified homes, plots, and rentals across trusted societies in {selectedCity} - then connect with
              dealers in one click.
            </p>
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-4">
              <CitySelector
                basePath="/"
                currentCity={selectedCity}
                light
                inputPlaceholder="Enter any city in Pakistan"
              />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/properties?city=${selectedCity}`}
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
              >
                Browse Properties
              </Link>
              <Link
                href={`/societies?city=${selectedCity}`}
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Explore Societies
              </Link>
            </div>
            {/* Quick stats */}
            {recentProperties && recentProperties.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-6">
                <div>
                  <p className="text-2xl font-bold text-white">{recentProperties.length}+</p>
                  <p className="text-xs text-slate-400">Active listings</p>
                </div>
                {societies && societies.length > 0 && (
                  <div>
                    <p className="text-2xl font-bold text-white">{societies.length}</p>
                    <p className="text-xs text-slate-400">Societies</p>
                  </div>
                )}
                <div>
                  <p className="text-2xl font-bold text-white">100%</p>
                  <p className="text-xs text-slate-400">Verified listings</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured / Recent Properties */}
      {displayProperties && displayProperties.length > 0 && (
        <section className="section-shell py-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow">Latest listings</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                {featuredProperties?.length ? `Featured Properties in ${selectedCity}` : `Recent Properties in ${selectedCity}`}
              </h2>
            </div>
            <Link
              href={`/properties?city=${selectedCity}`}
              className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-primary hover:text-primary transition-colors sm:block"
            >
              View all →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link href={`/properties?city=${selectedCity}`} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700">
              View all properties →
            </Link>
          </div>
        </section>
      )}

      {/* Why us section */}
      <section className="section-shell py-16">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="eyebrow">Why buyers choose us</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">
              A more transparent way to explore Pakistan real estate.
            </h2>
            <p className="mt-3 text-slate-600">
              From rental homes and commercial spaces to exclusive plots in premium communities, this
              marketplace makes the process simple, direct, and trustworthy.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <div key={item.title} className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-2xl">{item.icon}</p>
                  <h3 className="mt-2 font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
              Browse by category
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {[
                { label: "Homes for Sale", href: `/properties?city=${selectedCity}&purpose=Sale`, accent: "bg-amber-100 text-amber-800" },
                { label: "Rental Options", href: `/properties?city=${selectedCity}&purpose=Rent`, accent: "bg-sky-100 text-sky-800" },
                { label: "Premium Plots", href: `/properties?city=${selectedCity}&type=Plot`, accent: "bg-emerald-100 text-emerald-800" },
                { label: "Commercial", href: `/properties?city=${selectedCity}&type=Commercial`, accent: "bg-violet-100 text-violet-800" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80 ${item.accent}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {societies && societies.length > 0 && (
              <div className="mt-8 rounded-2xl border border-white/10 bg-white/10 p-5">
                <p className="text-sm font-semibold text-slate-300">Trusted societies in {selectedCity}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {societies.map((society) => (
                    <Link
                      key={society.id}
                      href={`/societies/${society.slug}`}
                      className="rounded-full border border-white/20 px-3 py-1 text-sm text-slate-100 hover:border-white/50 transition-colors"
                    >
                      {society.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-shell pb-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-dark px-8 py-12 text-white shadow-xl shadow-primary/20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Ready to find your property?</h2>
              <p className="mt-2 text-primary-100/80">Explore all listings and connect with dealers directly.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/properties?city=${selectedCity}`}
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-primary shadow-sm hover:shadow-md transition-shadow"
              >
                Browse Properties
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


