import Papa from 'papaparse';
import type { ColumnMapping, Conversation, FileKind, FormatId, ParseResult, Role, Turn } from './types';

export const FORMAT_LABELS: Record<FormatId, string> = {
  'openai-messages': 'Chat messages (role / content)',
  sharegpt: 'ShareGPT (from / value)',
  alpaca: 'Instruction / input / output (Alpaca-style)',
  'prompt-response': 'Prompt / response pairs',
  'csv-paired': 'Table with prompt and response columns',
  'csv-long': 'Table with one message per row',
  'csv-messages-column': 'Table with a JSON messages column',
};

const ROLE_MAP: Record<string, Role> = {
  system: 'system',
  user: 'user', human: 'user', customer: 'user', prompter: 'user', question: 'user', client: 'user',
  assistant: 'assistant', gpt: 'assistant', bot: 'assistant', model: 'assistant', ai: 'assistant',
  chatgpt: 'assistant', agent: 'assistant', answer: 'assistant',
  tool: 'tool', function: 'tool', ipython: 'tool', observation: 'tool',
};

export function normRole(r: unknown): Role {
  return ROLE_MAP[String(r ?? '').trim().toLowerCase()] ?? 'unknown';
}

/** Text of a message content field: a string, or an array of parts ({type:'text', text}). */
export function textOf(c: unknown): string {
  if (c == null) return '';
  if (typeof c === 'string') return c;
  if (typeof c === 'number' || typeof c === 'boolean') return String(c);
  if (Array.isArray(c)) return c.map(textOf).filter(Boolean).join('\n');
  if (typeof c === 'object') {
    const o = c as Record<string, unknown>;
    if (typeof o.text === 'string') return o.text;
    if (typeof o.content === 'string') return o.content;
  }
  return '';
}

function toTurn(m: unknown): Turn | null {
  if (!m || typeof m !== 'object') return null;
  const o = m as Record<string, unknown>;
  const role = normRole(o.role ?? o.from ?? o.speaker ?? o.author ?? o.sender);
  let content = textOf(o.content ?? o.value ?? o.text ?? o.message);
  if (!content && o.tool_calls) content = JSON.stringify(o.tool_calls);
  if (!content && o.function_call) content = JSON.stringify(o.function_call);
  return { role, content };
}

const MESSAGE_KEYS = ['messages', 'conversations', 'conversation', 'dialog', 'dialogue', 'turns', 'chat'];
const FLAT_PAIRS: [string, string][] = [
  ['prompt', 'completion'], ['prompt', 'response'], ['prompt', 'chosen'], ['prompt', 'answer'],
  ['question', 'answer'], ['question', 'response'], ['query', 'response'], ['query', 'answer'],
  ['input', 'output'], ['input', 'target'], ['user', 'assistant'], ['human', 'assistant'], ['human', 'gpt'],
];

function messagesToConv(msgs: unknown[], system?: unknown): { conv: Conversation; format: FormatId } {
  const turns = msgs.map(toTurn).filter((t): t is Turn => t !== null);
  if (typeof system === 'string' && system.trim() && !turns.some((t) => t.role === 'system')) {
    turns.unshift({ role: 'system', content: system });
  }
  const first = msgs.find((m) => m && typeof m === 'object') as Record<string, unknown> | undefined;
  const format: FormatId = first && 'from' in first && !('role' in first) ? 'sharegpt' : 'openai-messages';
  return { conv: { turns }, format };
}

