import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && key);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) client = createClient(url!, key!);
  return client;
}

// للعرض في الداشبورد هل نحن على مجاني حقيقي
export const backendMode = isSupabaseConfigured ? "supabase-free" : "localStorage (جهزي Supabase باش يصير سحابي)";
