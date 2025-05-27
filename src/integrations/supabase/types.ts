
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      testimonials: {
        Row: {
          id: string
          name: string
          content: string
          rating: number
          approved: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          content: string
          rating: number
          approved?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          content?: string
          rating?: number
          approved?: boolean
          created_at?: string
        }
      }
      contact_submissions: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          message: string
          preferred_contact: string | null
          urgency_level: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          message: string
          preferred_contact?: string | null
          urgency_level?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          message?: string
          preferred_contact?: string | null
          urgency_level?: string | null
          created_at?: string
        }
      }
      newsletter_subscriptions: {
        Row: {
          id: string
          email: string
          name: string | null
          subscribed_at: string
          active: boolean
          preferences: Json | null
        }
        Insert: {
          id?: string
          email: string
          name?: string | null
          subscribed_at?: string
          active?: boolean
          preferences?: Json | null
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          subscribed_at?: string
          active?: boolean
          preferences?: Json | null
        }
      }
      appointment_requests: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          preferred_date: string | null
          preferred_time: string | null
          concern_type: string | null
          insurance_provider: string | null
          message: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          phone?: string | null
          preferred_date?: string | null
          preferred_time?: string | null
          concern_type?: string | null
          insurance_provider?: string | null
          message?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          phone?: string | null
          preferred_date?: string | null
          preferred_time?: string | null
          concern_type?: string | null
          insurance_provider?: string | null
          message?: string | null
          status?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Insertable<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type Updatable<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']
