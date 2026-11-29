import { describe, expect, it } from "vitest";
import { getAllLessons } from "@/lib/lessons/loader";
import type { TerminalScene } from "@/lib/lessons/scenes";
import { MemoryFileSystem } from "@/lib/terminal/memory-fs";
import { resolvePath } from "@/lib/terminal/path";
import { ShellSession } from "@/lib/terminal/shell";
import { decodeText } from "@/lib/terminal/types";

/**
 * Skipped ::scene terminal blocks/lines and why:
 * - Any line with a per-line `prompt` (e.g. `ssh ali@maktab-server` in
 *   `terminal-bilan-tanishuv` Senariy) switches to a fictional remote server
 *   (`maktab-server`). Neither `ssh` nor that remote host's files (`sayt.conf`,
 *   `index.html`) exist in the local browser `MemoryFileSystem`, so once a
 *   scene runs a per-line `ssh` command we skip that line and the subsequent
 *   remote-host lines in that same scene.
 */
function isRemoteSshLine(line: TerminalScene["lines"][number]): boolean {
  return Boolean(line.prompt && /^\s*ssh\b/.test(line.cmd));
}

/** Extract inline backtick code snippets from a terminal task instruction. */
function extractInlineCode(instruction: string): string[] {
  const matches: string[] = [];
  const regex = /`([^`]+)`/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(instruction)) !== null) {
    matches.push(match[1].trim());
  }
  return matches;
}

describe("Lesson terminal scenes and tasks (real ShellSession)", () => {
  const lessons = getAllLessons();

  it("matches real ShellSession output for every ::scene terminal command across all lessons", async () => {
    let checkedCommands = 0;

    for (const lesson of lessons) {
      // Scenario terminal scenes (run independently; skip remote ssh scenes as documented above).
      for (const block of lesson.scenarioBlocks) {
        if (block.type !== "scene" || block.scene.kind !== "terminal") continue;
        const fs = new MemoryFileSystem("ali");
        await fs.init();
        const shell = new ShellSession({ fs, username: "ali" });
        let onRemoteHost = false;

        for (const line of block.scene.lines) {
          if (isRemoteSshLine(line)) {
            onRemoteHost = true;
            continue;
          }
          if (onRemoteHost || line.prompt) continue;

          const result = await shell.execute(line.cmd);
          const actual = decodeText(result.stdout).trim();
          const expected = (line.out ?? "").trim();
          expect(result.exitCode, `${lesson.id} scenario: ${line.cmd} (${result.stderr})`).toBe(0);
          expect(actual, `${lesson.id} scenario: ${line.cmd}`).toBe(expected);
          checkedCommands++;
        }
      }

      // Task terminal scenes: share one ShellSession across the lesson's tasks in order,
      // matching LessonRunner where files created in earlier tasks stay available.
      const fs = new MemoryFileSystem("ali");
      await fs.init();
      const shell = new ShellSession({ fs, username: "ali" });

      for (const task of lesson.tasks) {
        for (const block of task.blocks) {
          if (block.type !== "scene" || block.scene.kind !== "terminal") continue;
          let onRemoteHost = false;

          for (const line of block.scene.lines) {
            if (isRemoteSshLine(line)) {
              onRemoteHost = true;
              continue;
            }
            if (onRemoteHost || line.prompt) continue;

            const result = await shell.execute(line.cmd);
            const actual = decodeText(result.stdout).trim();
            const expected = (line.out ?? "").trim();
            expect(
              result.exitCode,
              `${lesson.id}/${task.id}: ${line.cmd} (stderr: ${result.stderr})`,
            ).toBe(0);
            expect(actual, `${lesson.id}/${task.id}: ${line.cmd}`).toBe(expected);
            checkedCommands++;
          }
        }
      }
    }

    expect(checkedCommands).toBeGreaterThanOrEqual(25);
  });

  it("verifies every terminal-task matchCommand and checkFile passes with its instruction commands", async () => {
    let checkedTasks = 0;

    for (const lesson of lessons) {
      const fs = new MemoryFileSystem("ali");
      await fs.init();
      const shell = new ShellSession({ fs, username: "ali" });

      for (const task of lesson.tasks) {
        const tt = task.terminalTask;
        if (!tt) continue;

        const snippets = extractInlineCode(tt.instruction);
        expect(snippets.length, `${lesson.id}/${task.id}: instruction has no backtick commands`).toBeGreaterThan(0);

        const regex = tt.matchCommand ? new RegExp(tt.matchCommand) : null;
        let matchedRaw = !regex;
        let matchedShell = !regex;
        let fileExists = !tt.checkFile;

        for (const snippet of snippets) {
          // Ignore bare filenames like `salom.txt` when the instruction also gives the full command.
          if (!snippet.includes(" ") && !["whoami", "pwd", "ls", "clear", "help", "history"].includes(snippet)) {
            continue;
          }
          if (regex && regex.test(snippet)) {
            matchedRaw = true;
          }

          const result = await shell.execute(snippet);
          const events =
            result.executedCommands && result.executedCommands.length > 0
              ? result.executedCommands
              : [{ command: snippet, exitCode: result.exitCode, cwd: shell.getCwd() }];

          for (const ev of events) {
            if (regex && regex.test(ev.command.trim()) && ev.exitCode === 0) {
              matchedShell = true;
            }
          }

          if (tt.checkFile) {
            const resolved = resolvePath(tt.checkFile, shell.getCwd(), fs.homeDir);
            if (await fs.exists(resolved)) {
              fileExists = true;
            }
          }
        }

        expect(matchedRaw, `${lesson.id}/${task.id}: matchCommand did not match any instruction command`).toBe(true);
        expect(
          matchedShell,
          `${lesson.id}/${task.id}: matchCommand did not pass ShellSession execution (exitCode 0)`,
        ).toBe(true);
        expect(fileExists, `${lesson.id}/${task.id}: checkFile ${tt.checkFile} was not created`).toBe(true);
        checkedTasks++;
      }
    }

    expect(checkedTasks).toBeGreaterThanOrEqual(10);
  });
});
