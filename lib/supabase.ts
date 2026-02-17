import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos para TypeScript
export interface Order {
  id?: string
  created_at?: string
  customer_name: string
  customer_email: string
  customer_phone?: string
  total_amount: number
  status?: string
  shipping_address?: string
}

export interface OrderItem {
  id?: string
  order_id?: string
  product_id: number
  product_name: string
  product_price: number
  quantity: number
  created_at?: string
}
