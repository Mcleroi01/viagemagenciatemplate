import { supabase, type Destination } from '../supabase';

export const destinationsService = {
  async getAll(): Promise<Destination[]> {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getFeatured(): Promise<Destination[]> {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  },

  async getBySlug(slug: string): Promise<Destination | null> {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error) throw error;
    return data;
  },

  async getFiltered(filters: {
    countryFrom?: string;
    countryTo?: string;
    priceFrom?: number;
    priceTo?: number;
  }): Promise<Destination[]> {
    let query = supabase.from('destinations').select('*');

    if (filters.countryFrom) {
      query = query.eq('country_from', filters.countryFrom);
    }
    if (filters.countryTo) {
      query = query.eq('country_to', filters.countryTo);
    }
    if (filters.priceFrom) {
      query = query.gte('price_from', filters.priceFrom);
    }
    if (filters.priceTo) {
      query = query.lte('price_from', filters.priceTo);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  }
};