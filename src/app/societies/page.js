import { createClient } from "@/lib/supabase/server";
import SocietyCard from "@/components/SocietyCard";
import EmptyState from "@/components/EmptyState";
import CitySelector from "@/components/CitySelector";

export const metadata = {
  title: "Societies",
  description: "Browse properties by society across Lahore and Gwadar.",
};

function getSelectedCity(rawCity) {
  const city = String(rawCity || "").trim();
  return city || "Lahore";
}

export default async function SocietiesPage({ searchParams }) {
  const params = await searchParams;
  const selectedCity = getSelectedCity(params?.city);
  const supabase = await createClient();

  const { data: societies, error } = await supabase
    .from("societies")
    .select("*")
    .eq("city", selectedCity)
    .order("name", { ascending: true });

  if (error) {
    console.error("Error fetching societies:", error.message);
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-slate-950 px-4 py-16 text-white">
        <div className="section-shell">
          <p className="eyebrow text-sky-300">Explore</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Browse by Society
          </h1>
          <p className="mt-3 max-w-xl text-slate-300">
            Find properties in {selectedCity}'s most sought-after communities. Each society page shows
            available listings and developer brochures.
          </p>
          <div className="mt-5">
            <CitySelector
              basePath="/societies"
              currentCity={selectedCity}
              light
              title="Filter by city"
              inputPlaceholder="Search any city in Pakistan"
            />
          </div>
        </div>
      </section>

      <div className="section-shell py-12">
        {societies && societies.length > 0 ? (
          <>
            <p className="mb-6 text-sm text-slate-500">{societies.length} societies listed in {selectedCity}</p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {societies.map((society) => (
                <SocietyCard key={society.id} society={society} />
              ))}
            </div>
          </>
        ) : (
          <EmptyState message="No societies found." />
        )}
      </div>
    </div>
  );
}
