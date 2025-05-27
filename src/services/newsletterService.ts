import { supabase } from "@/integrations/supabase/client";

export interface NewsletterSubscription {
  id?: string;
  email: string;
  name?: string;
  subscribed_at?: string;
  active?: boolean;
  preferences?: Record<string, any>;
}

export const newsletterService = {
  async subscribe(data: Omit<NewsletterSubscription, 'id' | 'subscribed_at' | 'active'>) {
    const { data: result, error } = await supabase
      .from('newsletter_subscriptions')
      .insert([{ ...data, active: true }])
      .select();

    if (error) {
      if (error.code === '23505') {
        throw new Error('This email is already subscribed to our newsletter.');
      }
      throw error;
    }
    return result[0] as NewsletterSubscription;
  },

  async unsubscribe(email: string) {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .update({ active: false })
      .eq('email', email)
      .select();

    if (error) throw error;
    return data[0] as NewsletterSubscription;
  },

  async getSubscriptions() {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('*')
      .eq('active', true)
      .order('subscribed_at', { ascending: false });

    if (error) throw error;
    return data as NewsletterSubscription[];
  },

  async checkSubscription(email: string) {
    const { data, error } = await supabase
      .from('newsletter_subscriptions')
      .select('*')
      .eq('email', email)
      .eq('active', true)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data as NewsletterSubscription | null;
  }
};

export default newsletterService;