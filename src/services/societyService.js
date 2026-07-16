import { createClient } from "@/lib/supabase/client";

export async function getSocieties(city) {
  const supabase = createClient();
  let query = supabase
    .from("societies")
    .select("*")
    .order("name", { ascending: true });

  if (city?.trim()) {
    query = query.eq("city", city.trim());
  }

  const { data, error } = await query;

  if (error) throw error;
  return data;
}

export async function getSocietyBySlug(slug) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("societies")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) throw error;
  return data;
}
