import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";

async function addBrochure(formData) {
  "use server";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const society_id = parseInt(formData.get("society_id"));
  const title = formData.get("title")?.toString().trim();
  const description = formData.get("description")?.toString().trim() || null;
  const image = formData.get("image")?.toString().trim() || null;
  const price = formData.get("price")?.toString().trim() || null;
  const installment_plan = formData.get("installment_plan")?.toString().trim() || null;

  if (!title) return;

  const adminClient = createAdminClient();
  await adminClient
    .from("society_brochures")
    .insert({ society_id, title, description, image, price, installment_plan });

  const { revalidatePath } = await import("next/cache");
  revalidatePath(`/admin/societies/${society_id}/brochures`);
  revalidatePath(`/societies`);
}

async function deleteBrochure(formData) {
  "use server";
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = formData.get("id");
  const society_id = formData.get("society_id");

  const adminClient = createAdminClient();
  await adminClient.from("society_brochures").delete().eq("id", id);

  const { revalidatePath } = await import("next/cache");
  revalidatePath(`/admin/societies/${society_id}/brochures`);
}

export const metadata = { title: "Society Brochures" };

export default async function SocietyBrochuresPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  const [{ data: society }, { data: brochures }] = await Promise.all([
    adminClient.from("societies").select("id, name").eq("id", id).single(),
    adminClient
      .from("society_brochures")
      .select("*")
      .eq("society_id", id)
      .order("created_at", { ascending: false }),
  ]);

  if (!society) notFound();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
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
          <h1 className="text-xl font-bold text-gray-900">Brochures &amp; Ads</h1>
          <p className="text-sm text-gray-500">{society.name} — {brochures?.length || 0} published</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Published List */}
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">Published</h2>
          {brochures && brochures.length > 0 ? (
            <div className="space-y-4">
              {brochures.map((b) => (
                <div
                  key={b.id}
                  className="flex gap-4 overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                >
                  {b.image && (
                    <img
                      src={b.image}
                      alt={b.title}
                      className="h-24 w-32 shrink-0 rounded-xl object-cover"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{b.title}</p>
                    {b.price && (
                      <p className="mt-0.5 text-sm font-semibold text-primary">{b.price}</p>
                    )}
                    {b.installment_plan && (
                      <span className="mt-1 inline-flex rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
                        {b.installment_plan}
                      </span>
                    )}
                    {b.description && (
                      <p className="mt-1.5 line-clamp-2 text-xs text-gray-500">{b.description}</p>
                    )}
                    <p className="mt-1.5 text-xs text-gray-400">
                      {new Date(b.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <form action={deleteBrochure} className="shrink-0">
                    <input type="hidden" name="id" value={b.id} />
                    <input type="hidden" name="society_id" value={id} />
                    <button
                      type="submit"
                      className="rounded-lg border border-red-100 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 transition-colors"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
              <p className="text-4xl">📋</p>
              <p className="mt-3 text-sm font-medium text-gray-600">No brochures yet</p>
              <p className="mt-1 text-xs text-gray-400">
                Add brochures to showcase pricing plans and installment options.
              </p>
            </div>
          )}
        </div>

        {/* Add Form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-gray-900">Add Brochure / Ad</h2>
          <form action={addBrochure} className="space-y-4">
            <input type="hidden" name="society_id" value={id} />

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                name="title"
                required
                placeholder="e.g. 5 Marla Plots — Phase 2"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm transition focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Price / Range</label>
              <input
                name="price"
                placeholder="e.g. Starting from Rs 1.2 Crore"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm transition focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Installment Plan</label>
              <input
                name="installment_plan"
                placeholder="e.g. 3 year easy installments"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm transition focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Description</label>
              <textarea
                name="description"
                rows={3}
                placeholder="Additional details about this offer..."
                className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm transition focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">Brochure Image URL</label>
              <input
                name="image"
                type="url"
                placeholder="https://..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm transition focus:border-primary focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
            >
              Publish Brochure
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