/** Read one JSON record as a conversation, or null if it does not look like one. */
export function fromObject(o: unknown): { conv: Conversation; format: FormatId } | null {
  if (Array.isArray(o)) {
    // A bare array of messages.
    return o.length && o.every((m) => m && typeof m === 'object') ? messagesToConv(o) : null;
  }
  if (!o || typeof o !== 'object') return null;
  const r = o as Record<string, unknown>;
  const sys = r.system ?? r.system_prompt;

  for (const k of MESSAGE_KEYS) {
    if (Array.isArray(r[k])) return messagesToConv(r[k] as unknown[], sys);
  }
  // DPO-style: chosen is itself a message list.
  if (Array.isArray(r.chosen)) {
    const prompt = Array.isArray(r.prompt) ? (r.prompt as unknown[]) : r.prompt != null ? [{ role: 'user', content: r.prompt }] : [];
    const chosen = r.chosen as unknown[];
    const hasUser = chosen.some((m) => normRole((m as Record<string, unknown>)?.role) === 'user');
    return messagesToConv(hasUser ? chosen : [...prompt, ...chosen], sys);
  }

  const instr = r.instruction;
  const out = r.output ?? r.response;
  if (typeof instr === 'string' && out != null) {
    const extra = textOf(r.input ?? r.context);
    const turns: Turn[] = [];
    if (typeof sys === 'string' && sys.trim()) turns.push({ role: 'system', content: sys });
    turns.push({ role: 'user', content: extra ? `${instr}\n\n${extra}` : instr });
    turns.push({ role: 'assistant', content: textOf(out) });
    return { conv: { turns }, format: 'alpaca' };
  }

  for (const [p, a] of FLAT_PAIRS) {
    if (r[p] != null && r[a] != null) {
      const turns: Turn[] = [];
      if (typeof sys === 'string' && sys.trim()) turns.push({ role: 'system', content: sys });
      turns.push({ role: 'user', content: textOf(r[p]) }, { role: 'assistant', content: textOf(r[a]) });
      return { conv: { turns }, format: 'prompt-response' };
    }
  }
  return null;
}

export function detectKind(name: string, text: string): FileKind {
  const ext = name.toLowerCase().split('.').pop() ?? '';
  if (ext === 'jsonl' || ext === 'ndjson') return 'jsonl';
  if (ext === 'json') return 'json';
  if (ext === 'csv') return 'csv';
  if (ext === 'tsv') return 'tsv';
  const head = text.trimStart();
  if (head.startsWith('[')) return 'json';
  if (head.startsWith('{')) {
    const firstLine = head.split('\n', 1)[0].trim();
    try { JSON.parse(firstLine); return 'jsonl'; } catch { return 'json'; }
  }
  return 'text';
}

function majority<T>(xs: T[]): T | undefined {
  const counts = new Map<T, number>();
  for (const x of xs) counts.set(x, (counts.get(x) ?? 0) + 1);
  let best: T | undefined;
  let n = 0;
  for (const [k, v] of counts) if (v > n) { best = k; n = v; }
  return best;
}

function fromRecords(records: unknown[], fileKind: FileKind, parseErrors: number): ParseResult {
  const formats: FormatId[] = [];
  const conversations = records.map((rec) => {
    const res = fromObject(rec);
    if (!res) return null;
    formats.push(res.format);
    return res.conv;
  });
  const ok = formats.length > 0;
  let message: string | undefined;
  if (!ok) {
    const first = records.find((r) => r && typeof r === 'object');
    const keys = first && !Array.isArray(first) ? Object.keys(first as object).slice(0, 12).join(', ') : '';
    message = records.length
      ? `None of the ${records.length.toLocaleString()} records look like conversations.` +
        (keys ? ` Fields found: ${keys}.` : '') +
        ' Expected fields such as messages, conversations, instruction/output or prompt/response.'
      : 'No records were found in this file.';
  }
  return { ok, fileKind, format: majority(formats), records: records.length, conversations, message, parseErrors };
}

export function parseJsonl(text: string): ParseResult {
  const records: unknown[] = [];
  let errors = 0;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    try { records.push(JSON.parse(line)); } catch { records.push(undefined); errors++; }
  }
  return fromRecords(records, 'jsonl', errors);
}

export function parseJson(text: string): ParseResult {
  let data: unknown;
  try { data = JSON.parse(text); } catch { return parseJsonl(text); }
  let records: unknown[];
  if (Array.isArray(data)) {
    // A single conversation given as a bare message list.
    const isOneConv = data.length > 0 && data.every((m) => m && typeof m === 'object' && 'role' in (m as object) && 'content' in (m as object));
    records = isOneConv ? [data] : data;
  } else if (data && typeof data === 'object') {
    const o = data as Record<string, unknown>;
    const key = ['data', 'train', 'rows', 'examples', 'records', 'items'].find((k) => Array.isArray(o[k]));
    records = key ? (o[key] as unknown[]) : [data];
  } else {
    records = [];
  }
  return fromRecords(records, 'json', 0);
}

const norm = (s: string) => s.trim().toLowerCase().replace(/[\s-]+/g, '_');
const findCol = (cols: string[], names: string[]) => {
  for (const n of names) {
    const hit = cols.find((c) => norm(c) === n);
    if (hit) return hit;
  }
  return undefined;
};

