import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

export interface Post {
  id: number
  software: string
  problem: string
  improvement: string
  author: string
  created_at: string
}

export interface Comment {
  id: number
  post_id: number
  author: string
  content: string
  reply_floor: number | null
  created_at: string
}
