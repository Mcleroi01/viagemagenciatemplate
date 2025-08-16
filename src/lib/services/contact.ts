import { supabase, type ContactMessage } from '../supabase';

export const contactService = {
  async sendMessage(message: ContactMessage): Promise<void> {
    const { error } = await supabase
      .from('contact_messages')
      .insert([message]);

    if (error) throw error;
  }
};