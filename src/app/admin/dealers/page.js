import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import DeleteButton from "@/components/admin/DeleteButton";
import Link from "next/link";

async function deleteDealer(formData) {
  "use server";
  const id = formData.get("id");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  await adminClient.from("dealers").delete().eq("id", id);

  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/dealers");
}

export const metadata = { title: "Manage Dealers" };

export default async function AdminDealersPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  const { data: dealers, error } = await adminClient
    .from("dealers")
    .select("id, name, phone, email, whatsapp, agency_name")
    .order("name", { ascending: true });

  if (error) console.error(error.message);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dealers</h1>
          <p className="mt-0.5 text-sm text-gray-500">{dealers?.length || 0} registered</p>
        </div>
        <Link
          href="/admin/dealers/new"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:shadow-md"
        >
          <span className="text-lg leading-none">+</span> Add Dealer
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-100">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Dealer</th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Phone</th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 sm:table-cell">Email</th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {dealers && dealers.length > 0 ? (
              dealers.map((dealer) => (
                <tr key={dealer.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">{dealer.name}</p>
                    {dealer.agency_name && (
                      <p className="mt-0.5 text-xs text-gray-400">{dealer.agency_name}</p>
                    )}
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">{dealer.phone || "—"}</td>
                  <td className="hidden px-5 py-4 text-sm text-gray-600 sm:table-cell">{dealer.email || "—"}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/dealers/${dealer.id}/edit`}
                        className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteDealer} id={dealer.id} />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-5 py-16 text-center">
                  <p className="text-4xl">👤</p>
                  <p className="mt-2 text-sm font-medium text-gray-600">No dealers yet</p>
                  <Link href="/admin/dealers/new" className="mt-3 inline-block text-xs font-semibold text-primary hover:underline">Add one →</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

