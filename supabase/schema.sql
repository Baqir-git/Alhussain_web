
-- =========================================
-- SOCIETIES
-- =========================================

CREATE TABLE societies (
    id SERIAL PRIMARY KEY,

    name TEXT NOT NULL,

    slug TEXT UNIQUE NOT NULL,

    city TEXT NOT NULL DEFAULT 'Lahore',

    description TEXT,

    cover_image TEXT,

    created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE societies ENABLE ROW LEVEL SECURITY;

CREATE INDEX idx_societies_city
ON societies(city);

CREATE POLICY "Public read societies"
ON societies
FOR SELECT
USING (true);

-- =========================================
-- DEALERS
-- =========================================

CREATE TABLE dealers (

    id SERIAL PRIMARY KEY,

    name TEXT NOT NULL,

    phone TEXT,

    email TEXT,

    whatsapp TEXT,

    agency_name TEXT,

    created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE dealers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read dealers"
ON dealers
FOR SELECT
USING (true);

-- =========================================
-- PROPERTIES
-- =========================================

CREATE TABLE properties (

    id SERIAL PRIMARY KEY,

    title TEXT NOT NULL,

    description TEXT,

    price NUMERIC(15,2) NOT NULL CHECK (price >= 0),

    property_type TEXT NOT NULL,

    purpose TEXT NOT NULL CHECK (
        purpose IN ('Sale','Rent')
    ),

    bedrooms INTEGER DEFAULT 0,

    bathrooms INTEGER DEFAULT 0,

    area NUMERIC(10,2),

    area_unit TEXT DEFAULT 'Marla',

    city TEXT NOT NULL DEFAULT 'Lahore',

    address TEXT,

    -- Optional relationship: independent properties can be listed without
    -- linking to a society record.
    society_id INTEGER
        REFERENCES societies(id)
        ON DELETE SET NULL,

    dealer_id INTEGER
        REFERENCES dealers(id)
        ON DELETE SET NULL,

    images TEXT[] DEFAULT '{}',

    is_featured BOOLEAN DEFAULT FALSE,

    status TEXT DEFAULT 'available'
        CHECK (
            status IN (
                'available',
                'sold',
                'rented'
            )
        ),

    created_at TIMESTAMPTZ DEFAULT now(),

    updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_properties_society
ON properties(society_id);

CREATE INDEX idx_properties_dealer
ON properties(dealer_id);

CREATE INDEX idx_properties_city
ON properties(city);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read properties"
ON properties
FOR SELECT
USING (true);

-- =========================================
-- INQUIRIES
-- =========================================

CREATE TABLE inquiries (

    id SERIAL PRIMARY KEY,

    property_id INTEGER
        REFERENCES properties(id)
        ON DELETE CASCADE,

    name TEXT NOT NULL,

    email TEXT,

    phone TEXT NOT NULL,

    message TEXT,

    created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public insert inquiries"
ON inquiries
FOR INSERT
WITH CHECK (true);

-- =========================================
-- UPDATED_AT TRIGGER
-- =========================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS
$$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_property_updated_at
BEFORE UPDATE ON properties
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();

-- =========================================
-- SOCIETY BROCHURES / ADS
-- =========================================

CREATE TABLE society_brochures (
    id SERIAL PRIMARY KEY,

    society_id INTEGER NOT NULL
        REFERENCES societies(id)
        ON DELETE CASCADE,

    title TEXT NOT NULL,

    description TEXT,

    image TEXT,

    price TEXT,

    installment_plan TEXT,

    created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE society_brochures ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read society_brochures"
ON society_brochures
FOR SELECT
USING (true);

-- =========================================
-- GRANTS (required for anon/public reads)
-- =========================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON societies TO anon, authenticated;
GRANT SELECT ON dealers TO anon, authenticated;
GRANT SELECT ON properties TO anon, authenticated;
GRANT SELECT ON society_brochures TO anon, authenticated;
GRANT INSERT ON inquiries TO anon, authenticated;

-- =========================================
-- GRANTS (required for admin service_role writes)
-- =========================================

GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON societies TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON dealers TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON properties TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON society_brochures TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON inquiries TO service_role;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;

