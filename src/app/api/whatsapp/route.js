import { NextResponse } from "next/server";

// This is a lightweight click-logging endpoint, NOT a message sender.
// The actual "message the dealer" flow already works client-side via
// wa.me links in src/components/WhatsAppButton.js — those open
// WhatsApp directly and need no backend involvement.
//
// This route exists as a place to record analytics ("someone clicked
// WhatsApp for property X") and, optionally, to forward a copy of the
// inquiry through the WhatsApp Business Cloud API if you set up
// WHATSAPP_API_TOKEN / WHATSAPP_PHONE_NUMBER_ID in .env.local. That
// integration is genuinely a separate project (Meta Business app
// review, phone number verification, template message approval) —
// what's below is a stub that no-ops safely until you wire that up,
// rather than code that would silently fail against a real API.
export async function POST(request) {
  const body = await request.json();
  const { propertyId, dealerPhone } = body;

  if (!propertyId || !dealerPhone) {
    return NextResponse.json({ error: "Missing propertyId or dealerPhone" }, { status: 400 });
  }

  console.log(`[whatsapp] click logged — property ${propertyId} → dealer ${dealerPhone}`);

  const hasBusinessApiConfigured =
    process.env.WHATSAPP_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!hasBusinessApiConfigured) {
    // Expected in dev — Business API isn't set up yet. Not an error.
    return NextResponse.json({ success: true, forwarded: false });
  }

  // TODO: once WhatsApp Business Cloud API access is approved, POST to
  // https://graph.facebook.com/v20.0/{WHATSAPP_PHONE_NUMBER_ID}/messages
  // using an approved message template and WHATSAPP_API_TOKEN as the
  // bearer token. Left unimplemented since it depends on template
  // content you haven't defined yet.
  return NextResponse.json({ success: true, forwarded: false });
}
