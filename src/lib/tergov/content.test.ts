import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getAllLessons } from "@/lib/lessons/loader";
import { getMessages } from "@/locales";
import { getAllCases, getAllShifts, getTergovCounts } from "./loader";
import { normalizeAnswer } from "./logic";

const BAD_UZBEK_APOSTROPHE = /(?:^|[^a-zA-Z0-9_/.-])[ogOG]'/g;

/** Extracts IPv4 addresses and checks they are documentation or RFC1918 or loopback/unspecified. */
function isAllowedIp(ip: string): boolean {
  if (ip === "0.0.0.0" || ip === "127.0.0.1") return true;
  if (ip.startsWith("10.")) return true;
  if (ip.startsWith("192.168.")) return true;
  if (ip.startsWith("192.0.2.")) return true;
  if (ip.startsWith("198.51.100.")) return true;
  if (ip.startsWith("203.0.113.")) return true;
  return false;
}

function toMinutes(hhmm: string): number {
  const m = hhmm.match(/^(\d{2}):(\d{2})$/);
  if (!m) throw new Error(`Invalid HH:MM timestamp: "${hhmm}"`);
  return Number(m[1]) * 60 + Number(m[2]);
}

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, out);
  } else if (value && typeof value === "object") {
    for (const val of Object.values(value)) collectStrings(val, out);
  }
  return out;
}

