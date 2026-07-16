// Client-side data access for properties. Used by hooks (useProperties)
// and any Client Component that needs to fetch/filter properties without
// going through a Server Component. Server Components should keep using
// `createClient` from "@/lib/supabase/server" directly, as in
// src/app/properties/page.js — this file is specifically for the
// browser client.
import { createClient } from "@/lib/supabase/client";

export async function getProperties({ search, type, purpose, city } = {}) {
  const supabase = createClient();

  let query = supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  if (search) query = query.ilike("title", `%${search}%`);
  if (type) query = query.eq("property_type", type);
  if (purpose) query = query.eq("purpose", purpose);
  if (city?.trim()) query = query.eq("city", city.trim());

  const { data, error } = await query;
  if (error) throw error;
  return data;
}

export async function getPropertyById(id) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("properties")
    .select("*, societies(name, slug), dealers(name, phone, email, whatsapp)")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function createProperty(payload) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("properties")
    .insert(payload)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateProperty(id, payload) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("properties")
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteProperty(id) {
  const supabase = createClient();
  const { error } = await supabase.from("properties").delete().eq("id", id);
  if (error) throw error;
}
