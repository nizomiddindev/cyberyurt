"use client";

import { useState } from "react";
import { UserCheck, UserPlus } from "lucide-react";
import { Button, Notice, Stack } from "@/components/ui";
import { useMessages } from "@/locales/client";

/** Follow / unfollow a student. Followed students appear in the friends ranking. */
export function FollowButton({
  username,
  initialFollowing,
}: {
  username: string;
  initialFollowing: boolean;
}) {
  const t = useMessages().profile;
  const [following, setFollowing] = useState(initialFollowing);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function toggle() {
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/friends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, action: following ? "unfollow" : "follow" }),
      });
      const data = (await res.json()) as { following?: boolean; error?: string };
      if (res.ok && typeof data.following === "boolean") {
        setFollowing(data.following);
      } else {
        setError(data.error === "limit" ? t.followLimit : t.followError);
      }
    } catch {
      setError(t.followError);
    } finally {
      setPending(false);
    }
  }

  return (
    <Stack gap="sm">
      <Button
        variant={following ? "secondary" : "primary"}
        aria-pressed={following}
        disabled={pending}
        onClick={() => void toggle()}
      >
        {following ? (
          <UserCheck size={16} aria-hidden="true" />
        ) : (
          <UserPlus size={16} aria-hidden="true" />
        )}
        <span>{following ? t.following : t.follow}</span>
      </Button>
      {error ? <Notice tone="error">{error}</Notice> : null}
    </Stack>
  );
}
