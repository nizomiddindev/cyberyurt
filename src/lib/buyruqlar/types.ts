export const COMMAND_GROUPS = [
  "fayllar",
  "matn",
  "qidirish",
  "kodlash",
  "tarmoq",
  "yordam",
] as const;

export type CommandGroup = (typeof COMMAND_GROUPS)[number];

export interface CommandCheatsheetItem {
  name: string;
  group: CommandGroup;
  summary: string;
  example: string;
  output: string;
}
