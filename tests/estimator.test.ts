import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { analyze } from '../src/analyze';
import { detectKind, fromObject, parseFile } from '../src/parse';
import { parseParams, rate } from '../src/rating';
import { project, summarize } from '../src/summarize';

const settings = { minTokens: 0, maxTokens: 100000, dedupe: true };
const run = (name: string, text: string, s = settings) => summarize(analyze(parseFile(name, text).conversations), s);

describe('format detection', () => {
  it('reads OpenAI messages, ShareGPT, Alpaca and prompt/response records', () => {
    expect(fromObject({ messages: [{ role: 'user', content: 'a' }, { role: 'assistant', content: 'b' }] })?.format).toBe('openai-messages');
    expect(fromObject({ conversations: [{ from: 'human', value: 'a' }, { from: 'gpt', value: 'b' }] })?.format).toBe('sharegpt');
    expect(fromObject({ instruction: 'a', input: 'x', output: 'b' })?.format).toBe('alpaca');
    expect(fromObject({ prompt: 'a', completion: 'b' })?.format).toBe('prompt-response');
    expect(fromObject({ title: 'not a conversation' })).toBeNull();
  });

  it('reads content given as an array of text parts', () => {
    const c = fromObject({ messages: [{ role: 'user', content: [{ type: 'text', text: 'hello' }] }] });
    expect(c?.conv.turns[0].content).toBe('hello');
  });

  it('sniffs the file kind when the extension is unknown', () => {
    expect(detectKind('data.txt', '{"a":1}\n{"a":2}')).toBe('jsonl');
    expect(detectKind('data.txt', '[{"a":1}]')).toBe('json');
    expect(detectKind('data.txt', 'just some prose')).toBe('text');
  });
});

describe('counting', () => {
  it('counts JSONL conversations and drops duplicates and replies without an answer', () => {
    const lines = [
      { messages: [{ role: 'user', content: 'Q1' }, { role: 'assistant', content: 'A1' }] },
      { messages: [{ role: 'user', content: 'Q1' }, { role: 'assistant', content: 'A1' }] },
      { messages: [{ role: 'user', content: 'Q2' }] },
      { messages: [{ role: 'assistant', content: 'A3' }, { role: 'user', content: 'Q3' }] },
      { messages: [] },
      { unrelated: true },
    ].map((o) => JSON.stringify(o)).join('\n') + '\nnot json';
    const s = run('x.jsonl', lines);
    expect(s.usable).toBe(1);
    expect(s.dropped).toMatchObject({ duplicate: 1, no_pair: 2, empty: 1, unrecognized: 2 });
  });

  it('keeps duplicates when dedupe is off and applies length limits', () => {
    const text = [1, 2].map(() => JSON.stringify({ prompt: 'p'.repeat(40), completion: 'c'.repeat(40) })).join('\n');
    expect(run('x.jsonl', text, { ...settings, dedupe: false }).usable).toBe(2);
    expect(run('x.jsonl', text, { ...settings, dedupe: false, maxTokens: 10 }).dropped.too_long).toBe(2);
    expect(run('x.jsonl', text, { ...settings, dedupe: false, minTokens: 1000 }).dropped.too_short).toBe(2);
  });

  it('maps CSV columns automatically, both paired and long layouts', () => {
    expect(run('x.csv', 'question,answer\nWhat?,That.\nWhy?,Because.\n').usable).toBe(2);
    const long = 'conversation_id,role,content\n1,user,hi there\n1,assistant,hello\n2,user,bye\n2,assistant,see you\n2,user,ok\n';
    const p = parseFile('x.csv', long);
    expect(p.format).toBe('csv-long');
    expect(p.conversations).toHaveLength(2);
    expect(p.records).toBe(5);
  });

  it('asks for a mapping when CSV columns are unknown, and honours one', () => {
    const csv = 'foo,bar\nWhat?,That.\n';
    expect(parseFile('x.csv', csv).ok).toBe(false);
    const p = parseFile('x.csv', csv, { kind: 'paired', prompt: 'foo', response: 'bar' });
    expect(p.ok).toBe(true);
  });

  it('refuses plain text, since only conversation-form data counts', () => {
    const p = parseFile('notes.txt', 'Some prose about the product.');
    expect(p.ok).toBe(false);
    expect(p.message?.[0].key).toBe('msg.plainText');
  });

  it('reads the bundled samples', () => {
    for (const f of ['chat.jsonl', 'qa.csv', 'sharegpt.json']) {
      const s = run(f, readFileSync(`public/samples/${f}`, 'utf8'));
      expect(s.usable, f).toBeGreaterThan(10);
    }
  });

  it('counts all 100 demo conversations within the Qwen3-0.6B sprint limit of 384 tokens', () => {
    const s = run('crbds-2026.jsonl', readFileSync('public/samples/crbds-2026.jsonl', 'utf8'), { minTokens: 16, maxTokens: 384, dedupe: true });
    expect(s.found).toBe(100);
    expect(s.usable).toBe(100);
  });

  it('projects a sample onto the full dataset', () => {
    expect(project(80, 100, 10000)).toBe(8000);
    expect(project(80, 100, 0)).toBe(80);
  });
});

describe('rating', () => {
  it('lowers thresholds as models get larger', () => {
    const small = rate(1000, 1, 'lora', 'domain', 200);
    const large = rate(1000, 70, 'lora', 'domain', 200);
    expect(small.green).toBeGreaterThan(large.green);
    expect(small.level).toBe('yellow');
    expect(large.level).toBe('green');
  });

  it('raises thresholds for full fine-tuning and harder tasks', () => {
    expect(rate(1000, 7, 'full', 'domain', 200).level).toBe('red');
    expect(rate(3000, 7, 'full', 'domain', 200).level).toBe('yellow');
    expect(rate(1000, 7, 'lora', 'skill', 200).level).toBe('yellow');
    expect(rate(1000, 7, 'lora', 'style', 200).level).toBe('green');
    expect(rate(100, 7, 'lora', 'domain', 200).level).toBe('red');
  });

  it('drops one level when conversations are very short', () => {
    const r = rate(5000, 7, 'lora', 'domain', 10);
    expect(r.level).toBe('yellow');
    expect(r.downgraded).toBeTruthy();
  });

  it('parses parameter counts', () => {
    expect(parseParams('7', 'B')).toBe(7);
    expect(parseParams('350M', 'B')).toBeCloseTo(0.35);
    expect(parseParams('1,500', 'M')).toBeCloseTo(1.5);
    expect(parseParams('7e9', 'B')).toBe(7);
    expect(parseParams('abc', 'B')).toBeNull();
  });
});
