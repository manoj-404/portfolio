import { createClient } from '@supabase/supabase-js';
import { config } from './env.js';

// In test mode the Supabase credentials are optional (empty strings).
// createClient throws when supabaseUrl is empty, so we export a no-op stub
// instead. Tests always inject their own mock db — this export is never used
// in tests.
export const supabase =
  config.supabaseUrl
    ? createClient(config.supabaseUrl, config.supabaseServiceRoleKey, {
        auth: { persistSession: false },
      })
    : null;
