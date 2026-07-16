import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { validateInquiryForm } from "@/lib/validations";

// Property-specific inquiry, submitted from InquiryForm.js on the
// property detail page. Relies on the "Public insert inquiries" RLS
// policy from supabase/schema.sql — anonymous visitors can insert but
// can't read inquiries back (that requires an authenticated admin
// session, see src/app/admin/inquiries/page.js).
export async function POST(request) {
  const body = await request.json();

  const { isValid, errors } = validateInquiryForm(body);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid input", errors }, { status: 400 });
  }

  const supabase = await createClient();

  const { error } = await supabase.from("inquiries").insert({
    property_id: body.propertyId,
    name: body.name,
    email: body.email || null,
    // Keep compatibility with older schema versions where phone is NOT NULL.
    phone: String(body.phone || "N/A").trim() || "N/A",
    message: body.message || null,
  });

  if (error) {
    console.error("Inquiry insert error:", error.message);
    return NextResponse.json({ error: "Could not send inquiry" }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
