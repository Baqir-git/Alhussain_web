import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/constants";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with our team.",
};

export default function ContactPage() {
  return (
    <div>
      <Hero title="Contact Us" subtitle="Questions about a property or listing with us? Send a message." />

      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <ContactForm />

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900">Reach us directly</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>Email: {SITE_EMAIL}</p>
            <p>Phone: {SITE_PHONE}</p>
            <p>We respond quickly to buyer inquiries, listing questions, and dealer collaboration requests.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
