import { createClient, SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(url && key);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    // نعالج لو المستخدم كتب /rest/v1/ في الآخر بالغلط
    const cleanUrl = url!.replace(/\/+$/, "").replace(/\/rest\/v1$/, "");
    client = createClient(cleanUrl, key!, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }
  return client;
}

export const supabaseProjectUrl = url ? url.replace(/\/+$/, "").replace(/\/rest\/v1$/, "") : "";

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
