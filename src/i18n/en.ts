// English is the source language. Every other language file translates these keys.
// {name} placeholders are filled in at runtime. Keys ending in "Html" may contain simple HTML tags.
const en = {
  // Top bar & masthead
  'nav.github': 'View on GitHub',
  'nav.language': 'Language',
  'title.line1': 'Fine-Tuning',
  'title.line2': 'Conversation Estimator',
  'tagline': 'Know your data before you train',
  'lede': "Upload a dataset to count the conversations you can use for fine-tuning, then see whether that is enough for your model's size.",
  'privacy': '🔒 Your file is read in this browser tab and is never uploaded anywhere.',
  'help.toggle': 'What does this mean?',

  // Beginner intro
  'intro.summary': 'New to fine-tuning? Start here',
  'intro.bodyHtml':
    '<p><strong>Fine-tuning</strong> means taking an existing AI model and training it a little more on your own examples, so it learns your style, your subject or your task.</p>' +
    '<p>For chat models, each example is a <strong>conversation</strong>: a message from a person (the <em>user</em>) and the reply you want the model to learn to give (the <em>assistant</em>). Some conversations have several back-and-forth turns.</p>' +
    '<p>A <strong>token</strong> is a small piece of text, roughly three quarters of an English word. Models read text as tokens and have limits measured in tokens, so lengths on this page are in tokens.</p>' +
    "<p>A model's <strong>parameters</strong> are the numbers it learned during its original training. Their count (for example 7 billion, written 7B) is a rough measure of the model's size. It is usually part of the model's name, such as “Llama-3.1-8B”.</p>" +
    '<p><strong>How to use this page:</strong> 1) load your data, 2) adjust the filters if needed, 3) enter the model you plan to fine-tune. The meter shows whether you have enough examples.</p>',

  // Step 1: dataset
  'step.dataset': 'Dataset',
  'drop.promptHtml': '<strong>Drop a file here</strong> or <span class="link">choose one</span>',
  'drop.formats': 'JSONL, JSON, CSV or TSV · chat messages, ShareGPT, instruction/output, or prompt/response columns',
  'samples.label': 'Or try a sample:',
  'samples.chat': 'Chat JSONL',
  'samples.qa': 'Q&A CSV',
  'samples.sharegpt': 'ShareGPT JSON',
  'samples.text': 'Plain text',
  'help.dataset':
    'Your file must already contain conversations. Common layouts: a JSONL file where each line is one conversation with a list of messages; a JSON file with a list of conversations; or a spreadsheet saved as CSV or TSV with one column for the question (prompt) and one for the answer (response). If you only have documents or notes, turn them into question-and-answer pairs first. Not sure? Try a sample file to see what works.',

  // Loading status
  'status.reading': 'Reading {name}…',
  'status.progress': '{stage}: {done} of {total}',
  'status.error': 'Could not read this file: {message}',
  'stage.read': 'Reading file',
  'stage.parse': 'Parsing records',
  'stage.tokenizer': 'Loading tokenizer',
  'stage.tokens': 'Counting tokens',

  // Detection
  'detect.records': '{n} records',
  'detect.parseErrors': '{n} lines could not be parsed',
  'format.openai-messages': 'Chat messages (role / content)',
  'format.sharegpt': 'ShareGPT (from / value)',
  'format.alpaca': 'Instruction / input / output (Alpaca-style)',
  'format.prompt-response': 'Prompt / response pairs',
  'format.csv-paired': 'Table with prompt and response columns',
  'format.csv-long': 'Table with one message per row',
  'format.csv-messages-column': 'Table with a JSON messages column',
  'msg.notConversations': 'None of the {n} records look like conversations.',
  'msg.fieldsFound': 'Fields found: {keys}.',
  'msg.expected': 'Expected fields such as messages, conversations, instruction/output or prompt/response.',
  'msg.noRecords': 'No records were found in this file.',
  'msg.mapColumns': "Couldn't tell which columns hold the prompt and the response (columns: {columns}). Map them below.",
  'msg.plainText':
    'This looks like plain text, not conversations. This tool only counts data that is already in conversation form: JSONL/JSON chat records, or a CSV/TSV with prompt and response columns. Convert the text into question/answer pairs first.',
  'preview.summary': 'Preview the first conversations',
  'preview.empty': '(empty)',

  // Column mapping
  'map.summary': 'Column mapping',
  'map.layout': 'Layout',
  'map.paired': 'One prompt/response pair per row',
  'map.long': 'One message per row',
  'map.prompt': 'Prompt column',
  'map.response': 'Response column',
  'map.context': 'Extra input column',
  'map.system': 'System prompt column',
  'map.id': 'Conversation ID column',
  'map.role': 'Role column',
  'map.content': 'Message column',
  'map.none': '(none)',
  'map.apply': 'Apply mapping',
  'help.mapping':
    "Tell the page which column holds the person's message (the prompt) and which holds the answer (the response). An extra input column is added to the prompt, and a system prompt column holds standing instructions such as “You are a helpful assistant”. Choose “One message per row” if each row is a single message with a conversation ID and a role such as user or assistant.",

  // Step 2: filters
  'step.filters': 'Filters',
  'filters.intro': 'Filters remove examples that would not help training. The defaults work well for most people.',
  'minTokens.label': 'Minimum length (tokens)',
  'help.minTokens':
    'Conversations shorter than this are not counted. Very short exchanges, like “hi” and “hello”, teach the model almost nothing. 16 tokens is about one short sentence.',
  'maxTokens.label': 'Maximum length (tokens)',
  'maxTokens.hint': 'Usually your training context length.',
  'help.maxTokens':
    "Conversations longer than this are not counted, because during training the model cannot read past its limit (its “context length”), so the end would be cut off. Check your model's or training tool's settings; 2,048, 4,096 and 8,192 are common. If unsure, keep 8,192.",
  'dedupe.label': 'Remove exact duplicates',
  'help.dedupe':
    'Skips conversations that are exactly the same as an earlier one. Repeated examples make the model memorize them instead of learning in general, and they make a dataset look bigger than it is. Keep this on.',
  'sample.summary': 'This file is a sample of a larger dataset',
  'fullRecords.label': 'Records in the full dataset (lines or rows)',
  'fullRecords.placeholder': 'e.g. 250000',
  'fullRecords.hint': 'The usable rate in this sample is applied to the full count.',
  'help.fullRecords':
    'If you uploaded only part of your data (for example the first 1,000 lines of a large file), enter how many lines or rows the whole dataset has. The page measures what share of the sample is usable and assumes the same share for the whole dataset. A bigger, more random sample gives a better estimate.',

  // Step 3: model
  'step.model': 'Target model',
  'params.label': 'Parameters',
  'unit.billion': 'billion',
  'unit.million': 'million',
  'unit.aria': 'Unit',
  'params.error': 'Enter a number such as 7, 1.5 or 350M.',
  'presets.aria': 'Common model sizes',
  'help.params':
    'The size of the model you plan to fine-tune. It is usually in the name: “Llama-3.1-8B” has 8 billion parameters and “Qwen2.5-0.5B” has 0.5 billion (500 million). Bigger models already know more, so they usually need fewer examples to learn something new.',
  'method.label': 'Fine-tuning method',
  'method.lora': 'LoRA / QLoRA (adapters)',
  'method.full': 'Full fine-tune',
  'help.method':
    'LoRA and QLoRA train a small add-on (an “adapter”) while the original model stays unchanged. They are cheaper, often fit on a single graphics card, and are what most people use. Full fine-tuning changes every parameter of the model; it needs much more computing power and about 5 times as many examples to avoid damaging what the model already knows. If unsure, choose LoRA.',
  'task.label': "What you're teaching",
  'task.style': 'Tone, style or output format',
  'task.domain': 'Domain knowledge or a specific task',
  'task.skill': 'A new skill or complex reasoning',
  'help.taskHtml':
    '<strong>Tone, style or output format:</strong> making answers sound a certain way or follow a fixed layout. Easiest; needs the fewest examples.<br>' +
    '<strong>Domain knowledge or a specific task:</strong> answering questions about your subject, or doing one job well, such as customer support replies.<br>' +
    "<strong>A new skill or complex reasoning:</strong> something the model can't do yet, such as multi-step problem solving. Needs the most examples.",

  // Step 4: results
  'step.results': 'Results',
  'results.empty': 'Load a dataset to see results.',
  'results.nothing': 'No conversations to count in this file. See the note under Dataset.',
  'hero.usable': 'Usable conversations',
  'hero.projected': 'Projected usable conversations (full dataset)',
  'hero.sub': 'of {found} conversations found in {records} records',
  'hero.subSample': '{usable} usable of {records} records in this sample ({pct}), applied to {full} records',
  'level.red': 'Too few',
  'level.yellow': 'Workable',
  'level.green': 'Enough',
  'method.loraShort': 'LoRA',
  'method.fullShort': 'full fine-tuning',
  'explain.red': 'Too few for {method} on a {size} model. Aim for at least {red}, and {green}+ for solid results.',
  'explain.yellow': 'Workable for {method} on a {size} model. {green}+ is recommended for solid results.',
  'explain.green': 'Enough for {method} on a {size} model (green from {green}). Spend further effort on quality and variety.',
  'rating.downgraded':
    'Rated one level lower because the median conversation is only {median} tokens (under {min}); very short examples teach the model little.',
  'meter.needParams': "Enter the model's parameter count to see the rating.",
  'meter.zoneRed': 'Too few: under {n}',
  'meter.zoneYellow': 'Workable: {a} to {b}',
  'meter.zoneGreen': 'Enough: {n} or more',
  'meter.aria': '{count} conversations: {label}. Red under {red}, green from {green}.',
  'meter.note':
    'ℹ️ Larger models learn from fewer examples, so the thresholds go down as parameter count goes up. They are starting points, not guarantees: 1,000 clean, varied conversations beat 10,000 noisy ones.',
  'help.meterHtml':
    '<strong>Red, too few:</strong> the model will probably not learn the pattern reliably, or will just memorize your examples. Collect more before training.<br>' +
    '<strong>Yellow, workable:</strong> enough to try and see results, but quality may be uneven.<br>' +
    '<strong>Green, enough:</strong> a solid amount. Improving the quality and variety of your examples now matters more than adding more.<br>' +
    'The marker shows your count. The scale grows by multiples (10, 100, 1,000…) so that small and large numbers both fit.',
  'kpi.totalTokens': 'Total tokens',
  'kpi.median': 'Median length',
  'kpi.p95': '95th percentile',
  'kpi.turns': 'Avg turns',
  'kpi.tok': '{n} tok',
  'help.kpiHtml':
    '<strong>Total tokens:</strong> the size of all usable conversations together; training time and cost grow with it.<br>' +
    '<strong>Median length:</strong> half of the conversations are shorter than this and half are longer.<br>' +
    '<strong>95th percentile:</strong> only 1 in 20 conversations is longer than this. Useful when choosing the maximum length.<br>' +
    '<strong>Avg turns:</strong> messages per conversation on average; 2 means one question and one answer.',
  'hist.title': 'Conversation length',
  'hist.axis': 'tokens per conversation',
  'hist.aria': 'Histogram of conversation lengths in tokens',
  'hist.table': 'Show as table',
  'hist.colTokens': 'Tokens',
  'hist.colConvs': 'Conversations',
  'hist.none': 'No usable conversations.',
  'hist.tip': '{range} tokens: {n} conversations',
  'help.hist':
    'Each bar shows how many conversations fall in a length range. A tall bar at the far left means many very short examples; a tall bar at the far right means many long ones that may need a larger maximum length.',
  'drops.title': 'Filtered out',
  'drops.none': 'Nothing was filtered out.',
  'help.drops':
    'Conversations that were not counted, and why. To count, a conversation needs at least one user message followed by an assistant reply, and must pass the filters in step 2.',
  'drop.unrecognized': 'Not readable as a conversation',
  'drop.empty': 'Empty',
  'drop.no_pair': 'No user turn followed by an assistant reply',
  'drop.duplicate': 'Exact duplicate',
  'drop.too_short': 'Shorter than the minimum length',
  'drop.too_long': 'Longer than the maximum length',
  'warn.unknownRoles':
    '{n} usable conversations contain turns with an unrecognized role. Check that roles are user / assistant / system.',
  'warn.approx': 'The tokenizer could not load, so token counts use a 4-characters-per-token estimate.',
  'warn.smallSample': 'The sample has fewer than 100 records, so the projection may be far off.',
  'dl.md': 'Download report (Markdown)',
  'dl.json': 'Download report (JSON)',

  // Report (Markdown download)
  'report.title': 'Fine-tuning conversation estimate',
  'report.file': 'File',
  'report.unrecognized': 'unrecognized',
  'report.records': '{n} records',
  'report.usable': 'Usable conversations',
  'report.projected': 'projected {n} for the full dataset',
  'report.model': 'Model',
  'report.modelValue': '{size} parameters, {method}, task: {task}',
  'report.rating': 'Rating',
  'report.ratingValue': '{label} (red below {red}, green from {green})',
  'report.note': 'Note',
  'report.tokens': 'Tokens',
  'report.mean': 'Mean',
  'report.filters': 'Filters: {min} to {max} tokens, duplicates {dedupe}. Tokenizer: {tokenizer}.',
  'report.removed': 'removed',
  'report.kept': 'kept',

  // Demo button
  'demo.button': 'Try the Costa Rica Big Data School demo',
  'demo.hint':
    'Loads 100 conversations about CRBDS 2026 and fills in every setting from the school\'s fine-tuning sprint: a Qwen3-0.6B model trained with LoRA on a 3-core CPU container (90 GB RAM, 52 GB disk), in under 3 hours.',

  // Generate a dataset with AI
  'gen.summary': 'No dataset yet? Prompts to have a generative AI write one',
  'gen.intro':
    'Fill in your topic, pick a step from the list, and copy the prompt into any chat AI (ChatGPT, Claude, Gemini and others). Work through the steps in order in the same chat. Save the conversations it writes as a .jsonl file and load it above.',
  'gen.topic': 'Topic',
  'gen.topicPlaceholder': 'e.g. the Costa Rica Big Data School',
  'gen.audience': 'Who will use the chatbot?',
  'gen.audiencePlaceholder': 'e.g. first-time participants',
  'gen.count': 'Conversations to write',
  'gen.step': 'Prompt',
  'gen.copy': 'Copy prompt',
  'gen.copied': 'Copied!',
  'gen.defaultTopic': 'my topic',
  'gen.defaultAudience': 'beginners',
  'gen.warning':
    '⚠️ AI can invent facts that sound right. Check every answer against a reliable source before you train on it, and never include private or personal data.',
  'gen.facts.title': '1. Build a fact sheet',
  'gen.facts.text':
    'I am building a training dataset for a small chatbot about {topic} for {audience}.\n\n' +
    'List the 40 most important facts about {topic} that {audience} would ask about. Write each fact as one short, plain sentence. Group the facts under 4 to 6 headings. After each fact, name a reliable public source (organization and page title) where it can be checked. If you are not sure a fact is correct, leave it out.',
  'gen.system.title': '2. Write the system prompt',
  'gen.system.text':
    'Write a system prompt for a chatbot that helps {audience} understand {topic}.\n\n' +
    'Use 3 to 4 sentences that say: the bot\'s role; its tone (plain, kind, short answers); what it must not do; and what it says when it does not know something. Return only the system prompt text.',
  'gen.conversations.title': '3. Write the conversations (JSONL)',
  'gen.conversations.text':
    'Using the fact sheet and the system prompt above, write {count} training conversations for a chatbot about {topic} for {audience}.\n\n' +
    'Output JSONL: one JSON object per line, nothing else, no code fences. Every line must look exactly like this:\n' +
    '{"messages": [{"role": "system", "content": "<the system prompt>"}, {"role": "user", "content": "<a question>"}, {"role": "assistant", "content": "<the answer>"}]}\n\n' +
    'Rules:\n' +
    '- Use the same system prompt on every line.\n' +
    '- Vary how the questions are asked: short and long, casual and formal, some with small typos, as real {audience} would write them.\n' +
    '- Answers are 40 to 120 words, accurate, and use only facts from the fact sheet.\n' +
    '- About 1 in 5 conversations adds a follow-up question and answer (more user/assistant messages on the same line).\n' +
    '- Never repeat a question.\n' +
    '- If the output gets long, stop after 50 lines and wait for me to say "continue".',
  'gen.paraphrase.title': '4. Add more ways to ask',
  'gen.paraphrase.text':
    'Below are lines from my {topic} training data in JSONL. For each line, write 3 new lines where the user asks the same thing in a different way, as {audience} might: different words, length and formality. Keep the meaning and the assistant answer exactly the same. Output only JSONL in the same format.\n\n' +
    'Lines:\n<paste 10 to 20 lines of your JSONL here>',
  'gen.boundaries.title': '5. Teach it what not to answer',
  'gen.boundaries.text':
    'Write 25 more training conversations for the {topic} chatbot, in the same JSONL format and with the same system prompt.\n\n' +
    'In each one, {audience} asks something the bot should not answer: a question outside {topic}, a request for personal, medical, legal or financial advice, or a fact that is not in the fact sheet. The assistant replies politely in 1 to 3 sentences, says what it cannot help with, and points to who can (a professional, an official office or the original source).',
  'gen.check.title': '6. Check the quality',
  'gen.check.text':
    'Review this JSONL training data for a {topic} chatbot. List, with line numbers and a suggested fix for each:\n' +
    '- lines that are not valid JSON;\n' +
    '- lines missing a system, user or assistant message;\n' +
    '- duplicate or near-duplicate questions;\n' +
    '- answers that contradict each other or the fact sheet;\n' +
    '- answers that are too long (over 150 words) or too short (under 15 words).\n\n' +
    'Data:\n<paste your JSONL here>',

  // Footer
  'footer.slogan': "Build SI. Don't just use it.",
  'footer.note':
    'Token counts use the o200k tokenizer and are approximate; other model families may count 10–20% differently. Thresholds live in src/config/thresholds.json.',

  // Theme switch
  'theme.label': 'Theme',
  'theme.light': 'Light',
  'theme.dark': 'Dark',
  'theme.system': 'System',

  // Step 4: training hardware and time
  'step.compute': 'Training hardware and time',
  'compute.intro': 'How fast training runs depends on your computer and how long you can let it run. These estimates are rough (they can be off by 2 to 3 times); a short test run tells you the real speed.',
  'hw.label': 'Hardware',
  'hw.cpu': 'CPU only',
  'hw.gpu': 'GPU',
  'help.hw': 'A CPU is the ordinary processor in every computer and server. A GPU (graphics card) does the math of training tens to hundreds of times faster. Small models such as Qwen3-0.6B can be fine-tuned with LoRA on a CPU in an hour or two; larger models need a GPU.',
  'cpu.cores': 'CPU cores',
  'help.cores': 'How many processor cores training can use. On a shared server or Jupyter container this is your share, not the whole machine. On Linux, cat /sys/fs/cgroup/cpu.max shows it: "800000 100000" means 8 cores. Speed grows almost in step with the number of cores.',
  'cpu.ram': 'Memory (RAM, GB)',
  'help.ram': 'How much memory training can use. The model, and for full fine-tuning its whole training state, must fit in memory or the run will crash.',
  'gpu.type': 'GPU type',
  'gpu.t4': 'Entry level, 16 GB (T4, free Colab)',
  'gpu.rtx': 'Workstation, 24 GB (RTX 4090, A10)',
  'gpu.a100': 'Data center, 80 GB (A100)',
  'gpu.h100': 'Newest data center, 80 GB (H100)',
  'gpu.count': 'Number of GPUs',
  'help.gpu': 'Pick the class closest to your graphics card. Its memory (GB) decides which models fit, and its class decides the speed. Several GPUs add memory and speed, though not perfectly.',
  'time.label': 'Time available for training (hours)',
  'help.time': 'How long you can let training run, from start to finish. Leave some room for mistakes: if a run does not finish in time, you have to present an unfinished model.',
  'epochs.label': 'Epochs (passes through the data)',
  'help.epochs': 'One epoch means the model reads every conversation once. 2 to 3 is typical for small datasets. Each extra epoch adds the same amount of time again, and too many can make the model memorize instead of learn.',

  // Training-time results
  'compute.title': 'Training time',
  'compute.time': 'Estimated training time',
  'compute.fits': 'Finishes in your time?',
  'compute.yes': 'Yes',
  'compute.no': 'No',
  'compute.capacity': 'Most conversations that fit in your time',
  'compute.memory': 'Memory',
  'mem.fits': 'Fits (about {need} of {have} GB)',
  'mem.qlora': 'Fits only with QLoRA, 4-bit (about {need} of {have} GB)',
  'mem.no': 'Does not fit: needs about {need} GB, you have {have} GB',
  'compute.summary': 'At about {tokens} tokens per conversation and {epochs} epochs, {hardware} can train about {capacity} conversations in {time}.',
  'compute.over': 'Your {usable} usable conversations would need about {need}, which is more than the {time} you have. Use fewer conversations or epochs, allow more time, or use a GPU.',
  'compute.cappedRating': 'The {n} conversations you can train in your time rate as: {label}.',
  'compute.limit': 'time limit',
  'help.computeResults': 'Training time is estimated as epochs × tokens × model size ÷ hardware speed. The CPU speed is set so that LoRA on Qwen3-0.6B with 8 cores takes about 60 seconds per step of 8 conversations, as in the Costa Rica Big Data School sprint. The dashed line on the meter marks the most conversations you can train in your time. Memory: LoRA needs about 2.4 bytes per parameter on a GPU (4.8 on a CPU), QLoRA about 0.8, and full fine-tuning about 16, plus extra room while training.',
  'hwname.cpu': '{n} CPU cores',
  'hwname.gpu': '{n} × {gpu} GPU',
  'gpushort.t4': 'T4-class',
  'gpushort.rtx': 'RTX 4090-class',
  'gpushort.a100': 'A100-class',
  'gpushort.h100': 'H100-class',
  'dur.lessMinute': 'under 1 minute',
  'dur.minutes': '{m} min',
  'dur.hours': '{h} h {m} min',
  'dur.days': 'about {d} days',

  // Meter guide (no dataset loaded)
  'guide.title': 'Suggested number of conversations',
  'guide.text': 'For {method} on a {size} model: fewer than {red} is too few, {red} to {greenMinus} is workable, and {green} or more is enough. Load a dataset to see where yours falls.',

  // GPU checkbox and rerun button
  'hw.useGpu': 'Use a GPU',
  'compute.rerun': 'Rerun results',
  'compute.stale': 'Settings changed. Click “Rerun results” to update.',

  // Disk space
  'cpu.disk': 'Free disk space (GB)',
  'help.disk': 'Room on disk for the downloaded model, the trained copy, exports and checkpoints. LoRA on a small model needs only a few GB; full fine-tuning of a large model can need hundreds.',
  'compute.disk': 'Disk space',
  'disk.fits': 'Enough (about {need} of {have} GB)',
  'disk.no': 'Not enough: needs about {need} GB, you have {have} GB',
} as const;

export type Key = keyof typeof en;
export type Dict = Record<Key, string>;
export default en as Dict;
