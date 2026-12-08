# Fine-Tuning Conversation Estimator

Upload a dataset to count how many conversations in it are usable for supervised fine-tuning, then see a
red / yellow / green rating of whether that is enough for your target model's size.

**Live:** https://abundantfrontier.github.io/finetuningconversations/

Everything runs in the browser. Files are never uploaded.

## Features

- **Beginner help:** a "New to fine-tuning?" primer, and a "What does this mean?" explanation under every option and result.
- **7 languages:** English (default), 中文, हिन्दी, Español, Français, العربية (right-to-left) and বাংলা. All strings live in
  [`src/i18n/`](src/i18n/); `en.ts` is the source and the other files must have the same keys (the type checker enforces it).
  The translations were machine-written: have a native speaker review them.
- **Light / dark / system theme**, light by default, remembered per browser.
- **Costa Rica Big Data School demo:** one click loads 100 conversations about CRBDS 2026
  ([`public/samples/crbds-2026.jsonl`](public/samples/crbds-2026.jsonl), facts from the
  [bigdata2026](https://github.com/abundantfrontier/bigdata2026) event data) and fills in the settings of the school's
  Qwen3-0.6B CPU sprint: 0.6B parameters, LoRA, domain task, 16–384 tokens, CPU only (the Cyclone container: 3 cores, ~90 GB available RAM, 52 GB free disk), 3 hours, 2 epochs.
- **Prompts to have a generative AI write a dataset:** six copy-ready prompts (fact sheet, system prompt, JSONL
  conversations, paraphrases, boundary examples, quality check) filled in with your topic and audience.
- **Hardware and time:** choose CPU (cores, RAM) or GPU (class, count), the hours available and the epochs. The results
  show the estimated training time, whether it finishes in time, the most conversations that fit (a dashed line on the
  meter) and whether the model fits in memory. Speeds are in [`src/config/hardware.json`](src/config/hardware.json),
  with CPU calibrated to the CRBDS sprint (LoRA, Qwen3-0.6B, 8 cores: about 60 s per step of 8 conversations).
  Treat them as ±2–3× estimates.
- **Meter without data:** before you load anything, the meter shows the suggested counts for the selected model.

## What counts

Only data that is already in conversation form is counted:

| Input | Recognized as |
|---|---|
| JSONL / JSON with `messages: [{role, content}]` | Chat messages (OpenAI style) |
| `conversations: [{from, value}]` | ShareGPT |
| `instruction` (+ `input`/`context`) + `output`/`response` | Alpaca / Dolly style |
| `prompt`/`completion`, `question`/`answer`, `input`/`output`, … | Prompt / response pairs |
| CSV/TSV with prompt and response columns | One pair per row (columns can be remapped) |
| CSV/TSV with conversation id, role and content columns | One message per row, grouped |
| CSV/TSV with a JSON `messages` column | One conversation per row |

Plain text is not counted; convert it to question/answer pairs first.

A conversation is **usable** when it has a non-empty user turn followed by a non-empty assistant turn,
is not an exact duplicate (optional), and its token length is between the minimum and maximum you set.
Tokens are counted with the o200k tokenizer plus a small per-turn template overhead.

If your file is a sample, enter the full dataset's record count: the sample's usable rate is applied to it.

## The meter

Thresholds are in [`src/config/thresholds.json`](src/config/thresholds.json). They are heuristics, not results
from a study. They scale by:

- **Model size**: larger models are more sample-efficient, so they need *fewer* examples.
- **Method**: full fine-tuning needs about 5× more than LoRA/QLoRA.
- **Task**: style/format ×0.5, domain or specific task ×1, new skill or reasoning ×2.

A median conversation under 32 tokens pulls the rating down one level.

## Develop

```sh
npm install
npm run dev      # local dev server
npm test         # unit tests (vitest)
npm run build    # static build in dist/
```

Pushing to `main` deploys via `.github/workflows/deploy.yml`. In the repo's **Settings → Pages**, set
**Source** to **GitHub Actions**.
