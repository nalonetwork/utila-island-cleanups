import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (
  import.meta.env.VITE_SUPABASE_URL || import.meta.env.PUBLIC_SUPABASE_URL || ''
).trim();
const supabaseAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.PUBLIC_SUPABASE_ANON_KEY || ''
).trim();

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    'Supabase env vars are missing. Set VITE_SUPABASE_URL/VITE_SUPABASE_ANON_KEY (or PUBLIC_SUPABASE_URL/PUBLIC_SUPABASE_ANON_KEY) in your environment.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  db: { schema: 'utila' },
});
