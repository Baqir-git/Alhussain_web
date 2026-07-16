import Link from "next/link";

export default function Hero({ title, subtitle, ctaLabel, ctaHref }) {
  return (
    <section className="border-b border-slate-200 bg-[linear-gradient(135deg,_rgba(15,76,129,0.08),_rgba(212,160,23,0.12))] px-4 py-16 text-center">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/80 bg-white/70 p-8 shadow-sm backdrop-blur sm:p-10">
        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-3 max-w-xl text-slate-600">{subtitle}</p>
        )}
        {ctaLabel && ctaHref && (
          <Link
            href={ctaHref}
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            {ctaLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
