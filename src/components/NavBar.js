"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Browse Properties", href: "/properties" },
  { label: "Societies", href: "/societies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <nav className="section-shell flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <img src="/images/logo.jpeg" alt="Al Hussain logo" className="h-10 w-10 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold text-slate-900">{SITE_NAME}</p>
            <p className="text-xs text-slate-500">{SITE_TAGLINE}</p>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${active ? "text-primary" : "text-slate-700 hover:text-primary"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/admin/login"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary hover:text-primary"
            title="Admin login"
          >
            Admin
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-full border border-slate-200 p-2 text-slate-700 md:hidden"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="section-shell flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-sm font-medium ${active ? "text-primary" : "text-slate-700 hover:text-primary"}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/admin/login"
              onClick={() => setIsOpen(false)}
              className="rounded-full border border-slate-200 px-4 py-2 text-center text-sm font-medium text-slate-600 hover:border-primary hover:text-primary"
            >
              Admin
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
