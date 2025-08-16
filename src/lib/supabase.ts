import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Destination {
  id: string;
  country_from: string;
  country_to: string;
  title: string;
  slug: string;
  price_from: number;
  duration_days: number;
  highlights: string[];
  image_url?: string;
  featured: boolean;
  is_new: boolean;
  created_at: string;
}

export interface RouteSupported {
  id: string;
  country_from: string;
  country_to: string;
  visa_required: boolean;
  required_docs: string[];
  notes?: string;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  comment: string;
  rating: number;
  avatar_url?: string;
  created_at: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  short_desc?: string;
  long_desc?: string;
  icon: string;
  created_at: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  created_at?: string;
}

export interface Quote {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  country_from: string;
  country_to: string;
  start_date?: string;
  end_date?: string;
  budget_range?: string;
  services: string[];
  notes?: string;
  status?: string;
  ref_code?: string;
  created_at?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  order_index: number;
  created_at: string;
}