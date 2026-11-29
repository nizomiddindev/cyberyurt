/**
 * "Naqsh" avatars: a small ornament drawn from the username, mirrored in both
 * directions like a tile pattern. No pictures are uploaded or stored, so a
 * profile can never show a real photo of a minor.
 */
const HALF = 4;

function hash32(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  // Final mixing, so similar names give very different ornaments.
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** 8x8 grid of booleans, symmetric left-right and top-bottom. */
export function naqshGrid(username: string): boolean[][] {
  let bits = hash32(username);
  const quarter: boolean[][] = [];
  for (let y = 0; y < HALF; y++) {
    const row: boolean[] = [];
    for (let x = 0; x < HALF; x++) {
      row.push((bits & 1) === 1);
      bits >>>= 1;
    }
    quarter.push(row);
  }
  // Never an empty or completely full tile.
  quarter[HALF - 1][HALF - 1] = true;
  quarter[0][0] = false;

  return Array.from({ length: HALF * 2 }, (_, y) =>
    Array.from({ length: HALF * 2 }, (_, x) => {
      const qy = y < HALF ? y : HALF * 2 - 1 - y;
      const qx = x < HALF ? x : HALF * 2 - 1 - x;
      return quarter[qy][qx];
    }),
  );
}

/** Which of the ornament tones this username uses (0, 1 or 2). */
export function naqshTone(username: string): 0 | 1 | 2 {
  return ((hash32(`${username}#tone`) >>> 3) % 3) as 0 | 1 | 2;
}