/** Guess a column mapping from header names. */
export function guessMapping(columns: string[]): ColumnMapping | undefined {
  const id = findCol(columns, ['conversation_id', 'conv_id', 'conversationid', 'dialog_id', 'dialogue_id', 'thread_id', 'session_id', 'chat_id']);
  const role = findCol(columns, ['role', 'speaker', 'from', 'author', 'sender']);
  const content = findCol(columns, ['content', 'text', 'message', 'value', 'utterance', 'body']);
  if (id && role && content) return { kind: 'long', id, role, content };

  const prompt = findCol(columns, ['prompt', 'question', 'instruction', 'query', 'input', 'user', 'human', 'request', 'q']);
  const response = findCol(columns, ['response', 'answer', 'output', 'completion', 'assistant', 'reply', 'chosen', 'target', 'a']);
  if (prompt && response && prompt !== response) {
    const context = norm(prompt) === 'instruction' ? findCol(columns, ['input', 'context']) : undefined;
    const system = findCol(columns, ['system', 'system_prompt']);
    return { kind: 'paired', prompt, response, context: context !== response ? context : undefined, system };
  }
  return undefined;
}

export function parseTable(text: string, fileKind: 'csv' | 'tsv', mapping?: ColumnMapping): ParseResult {
  const res = Papa.parse<Record<string, string>>(text, {
    header: true,
    skipEmptyLines: 'greedy',
    delimiter: fileKind === 'tsv' ? '\t' : '',
  });
  const rows = res.data;
  const columns = (res.meta.fields ?? []).filter((c) => c !== '');
  const parseErrors = res.errors.length;
  const base = { fileKind, records: rows.length, columns, parseErrors } as const;

  // A column holding a JSON message list per row.
  const msgCol = !mapping ? findCol(columns, ['messages', 'conversations', 'conversation']) : undefined;
  if (msgCol) {
    const sample = rows.find((r) => r[msgCol]?.trim());
    let looksJson = false;
    try { looksJson = Array.isArray(JSON.parse(sample?.[msgCol] ?? '')); } catch { /* not JSON */ }
    if (looksJson) {
      const conversations = rows.map((r) => {
        try { return fromObject({ messages: JSON.parse(r[msgCol]) })?.conv ?? null; } catch { return null; }
      });
      return { ...base, ok: conversations.some(Boolean), format: 'csv-messages-column', conversations };
    }
  }

  const m = mapping ?? guessMapping(columns);
  if (!m) {
    return {
      ...base, ok: false, conversations: rows.map(() => null),
      message: `Couldn't tell which columns hold the prompt and the response (columns: ${columns.slice(0, 12).join(', ')}). Map them below.`,
    };
  }

  if (m.kind === 'paired') {
    const conversations = rows.map((r): Conversation => {
      const turns: Turn[] = [];
      if (m.system && r[m.system]?.trim()) turns.push({ role: 'system', content: r[m.system] });
      const ctx = m.context ? r[m.context]?.trim() : '';
      turns.push({ role: 'user', content: ctx ? `${r[m.prompt] ?? ''}\n\n${ctx}` : (r[m.prompt] ?? '') });
      turns.push({ role: 'assistant', content: r[m.response] ?? '' });
      return { turns };
    });
    return { ...base, ok: true, format: 'csv-paired', conversations, mapping: m };
  }

  // Long format: group rows by conversation id, keeping first-seen order.
  const groups = new Map<string, Turn[]>();
  for (const r of rows) {
    const id = r[m.id] ?? '';
    let g = groups.get(id);
    if (!g) groups.set(id, (g = []));
    g.push({ role: normRole(r[m.role]), content: r[m.content] ?? '' });
  }
  const conversations = [...groups.values()].map((turns) => ({ turns }));
  return { ...base, ok: conversations.length > 0, format: 'csv-long', conversations, mapping: m };
}

export function parseFile(name: string, text: string, mapping?: ColumnMapping): ParseResult {
  const kind = detectKind(name, text);
  switch (kind) {
    case 'jsonl': return parseJsonl(text);
    case 'json': return parseJson(text);
    case 'csv':
    case 'tsv': return parseTable(text, kind, mapping);
    default:
      return {
        ok: false, fileKind: 'text', records: 0, conversations: [], parseErrors: 0,
        message:
          'This looks like plain text, not conversations. This tool only counts data that is already in conversation form: ' +
          'JSONL/JSON chat records, or a CSV/TSV with prompt and response columns. Convert the text into question/answer pairs first.',
      };
  }
}
