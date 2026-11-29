import { createServerSupabaseClient } from "@/lib/supabase/server";

/** slug -> how many students solved it and who was first. */
export type ChallengeStats = Record<string, { solvesCount: number; firstSolver: string | null }>;

/** null until supabase/migrations/010_challenge_stats.sql has been run. */
export async function getChallengeStats(): Promise<ChallengeStats | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase.rpc("get_challenge_stats");
  if (error || !Array.isArray(data)) return null;

  const stats: ChallengeStats = {};
  for (const raw of data) {
    const row = raw as { slug: string; solves_count: number | string; first_solver: string | null };
    stats[String(row.slug)] = {
      solvesCount: Number(row.solves_count ?? 0),
      firstSolver: row.first_solver ? String(row.first_solver) : null,
    };
  }
  return stats;
}
