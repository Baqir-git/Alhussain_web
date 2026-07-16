"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

function parseOptionalNumber(value) {
  if (value === null || value === "") return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
}

function parseImageUrls(value) {
  if (!value) return [];
  return String(value)
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function normalizePurpose(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized === "rent") return "Rent";
  return "Sale";
}

function normalizeCity(formData) {
  const customCity = String(formData.get("custom_city") || "").trim();
  if (customCity) return customCity;
  return String(formData.get("city") || "Lahore").trim() || "Lahore";
}

function buildPropertyPayload(formData) {
  const payload = {
    title: String(formData.get("title") || "").trim(),
    description: String(formData.get("description") || "").trim() || null,
    price: Number(formData.get("price") || 0),
    property_type: String(formData.get("property_type") || "").trim() || null,
    purpose: normalizePurpose(formData.get("purpose")),
    bedrooms: parseOptionalNumber(formData.get("bedrooms")),
    bathrooms: parseOptionalNumber(formData.get("bathrooms")),
    area: parseOptionalNumber(formData.get("area")),
    area_unit: String(formData.get("area_unit") || "").trim() || null,
    city: normalizeCity(formData),
    address: String(formData.get("address") || "").trim() || null,
    society_id: parseOptionalNumber(formData.get("society_id")),
    dealer_id: parseOptionalNumber(formData.get("dealer_id")),
    status: String(formData.get("status") || "available").trim() || "available",
    is_featured: formData.get("is_featured") === "on",
  };

  return payload;
}

async function ensureAdminAccess() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }
}

function getSafeFileName(fileName) {
  const extension = fileName.split(".").pop() || "jpg";
  const baseName = fileName.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9._-]/g, "_");
  const timestamp = Date.now();
  return `${baseName}_${timestamp}.${extension}`;
}

async function uploadPropertyFiles(adminClient, propertyId, files) {
  if (!files?.length) return [];

  const uploaded = [];
  for (const file of files) {
    const safeName = getSafeFileName(file.name || "image.jpg");
    const { data: storageData, error: storageError } = await adminClient.storage
      .from("properties")
      .upload(`property-${propertyId}/${safeName}`, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (storageError) {
      throw new Error(storageError.message);
    }

    const { data: publicUrlData } = adminClient.storage.from("properties").getPublicUrl(storageData.path);
    uploaded.push(publicUrlData.publicUrl);
  }

  return uploaded;
}

function mergeImageUrls(existingImages, removeImageUrls, uploadedUrls) {
  const safeExistingImages = existingImages.filter(Boolean);
  const safeRemoveImageUrls = removeImageUrls.filter(Boolean);

  return [...safeExistingImages.filter((imageUrl) => !safeRemoveImageUrls.includes(imageUrl)), ...uploadedUrls.filter(Boolean)];
}

export async function createPropertyAction(formData) {
  await ensureAdminAccess();

  const adminClient = createAdminClient();
  const payload = buildPropertyPayload(formData);

  const { data: property, error } = await adminClient.from("properties").insert(payload).select("id").single();
  if (error) {
    throw new Error(error.message);
  }

  const files = formData.getAll("files");
  if (files.length > 0) {
    const uploadedUrls = await uploadPropertyFiles(adminClient, property.id, files);
    const { error: imageError } = await adminClient.from("properties").update({ images: uploadedUrls }).eq("id", property.id);
    if (imageError) {
      throw new Error(imageError.message);
    }
  }

  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  redirect("/admin/properties");
}

export async function updatePropertyAction(formData) {
  await ensureAdminAccess();

  const id = formData.get("id");
  if (!id) throw new Error("Missing property id");

  const adminClient = createAdminClient();
  const payload = buildPropertyPayload(formData);

  const { error } = await adminClient.from("properties").update(payload).eq("id", id);
  if (error) {
    throw new Error(error.message);
  }

  const currentImages = parseImageUrls(formData.get("existing_images"));
  const removeImageUrls = parseImageUrls(formData.get("remove_image_urls"));
  const files = formData.getAll("files");
  const uploadedUrls = files.length > 0 ? await uploadPropertyFiles(adminClient, id, files) : [];
  const nextImages = mergeImageUrls(currentImages, removeImageUrls, uploadedUrls);

  const { error: imageError } = await adminClient.from("properties").update({ images: nextImages }).eq("id", id);
  if (imageError) {
    throw new Error(imageError.message);
  }

  revalidatePath("/admin/properties");
  revalidatePath("/properties");
  redirect("/admin/properties");
}

export async function deletePropertyAction(formData) {
  await ensureAdminAccess();

  const id = formData.get("id");
  if (!id) return;

  const adminClient = createAdminClient();
  await adminClient.from("properties").delete().eq("id", id);

  revalidatePath("/admin/properties");
  revalidatePath("/properties");
}
