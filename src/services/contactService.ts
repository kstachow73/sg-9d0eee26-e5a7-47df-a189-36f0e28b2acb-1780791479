import { supabase } from "@/integrations/supabase/client";

export interface ContactSubmission {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  preferred_contact?: string;
  urgency_level?: string;
  created_at?: string;
}

export const contactService = {
  async submitContactForm(data: Omit<ContactSubmission, 'id' | 'created_at'>) {
    const { data: result, error } = await supabase
      .from('contact_submissions')
      .insert([data])
      .select();

    if (error) throw error;
    return result[0] as ContactSubmission;
  },

  async getContactSubmissions() {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as ContactSubmission[];
  },

  async getContactSubmissionById(id: string) {
    const { data, error } = await supabase
      .from('contact_submissions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as ContactSubmission;
  }
};

export default contactService;