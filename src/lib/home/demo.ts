import type { TerminalScene } from "@/lib/lessons/scenes";
import { siteConfig } from "@/config/site";
import { getMessages, type Messages } from "@/locales";

/** "Salom! Birinchi shifringiz ochildi." in Base64 (checked by demo.test.ts in the real shell). */
export const DEMO_ENCODED = "U2Fsb20hIEJpcmluY2hpIHNoaWZyaW5naXogb2NoaWxkaS4=";
export const DEMO_PLAIN = "Salom! Birinchi shifringiz ochildi.";

/** The little terminal story on the home page: a first Base64 message being opened. */
export function getDemoScene(messages: Messages = getMessages()): TerminalScene {
  const t = messages.home.demo;
  return {
    kind: "terminal",
    prompt: `siz@${siteConfig.terminalHost}:~$`,
    title: siteConfig.terminalHost,
    lines: [
      { cmd: "ls", out: "xabar.txt", note: t.ls },
      { cmd: "cat xabar.txt", out: DEMO_ENCODED, note: t.cat },
      { cmd: "base64 -d xabar.txt", out: DEMO_PLAIN, note: t.decode },
    ],
  };
}
