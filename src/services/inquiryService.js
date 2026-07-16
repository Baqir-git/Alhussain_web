import { createClient } from "@/lib/supabase/client";

// Public insert only — matches the "Public insert inquiries" RLS
// policy from supabase/schema.sql. There is deliberately no
// getInquiries() here for the browser client: reading inquiries
// requires an authenticated admin session and goes through the
// server client instead (see src/app/admin/inquiries/page.js).
export async function submitInquiry({ propertyId, name, email, phone, message }) {
  const supabase = createClient();

  const { error } = await supabase.from("inquiries").insert({
    property_id: propertyId,
    name,
    email,
    phone,
    message,
  });

  if (error) throw error;
}
