-- Travel Agency Database Schema

-- Destinations table
CREATE TABLE IF NOT EXISTS destinations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country_from text NOT NULL,
  country_to text NOT NULL,
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  price_from integer NOT NULL,
  duration_days integer NOT NULL,
  highlights jsonb DEFAULT '[]'::jsonb,
  image_url text,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Routes supported table
CREATE TABLE IF NOT EXISTS routes_supported (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  country_from text NOT NULL,
  country_to text NOT NULL,
  visa_required boolean DEFAULT true,
  required_docs jsonb DEFAULT '[]'::jsonb,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text,
  comment text NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
  avatar_url text,
  created_at timestamptz DEFAULT now()
);

-- Services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  short_desc text,
  long_desc text,
  icon text DEFAULT 'plane',
  created_at timestamptz DEFAULT now()
);

-- Opening hours table
CREATE TABLE IF NOT EXISTS opening_hours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week integer CHECK (day_of_week >= 0 AND day_of_week <= 6),
  open_time time,
  close_time time,
  created_at timestamptz DEFAULT now()
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  phone text,
  country_from text NOT NULL,
  country_to text NOT NULL,
  start_date date,
  end_date date,
  budget_range text,
  services jsonb DEFAULT '[]'::jsonb,
  notes text,
  status text DEFAULT 'new',
  ref_code text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- FAQ table
CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  category text DEFAULT 'general',
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE routes_supported ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE opening_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read destinations" ON destinations FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read routes_supported" ON routes_supported FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read testimonials" ON testimonials FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read services" ON services FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read opening_hours" ON opening_hours FOR SELECT TO anon USING (true);
CREATE POLICY "Public can read faqs" ON faqs FOR SELECT TO anon USING (true);

-- Public insert policies for contact forms
CREATE POLICY "Public can insert contact_messages" ON contact_messages FOR INSERT TO anon WITH CHECK (true);
CREATE POLICY "Public can insert quotes" ON quotes FOR INSERT TO anon WITH CHECK (true);