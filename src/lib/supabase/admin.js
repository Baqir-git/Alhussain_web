import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// SERVER-ONLY. Uses the service role key, which bypasses Row Level
// Security entirely — this must never be imported into a Client
// Component or exposed to the browser in any way. Use this only for:
//   1. Reading tables that have no public SELECT policy (e.g.
//      `inquiries`, which only allows public INSERT — see
//      supabase/schema.sql).
//   2. Admin write operations (create/update/delete on properties,
//      dealers, societies) from Server Actions/Route Handlers that
//      have already verified the caller is an authenticated admin
//      (e.g. via the auth check in src/middleware.js and the
//      redirect() guards in each admin page).
//
// Everywhere else — public pages, anything reachable by anonymous
// visitors — keep using the regular anon-key client from
// "@/lib/supabase/server" or "@/lib/supabase/client", which respects
// RLS as intended.
export function createAdminClient() {
  const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || ""
  ).trim();

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing Supabase admin credentials. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY)."
    );
  }

  return createSupabaseClient(
    supabaseUrl,
    serviceRoleKey,
    { auth: { persistSession: false } }
  );
}
