import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { validateContactForm } from "@/lib/validations";

// General site contact form (About/Contact pages) — NOT tied to a
// specific property. There's no separate "contact_messages" table in
// supabase/schema.sql, so these are stored in `inquiries` with
// property_id left null (the column has no NOT NULL constraint).
// If you'd rather keep contact messages fully separate from property
// inquiries, add a dedicated table + RLS policy and swap the insert
// below to target it.
export async function POST(request) {
  const body = await request.json();

  const { isValid, errors } = validateContactForm(body);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid input", errors }, { status: 400 });
  }

  const supabase = await createClient();

  const { error } = await supabase.from("inquiries").insert({
    property_id: null,
    name: body.name,
    email: body.email,
    message: body.message,
  });

  if (error) {
    console.error("Contact form insert error:", error.message);
    return NextResponse.json({ error: "Could not send message" }, { status: 500 });
  }

  return NextResponse.json({ success: true }, { status: 201 });
}
