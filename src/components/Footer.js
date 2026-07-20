import Link from "next/link";
import { SITE_EMAIL, SITE_LOCATION, SITE_NAME, SITE_PHONE, SITE_WHATSAPP } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="section-shell py-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/images/logo.jpeg" alt="Al Hussain logo" className="h-10 w-10 rounded-md object-cover" />
              <h3 className="text-lg font-semibold text-white">{SITE_NAME}</h3>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-400">
              A refined real estate marketplace for buyers, renters, and investors across Pakistan.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/properties" className="transition hover:text-white">Browse Properties</Link></li>
              <li><Link href="/societies" className="transition hover:text-white">Societies</Link></li>
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Contact</h3>
            <p className="mt-3 text-sm">Email: {SITE_EMAIL}</p>
            <p className="mt-1 text-sm">Phone: {SITE_PHONE}</p>
            <p className="mt-1 text-sm">{SITE_LOCATION}</p>
            <a href={`https://wa.me/${SITE_WHATSAPP}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-white transition hover:text-primary">
              Message on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col items-center gap-2 text-center text-sm text-slate-500">
          <p>© {year} {SITE_NAME}. All rights reserved.</p>
          <Link href="/admin/login" className="text-xs text-slate-600 hover:text-slate-400 transition-colors">Admin Portal</Link>
        </div>
      </div>
    </footer>
  );
}
