import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import DeleteButton from "@/components/admin/DeleteButton";
import Link from "next/link";

async function deleteSociety(formData) {
  "use server";
  const id = formData.get("id");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  await adminClient.from("societies").delete().eq("id", id);

  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/societies");
  revalidatePath("/societies");
}

export const metadata = { title: "Manage Societies" };

export default async function AdminSocietiesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  const { data: societies, error } = await adminClient
    .from("societies")
    .select("id, name, city, slug")
    .order("name", { ascending: true });

  if (error) console.error(error.message);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Societies</h1>
          <p className="mt-0.5 text-sm text-gray-500">{societies?.length || 0} listed</p>
        </div>
        <Link
          href="/admin/societies/new"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:shadow-md"
        >
          <span className="text-lg leading-none">+</span> Add Society
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-100">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Name</th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">City</th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 sm:table-cell">Slug</th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {societies && societies.length > 0 ? (
              societies.map((society) => (
                <tr key={society.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-5 py-4 text-sm font-semibold text-gray-900">{society.name}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{society.city}</td>
                  <td className="hidden px-5 py-4 font-mono text-xs text-gray-400 sm:table-cell">{society.slug}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/societies/${society.id}/brochures`}
                        className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100 transition-colors"
                      >
                        Brochures
                      </Link>
                      <Link
                        href={`/admin/societies/${society.id}/edit`}
                        className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteSociety} id={society.id} />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-5 py-16 text-center">
                  <p className="text-4xl">🏘️</p>
                  <p className="mt-2 text-sm font-medium text-gray-600">No societies yet</p>
                  <Link href="/admin/societies/new" className="mt-3 inline-block text-xs font-semibold text-primary hover:underline">Add one →</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

