import { createClient } from '@supabase/supabase-js';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Server-side client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Client-side client for use in components
export const createSupabaseClient = () => {
  return createClientComponentClient();
};

// Service role client for admin operations (server-side only)
export const getServiceSupabase = () => {
  if (typeof window !== 'undefined') {
    throw new Error('Service client should only be used on the server');
  }
  
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(supabaseUrl, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};
