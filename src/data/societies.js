// Static fallback list — NOT the source of truth (that's the Supabase
// `societies` table from supabase/schema.sql). Useful for local UI
// development before your database has real rows seeded, or as
// reference data when writing supabase/seed.sql. Pages should always
// fetch from Supabase, not import this directly.
export const FALLBACK_SOCIETIES = [
  { name: "DHA Phase 6", slug: "dha-phase-6", city: "Lahore" },
  { name: "Bahria Town", slug: "bahria-town", city: "Lahore" },
  { name: "Gulberg", slug: "gulberg", city: "Lahore" },
];
