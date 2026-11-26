export type BackendProviderName = "supabase" | "custom";

export interface BackendConfig {
  provider: BackendProviderName;
  supabaseUrl: string;
  supabasePublishableKey: string;
  supabaseStorageBucket: string;
  customApiBaseUrl: string;
}

function resolveProvider(): BackendProviderName {
  const explicit = import.meta.env.VITE_BACKEND_PROVIDER?.trim().toLowerCase();
  const hasCustomApi = Boolean(import.meta.env.VITE_API_BASE_URL?.trim());

  if (explicit === "custom" || (!import.meta.env.VITE_SUPABASE_URL?.trim() && hasCustomApi)) {
    return "custom";
  }
  return "supabase";
}

export const backendConfig: BackendConfig = {
  provider: resolveProvider(),
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL?.trim() ?? "",
  supabasePublishableKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "",
  supabaseStorageBucket:
    import.meta.env.VITE_SUPABASE_STORAGE_BUCKET?.trim() || "product-images",
  customApiBaseUrl: (import.meta.env.VITE_API_BASE_URL?.trim() ?? "").replace(/\/+$/, ""),
};
