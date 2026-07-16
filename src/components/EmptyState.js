import Link from "next/link";

export default function EmptyState({ message = "Nothing to show here.", actionHref = "/properties", actionLabel = "View all listings" }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
      <div className="rounded-full bg-slate-100 p-3 text-slate-600">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9A2.5 2.5 0 0118.5 19h-13A2.5 2.5 0 013 16.5v-9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9h18" />
        </svg>
      </div>
      <p className="mt-4 text-base font-semibold text-slate-900">{message}</p>
      <p className="mt-2 max-w-md text-sm text-slate-500">Try a broader search or clear your filters to explore more opportunities.</p>
      <Link href={actionHref} className="mt-6 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark">
        {actionLabel}
      </Link>
    </div>
  );
}