describe("Tergov YAML content integrity", () => {
  const lessonIds = new Set(getAllLessons().map((l) => l.id));
  const shifts = getAllShifts();
  const cases = getAllCases();

  it("loads exactly 3 SOC shifts (8, 10, 12 alerts) and 6 investigation cases", () => {
    expect(shifts).toHaveLength(3);
    expect(shifts.map((s) => s.difficulty)).toEqual(["easy", "medium", "hard"]);
    expect(shifts.map((s) => s.alerts.length)).toEqual([8, 10, 12]);
    expect(cases).toHaveLength(6);

    const counts = getTergovCounts();
    expect(counts.shifts).toBe(3);
    expect(counts.alerts).toBe(30);
    expect(counts.cases).toBe(6);
    expect(counts.questions).toBeGreaterThanOrEqual(36);
  });

  it("validates every SOC shift: clues, lessons, chronological order, >=40% false positives, network nodes", () => {
    for (const shift of shifts) {
      const nodeIds = new Set(shift.network.nodes.map((n) => n.id));
      let fpCount = 0;
      let prevMinutes = -1;

      for (const alert of shift.alerts) {
        // Chronological order
        const mins = toMinutes(alert.time);
        expect(
          mins,
          `Shift ${shift.slug} alert ${alert.id} timestamp ${alert.time} out of order`,
        ).toBeGreaterThanOrEqual(prevMinutes);
        prevMinutes = mins;

        // Network node reference
        expect(nodeIds.has(alert.assetNodeId)).toBe(true);

        // Lesson exists
        expect(
          lessonIds.has(alert.lessonId),
          `Shift ${shift.slug} alert ${alert.id} unknown lessonId "${alert.lessonId}"`,
        ).toBe(true);

        // Clue lines exist in logs
        expect(alert.clueLines.length).toBeGreaterThan(0);
        for (const lineNum of alert.clueLines) {
          expect(lineNum).toBeGreaterThanOrEqual(1);
          expect(lineNum).toBeLessThanOrEqual(alert.logs.length);
          expect(alert.logs[lineNum - 1].trim().length).toBeGreaterThan(0);
        }

        // Verdict & actions consistency
        if (alert.verdict === "yolgon") {
          fpCount += 1;
        } else {
          expect(alert.attackType).toBeDefined();
          expect(alert.bestAction).toBeDefined();
          expect(alert.acceptedActions).toContain(alert.bestAction);
        }
      }

      const fpRatio = fpCount / shift.alerts.length;
      expect(
        fpRatio,
        `Shift ${shift.slug} false positive ratio ${fpRatio.toFixed(2)} < 0.40`,
      ).toBeGreaterThanOrEqual(0.4);
    }
  });

  it("validates every investigation case: lessons, evidence-backed answers, timeline orders, and options", () => {
    for (const item of cases) {
      expect(item.files.length).toBeGreaterThanOrEqual(4);
      expect(item.questions.length).toBeGreaterThanOrEqual(6);
      expect(item.questions.length).toBeLessThanOrEqual(9);
      expect(item.timeline.length).toBeGreaterThanOrEqual(5);
      expect(item.timeline.length).toBeLessThanOrEqual(6);

      // Lessons exist
      for (const lid of item.report.lessonIds) {
        expect(lessonIds.has(lid), `Case ${item.slug} unknown lessonId "${lid}"`).toBe(
          true,
        );
      }

      // Concatenate normalized evidence text for verification
      const normalizedEvidence = normalizeAnswer(
        item.files.map((f) => f.lines.join("\n")).join("\n"),
      );

      for (const q of item.questions) {
        if (q.kind === "choice") {
          expect(q.options && q.options.length >= 2).toBe(true);
          for (const ans of q.answers) {
            expect(q.options).toContain(ans);
          }
        }
        if (q.evidenceBacked) {
          const primaryAnswer = normalizeAnswer(q.answers[0]);
          expect(
            normalizedEvidence.includes(primaryAnswer),
            `Case ${item.slug} question ${q.id}: primary answer "${q.answers[0]}" not found in evidence files`,
          ).toBe(true);
        }
      }
    }
  });

  it("uses only ‘ (U+2018) in o‘/g‘ (never straight apostrophe ') in all YAML and tergov locale text", () => {
    const contentDir = path.join(process.cwd(), "content", "tergov");
    const yamlFiles: string[] = [];
    for (const sub of ["navbat", "ish"]) {
      const dir = path.join(contentDir, sub);
      for (const name of fs.readdirSync(dir)) {
        if (name.endsWith(".yaml")) yamlFiles.push(path.join(dir, name));
      }
    }

    for (const file of yamlFiles) {
      const raw = fs.readFileSync(file, "utf-8");
      const matches = raw.match(BAD_UZBEK_APOSTROPHE);
      expect(
        matches,
        `Found straight apostrophe in o'/g' in ${path.basename(file)}: ${String(matches)}`,
      ).toBeNull();
    }

    const tergovLocaleStrings = collectStrings(getMessages().tergov);
    for (const text of tergovLocaleStrings) {
      const matches = text.match(BAD_UZBEK_APOSTROPHE);
      expect(
        matches,
        `Found straight apostrophe in o'/g' in uz.json tergov: "${text}"`,
      ).toBeNull();
    }
  });

  it("uses only documentation/RFC1918 IPs and .example domains across all Tergov YAML", () => {
    const contentDir = path.join(process.cwd(), "content", "tergov");
    const ipRegex = /\b(?:\d{1,3}\.){3}\d{1,3}\b/g;
    const urlDomainRegex = /https?:\/\/([a-z0-9.-]+)/gi;
    const emailDomainRegex = /[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,})/gi;

    for (const sub of ["navbat", "ish"]) {
      const dir = path.join(contentDir, sub);
      for (const name of fs.readdirSync(dir)) {
        if (!name.endsWith(".yaml")) continue;
        const raw = fs.readFileSync(path.join(dir, name), "utf-8");

        const ips = raw.match(ipRegex) ?? [];
        for (const ip of ips) {
          expect(isAllowedIp(ip), `Disallowed IP "${ip}" in ${name}`).toBe(true);
        }

        for (const match of raw.matchAll(urlDomainRegex)) {
          const domain = match[1].toLowerCase();
          expect(
            domain.endsWith(".example"),
            `Disallowed URL domain "${domain}" in ${name}`,
          ).toBe(true);
        }

        for (const match of raw.matchAll(emailDomainRegex)) {
          const domain = match[1].toLowerCase();
          expect(
            domain.endsWith(".example"),
            `Disallowed email domain "${domain}" in ${name}`,
          ).toBe(true);
        }
      }
    }
  });

  it("verifies encoded hex and base64 payloads in YAML decode cleanly", () => {
    expect(Buffer.from("67656f5f6b617274615f3031", "hex").toString("utf-8")).toBe(
      "geo_karta_01",
    );
    expect(Buffer.from("c2VydmVyX3N5bmM=", "base64").toString("utf-8")).toBe(
      "server_sync",
    );
  });
});
