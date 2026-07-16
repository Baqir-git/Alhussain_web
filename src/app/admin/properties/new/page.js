import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PropertyForm from "@/components/admin/PropertyForm";
import { createPropertyAction } from "../actions";

export const metadata = { title: "Add Property" };

export default async function NewPropertyPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: societies } = await supabase.from("societies").select("id, name, city").order("name", { ascending: true });
  const { data: dealers } = await supabase.from("dealers").select("id, name").order("name", { ascending: true });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add Property</h1>
          <p className="mt-1 text-sm text-slate-500">Create a new listing for sale, rent, or purchase.</p>
        </div>
        <Link href="/admin/properties" className="text-sm font-semibold text-primary hover:underline">
          Back to list
        </Link>
      </div>

      <PropertyForm action={createPropertyAction} societies={societies || []} dealers={dealers || []} mode="create" />
    </div>
  );
}
