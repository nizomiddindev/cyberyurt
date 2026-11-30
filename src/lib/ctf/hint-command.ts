/**
 * Is this whole hint one command to type? (Then it is shown as a copyable block,
 * so a long line that wraps on screen is not mistaken for two commands.)
 */
export function isCommandHint(text: string): boolean {
  return (
    /^(grep|cat|strings|diff|cut|tac|sed|xxd) /.test(text) &&
    / \| (rev|base64 -d|xxd -r -p|tr [\w-]+ [\w-]+)$/.test(text) &&
    !/[‘,]|keyin|bilan|orqali/.test(text)
  );
}
