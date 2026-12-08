/// <reference lib="webworker" />
import { analyze, approxTokens } from './analyze';
import { parseFile } from './parse';
import type { ColumnMapping, Conversation, Item, ParseResult } from './types';

export interface AnalyzeRequest { file: File; mapping?: ColumnMapping }
export type WorkerMessage =
  | { type: 'progress'; stage: string; done?: number; total?: number }
  | {
      type: 'result';
      parse: Omit<ParseResult, 'conversations'>;
      preview: Conversation[];
      items: Item[];
      tokenizer: 'o200k' | 'approx';
    }
  | { type: 'error'; message: string };

const post = (m: WorkerMessage) => (self as unknown as Worker).postMessage(m);

let counter: ((s: string) => number) | null = null;
async function getCounter(): Promise<{ fn: (s: string) => number; name: 'o200k' | 'approx' }> {
  if (counter) return { fn: counter, name: 'o200k' };
  try {
    const mod = await import('gpt-tokenizer');
    counter = (s: string) => (s ? mod.countTokens(s) : 0);
    return { fn: counter, name: 'o200k' };
  } catch {
    return { fn: approxTokens, name: 'approx' };
  }
}

self.onmessage = async (e: MessageEvent<AnalyzeRequest>) => {
  try {
    const { file, mapping } = e.data;
    post({ type: 'progress', stage: 'Reading file' });
    const text = await file.text();
    post({ type: 'progress', stage: 'Parsing records' });
    const parsed = parseFile(file.name, text, mapping);
    post({ type: 'progress', stage: 'Loading tokenizer' });
    const { fn, name } = await getCounter();
    const items = analyze(parsed.conversations, fn, (done, total) =>
      post({ type: 'progress', stage: 'Counting tokens', done, total }),
    );
    const { conversations, ...rest } = parsed;
    const preview = conversations.filter((c): c is Conversation => c !== null).slice(0, 5).map((c) => ({
      turns: c.turns.slice(0, 6).map((t) => ({ role: t.role, content: t.content.length > 400 ? `${t.content.slice(0, 400)}…` : t.content })),
    }));
    post({ type: 'result', parse: rest, preview, items, tokenizer: name });
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? err.message : String(err) });
  }
};
