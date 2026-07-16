import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryForm from "@/components/InquiryForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: property } = await supabase
    .from("properties")
    .select("title, description, price, city, images")
    .eq("id", id)
    .single();

  if (!property) return { title: "Property Not Found" };

  const galleryImage = property.images?.[0] || undefined;

  return {
    title: property.title,
    description: property.description?.slice(0, 155) || `${property.title} in ${property.city || "Lahore"} — Rs ${Number(property.price).toLocaleString()}`,
    openGraph: {
      title: property.title,
      images: galleryImage ? [galleryImage] : [],
    },
  };
}

export default async function PropertyDetailPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: property, error } = await supabase
    .from("properties")
    .select(`*, societies ( name, slug ), dealers ( name, phone, email, whatsapp )`)
    .eq("id", id)
    .single();

  if (error || !property) notFound();

  const {
    title, description, price, city, address, property_type, purpose,
    bedrooms, bathrooms, area, area_unit, images, status,
    societies: society, dealers: dealer,
  } = property;

  const galleryImages = (images && images.length > 0 ? images : ["/images/logo.jpeg"]).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back navigation */}
      <a
        href={`/properties?city=${property.city || "Lahore"}`}
        className="group inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary"
      >
        <svg className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to all properties
      </a>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Left column */}
        <div>
          {/* Image gallery */}
          <div className="grid gap-3 md:grid-cols-2">
            {galleryImages.map((image, index) => (
              <div 
                key={`${image}-${index}`} 
                className={`group relative overflow-hidden rounded-3xl bg-slate-100 ${index === 0 ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/3]"}`}
              >
                <img 
                  src={image} 
                  alt={`${title} - Image ${index + 1}`} 
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <img
                  src="/images/logo.jpeg"
                  alt="Al Hussain"
                  className="absolute left-3 top-3 z-20 h-8 w-8 rounded-md border border-white/60 bg-white/80 p-0.5 object-cover shadow-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            ))}
          </div>

          {/* Property details card */}
          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-8">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{title}</h1>
                  {status && (
                    <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                      {status}
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-2 text-slate-600">
                  <svg className="h-5 w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm">{address || city || "Location not specified"}</span>
                </div>
                {society?.name && (
                  <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span className="font-medium">{society.name}</span>
                  </div>
                )}
              </div>
              {/* Price badge */}
              <div className="flex-shrink-0 rounded-2xl bg-primary px-6 py-4 text-right shadow-lg shadow-primary/20">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-100">Price</p>
                <p className="mt-1 text-2xl font-bold text-white">Rs {Number(price).toLocaleString()}</p>
              </div>
            </div>

            {/* Property specs */}
            <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-5">
              {property_type && (
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Type</p>
                  <p className="mt-1 font-bold capitalize text-slate-900">{property_type}</p>
                </div>
              )}
              {purpose && (
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Purpose</p>
                  <p className="mt-1 font-bold capitalize text-slate-900">{purpose}</p>
                </div>
              )}
              {bedrooms != null && (
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Beds</p>
                  <p className="mt-1 font-bold text-slate-900">{bedrooms}</p>
                </div>
              )}
              {bathrooms != null && (
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Baths</p>
                  <p className="mt-1 font-bold text-slate-900">{bathrooms}</p>
                </div>
              )}
              {area && (
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Area</p>
                  <p className="mt-1 font-bold text-slate-900">{area} {area_unit}</p>
                </div>
              )}
            </div>

            {/* Description */}
            {description && (
              <div className="mt-8 border-t border-slate-200 pt-6">
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                  </svg>
                  About this property
                </h2>
                <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600">{description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right sidebar - Sticky */}
        <div className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          {/* Price summary card */}
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white/10 p-2.5">
                <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-300">Starting from</p>
                <p className="text-3xl font-bold">Rs {Number(price).toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-white/10 p-3 text-sm text-slate-200">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Direct dealer contact · No commission</span>
            </div>
          </div>

          {/* Dealer contact card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl">
                👤
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Contact Dealer</h2>
                <p className="text-sm text-slate-500">Get instant response</p>
              </div>
            </div>
            {dealer ? (
              <div className="mt-4">
                <div className="rounded-xl bg-slate-50 p-4">
                  <p className="font-bold text-slate-900">{dealer.name}</p>
                  {dealer.phone && (
                    <p className="mt-1 text-sm text-slate-600">{dealer.phone}</p>
                  )}
                </div>
                <div className="mt-4 space-y-3">
                  {(dealer.whatsapp || dealer.phone) && (
                    <WhatsAppButton
                      phone={dealer.whatsapp || dealer.phone}
                      message={`Hi, I'm interested in "${title}" (Property ID: ${id}).`}
                    />
                  )}
                  {dealer.email && (
                    <a
                      href={`mailto:${dealer.email}?subject=${encodeURIComponent(`Inquiry: ${title}`)}`}
                      className="flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 px-6 py-3.5 text-sm font-bold text-slate-700 transition-all hover:border-primary hover:bg-primary hover:text-white"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Email Dealer
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">Dealer information will be available soon.</p>
            )}
          </div>

          {/* Inquiry form card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary/10 p-2">
                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Send Inquiry</h2>
                <p className="text-xs text-slate-500">Get a quick response</p>
              </div>
            </div>
            <div className="mt-4">
              <InquiryForm propertyId={id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
