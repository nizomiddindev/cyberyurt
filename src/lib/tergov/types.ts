export type TergovDifficulty = "easy" | "medium" | "hard";

export const ALERT_SEVERITIES = ["past", "orta", "yuqori", "kritik"] as const;
export type AlertSeverity = (typeof ALERT_SEVERITIES)[number];

export const ALERT_VERDICTS = ["hujum", "yolgon"] as const;
export type AlertVerdict = (typeof ALERT_VERDICTS)[number];

export const ATTACK_TYPES = [
  "brute_force",
  "phishing",
  "malware",
  "data_exfil",
  "dns_tunnel",
  "mail_forward",
  "web_attack",
  "session_hijack",
  "lateral_movement",
  "persistence",
  "port_scan",
  "removable_media",
] as const;
export type AttackTypeId = (typeof ATTACK_TYPES)[number];

export const RESPONSE_ACTIONS = [
  "block_ip",
  "isolate_host",
  "reset_password",
  "kill_session",
  "delete_mail",
  "remove_rule",
  "escalate_l2",
  "monitor",
] as const;
export type ResponseActionId = (typeof RESPONSE_ACTIONS)[number];

export const NETWORK_NODE_KINDS = [
  "firewall",
  "server",
  "workstation",
  "database",
  "mail",
  "dns",
  "terminal",
] as const;
export type NetworkNodeKind = (typeof NETWORK_NODE_KINDS)[number];

export interface NetworkNode {
  id: string;
  label: string;
  ip: string;
  kind: NetworkNodeKind;
  x: number;
  y: number;
}

export interface NetworkLink {
  from: string;
  to: string;
}

export interface NetworkMap {
  nodes: NetworkNode[];
  links: NetworkLink[];
}

export interface AlertContextItem {
  label: string;
  value: string;
  tone?: "neutral" | "warn" | "bad" | "ok";
}

export interface AlertContextTab {
  id: string;
  title: string;
  items: AlertContextItem[];
}

export interface SocAlert {
  id: string;
  title: string;
  severity: AlertSeverity;
  time: string;
  source: string;
  asset: string;
  assetNodeId: string;
  description: string;
  logs: string[];
  contextTabs: AlertContextTab[];
  verdict: AlertVerdict;
  attackType?: AttackTypeId;
  bestAction?: ResponseActionId;
  acceptedActions: ResponseActionId[];
  clueLines: number[];
  explanation: string;
  timelineNote: string;
  lessonId: string;
}

export interface NavbatShift {
  slug: string;
  title: string;
  organisation: string;
  roleTitle: string;
  difficulty: TergovDifficulty;
  estimatedMinutes: number;
  summary: string;
  briefing: string;
  skills: string[];
  shiftStart: string;
  network: NetworkMap;
  alerts: SocAlert[];
}

export interface ShiftDecisionInput {
  alertId: string;
  verdict: AlertVerdict;
  attackType?: AttackTypeId;
  action?: ResponseActionId;
  pinnedLines: number[];
  decisionSeconds: number;
}

export interface AlertEvaluation {
  alertId: string;
  verdictCorrect: boolean;
  attackTypeCorrect: boolean;
  actionCorrect: boolean;
  isBestAction: boolean;
  overallCorrect: boolean;
  matchedClues: number[];
  missedClues: number[];
  extraPins: number[];
  score: number;
  maxScore: number;
}

export type ShiftGradeKey = "excellent" | "solid" | "developing" | "retry";

export interface ShiftReport {
  totalAlerts: number;
  handledAlerts: number;
  correctDecisions: number;
  accuracyPercent: number;
  missedAttacks: number;
  falseAlarms: number;
  evidenceFound: number;
  totalEvidence: number;
  averageDecisionSeconds: number;
  gradeKey: ShiftGradeKey;
  wrongLessonIds: string[];
  timeline: {
    alertId: string;
    time: string;
    title: string;
    verdict: AlertVerdict;
    severity: AlertSeverity;
    timelineNote: string;
    wasCorrect: boolean;
  }[];
}

export const EVIDENCE_FILE_KINDS = [
  "log",
  "mail",
  "process",
  "network",
  "chat",
  "files",
  "usb",
  "config",
] as const;
export type EvidenceFileKind = (typeof EVIDENCE_FILE_KINDS)[number];

export interface EvidenceFile {
  id: string;
  name: string;
  kind: EvidenceFileKind;
  summary: string;
  lines: string[];
}

export interface CaseQuestion {
  id: string;
  prompt: string;
  kind: "text" | "choice";
  placeholder?: string;
  options?: string[];
  answers: string[];
  evidenceBacked: boolean;
  sourceFileId: string;
  nudge: string;
  hints: [string, string];
  explain: string;
}

export interface TimelineCard {
  id: string;
  order: number;
  time: string;
  title: string;
  detail: string;
}

export interface CaseReport {
  summary: string;
  defenses: string[];
  lessonIds: string[];
}

export interface TergovCase {
  slug: string;
  title: string;
  organisation: string;
  difficulty: TergovDifficulty;
  estimatedMinutes: number;
  summary: string;
  briefing: string;
  skills: string[];
  files: EvidenceFile[];
  questions: CaseQuestion[];
  timeline: TimelineCard[];
  report: CaseReport;
}

export interface PinnedEvidence {
  fileId: string;
  fileName: string;
  lineNumber: number;
  text: string;
}
