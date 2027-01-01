import { createClient } from '@supabase/supabase-js';

// Gram Go Supabase Configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo-ghardwar-placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-anon-key-placeholder';

export function isSupabaseConfigured() {
  return Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('demo-ghardwar-placeholder') &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('demo-anon-key-placeholder') &&
    !supabaseAnonKey.includes('your-anon-public-key')
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
