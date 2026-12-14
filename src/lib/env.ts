/// <reference types="vite/client" />

// This is a public Supabase project URL and publishable key.
// Environment variables can override them for previews or future project changes.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || "https://gptkcachnewtpnawbsaf.supabase.co";
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() || "sb_publishable_89N10Gsh180vdmQak1_QLw_wCOQlRwT";

export const appEnv = {
  supabaseUrl,
  supabasePublishableKey,
  isSupabaseConfigured: Boolean(supabaseUrl && supabasePublishableKey),
};
