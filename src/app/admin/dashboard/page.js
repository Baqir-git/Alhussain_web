import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";

export const metadata = { title: "Admin Dashboard" };

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const adminClient = createAdminClient();

  // Fetch counts - using select instead of head to ensure data retrieval
  const [propertiesResult, societiesResult, dealersResult, inquiriesResult] = await Promise.all([
    adminClient.from("properties").select("id"),
    adminClient.from("societies").select("id"),
    adminClient.from("dealers").select("id"),
    adminClient.from("inquiries").select("id"),
  ]);

  const [{ data: recentProperties }, { data: recentInquiries }] = await Promise.all([
    adminClient
      .from("properties")
      .select("id, title, price, status, purpose, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    adminClient
      .from("inquiries")
      .select("id, name, phone, message, created_at, properties(title)")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const stats = [
    { label: "Properties", value: propertiesResult?.data?.length || 0, href: "/admin/properties", gradient: "from-blue-500 to-blue-600", icon: "🏠" },
    { label: "Societies",  value: societiesResult?.data?.length  || 0, href: "/admin/societies",  gradient: "from-emerald-500 to-emerald-600", icon: "🏘️" },
    { label: "Dealers",    value: dealersResult?.data?.length    || 0, href: "/admin/dealers",    gradient: "from-violet-500 to-violet-600", icon: "👤" },
    { label: "Inquiries",  value: inquiriesResult?.data?.length  || 0, href: "/admin/inquiries",  gradient: "from-amber-500 to-amber-600",  icon: "💬" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Welcome back — {user.email}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {stat.label}
                </p>
                <p className="mt-2 text-4xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${stat.gradient} text-xl shadow-sm`}
              >
                {stat.icon}
              </div>
            </div>
            <p className="mt-3 text-xs font-semibold text-primary group-hover:underline">
              Manage →
            </p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-8">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Quick Actions
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { label: "Add Property", sub: "List a new property", href: "/admin/properties/new", icon: "🏠", bg: "bg-blue-50", hover: "hover:bg-blue-100" },
            { label: "Add Society",  sub: "Create a housing society", href: "/admin/societies/new", icon: "🏘️", bg: "bg-emerald-50", hover: "hover:bg-emerald-100" },
            { label: "Add Dealer",   sub: "Register a dealer", href: "/admin/dealers/new",  icon: "👤", bg: "bg-violet-50", hover: "hover:bg-violet-100" },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className={`group flex items-center gap-4 rounded-2xl border-2 border-dashed border-gray-200 p-4 transition-all hover:border-primary hover:bg-primary/5`}
            >
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.bg} text-2xl transition-transform group-hover:scale-110`}>
                {action.icon}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{action.label}</p>
                <p className="mt-0.5 text-xs text-gray-400">{action.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Recent properties */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">Recent Properties</h2>
            <Link href="/admin/properties" className="text-xs font-semibold text-primary hover:underline">
              View all →
            </Link>
          </div>
          {recentProperties && recentProperties.length > 0 ? (
            <div className="divide-y divide-gray-50">
              {recentProperties.map((prop) => (
                <div
                  key={prop.id}
                  className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-gray-50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900">{prop.title}</p>
                    <p className="mt-0.5 text-xs text-gray-400">
                      Rs {Number(prop.price).toLocaleString()} · {prop.purpose}
                    </p>
                  </div>
                  <span
                    className={`ml-3 shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                      prop.status === "available"
                        ? "bg-green-100 text-green-700"
                        : prop.status === "sold"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {prop.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <p className="text-3xl">🏠</p>
              <p className="mt-2 text-sm text-gray-400">No properties yet.</p>
              <Link href="/admin/properties/new" className="mt-2 inline-block text-xs font-semibold text-primary hover:underline">
                Add one now →
              </Link>
            </div>
          )}
        </div>

        {/* Recent inquiries */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="font-semibold text-gray-900">Recent Inquiries</h2>
            <Link href="/admin/inquiries" className="text-xs font-semibold text-primary hover:underline">
              View all →
            </Link>
          </div>
          {recentInquiries && recentInquiries.length > 0 ? (
            <div className="divide-y divide-gray-50">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="px-5 py-3.5 transition-colors hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">{inq.name}</p>
                    <p className="text-xs text-gray-400">
                      {new Date(inq.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {inq.properties?.title || "General inquiry"}
                  </p>
                  {inq.message && (
                    <p className="mt-1 line-clamp-1 text-xs text-gray-600">{inq.message}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <p className="text-3xl">💬</p>
              <p className="mt-2 text-sm text-gray-400">No inquiries yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
