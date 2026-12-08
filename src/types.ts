export type Role = 'system' | 'user' | 'assistant' | 'tool' | 'unknown';
export interface Turn { role: Role; content: string }
export interface Conversation { turns: Turn[] }

export type FormatId =
  | 'openai-messages'
  | 'sharegpt'
  | 'alpaca'
  | 'prompt-response'
  | 'csv-paired'
  | 'csv-long'
  | 'csv-messages-column';

export type ColumnMapping =
  | { kind: 'paired'; prompt: string; response: string; context?: string; system?: string }
  | { kind: 'long'; id: string; role: string; content: string };

/** A translatable message: an i18n key plus its placeholder values. */
export interface Msg { key: string; params?: Record<string, string | number> }

export type FileKind = 'jsonl' | 'json' | 'csv' | 'tsv' | 'text';

export interface ParseResult {
  /** True when at least one record was recognized as a conversation. */
  ok: boolean;
  fileKind: FileKind;
  format?: FormatId;
  /** Source records: JSONL lines, JSON array items or CSV rows. */
  records: number;
  /** One entry per conversation found; null = a record that could not be read as a conversation. */
  conversations: (Conversation | null)[];
  columns?: string[];
  mapping?: ColumnMapping;
  /** Explanation shown when the file is not in conversation form. */
  message?: Msg[];
  parseErrors: number;
}

export type Structural = 'ok' | 'unrecognized' | 'empty' | 'no_pair';

export interface Item {
  tokens: number;
  turns: number;
  status: Structural;
  duplicate: boolean;
  unknownRoles: boolean;
}
