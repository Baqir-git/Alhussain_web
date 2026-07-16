import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { CITY_OPTIONS } from "@/lib/constants";
import Link from "next/link";

async function createSociety(formData) {
  "use server";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const name = formData.get("name")?.toString().trim();
  const slug = formData.get("slug")?.toString().trim();
  const city = formData.get("custom_city")?.toString().trim() || formData.get("city")?.toString().trim() || "Lahore";
  const description = formData.get("description")?.toString().trim() || null;
  const cover_image = formData.get("cover_image")?.toString().trim() || null;

  if (!name || !slug) redirect("/admin/societies/new?error=missing");

  const adminClient = createAdminClient();
  const { error } = await adminClient
    .from("societies")
    .insert({ name, slug, city, description, cover_image });

  if (error) {
    console.error("Error creating society:", error.message);
    redirect("/admin/societies/new?error=db");
  }

  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/societies");
  revalidatePath("/societies");
  redirect("/admin/societies");
}

export const metadata = { title: "Add Society" };

export default async function NewSocietyPage({ searchParams }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const params = await searchParams;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/admin/societies"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-100 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div>
          <h1 className="text-xl font-bold text-gray-900">Add New Society</h1>
          <p className="text-sm text-gray-500">Create a new housing society listing</p>
        </div>
      </div>

      {params?.error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {params.error === "missing"
            ? "Society name and slug are required."
            : "A database error occurred. The slug may already be in use."}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <form action={createSociety} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Society Name <span className="text-red-500">*</span>
              </label>
              <input
                name="name"
                required
                placeholder="e.g. DHA Phase 6"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Slug (URL key) <span className="text-red-500">*</span>
              </label>
              <input
                name="slug"
                required
                placeholder="e.g. dha-phase-6"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 font-mono text-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <p className="mt-1 text-xs text-gray-400">Lowercase letters and hyphens only.</p>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">City</label>
            <select
              name="city"
              defaultValue="Lahore"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {CITY_OPTIONS.map((city) => (
                <option key={city.value} value={city.value}>{city.label}</option>
              ))}
            </select>
            <input
              name="custom_city"
              placeholder="Or enter a smaller city"
              className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">Description</label>
            <textarea
              name="description"
              rows={3}
              placeholder="Brief description of the society..."
              className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">Cover Image URL</label>
            <input
              name="cover_image"
              type="url"
              placeholder="https://..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-xl bg-primary py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:shadow-md"
            >
              Create Society
            </button>
            <Link
              href="/admin/societies"
              className="flex-1 rounded-xl border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
