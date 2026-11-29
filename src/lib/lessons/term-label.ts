/**
 * How a glossary term is written inside a sentence when the lesson gives no
 * text of its own ([[fayl]]): without the part in brackets, and with a small
 * first letter unless it starts a sentence or is a name (DNS, Wi-Fi, SHA-256).
 */
export function termLabel(term: string, textBefore: string): string {
  const label = term.replace(/\s*\([^)]*\)\s*$/, "");
  const before = textBefore.trimEnd();
  const startsSentence = before === "" || /[.!?:…]$/.test(before);
  const [first = "", second = ""] = label;
  const isName = /[A-Z0-9-]/.test(second) || /[0-9]/.test(label) || label === "Wi-Fi";
  return startsSentence || isName ? label : first.toLowerCase() + label.slice(1);
}
