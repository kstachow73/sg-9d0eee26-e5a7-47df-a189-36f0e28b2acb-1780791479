import { supabase } from "@/integrations/supabase/client";

export interface AppointmentRequest {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  preferred_date?: string;
  preferred_time?: string;
  concern_type?: string;
  insurance_provider?: string;
  message?: string;
  status?: string;
  created_at?: string;
}

export const appointmentService = {
  async submitAppointmentRequest(data: Omit<AppointmentRequest, 'id' | 'created_at' | 'status'>) {
    const { data: result, error } = await supabase
      .from('appointment_requests')
      .insert([{ ...data, status: 'pending' }])
      .select();

    if (error) throw error;
    return result[0] as AppointmentRequest;
  },

  async getAppointmentRequests() {
    const { data, error } = await supabase
      .from('appointment_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data as AppointmentRequest[];
  },

  async updateAppointmentStatus(id: string, status: string) {
    const { data, error } = await supabase
      .from('appointment_requests')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0] as AppointmentRequest;
  },

  async getAppointmentById(id: string) {
    const { data, error } = await supabase
      .from('appointment_requests')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as AppointmentRequest;
  }
};

export default appointmentService;