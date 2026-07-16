import Hero from "@/components/Hero";

export const metadata = {
  title: "About Us",
  description: "Learn more about our real estate agency and how we work.",
};

export default function AboutPage() {
  return (
    <div>
      <Hero
        title="About Us"
        subtitle="Helping people find the right property across Lahore's top societies."
      />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">About the brand</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">A faster, clearer way to move forward in real estate.</h2>
            <p className="mt-4 text-slate-600">
              We connect buyers and renters with trusted dealers across Lahore’s leading societies. Every listing on this platform is designed to feel simple to explore and easy to act on.
            </p>
            <p className="mt-4 text-slate-600">
              Whether you are seeking a premium plot, a family home, or a rental unit, our goal is to make the search straightforward and the contact process instant.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-900 p-8 text-white shadow-sm">
            <h3 className="text-lg font-semibold">What you can expect</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Direct dealer contact without unnecessary friction</li>
              <li>• Clean browsing for sale, rent, and premium plots</li>
              <li>• A consistent experience across desktop and mobile</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
