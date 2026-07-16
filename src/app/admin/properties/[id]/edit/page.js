import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PropertyForm from "@/components/admin/PropertyForm";
import { updatePropertyAction } from "../../actions";

export const metadata = { title: "Edit Property" };

export default async function EditPropertyPage({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: property, error } = await supabase.from("properties").select("*").eq("id", id).single();
  if (error || !property) notFound();

  const { data: societies } = await supabase.from("societies").select("id, name, city").order("name", { ascending: true });
  const { data: dealers } = await supabase.from("dealers").select("id, name").order("name", { ascending: true });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Edit Property</h1>
          <p className="mt-1 text-sm text-slate-500">Update listing details and availability.</p>
        </div>
        <Link href="/admin/properties" className="text-sm font-semibold text-primary hover:underline">
          Back to list
        </Link>
      </div>

      <PropertyForm
        action={updatePropertyAction}
        property={property}
        societies={societies || []}
        dealers={dealers || []}
        mode="edit"
      />
    </div>
  );
}
