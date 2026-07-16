BEGIN;

TRUNCATE TABLE public.inquiries RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.society_brochures RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.properties RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.dealers RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.societies RESTART IDENTITY CASCADE;

INSERT INTO public.societies (name, slug, city, description, cover_image)
VALUES
  (
    'DHA Phase 6',
    'dha-phase-6-lahore',
    'Lahore',
    'Premium residential community in Lahore with strong resale demand and modern amenities.',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Bahria Town Lahore',
    'bahria-town-lahore',
    'Lahore',
    'Large-scale master planned community with commercial zones, parks, and family housing.',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Gwadar Golf City',
    'gwadar-golf-city',
    'Gwadar',
    'Emerging coastal development focused on long-term investment and future urban expansion.',
    'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
  ),
  (
    'Naval Anchorage Islamabad',
    'naval-anchorage-islamabad',
    'Islamabad',
    'Secure planned housing society with direct access to major Islamabad corridors.',
    'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80'
  );

INSERT INTO public.dealers (name, phone, email, whatsapp, agency_name)
VALUES
  (
    'Ahmed Raza',
    '+92 300 1111111',
    'ahmed.raza@example.com',
    '+92 300 1111111',
    'Al Hussain Associates'
  ),
  (
    'Fatima Noor',
    '+92 301 2222222',
    'fatima.noor@example.com',
    '+92 301 2222222',
    'Prime Urban Realty'
  ),
  (
    'Bilal Khan',
    '+92 302 3333333',
    'bilal.khan@example.com',
    '+92 302 3333333',
    'Coastal Property Hub'
  ),
  (
    'Hina Saeed',
    '+92 303 4444444',
    'hina.saeed@example.com',
    '+92 303 4444444',
    'Metro Homes Pakistan'
  );

INSERT INTO public.properties (
  title,
  description,
  price,
  property_type,
  purpose,
  bedrooms,
  bathrooms,
  area,
  area_unit,
  city,
  address,
  society_id,
  dealer_id,
  images,
  is_featured,
  status
)
VALUES
  (
    'Modern 5 Marla House in DHA Phase 6',
    'Move-in ready family home with imported fittings, parking, and a rooftop sitting area.',
    38500000,
    'House',
    'Sale',
    4,
    4,
    5,
    'Marla',
    'Lahore',
    'Sector A, DHA Phase 6, Lahore',
    (SELECT id FROM public.societies WHERE slug = 'dha-phase-6-lahore'),
    (SELECT id FROM public.dealers WHERE email = 'ahmed.raza@example.com'),
    ARRAY[
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80'
    ],
    true,
    'available'
  ),
  (
    'Luxury 10 Marla Villa in Bahria Town',
    'Corner villa near the main boulevard with landscaped lawn and designer kitchen.',
    62000000,
    'House',
    'Sale',
    5,
    5,
    10,
    'Marla',
    'Lahore',
    'Overseas Enclave, Bahria Town Lahore',
    (SELECT id FROM public.societies WHERE slug = 'bahria-town-lahore'),
    (SELECT id FROM public.dealers WHERE email = 'fatima.noor@example.com'),
    ARRAY[
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80'
    ],
    true,
    'available'
  ),
  (
    'Seaview Commercial Plot in Gwadar',
    'Commercial plot positioned for future high traffic near planned business activity zones.',
    12500000,
    'Commercial',
    'Sale',
    0,
    0,
    200,
    'Sq. Ft.',
    'Gwadar',
    'Marine Drive Link Road, Gwadar',
    (SELECT id FROM public.societies WHERE slug = 'gwadar-golf-city'),
    (SELECT id FROM public.dealers WHERE email = 'bilal.khan@example.com'),
    ARRAY[
      'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80'
    ],
    true,
    'available'
  ),
  (
    '2 Bed Apartment for Rent in Islamabad',
    'Neat apartment ideal for professionals, with backup power and covered parking.',
    85000,
    'Apartment',
    'Rent',
    2,
    2,
    1100,
    'Sq. Ft.',
    'Islamabad',
    'Block C, Naval Anchorage, Islamabad',
    (SELECT id FROM public.societies WHERE slug = 'naval-anchorage-islamabad'),
    (SELECT id FROM public.dealers WHERE email = 'hina.saeed@example.com'),
    ARRAY[
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
    ],
    false,
    'available'
  ),
  (
    'Independent Family Home in Johar Town',
    'Owner-listed independent house with nearby schools, markets, and wide street access.',
    29500000,
    'House',
    'Sale',
    3,
    3,
    7,
    'Marla',
    'Lahore',
    'Block H, Johar Town, Lahore',
    NULL,
    (SELECT id FROM public.dealers WHERE email = 'ahmed.raza@example.com'),
    ARRAY[
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    false,
    'available'
  ),
  (
    'Rental Portion in Mingora',
    'Affordable upper portion available in a smaller city to test custom city support.',
    35000,
    'House',
    'Rent',
    2,
    2,
    4,
    'Marla',
    'Mingora',
    'Airport Road, Mingora',
    NULL,
    (SELECT id FROM public.dealers WHERE email = 'hina.saeed@example.com'),
    ARRAY[
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80'
    ],
    false,
    'available'
  );

INSERT INTO public.society_brochures (
  society_id,
  title,
  description,
  image,
  price,
  installment_plan
)
VALUES
  (
    (SELECT id FROM public.societies WHERE slug = 'dha-phase-6-lahore'),
    '5 Marla Residential Plots',
    'Inventory update for verified residential plots in DHA Phase 6 with possession-ready options.',
    'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    'Starting from Rs 2.95 Crore',
    'Balloting complete, possession-ready'
  ),
  (
    (SELECT id FROM public.societies WHERE slug = 'gwadar-golf-city'),
    'Coastal Investment Offer',
    'Promotional brochure for early investors targeting future appreciation in Gwadar.',
    'https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80',
    'Starting from Rs 38 Lakh',
    '36 monthly installments'
  ),
  (
    (SELECT id FROM public.societies WHERE slug = 'naval-anchorage-islamabad'),
    'Apartment Launch Inventory',
    'Fresh availability of compact apartments for end users and rental investors.',
    'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    'Starting from Rs 1.45 Crore',
    '24 monthly installments'
  );

INSERT INTO public.inquiries (property_id, name, email, phone, message)
VALUES
  (
    (SELECT id FROM public.properties WHERE title = 'Modern 5 Marla House in DHA Phase 6'),
    'Usman Tariq',
    'usman.tariq@example.com',
    '+92 321 5551000',
    'Please share final demand and whether visit is possible this weekend.'
  ),
  (
    (SELECT id FROM public.properties WHERE title = 'Seaview Commercial Plot in Gwadar'),
    'Ayesha Imran',
    'ayesha.imran@example.com',
    '+92 322 5552000',
    'Need more details about installment option and exact plot location.'
  ),
  (
    NULL,
    'Hamza Ali',
    'hamza.ali@example.com',
    '+92 323 5553000',
    'I want investment options in smaller cities with lower ticket size.'
  );

COMMIT;