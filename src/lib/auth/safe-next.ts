/**
 * Where to send someone after login. Only paths on OUR site are allowed.
 *
 * Checking the first characters is not enough: browsers treat "\" like "/" and
 * drop tabs/newlines, so "/\evil.com" or "/<tab>/evil.com" would leave the site.
 * Resolving the URL and comparing origins catches every such trick.
 */
export function getSafeNextPath(nextParam: string | null, origin: string): string {
  if (!nextParam || !nextParam.startsWith("/")) return "/";
  try {
    const resolved = new URL(nextParam, origin);
    if (resolved.origin !== new URL(origin).origin) return "/";
    // "/.//evil.com" normalises to the path "//evil.com", which would leave the
    // site the next time it is resolved.
    if (resolved.pathname.startsWith("//")) return "/";
    return `${resolved.pathname}${resolved.search}${resolved.hash}`;
  } catch {
    return "/";
  }
}
