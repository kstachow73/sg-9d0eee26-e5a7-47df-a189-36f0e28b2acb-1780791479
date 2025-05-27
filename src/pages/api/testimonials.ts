
import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '@/lib/supabase';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Only allow GET and POST methods
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // GET: Fetch approved testimonials
    if (req.method === 'GET') {
      const { limit } = req.query;
      
      let query = supabase
        .from('testimonials')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false });
      
      // Apply limit if provided
      if (limit && !isNaN(Number(limit))) {
        query = query.limit(Number(limit));
      }
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      return res.status(200).json(data);
    }
    
    // POST: Submit a new testimonial
    if (req.method === 'POST') {
      const { name, email, role, content, rating, consentToPublish } = req.body;
      
      // Validate required fields
      if (!name || !email || !content || !rating || !consentToPublish) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      
      const { data, error } = await supabase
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
        ])
        .select();
      
      if (error) throw error;
      
      return res.status(201).json({ success: true, data });
    }
  } catch (error) {
    console.error('API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
