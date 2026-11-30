import { getAllServerChallenges } from "@/lib/ctf/loader";
import type { CtfCategory } from "@/lib/ctf/types";
import {
  calculateLevel,
  computeBadges,
  computeCategoryStats,
  type BadgeId,
} from "@/lib/gamification/xp";
import { tashkentDay } from "@/lib/gamification/activity";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { validateUsername } from "@/lib/validation/username";

export interface LeaderboardEntry {
  rank: number;
  username: string;
  level: number;
  xp: number;
  solvesCount: number;
}

export interface PublicProfileData {
  username: string;
  level: number;
  xp: number;
  solvesCount: number;
  /** Slugs of solved challenges (already public through get_public_profile_stats). */
  solvedSlugs: string[];
  badges: BadgeId[];
  categoryStats: Record<CtfCategory, number>;
  createdAt: string;
}

interface RawLeaderboardRow {
  rank_num: number | string;
  username: string;
  level: number;
  xp: number;
  solves_count: number | string;
}

function mapLeaderboardRows(rows: unknown): LeaderboardEntry[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((raw) => {
    const row = raw as RawLeaderboardRow;
    return {
      rank: Number(row.rank_num ?? 0),
      username: String(row.username ?? ""),
      level: Number(row.level ?? 1),
      xp: Number(row.xp ?? 0),
      solvesCount: Number(row.solves_count ?? 0),
    };
  });
}

export async function getLeaderboardOverall(
  limit = 50,
): Promise<LeaderboardEntry[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase.rpc("get_leaderboard_overall", {
    p_limit: limit,
  });

  if (error) return [];
  return mapLeaderboardRows(data);
}

export async function getLeaderboardWeekly(
  limit = 50,
): Promise<LeaderboardEntry[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase.rpc("get_leaderboard_weekly", {
    p_limit: limit,
  });

  if (error) return [];
  return mapLeaderboardRows(data);
}

export async function getLeaderboardClass(
  limit = 50,
): Promise<LeaderboardEntry[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase.rpc("get_leaderboard_class", {
    p_limit: limit,
  });

  if (error) return [];
  return mapLeaderboardRows(data);
}

export interface FriendsLeaderboard {
  /** "unavailable" until supabase/migrations/009_friends.sql has been run. */
  status: "ok" | "unavailable";
  entries: LeaderboardEntry[];
}

/** Me + the students I follow (009_friends.sql). */
export async function getLeaderboardFriends(limit = 100): Promise<FriendsLeaderboard> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "unavailable", entries: [] };

  const { data, error } = await supabase.rpc("get_leaderboard_friends", {
    p_limit: limit,
  });

  if (error) return { status: "unavailable", entries: [] };
  return { status: "ok", entries: mapLeaderboardRows(data) };
}

/** Does the signed-in student follow this username? null = friends not available. */
export async function getIsFollowing(username: string): Promise<boolean | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;
  const { data, error } = await supabase.rpc("is_following", { target_username: username });
  return error ? null : Boolean(data);
}

/**
 * Days (Tashkent) on which the student solved a challenge or finished a lesson
 * task, one entry per thing done. Own rows only (RLS): never call it to show
 * one student's activity to another.
 */
export async function getOwnActivityDays(userId: string | null): Promise<string[]> {
  if (!userId) return [];
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const [solves, lessons] = await Promise.all([
    supabase.from("challenge_solves").select("solved_at").eq("user_id", userId),
    supabase.from("lesson_progress").select("completed_at").eq("user_id", userId),
  ]);

  return [
    ...(solves.data ?? []).map((row) => String(row.solved_at)),
    ...(lessons.data ?? []).map((row) => String(row.completed_at)),
  ]
    .filter((iso) => !Number.isNaN(Date.parse(iso)))
    .map((iso) => tashkentDay(iso));
}

/**
 * Tashkent calendar days for the current student's own CTF solves (RLS-scoped).
 * Used to compute the dashboard's weekly "3 ta masala yeching" mission.
 */
export async function getOwnSolveDays(userId: string | null): Promise<string[]> {
  if (!userId) return [];
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("challenge_solves")
    .select("solved_at")
    .eq("user_id", userId);

  return (data ?? [])
    .map((row) => String(row.solved_at))
    .filter((iso) => !Number.isNaN(Date.parse(iso)))
    .map((iso) => tashkentDay(iso));
}

export async function getPublicProfileData(
  rawUsername: string,
): Promise<PublicProfileData | null> {
  const check = validateUsername(rawUsername);
  if (!check.valid) return null;

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const challenges = getAllServerChallenges();

  // Prefer M6 RPC returning username, level, xp, solves_count, solved_slugs, created_at
  const { data, error } = await supabase.rpc("get_public_profile_stats", {
    target_username: check.normalized,
  });

  if (!error && Array.isArray(data) && data.length > 0) {
    const row = data[0] as {
      username: string;
      level: number;
      xp: number;
      solves_count: number | string;
      solved_slugs: string[] | null;
      created_at: string;
    };
    const solvedSlugs = Array.isArray(row.solved_slugs) ? row.solved_slugs : [];
    const xp = Number(row.xp ?? 0);
    return {
      username: String(row.username),
      level: Number(row.level ?? calculateLevel(xp)),
      xp,
      solvesCount: Number(row.solves_count ?? solvedSlugs.length),
      solvedSlugs,
      badges: computeBadges(solvedSlugs, challenges),
      categoryStats: computeCategoryStats(solvedSlugs, challenges),
      createdAt: String(row.created_at ?? ""),
    };
  }

  // Graceful fallback to M1's get_public_profile if 004_xp_leaderboard.sql isn't run yet
  const fallback = await supabase.rpc("get_public_profile", {
    target_username: check.normalized,
  });

  if (
    !fallback.error &&
    Array.isArray(fallback.data) &&
    fallback.data.length > 0
  ) {
    const row = fallback.data[0] as {
      username: string;
      level: number;
      xp: number;
      created_at: string;
    };
    const xp = Number(row.xp ?? 0);
    return {
      username: String(row.username),
      level: Number(row.level ?? calculateLevel(xp)),
      xp,
      solvesCount: 0,
      solvedSlugs: [],
      badges: [],
      categoryStats: computeCategoryStats([], challenges),
      createdAt: String(row.created_at ?? ""),
    };
  }

  return null;
}
