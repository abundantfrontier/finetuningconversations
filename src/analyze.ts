import type { Conversation, Item } from './types';

/** Rough chat-template cost: role markers per turn, plus start/end tokens. */
export const TOKENS_PER_TURN = 4;
export const TOKENS_PER_CONVERSATION = 3;

/** Fallback when no tokenizer is loaded: about 4 characters per token in English. */
export const approxTokens = (s: string) => Math.ceil(s.length / 4);

/** cyrb53: fast 53-bit string hash, good enough to spot exact duplicates. */
export function hash53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}

const normText = (s: string) => s.trim().replace(/\s+/g, ' ').toLowerCase();

/** True when some non-empty user turn is followed later by a non-empty assistant turn. */
export function hasPair(c: Conversation): boolean {
  let sawUser = false;
  for (const t of c.turns) {
    if (!t.content.trim()) continue;
    if (t.role === 'user') sawUser = true;
    else if (t.role === 'assistant' && sawUser) return true;
  }
  return false;
}

/**
 * Per-conversation facts that do not depend on the user's filter settings,
 * so the expensive part (tokenizing) runs once per file.
 */
export function analyze(
  convs: (Conversation | null)[],
  countTokens: (s: string) => number = approxTokens,
  onProgress?: (done: number, total: number) => void,
): Item[] {
  const seen = new Set<number>();
  const items: Item[] = new Array(convs.length);
  for (let i = 0; i < convs.length; i++) {
    const c = convs[i];
    if (!c) {
      items[i] = { tokens: 0, turns: 0, status: 'unrecognized', duplicate: false, unknownRoles: false };
    } else {
      const nonEmpty = c.turns.filter((t) => t.content.trim());
      let tokens = TOKENS_PER_CONVERSATION;
      for (const t of c.turns) tokens += countTokens(t.content) + TOKENS_PER_TURN;
      const status = nonEmpty.length === 0 ? 'empty' : hasPair(c) ? 'ok' : 'no_pair';
      let duplicate = false;
      if (status === 'ok') {
        const h = hash53(nonEmpty.map((t) => `${t.role}\u0001${normText(t.content)}`).join('\u0002'));
        duplicate = seen.has(h);
        seen.add(h);
      }
      items[i] = {
        tokens,
        turns: c.turns.length,
        status,
        duplicate,
        unknownRoles: c.turns.some((t) => t.role === 'unknown'),
      };
    }
    if (onProgress && (i + 1) % 500 === 0) onProgress(i + 1, convs.length);
  }
  onProgress?.(convs.length, convs.length);
  return items;
}
