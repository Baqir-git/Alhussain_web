import Link from "next/link";

export default function SocietyCard({ society }) {
  const { name, slug, city, cover_image, description } = society;
  const image = cover_image || "/images/logo.jpeg";

  return (
    <Link
      href={`/societies/${slug}`}
      className="group relative block overflow-hidden rounded-2xl shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <img
          src="/images/logo.jpeg"
          alt="Al Hussain"
          className="absolute left-3 top-3 z-20 h-7 w-7 rounded-md border border-white/60 bg-white/80 p-0.5 object-cover shadow-sm"
        />
      </div>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-lg font-bold leading-tight text-white">{name}</h3>
        <div className="mt-1.5 flex items-center justify-between">
          {city && (
            <p className="flex items-center gap-1 text-sm text-white/75">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {city}
            </p>
          )}
          <span className="rounded-full border border-white/30 bg-white/20 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-slate-900">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}
