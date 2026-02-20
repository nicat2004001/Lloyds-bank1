import { createClient, SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export let supabase: SupabaseClient | null = null
if (url && anonKey) {
  supabase = createClient(url, anonKey)
}

export const isSupabaseEnabled = (): boolean => !!supabase
