import { supabase, type FAQ } from '../supabase';

export const faqsService = {
  async getAll(): Promise<FAQ[]> {
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async getByCategory(category: string): Promise<FAQ[]> {
    const { data, error } = await supabase
      .from('faqs')
      .select('*')
      .eq('category', category)
      .order('order_index', { ascending: true });

    if (error) throw error;
    return data || [];
  }
};