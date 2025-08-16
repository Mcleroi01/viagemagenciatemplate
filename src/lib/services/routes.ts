import { supabase, type RouteSupported } from '../supabase';

export const routesService = {
  async getAll(): Promise<RouteSupported[]> {
    const { data, error } = await supabase
      .from('routes_supported')
      .select('*')
      .order('country_from', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getByCountries(from: string, to: string): Promise<RouteSupported | null> {
    const { data, error } = await supabase
      .from('routes_supported')
      .select('*')
      .eq('country_from', from)
      .eq('country_to', to)
      .single();

    if (error) throw error;
    return data;
  }
};