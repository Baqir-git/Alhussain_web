import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import DeleteButton from "@/components/admin/DeleteButton";

async function deleteProperty(formData) {
  "use server";
  const id = formData.get("id");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  await adminClient.from("properties").delete().eq("id", id);

  const { revalidatePath } = await import("next/cache");
  revalidatePath("/admin/properties");
  revalidatePath("/properties");
}

export const metadata = { title: "Manage Properties" };

export default async function AdminPropertiesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();
  const { data: properties, error } = await adminClient
    .from("properties")
    .select("id, title, city, price, status, purpose, property_type, created_at")
    .order("created_at", { ascending: false });

  if (error) console.error("Error fetching properties:", error.message);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
          <p className="mt-0.5 text-sm text-gray-500">{properties?.length || 0} total listings</p>
        </div>
        <Link
          href="/admin/properties/new"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark hover:shadow-md"
        >
          <span className="text-lg leading-none">+</span> Add Property
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-100">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Property</th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Price</th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 sm:table-cell">Type</th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Status</th>
              <th className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {properties && properties.length > 0 ? (
              properties.map((property) => (
                <tr key={property.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">{property.title}</p>
                    <p className="mt-0.5 text-xs text-gray-400">{property.purpose} · {property.city || "Lahore"}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-gray-800">
                    Rs {Number(property.price).toLocaleString()}
                  </td>
                  <td className="hidden px-5 py-4 sm:table-cell">
                    <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 capitalize">
                      {property.property_type}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                        property.status === "available"
                          ? "bg-green-50 text-green-700"
                          : property.status === "sold"
                          ? "bg-red-50 text-red-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {property.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/properties/${property.id}/edit`}
                        className="rounded-lg bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        Edit
                      </Link>
                      <DeleteButton action={deleteProperty} id={property.id} />
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-16 text-center">
                  <p className="text-4xl">🏠</p>
                  <p className="mt-2 text-sm font-medium text-gray-600">No properties yet</p>
                  <p className="mt-0.5 text-xs text-gray-400">Add your first listing to get started.</p>
                  <Link href="/admin/properties/new" className="mt-3 inline-block text-xs font-semibold text-primary hover:underline">Add one →</Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


