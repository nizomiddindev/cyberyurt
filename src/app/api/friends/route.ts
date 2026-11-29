import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { validateUsername } from "@/lib/validation/username";

/**
 * Follow / unfollow a student by username. The database functions decide
 * everything that matters (who is asking, limits, no self-follow); this route
 * only checks the input and passes the signed-in session on.
 */
export async function POST(request: Request) {
  let body: { username?: unknown; action?: unknown };
  try {
    body = (await request.json()) as { username?: unknown; action?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const check = validateUsername(typeof body.username === "string" ? body.username : "");
  const action = body.action;
  if (!check.valid || (action !== "follow" && action !== "unfollow")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  const userResult = supabase ? await supabase.auth.getUser() : null;
  if (!supabase || !userResult?.data.user) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }

  const { data, error } = await supabase.rpc(
    action === "follow" ? "follow_user" : "unfollow_user",
    { target_username: check.normalized },
  );

  if (error) {
    return NextResponse.json({ error: "Not available" }, { status: 503 });
  }

  switch (String(data)) {
    case "followed":
      return NextResponse.json({ following: true });
    case "unfollowed":
      return NextResponse.json({ following: false });
    case "limit":
      return NextResponse.json({ error: "limit" }, { status: 409 });
    case "not_found":
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    default:
      return NextResponse.json({ error: "Not allowed" }, { status: 400 });
  }
}
