import { describe, expect, it } from "vitest";
import { getAllLessons } from "@/lib/lessons/loader";
import { parseLessonMarkdown } from "@/lib/lessons/parser";
import {
  addMinutes,
  parseSceneSpec,
  pathSegments,
  sceneBeatDuration,
  sceneBeats,
  splitFileName,
  type SceneSpec,
} from "@/lib/lessons/scenes";
import { validateSceneBlocks } from "../../../scripts/validate-lessons.mjs";

const FRONTMATTER = `---
id: s
title: S
pathId: p
pathTitle: P
pathOrder: 1
moduleId: m
moduleTitle: M
moduleOrder: 1
lessonOrder: 1
prerequisites: []
---
`;

describe("::scene parsing", () => {
  it("parses every scene kind with its fields", () => {
    const chat = parseSceneSpec(
      "chat",
      `title: 9-B sinf
messages:
  - from: Noma'lum
    file: javob.pdf.exe
    size: 2 MB
  - from: Siz
    me: true
    text: Ochmang!
    mark: .exe`,
    );
    expect(chat.kind).toBe("chat");
    if (chat.kind === "chat") {
      expect(chat.messages[0].file).toEqual({ name: "javob.pdf.exe", size: "2 MB" });
      expect(chat.messages[1]).toMatchObject({ me: true, mark: ".exe" });
    }

    expect(parseSceneSpec("file", "name: a.pdf.exe\nlooks: PDF\nreally: Dastur").kind).toBe("file");
    expect(parseSceneSpec("path", "path: /home/ali/a.txt").kind).toBe("path");
    expect(
      parseSceneSpec("terminal", "prompt: a@b:~$\nlines:\n  - cmd: ls\n    out: x").kind,
    ).toBe("terminal");
    expect(
      parseSceneSpec(
        "monitor",
        'title: T\ntime: "03:00"\nmetric: M\nfrom: 1\nto: 10\nalert: A\naction: B\nresult: C',
      ).kind,
    ).toBe("monitor");
  });

  it("rejects mistakes with a clear message", () => {
    expect(() => parseSceneSpec("video", "x: 1")).toThrow(/unknown kind "video"/);
    expect(() => parseSceneSpec("chat", "title: X\nmessages: []")).toThrow(/messages/);
    expect(() => parseSceneSpec("chat", "title: X\nmessages:\n  - from: A")).toThrow(/text" or "file"/);
    expect(() =>
      parseSceneSpec("chat", "title: X\nmessages:\n  - from: A\n    text: hi\n    mark: .exe"),
    ).toThrow(/no earlier file name contains it/);
    expect(() => parseSceneSpec("file", "name: noext\nlooks: a\nreally: b")).toThrow(/extension/);
    expect(() => parseSceneSpec("path", "path: home/ali")).toThrow(/absolute path/);
    expect(() =>
      parseSceneSpec("monitor", 'title: T\ntime: "1"\nmetric: M\nfrom: 10\nto: 5\nalert: a\naction: b\nresult: c'),
    ).toThrow(/to > from/);
  });

  it("numbers chat times one minute apart and validates the format", () => {
    expect(addMinutes("21:40", 3)).toBe("21:43");
    expect(addMinutes("23:59", 2)).toBe("00:01");
    expect(() =>
      parseSceneSpec("chat", 'title: X\ntime: "25:99"\nmessages:\n  - from: A\n    text: hi'),
    ).toThrow(/21:40/);
  });

  it("splits file names and paths the way the system reads them", () => {
    expect(splitFileName("vazifa.pdf.exe")).toEqual({ base: "vazifa", fake: [".pdf"], ext: ".exe" });
    expect(splitFileName("rasm.png")).toEqual({ base: "rasm", fake: [], ext: ".png" });
    expect(pathSegments("/home/ali/dars.txt")).toEqual(["/", "home", "ali", "dars.txt"]);
  });

  it("gives every beat a sensible duration", () => {
    const scenes: SceneSpec[] = getAllLessons().flatMap((lesson) =>
      [...lesson.scenarioBlocks, ...lesson.tasks.flatMap((t) => t.blocks)].flatMap((b) =>
        b.type === "scene" ? [b.scene] : [],
      ),
    );
    expect(scenes.length).toBeGreaterThanOrEqual(7);
    for (const scene of scenes) {
      const beats = sceneBeats(scene);
      expect(beats).toBeGreaterThan(0);
      for (let i = 0; i < beats; i++) {
        const ms = sceneBeatDuration(scene, i);
        expect(ms).toBeGreaterThanOrEqual(900);
        expect(ms).toBeLessThanOrEqual(6000);
      }
    }
  });
});

describe("scenes inside lessons", () => {
  it("every lesson opens its scenario with an animated scene", () => {
    for (const lesson of getAllLessons()) {
      expect(lesson.scenarioBlocks.some((b) => b.type === "scene")).toBe(true);
      expect(lesson.scenario.length).toBeGreaterThan(0);
      expect(lesson.scenario).not.toContain("::scene");
    }
  });

  it("uses all five scene kinds across the lessons", () => {
    const kinds = new Set(
      getAllLessons().flatMap((lesson) =>
        [...lesson.scenarioBlocks, ...lesson.tasks.flatMap((t) => t.blocks)].flatMap((b) =>
          b.type === "scene" ? [b.scene.kind] : [],
        ),
      ),
    );
    expect([...kinds].sort()).toEqual(["chat", "file", "monitor", "path", "terminal"]);
  });

  it("keeps paragraphs around a scene in Markdown order", () => {
    const lesson = parseLessonMarkdown(`${FRONTMATTER}
## Senariy

Oldin.

::scene path
path: /a/b.txt
::end

Keyin.

## Vazifa 1: X

Matn.
`);
    expect(lesson.scenarioBlocks.map((b) => b.type)).toEqual(["paragraph", "scene", "paragraph"]);
    expect(lesson.scenario).toBe("Oldin.\n\nKeyin.");
  });

  it("throws when a scene is not closed", () => {
    expect(() =>
      parseLessonMarkdown(`${FRONTMATTER}
## Senariy

::scene path
path: /a/b.txt
`),
    ).toThrow(/missing closing ::end/);
  });

  it("validate-lessons reports unknown kinds and missing fields", () => {
    const body = "::scene video\nx: 1\n::end\n\n::scene file\nname: a.exe\n::end\n";
    const errors = validateSceneBlocks(body, "t.md");
    expect(errors.some((e: string) => e.includes('unknown scene kind "video"'))).toBe(true);
    expect(errors.some((e: string) => e.includes('missing "looks"'))).toBe(true);
    expect(errors.some((e: string) => e.includes('missing "really"'))).toBe(true);
    expect(validateSceneBlocks("::scene path\npath: /a\n", "t.md")[0]).toContain("no closing ::end");
  });
});
