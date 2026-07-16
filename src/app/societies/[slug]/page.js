import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PropertyGrid from "@/components/PropertyGrid";
import EmptyState from "@/components/EmptyState";
import Breadcrumb from "@/components/Breadcrumb";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: society } = await supabase
    .from("societies")
    .select("name, description")
    .eq("slug", slug)
    .single();

  if (!society) return { title: "Society Not Found" };

  return {
    title: society.name,
    description: society.description || `Properties available in ${society.name}.`,
  };
}

export default async function SocietyDetailPage({ params }) {
  const { slug } = await params;
  const supabase = await createClient();

  const [{ data: society, error: societyError }, ] = await Promise.all([
    supabase.from("societies").select("*").eq("slug", slug).single(),
  ]);

  if (societyError || !society) {
    notFound();
  }

  const [{ data: properties }, { data: brochures }] = await Promise.all([
    supabase
      .from("properties")
      .select("*")
      .eq("society_id", society.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("society_brochures")
      .select("*")
      .eq("society_id", society.id)
      .order("created_at", { ascending: false }),
  ]);

  return (
    <div>
      {/* Society header */}
      <section
        className="relative isolate overflow-hidden bg-slate-900 px-4 py-16 text-white"
        style={{
          backgroundImage: society.cover_image ? `url('${society.cover_image}')` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {society.cover_image && (
          <div className="absolute inset-0 bg-slate-900/75 backdrop-blur-sm" />
        )}
        <div className="relative section-shell">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Societies", href: `/societies?city=${society.city || "Lahore"}` },
              { label: society.name },
            ]}
          />
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{society.name}</h1>
          {society.city && (
            <p className="mt-1.5 flex items-center gap-1.5 text-slate-300">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {society.city}
            </p>
          )}
          {society.description && (
            <p className="mt-3 max-w-2xl text-slate-300">{society.description}</p>
          )}
        </div>
      </section>

      <div className="section-shell py-10">
        {/* Brochures / Ads section */}
        {brochures && brochures.length > 0 && (
          <section className="mb-12">
            <div className="mb-5">
              <p className="eyebrow">Developer Offers</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">Brochures &amp; Pricing Plans</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {brochures.map((b) => (
                <div
                  key={b.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  {b.image && (
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                      <img
                        src={b.image}
                        alt={b.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <img
                        src="/images/logo.jpeg"
                        alt="Al Hussain"
                        className="absolute left-3 top-3 z-20 h-7 w-7 rounded-md border border-white/60 bg-white/80 p-0.5 object-cover shadow-sm"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900">{b.title}</h3>
                    {b.price && (
                      <p className="mt-1 text-lg font-bold text-primary">{b.price}</p>
                    )}
                    {b.installment_plan && (
                      <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {b.installment_plan}
                      </span>
                    )}
                    {b.description && (
                      <p className="mt-2 text-sm text-slate-600">{b.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Properties */}
        <div>
          <p className="eyebrow">Listings</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">
            Properties in {society.name}
          </h2>
          <div className="mt-6">
            {properties && properties.length > 0 ? (
              <PropertyGrid properties={properties} />
            ) : (
              <EmptyState message="No properties listed in this society yet." />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


