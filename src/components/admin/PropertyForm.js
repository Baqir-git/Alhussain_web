"use client";

import { useMemo, useState, useTransition } from "react";
import { CITY_OPTIONS } from "@/lib/constants";

function compressImage(file) {
  if (!file || !file.type?.startsWith("image/")) {
    return Promise.resolve(file);
  }

  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = async () => {
      const image = new Image();
      image.onload = () => {
        const maxDimension = 1600;
        let width = image.width;
        let height = image.height;
        const scale = Math.min(1, maxDimension / Math.max(width, height));
        width = Math.round(width * scale);
        height = Math.round(height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve(file);
              return;
            }

            const compressedFile = new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), {
              type: "image/jpeg",
            });
            resolve(compressedFile);
          },
          "image/jpeg",
          0.82
        );
      };
      image.onerror = () => resolve(file);
      image.src = reader.result;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

export default function PropertyForm({ action, property = null, societies = [], dealers = [], mode = "create" }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [removedImageUrls, setRemovedImageUrls] = useState([]);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const existingImages = useMemo(() => property?.images || [], [property]);
  const initialCity = property?.city || "Lahore";
  const initialKnownCity = CITY_OPTIONS.some((city) => city.value.toLowerCase() === initialCity.toLowerCase())
    ? initialCity
    : "Lahore";
  const initialCustomCity = CITY_OPTIONS.some((city) => city.value.toLowerCase() === initialCity.toLowerCase())
    ? ""
    : initialCity;

  async function handleFileChange(event) {
    const files = Array.from(event.target.files || []);
    const preparedFiles = await Promise.all(files.map((file) => compressImage(file)));
    setSelectedFiles((prev) => [...prev, ...preparedFiles.map((file) => ({ file, preview: URL.createObjectURL(file) }))]);
    event.target.value = "";
  }

  function removeSelectedFile(index) {
    setSelectedFiles((prev) => {
      const next = [...prev];
      URL.revokeObjectURL(next[index].preview);
      next.splice(index, 1);
      return next;
    });
  }

  function toggleRemovedImage(imageUrl) {
    setRemovedImageUrls((prev) => (prev.includes(imageUrl) ? prev.filter((url) => url !== imageUrl) : [...prev, imageUrl]));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);

    selectedFiles.forEach(({ file }) => {
      formData.append("files", file);
    });

    if (existingImages.length > 0) {
      formData.append("existing_images", existingImages.join(","));
    }

    if (removedImageUrls.length > 0) {
      formData.append("remove_image_urls", removedImageUrls.join(","));
    }

    startTransition(async () => {
      try {
        await action(formData);
      } catch (submitError) {
        setError(submitError?.message || "Unable to save property right now.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} encType="multipart/form-data" className="mt-8 space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      {mode === "edit" && property?.id ? <input type="hidden" name="id" value={property.id} /> : null}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="title">Title</label>
            <input id="title" name="title" required defaultValue={property?.title || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="price">Price</label>
            <input id="price" name="price" type="number" required defaultValue={property?.price || 0} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="property_type">Property Type</label>
            <select id="property_type" name="property_type" defaultValue={property?.property_type || "house"} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="plot">Plot</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="purpose">Purpose</label>
            <select id="purpose" name="purpose" defaultValue={property?.purpose || "Sale"} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <option value="Sale">Sale</option>
              <option value="Rent">Rent</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue={property?.status || "available"} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="city">City</label>
            <select id="city" name="city" defaultValue={initialKnownCity} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
              {CITY_OPTIONS.map((city) => (
                <option key={city.value} value={city.value}>{city.label}</option>
              ))}
            </select>
            <input
              name="custom_city"
              defaultValue={initialCustomCity}
              placeholder="Or enter a smaller city"
              className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="address">Address</label>
            <input id="address" name="address" defaultValue={property?.address || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="bedrooms">Bedrooms</label>
            <input id="bedrooms" name="bedrooms" type="number" defaultValue={property?.bedrooms || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="bathrooms">Bathrooms</label>
            <input id="bathrooms" name="bathrooms" type="number" defaultValue={property?.bathrooms || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="area">Area</label>
            <input id="area" name="area" type="number" defaultValue={property?.area || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700" htmlFor="area_unit">Area Unit</label>
            <select id="area_unit" name="area_unit" defaultValue={property?.area_unit || "Marla"} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
              <option value="Marla">Marla</option>
              <option value="Kanal">Kanal</option>
              <option value="Sq. Ft.">Sq. Ft.</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="society_id">Society (optional)</label>
          <select id="society_id" name="society_id" defaultValue={property?.society_id || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
            <option value="">Independent / Not in listed society</option>
            {societies?.map((society) => (
              <option key={society.id} value={society.id}>{society.name}{society.city ? ` (${society.city})` : ""}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="dealer_id">Dealer</label>
          <select id="dealer_id" name="dealer_id" defaultValue={property?.dealer_id || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm">
            <option value="">Select a dealer</option>
            {dealers?.map((dealer) => (
              <option key={dealer.id} value={dealer.id}>{dealer.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="property-images">Upload property images</label>
        <input id="property-images" type="file" name="files" multiple accept="image/*" onChange={handleFileChange} className="mt-2 block w-full text-sm text-slate-500" />
        <p className="mt-2 text-sm text-slate-500">Images are compressed before upload and stored in your Supabase bucket.</p>
      </div>

      {selectedFiles.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-3">
          {selectedFiles.map((item, index) => (
            <div key={`${item.file.name}-${index}`} className="rounded-2xl border border-slate-200 p-2">
              <img src={item.preview} alt={item.file.name} className="h-32 w-full rounded-xl object-cover" />
              <div className="mt-2 flex items-center justify-between gap-2">
                <p className="truncate text-xs text-slate-500">{item.file.name}</p>
                <button type="button" onClick={() => removeSelectedFile(index)} className="text-xs font-semibold text-red-600">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {existingImages.length > 0 ? (
        <div>
          <p className="text-sm font-medium text-slate-700">Existing images</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {existingImages.map((imageUrl) => (
              <div key={imageUrl} className="rounded-2xl border border-slate-200 p-2">
                <img src={imageUrl} alt="Existing property" className="h-32 w-full rounded-xl object-cover" />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">Existing</span>
                  <button type="button" onClick={() => toggleRemovedImage(imageUrl)} className={`text-xs font-semibold ${removedImageUrls.includes(imageUrl) ? "text-slate-400" : "text-red-600"}`}>
                    {removedImageUrls.includes(imageUrl) ? "Will remove" : "Remove"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <label className="block text-sm font-medium text-slate-700" htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={5} defaultValue={property?.description || ""} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm" />
      </div>

      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input type="checkbox" name="is_featured" defaultChecked={property?.is_featured || false} />
        Mark as featured
      </label>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="flex justify-end">
        <button type="submit" disabled={isPending} className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">
          {isPending ? "Saving..." : mode === "edit" ? "Update Property" : "Save Property"}
        </button>
      </div>
    </form>
  );
}
