
import { supabase } from '@/lib/supabase';
import { TestimonialSubmission } from '@/components/testimonials/PublicTestimonialForm';

export const testimonialService = {
  /**
   * Submit a new testimonial to the database
   * The testimonial will be marked as unapproved by default
   */
  async submitTestimonial(data: TestimonialSubmission) {
    const { name, email, role, content, rating } = data;
    
    return supabase
      .from('testimonials')
      .insert([
        { 
          name, 
          email, 
          role: role || null, 
          content, 
          rating,
          approved: false,
          created_at: new Date().toISOString()
        }
      ]);
  },
  
  /**
   * Get all approved testimonials
   */
  async getApprovedTestimonials() {
    return supabase
      .from('testimonials')
      .select('*')
      .eq('approved', true)
      .order('created_at', { ascending: false });
  },
  
  /**
   * Get a specific number of approved testimonials
   */
  async getFeaturedTestimonials(limit: number = 5) {
    return supabase
      .from('testimonials')
      .select('*')
      .eq('approved', true)
      .order('rating', { ascending: false })
      .limit(limit);
  }
};
