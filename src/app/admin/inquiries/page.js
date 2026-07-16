import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export const metadata = { title: "Inquiries" };

export default async function AdminInquiriesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  // Inquiries has no SELECT policy for anon — must use service role client
  const adminClient = createAdminClient();
  const { data: inquiries, error } = await adminClient
    .from("inquiries")
    .select("id, name, email, phone, message, created_at, properties(title)")
    .order("created_at", { ascending: false });

  if (error) console.error("Error fetching inquiries:", error.message);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Inquiries</h1>
        <p className="mt-1 text-sm text-gray-500">
          {inquiries?.length || 0} messages from property inquiry and contact forms.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-100">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">From</th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Property</th>
              <th className="hidden px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 lg:table-cell">Message</th>
              <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {inquiries && inquiries.length > 0 ? (
              inquiries.map((inquiry) => (
                <tr key={inquiry.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-900">{inquiry.name}</p>
                    {inquiry.email && (
                      <p className="mt-0.5 text-xs text-primary hover:underline">
                        <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                      </p>
                    )}
                    {inquiry.phone && (
                      <p className="mt-0.5 text-xs text-gray-500">
                        <a href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>
                      </p>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {inquiry.properties?.title || "General contact"}
                    </span>
                  </td>
                  <td className="hidden max-w-xs px-5 py-4 lg:table-cell">
                    <p className="line-clamp-2 text-sm text-gray-600">{inquiry.message || "—"}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs text-gray-400">
                    {new Date(inquiry.created_at).toLocaleDateString("en-PK", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-5 py-16 text-center">
                  <p className="text-4xl">💬</p>
                  <p className="mt-2 text-sm font-medium text-gray-600">No inquiries yet</p>
                  <p className="mt-0.5 text-xs text-gray-400">
                    Messages submitted through the contact and inquiry forms will appear here.
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
