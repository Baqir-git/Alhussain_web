-- ========================================
-- CRITICAL: RUN THIS SQL IN SUPABASE SQL EDITOR
-- This fixes the "permission denied" and "data not showing" issues
-- ========================================

-- Step 1: Grant permissions to anon and authenticated roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON societies, dealers, properties TO anon, authenticated;
GRANT INSERT ON inquiries TO anon, authenticated;

-- Step 2: Create society_brochures table (if not exists)
CREATE TABLE IF NOT EXISTS society_brochures (
  id SERIAL PRIMARY KEY,
  society_id INTEGER NOT NULL REFERENCES societies(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  image TEXT,
  price TEXT,
  installment_plan TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Step 3: Enable RLS and create policy for society_brochures
ALTER TABLE society_brochures ENABLE ROW LEVEL SECURITY;

CREATE POLICY IF NOT EXISTS "Public read society_brochures" 
ON society_brochures FOR SELECT USING (true);

-- Step 4: Grant SELECT on society_brochures
GRANT SELECT ON society_brochures TO anon, authenticated;

-- ========================================
-- VERIFICATION QUERY
-- Run this after the above to verify it worked:
-- ========================================
-- SELECT * FROM properties LIMIT 5;
-- SELECT * FROM societies LIMIT 5;
-- SELECT * FROM dealers LIMIT 5;
