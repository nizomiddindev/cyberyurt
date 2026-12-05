"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  AuthOrDivider,
  Button,
  Input,
  LinkButton,
  Notice,
  Stack,
} from "@/components/ui";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useMessages } from "@/locales/client";

export function LoginForm() {
  const router = useRouter();
  const messages = useMessages();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim()) {
      setError(messages.auth.errors.emailRequired);
      return;
    }

    if (password.length < 6) {
      setError(messages.auth.errors.passwordTooShort);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError(messages.auth.supabaseNotConfigured);
      return;
    }

    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(messages.auth.errors.invalidCredentials);
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  async function handleGoogleLogin() {
    setError(null);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError(messages.auth.supabaseNotConfigured);
      return;
    }

    setLoading(true);
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (oauthError) {
      setError(messages.auth.errors.generic);
      setLoading(false);
    }
  }

  return (
    <Stack gap="md">
      {!configured ? (
        <Notice>{messages.auth.supabaseNotConfigured}</Notice>
      ) : null}

      {error ? <Notice tone="error">{error}</Notice> : null}

      <Button
        variant="info"
        size="lg"
        fullWidth
        onClick={handleGoogleLogin}
        disabled={!configured || loading}
      >
        {messages.auth.googleButton}
      </Button>

      <AuthOrDivider label={messages.auth.orDivider} />

      <form onSubmit={handleSubmit} noValidate>
        <Stack gap="md">
          <Input
            id="login-email"
            label={messages.auth.emailLabel}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={!configured || loading}
          />
          <Input
            id="login-password"
            label={messages.auth.passwordLabel}
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={!configured || loading}
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={!configured || loading}
          >
            {loading ? messages.auth.loading : messages.auth.loginButton}
          </Button>
        </Stack>
      </form>

      <Stack gap="sm">
        <LinkButton href="/royxat" variant="secondary" fullWidth>
          {messages.auth.noAccountLink}
        </LinkButton>
        <LinkButton href="/" variant="ghost" fullWidth>
          {messages.auth.continueAsGuest}
        </LinkButton>
      </Stack>
    </Stack>
  );
}
