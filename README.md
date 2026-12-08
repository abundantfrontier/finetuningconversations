# Fine-Tuning Conversation Estimator

Upload a dataset to count how many conversations in it are usable for supervised fine-tuning, then see a
red / yellow / green rating of whether that is enough for your target model's size.

**Live:** https://abundantfrontier.github.io/finetuningconversations/

Everything runs in the browser. Files are never uploaded.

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
