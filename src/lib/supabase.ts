import { createClient, SupabaseClient } from "@supabase/supabase-js";

const env = import.meta.env as Record<string, string | undefined>;

const rawUrl = env.VITE_SUPABASE_URL;
// ندعمو الصيغتين: anon key القديم + publishable key الجديد
const key =
  env.VITE_SUPABASE_ANON_KEY ||
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  "";

const cleanUrl = (rawUrl || "").replace(/\/+$/, "").replace(/\/rest\/v1$/, "");

export const isSupabaseConfigured = Boolean(cleanUrl && key);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(cleanUrl, key, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

export const supabaseProjectUrl = cleanUrl;

/** دخول الداشبورد: Supabase Auth لو مربوط، وإلا وضع محلي */
export async function signIn(email: string, password: string) {
  if (!isSupabaseConfigured) throw new Error("Supabase غير مربوط");
  const supa = getSupabase()!;
  const { error } = await supa.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw error;
}

export async function signOutAdmin() {
  if (!isSupabaseConfigured) return;
  await getSupabase()!.auth.signOut();
}

export async function getSessionEmail(): Promise<string | null> {
  if (!isSupabaseConfigured) return null;
  const { data } = await getSupabase()!.auth.getSession();
  return data.session?.user?.email ?? null;
}

// للعرض في الداشبورد هل نحن على مجاني حقيقي
export const backendMode = isSupabaseConfigured ? "Supabase FREE (سحابي)" : "LocalStorage (مجاني محلي)";
