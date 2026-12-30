import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Accept both plain values and bracketed values (e.g. [https://...]) in .env.local.
function cleanEnv(value: string | undefined): string {
  return (value ?? "").trim().replace(/^\[/, "").replace(/\]$/, "").trim();
}

// Fallback values from .env.local so the app works after deployment too.
const FALLBACK_SUPABASE_URL = "[https://gobltrretftbablpmmxr.supabase.co/rest/v1/]";
const FALLBACK_SUPABASE_ANON_KEY = "[sb_publishable_o_SDSZyCsa_Psc_zVdZQmw_RNqotmXn]";

// Supabase client expects the project origin, not the /rest/v1/ suffix.
export function getSupabaseUrl(): string {
  const value =
    cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL) || cleanEnv(FALLBACK_SUPABASE_URL);
  return value.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
}

export function getSupabaseAnonKey(): string {
  return cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) || cleanEnv(FALLBACK_SUPABASE_ANON_KEY);
}

export function getSupabase(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getSupabaseAnonKey();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
