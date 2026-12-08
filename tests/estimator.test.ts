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

import { capacity, diskFit, memoryFit, trainSeconds, type Hardware } from '../src/compute';

describe('hardware and time', () => {
  const cpu8: Hardware = { kind: 'cpu', cores: 8, ramGB: 16, gpu: 't4', gpus: 1 };
  const a100: Hardware = { kind: 'gpu', cores: 8, ramGB: 16, gpu: 'a100', gpus: 1 };

  it('matches the sprint guide: one step of 8 conversations (~2,000 tokens) on 8 cores takes about a minute', () => {
    const s = trainSeconds(2000, 1, 0.6, 'lora', cpu8);
    expect(s).toBeGreaterThan(40);
    expect(s).toBeLessThan(90);
  });

  it('fits a 250-conversation, 2-epoch Qwen3-0.6B run into 1.5 hours on 8 cores', () => {
    expect(capacity(1.5, 250, 2, 0.6, 'lora', cpu8)).toBeGreaterThanOrEqual(250);
  });

  it('is much faster on a GPU and slower for full fine-tuning', () => {
    expect(capacity(1, 250, 2, 7, 'lora', a100)).toBeGreaterThan(100 * capacity(1, 250, 2, 7, 'lora', cpu8));
    expect(trainSeconds(1e6, 1, 7, 'full', a100)).toBeGreaterThan(trainSeconds(1e6, 1, 7, 'lora', a100));
  });

  it('fits the CRBDS container: Qwen3-0.6B LoRA on 3 cores, 90 GB RAM, 52 GB disk, 100 conversations in 3 hours', () => {
    const crbds: Hardware = { kind: 'cpu', cores: 3, ramGB: 90, gpu: 't4', gpus: 1 };
    expect(capacity(3, 101, 2, 0.6, 'lora', crbds)).toBeGreaterThan(100);
    expect(memoryFit(0.6, 'lora', crbds).status).toBe('fits');
    expect(diskFit(0.6, 'lora', 52).fits).toBe(true);
    expect(diskFit(70, 'full', 52).fits).toBe(false);
  });

  it('checks memory, suggesting QLoRA when only 4-bit fits', () => {
    expect(memoryFit(0.6, 'lora', cpu8).status).toBe('fits');
    expect(memoryFit(13, 'lora', { ...a100, gpu: 't4' }).status).toBe('qlora');
    expect(memoryFit(70, 'full', a100).status).toBe('no');
  });
});
