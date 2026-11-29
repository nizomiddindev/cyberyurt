import type { createServerSupabaseClient } from "@/lib/supabase/server";

type Client = NonNullable<Awaited<ReturnType<typeof createServerSupabaseClient>>>;

/**
 * Has this signed-in student finished profile setup? After Google sign-in there
 * is an account but no profile yet, and XP has nowhere to go.
 */
export async function hasProfile(supabase: Client, userId: string): Promise<boolean> {
  const { data } = await supabase.from("profiles").select("id").eq("id", userId).maybeSingle();
  return Boolean(data);
}
