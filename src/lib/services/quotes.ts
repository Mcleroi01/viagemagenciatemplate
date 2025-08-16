import { supabase, type Quote } from '../supabase';

function generateRefCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export const quotesService = {
  async create(quote: Quote): Promise<string> {
    const refCode = generateRefCode();
    const { error } = await supabase
      .from('quotes')
      .insert([{ ...quote, ref_code: refCode, status: 'new' }]);

    if (error) throw error;
    return refCode;
  }
};