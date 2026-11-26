import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { backendConfig } from "@/services/config";
import type { Database } from "@/services/providers/supabaseTypes";

export const supabase: SupabaseClient<Database> | null =
  backendConfig.supabaseUrl && backendConfig.supabasePublishableKey
    ? createClient<Database>(
        backendConfig.supabaseUrl,
        backendConfig.supabasePublishableKey,
        {
          auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true,
          },
        }
      )
    : null;
