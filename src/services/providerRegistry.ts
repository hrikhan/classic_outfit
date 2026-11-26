import { backendConfig } from "@/services/config";
import type { BackendAdapter } from "@/services/contracts";
import { customApiProvider } from "@/services/providers/customApiProvider";
import { mockProvider } from "@/services/providers/mockProvider";
import { supabaseProvider } from "@/services/providers/supabaseProvider";

const providers: Record<BackendAdapter["name"], BackendAdapter> = {
  supabase: supabaseProvider,
  custom: customApiProvider,
  mock: mockProvider,
};

/**
 * Single point that selects the active backend adapter (Supabase now, Custom REST API later).
 */
export function getBackendAdapter(): BackendAdapter {
  return providers[backendConfig.provider];
}
