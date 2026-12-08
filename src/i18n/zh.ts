import type { Dict } from './en';

const zh: Dict = {
  // Top bar & masthead
  'nav.github': '在 GitHub 上查看',
  'nav.language': '语言',
  'title.line1': '微调',
  'title.line2': '对话数量估算器',
  'tagline': '训练之前，先了解你的数据',
  'lede': '上传数据集，统计其中可用于微调的对话数量，再看看这些数据对你的模型规模来说是否足够。',
  'privacy': '🔒 你的文件只在当前浏览器标签页中读取，不会上传到任何地方。',
  'help.toggle': '这是什么意思？',

  // Beginner intro
  'intro.summary': '第一次接触微调？从这里开始',
  'intro.bodyHtml':
    '<p><strong>微调</strong>（fine-tuning）是指拿一个现成的 AI 模型，用你自己的示例再训练一下，让它学会你的风格、你的领域或你的任务。</p>' +
    '<p>对于聊天模型，每个示例就是一段<strong>对话</strong>：一条来自人的消息（<em>user</em>，用户），加上你希望模型学会给出的回复（<em>assistant</em>，助手）。有些对话包含多轮来回。</p>' +
    '<p><strong>token</strong>（词元）是一小段文本，大约相当于一个汉字或大半个英文单词。模型以 token 为单位读取文本，各种长度限制也用 token 来计算，所以本页的长度都以 token 为单位。</p>' +
    '<p>模型的<strong>参数</strong>是它在最初训练中学到的数值。参数的数量（例如 70 亿，写作 7B）可以粗略反映模型的大小，通常也写在模型名称里，比如“Llama-3.1-8B”。</p>' +
    '<p><strong>使用方法：</strong>1）载入你的数据；2）按需调整筛选条件；3）填写你打算微调的模型。指示条会告诉你示例数量是否足够。</p>',

  // Step 1: dataset
  'step.dataset': '数据集',
  'drop.promptHtml': '<strong>把文件拖到这里</strong>，或<span class="link">选择文件</span>',
  'drop.formats': 'JSONL、JSON、CSV 或 TSV · 支持聊天消息、ShareGPT、指令/输出（instruction/output），或提示词/回复（prompt/response）列',
  'samples.label': '或者试试示例文件：',
  'samples.chat': '聊天 JSONL',
  'samples.qa': '问答 CSV',
  'samples.sharegpt': 'ShareGPT JSON',
  'samples.text': '纯文本',
  'help.dataset':
    '你的文件里必须已经是对话。常见格式有：JSONL 文件，每行是一段对话，包含一组消息；JSON 文件，内容是一组对话；或者保存为 CSV 或 TSV 的表格，一列是问题（提示词，prompt），一列是答案（回复，response）。如果你手里只有文档或笔记，请先把它们整理成问答对。不确定？试试示例文件，看看什么样的格式可以用。',

  // Loading status
  'status.reading': '正在读取 {name}…',
  'status.progress': '{stage}：{done} / {total}',
  'status.error': '无法读取此文件：{message}',
  'stage.read': '读取文件',
  'stage.parse': '解析记录',
  'stage.tokenizer': '加载分词器',
  'stage.tokens': '统计 token',

  // Detection
  'detect.records': '{n} 条记录',
  'detect.parseErrors': '有 {n} 行无法解析',
  'format.openai-messages': '聊天消息（role / content）',
  'format.sharegpt': 'ShareGPT（from / value）',
  'format.alpaca': '指令 / 输入 / 输出（Alpaca 格式）',
  'format.prompt-response': '提示词 / 回复配对',
  'format.csv-paired': '包含提示词列和回复列的表格',
  'format.csv-long': '每行一条消息的表格',
  'format.csv-messages-column': '包含 JSON 消息列的表格',
  'msg.notConversations': '这 {n} 条记录看起来都不是对话。',
  'msg.fieldsFound': '找到的字段：{keys}。',
  'msg.expected': '应包含 messages、conversations、instruction/output 或 prompt/response 等字段。',
  'msg.noRecords': '这个文件里没有找到任何记录。',
  'msg.mapColumns': '无法判断哪些列是提示词、哪些列是回复（现有列：{columns}）。请在下方手动指定。',
  'msg.plainText':
    '这看起来是纯文本，而不是对话。本工具只统计已经是对话形式的数据：JSONL/JSON 聊天记录，或包含提示词列和回复列的 CSV/TSV。请先把文本整理成问答对。',
  'preview.summary': '预览前几段对话',
  'preview.empty': '（空）',

  // Column mapping
  'map.summary': '列对应设置',
  'map.layout': '排列方式',
  'map.paired': '每行一组提示词/回复',
  'map.long': '每行一条消息',
  'map.prompt': '提示词列',
  'map.response': '回复列',
  'map.context': '补充输入列',
  'map.system': '系统提示词列',
  'map.id': '对话 ID 列',
  'map.role': '角色列',
  'map.content': '消息列',
  'map.none': '（无）',
  'map.apply': '应用设置',
  'help.mapping':
    '告诉本页哪一列是人发出的消息（提示词），哪一列是答案（回复）。补充输入列的内容会加到提示词里；系统提示词列存放固定的指令，例如“你是一个乐于助人的助手”。如果每行只有一条消息，并带有对话 ID 和角色（例如 user 或 assistant），请选择“每行一条消息”。',

  // Step 2: filters
  'step.filters': '筛选条件',
  'filters.intro': '筛选条件会去掉对训练没有帮助的示例。默认设置适合大多数人。',
  'minTokens.label': '最短长度（token）',
  'help.minTokens':
    '比这个长度短的对话不计入。像“你好”“嗨”这样过短的对话，几乎教不会模型任何东西。16 个 token 大约是一个短句。',
  'maxTokens.label': '最长长度（token）',
  'maxTokens.hint': '通常设为训练时的上下文长度。',
  'help.maxTokens':
    '比这个长度长的对话不计入，因为训练时模型读不到超出上限（即“上下文长度”）的内容，结尾会被截掉。请查看你的模型或训练工具的设置，常见值有 2,048、4,096 和 8,192。不确定的话，保持 8,192 即可。',
  'dedupe.label': '去除完全相同的重复项',
  'help.dedupe':
    '跳过与前面某段对话完全相同的对话。重复的示例会让模型死记硬背，而不是学会举一反三，还会让数据集看起来比实际更大。建议保持开启。',
  'sample.summary': '这个文件只是更大数据集的一部分样本',
  'fullRecords.label': '完整数据集的记录数（行数）',
  'fullRecords.placeholder': '例如 250000',
  'fullRecords.hint': '会按此样本中的可用比例来推算完整数据集。',
  'help.fullRecords':
    '如果你只上传了部分数据（例如大文件的前 1,000 行），请填写整个数据集共有多少行。本页会计算样本中可用数据的比例，并假设整个数据集的比例相同。样本越大、越随机，估算越准确。',

  // Step 3: model
  'step.model': '目标模型',
  'params.label': '参数量',
  'unit.billion': '十亿（B）',
  'unit.million': '百万（M）',
  'unit.aria': '单位',
  'params.error': '请输入数字，例如 7、1.5 或 350M。',
  'presets.aria': '常见模型规模',
  'help.params':
    '你打算微调的模型的大小，通常写在名称里：“Llama-3.1-8B”有 80 亿个参数，“Qwen2.5-0.5B”有 5 亿个参数（0.5B，即 500M）。模型越大，已经掌握的知识越多，所以学习新东西通常需要的示例更少。',
  'method.label': '微调方式',
  'method.lora': 'LoRA / QLoRA（适配器）',
  'method.full': '全量微调',
  'help.method':
    'LoRA 和 QLoRA 只训练一个小的附加模块（称为“适配器”），原模型保持不变。它们成本更低，通常一张显卡就能跑，也是大多数人的选择。全量微调会改动模型的每一个参数，需要多得多的算力，而且大约需要 5 倍的示例，才能避免破坏模型原有的能力。不确定的话，请选择 LoRA。',
  'task.label': '你要教模型什么',
  'task.style': '语气、风格或输出格式',
  'task.domain': '领域知识或特定任务',
  'task.skill': '新技能或复杂推理',
  'help.taskHtml':
    '<strong>语气、风格或输出格式：</strong>让回答听起来是某种感觉，或遵循固定的格式。最容易，需要的示例最少。<br>' +
    '<strong>领域知识或特定任务：</strong>回答关于你所在领域的问题，或把某一件事做好，例如回复客服咨询。<br>' +
    '<strong>新技能或复杂推理：</strong>模型目前还做不到的事，例如多步骤解题。需要的示例最多。',

  // Step 4: results
  'step.results': '结果',
  'results.empty': '载入数据集后即可查看结果。',
  'results.nothing': '这个文件中没有可统计的对话。请查看“数据集”下方的说明。',
  'hero.usable': '可用对话数',
  'hero.projected': '预计可用对话数（完整数据集）',
  'hero.sub': '共在 {records} 条记录中找到 {found} 段对话',
  'hero.subSample': '此样本 {records} 条记录中有 {usable} 条可用（{pct}），按此比例推算到 {full} 条记录',
  'level.red': '太少',
  'level.yellow': '可以一试',
  'level.green': '足够',
  'method.loraShort': 'LoRA',
  'method.fullShort': '全量微调',
  'explain.red': '对 {size} 模型做 {method} 来说太少了。至少需要 {red} 段，想要稳定的效果最好有 {green} 段以上。',
  'explain.yellow': '对 {size} 模型做 {method} 来说可以一试。想要稳定的效果，建议有 {green} 段以上。',
  'explain.green': '对 {size} 模型做 {method} 来说已经足够（{green} 段起即为绿色）。接下来请把精力放在提高质量和多样性上。',
  'rating.downgraded':
    '评级下调了一档，因为对话长度的中位数只有 {median} 个 token（低于 {min}）；太短的示例教不了模型多少东西。',
  'meter.needParams': '请输入模型的参数量以查看评级。',
  'meter.zoneRed': '太少：少于 {n}',
  'meter.zoneYellow': '可以一试：{a} 到 {b}',
  'meter.zoneGreen': '足够：{n} 或以上',
  'meter.aria': '{count} 段对话：{label}。少于 {red} 为红色，{green} 起为绿色。',
  'meter.note':
    'ℹ️ 模型越大，需要的示例越少，所以参数量越大，门槛越低。这些数值只是起点，不是保证：1,000 段干净、多样的对话，胜过 10,000 段杂乱的对话。',
  'help.meterHtml':
    '<strong>红色，太少：</strong>模型很可能学不稳这个模式，或者只会死记你的示例。训练前请收集更多数据。<br>' +
    '<strong>黄色，可以一试：</strong>足够尝试并看到效果，但质量可能参差不齐。<br>' +
    '<strong>绿色，足够：</strong>数量已经很充足。现在提升示例的质量和多样性，比继续增加数量更重要。<br>' +
    '标记显示你的数量。刻度按倍数增长（10、100、1,000…），这样大小数字都能显示在同一条刻度上。',
  'kpi.totalTokens': 'token 总数',
  'kpi.median': '长度中位数',
  'kpi.p95': '第 95 百分位',
  'kpi.turns': '平均轮数',
  'kpi.tok': '{n} token',
  'help.kpiHtml':
    '<strong>token 总数：</strong>所有可用对话加起来的规模；训练时间和成本会随之增加。<br>' +
    '<strong>长度中位数：</strong>一半的对话比这个短，一半比这个长。<br>' +
    '<strong>第 95 百分位：</strong>每 20 段对话中只有 1 段比这个长。适合用来设定最长长度。<br>' +
    '<strong>平均轮数：</strong>每段对话平均包含的消息数；2 表示一问一答。',
  'hist.title': '对话长度',
  'hist.axis': '每段对话的 token 数',
  'hist.aria': '对话长度（token）分布直方图',
  'hist.table': '以表格显示',
  'hist.colTokens': 'token 数',
  'hist.colConvs': '对话数',
  'hist.none': '没有可用的对话。',
  'hist.tip': '{range} 个 token：{n} 段对话',
  'help.hist':
    '每根柱子表示有多少段对话落在某个长度区间内。最左边的柱子很高，说明有很多非常短的示例；最右边的柱子很高，说明有很多很长的对话，可能需要调大最长长度。',
  'drops.title': '已筛除',
  'drops.none': '没有筛除任何内容。',
  'help.drops':
    '未被计入的对话及原因。一段对话要被计入，至少需要一条 user 消息，后面跟着一条 assistant 回复，并且要通过第 2 步的筛选条件。',
  'drop.unrecognized': '无法识别为对话',
  'drop.empty': '空白',
  'drop.no_pair': '没有“user 消息 + assistant 回复”的组合',
  'drop.duplicate': '完全重复',
  'drop.too_short': '短于最短长度',
  'drop.too_long': '长于最长长度',
  'warn.unknownRoles':
    '有 {n} 段可用对话包含无法识别的角色。请检查角色是否为 user / assistant / system。',
  'warn.approx': '分词器加载失败，因此 token 数按每 4 个字符约 1 个 token 估算。',
  'warn.smallSample': '样本少于 100 条记录，推算结果可能偏差较大。',
  'dl.md': '下载报告（Markdown）',
  'dl.json': '下载报告（JSON）',

  // Report (Markdown download)
  'report.title': '微调对话数量估算报告',
  'report.file': '文件',
  'report.unrecognized': '无法识别',
  'report.records': '{n} 条记录',
  'report.usable': '可用对话数',
  'report.projected': '完整数据集预计 {n} 段',
  'report.model': '模型',
  'report.modelValue': '{size} 参数，{method}，任务：{task}',
  'report.rating': '评级',
  'report.ratingValue': '{label}（少于 {red} 为红色，{green} 起为绿色）',
  'report.note': '备注',
  'report.tokens': 'token',
  'report.mean': '平均值',
  'report.filters': '筛选条件：{min} 到 {max} 个 token，重复项{dedupe}。分词器：{tokenizer}。',
  'report.removed': '已去除',
  'report.kept': '已保留',

  // Demo button
  'demo.button': '试用哥斯达黎加大数据学校演示',
  'demo.hint':
    '载入 100 段关于 CRBDS 2026 的对话，并自动填好该学校微调冲刺课程的所有设置：仅用 CPU、以 LoRA 训练 Qwen3-0.6B 模型，3 小时内完成。',

  // Generate a dataset with AI
  'gen.summary': '还没有数据集？用这些提示词让生成式 AI 帮你写一个',
  'gen.intro':
    '填写你的主题，从列表中选择一个步骤，然后把提示词复制到任意聊天 AI（ChatGPT、Claude、Gemini 等）中。请在同一个对话里按顺序完成各个步骤。把 AI 写出的对话保存为 .jsonl 文件，再在上方载入。',
  'gen.topic': '主题',
  'gen.topicPlaceholder': '例如：哥斯达黎加大数据学校',
  'gen.audience': '聊天机器人给谁用？',
  'gen.audiencePlaceholder': '例如：第一次参加的学员',
  'gen.count': '要写的对话数',
  'gen.step': '提示词',
  'gen.copy': '复制提示词',
  'gen.copied': '已复制！',
  'gen.defaultTopic': '我的主题',
  'gen.defaultAudience': '初学者',
  'gen.warning':
    '⚠️ AI 可能会编造听起来很像真的“事实”。用于训练之前，请对照可靠来源核实每一个答案，并且绝不要包含隐私或个人数据。',
  'gen.facts.title': '1. 整理事实清单',
  'gen.facts.text':
    '我正在为一个关于{topic}的小型聊天机器人制作训练数据集，使用者是{audience}。\n\n' +
    '请列出{audience}最可能问到的、关于{topic}的 40 条最重要的事实。每条事实用一句简短、通俗的话来写。把这些事实分成 4 到 6 个小标题。每条事实后面注明一个可以核实它的可靠公开来源（机构名称和页面标题）。如果你不确定某条事实是否正确，就不要写进去。',
  'gen.system.title': '2. 编写系统提示词',
  'gen.system.text':
    '请为一个帮助{audience}了解{topic}的聊天机器人写一段系统提示词（system prompt）。\n\n' +
    '用 3 到 4 句话说明：机器人的角色；它的语气（通俗、友善、回答简短）；它不能做什么；以及遇到不知道的问题时该怎么说。只返回系统提示词本身的文字。',
  'gen.conversations.title': '3. 编写对话（JSONL）',
  'gen.conversations.text':
    '根据上面的事实清单和系统提示词，为一个面向{audience}、关于{topic}的聊天机器人写 {count} 段训练对话。\n\n' +
    '以 JSONL 格式输出：每行一个 JSON 对象，不要有其他任何内容，也不要用代码块包起来。每一行都必须严格是这个样子：\n' +
    '{"messages": [{"role": "system", "content": "<系统提示词>"}, {"role": "user", "content": "<一个问题>"}, {"role": "assistant", "content": "<答案>"}]}\n\n' +
    '规则：\n' +
    '- 每一行都使用同一段系统提示词。\n' +
    '- 提问方式要多样：有短有长，有随意有正式，有些带点小错别字，就像真实的{audience}会写的那样。\n' +
    '- 答案长度为 40 到 120 个词（中文约 80 到 240 字），内容准确，并且只使用事实清单中的事实。\n' +
    '- 大约每 5 段对话中有 1 段带有追问和回答（在同一行中加入更多 user/assistant 消息）。\n' +
    '- 不要重复任何问题。\n' +
    '- 如果输出太长，写满 50 行后就停下，等我说“继续”再接着写。',
  'gen.paraphrase.title': '4. 增加不同的提问方式',
  'gen.paraphrase.text':
    '下面是我关于{topic}的 JSONL 格式训练数据中的几行。请为每一行另写 3 行新数据，让 user 用不同的方式问同一件事，就像{audience}可能会问的那样：换用不同的措辞、长短和正式程度。意思保持不变，assistant 的回答必须一字不改。只输出相同格式的 JSONL。\n\n' +
    '数据行：\n<在这里粘贴 10 到 20 行你的 JSONL>',
  'gen.boundaries.title': '5. 教它哪些问题不该回答',
  'gen.boundaries.text':
    '请为{topic}聊天机器人再写 25 段训练对话，使用相同的 JSONL 格式和相同的系统提示词。\n\n' +
    '每段对话中，{audience}都问了机器人不该回答的问题：与{topic}无关的问题、要求提供个人、医疗、法律或财务建议，或者事实清单里没有的事实。assistant 用 1 到 3 句话礼貌地回复，说明自己无法帮忙的地方，并告诉对方可以找谁（专业人士、官方机构或原始来源）。',
  'gen.check.title': '6. 检查质量',
  'gen.check.text':
    '请检查这份用于{topic}聊天机器人的 JSONL 训练数据。列出以下问题，注明行号，并为每一处给出修改建议：\n' +
    '- 不是有效 JSON 的行；\n' +
    '- 缺少 system、user 或 assistant 消息的行；\n' +
    '- 重复或几乎重复的问题；\n' +
    '- 彼此矛盾或与事实清单矛盾的答案；\n' +
    '- 太长（超过 150 个词）或太短（少于 15 个词）的答案。\n\n' +
    '数据：\n<在这里粘贴你的 JSONL>',

  // Footer
  'footer.slogan': '打造 SI（超级智能），而不只是使用它。',
  'footer.note':
    'token 数使用 o200k 分词器计算，仅为近似值；其他模型系列的计数可能相差 10–20%。门槛数值保存在 src/config/thresholds.json 中。',

  // Theme switch
  'theme.label': '主题',
  'theme.light': '浅色',
  'theme.dark': '深色',
  'theme.system': '跟随系统',

  // Step 4: training hardware and time
  'step.compute': '训练硬件与时间',
  'compute.intro': '训练速度取决于你的电脑，以及你能让它运行多久。这些只是粗略估算（可能相差 2 到 3 倍）；先跑一次简短的测试，就能知道真实速度。',
  'hw.label': '硬件',
  'hw.cpu': '仅 CPU',
  'hw.gpu': 'GPU',
  'help.hw': 'CPU 是每台电脑和服务器里都有的普通处理器。GPU（显卡）计算训练所需数学运算的速度要快几十到几百倍。像 Qwen3-0.6B 这样的小模型，用 LoRA 在 CPU 上微调只需一两个小时；更大的模型则需要 GPU。',
  'cpu.cores': 'CPU 核心数',
  'help.cores': '训练可以使用的处理器核心数。在共享服务器或 Jupyter 容器上，这是分给你的那一部分，而不是整台机器。在 Linux 上，运行 cat /sys/fs/cgroup/cpu.max 可以查看：“800000 100000”表示 8 个核心。速度几乎与核心数成正比。',
  'cpu.ram': '内存（RAM，GB）',
  'help.ram': '训练可以使用的内存大小。模型（如果是全量微调，还包括完整的训练状态）必须能放进内存，否则训练会崩溃。',
  'gpu.type': 'GPU 型号',
  'gpu.t4': '入门级，16 GB（T4、免费版 Colab）',
  'gpu.rtx': '工作站级，24 GB（RTX 4090、A10）',
  'gpu.a100': '数据中心级，80 GB（A100）',
  'gpu.h100': '最新数据中心级，80 GB（H100）',
  'gpu.count': 'GPU 数量',
  'help.gpu': '选择与你的显卡最接近的档次。显存大小（GB）决定能放下哪些模型，档次决定速度。多块 GPU 可以增加显存和速度，但不是简单的成倍增加。',
  'time.label': '可用于训练的时间（小时）',
  'help.time': '从开始到结束，你能让训练运行多长时间。请给意外情况留些余地：如果训练没能按时完成，你就只能展示一个没训练完的模型。',
  'epochs.label': '轮次（epoch，完整遍历数据的次数）',
  'help.epochs': '一个轮次是指模型把每段对话都读一遍。对于小数据集，通常设为 2 到 3 轮。每多一轮，就要再花同样多的时间；轮次太多还可能让模型死记硬背，而不是真正学会。',

  // Training-time results
  'compute.title': '训练时间',
  'compute.time': '预计训练时间',
  'compute.fits': '能在你的时间内完成吗？',
  'compute.yes': '能',
  'compute.no': '不能',
  'compute.capacity': '在你的时间内最多能训练的对话数',
  'compute.memory': '内存',
  'mem.fits': '放得下（约需 {need} GB，你有 {have} GB）',
  'mem.qlora': '只有用 4 位 QLoRA 才放得下（约需 {need} GB，你有 {have} GB）',
  'mem.no': '放不下：约需 {need} GB，你只有 {have} GB',
  'compute.summary': '按每段对话约 {tokens} 个 token、{epochs} 个轮次计算，{hardware}在 {time} 内大约可以训练 {capacity} 段对话。',
  'compute.over': '你的 {usable} 段可用对话大约需要 {need}，超过了你拥有的 {time}。可以减少对话数或轮次、留出更多时间，或者改用 GPU。',
  'compute.cappedRating': '在你的时间内能训练的 {n} 段对话，评级为：{label}。',
  'compute.limit': '时间上限',
  'help.computeResults': '训练时间的估算方法是：轮次 × token 数 × 模型大小 ÷ 硬件速度。CPU 速度的设定依据是哥斯达黎加大数据学校冲刺课程的实测：用 8 个核心对 Qwen3-0.6B 做 LoRA 训练，每一步（8 段对话）约需 60 秒。指示条上的虚线表示在你的时间内最多能训练多少段对话。内存方面：LoRA 在 GPU 上每个参数约需 2.4 字节（在 CPU 上约 4.8 字节），QLoRA 约需 0.8 字节，全量微调约需 16 字节，训练过程中还需要额外的空间。',
  'hwname.cpu': '{n} 个 CPU 核心',
  'hwname.gpu': '{n} 块 {gpu} GPU',
  'gpushort.t4': 'T4 级',
  'gpushort.rtx': 'RTX 4090 级',
  'gpushort.a100': 'A100 级',
  'gpushort.h100': 'H100 级',
  'dur.lessMinute': '不到 1 分钟',
  'dur.minutes': '{m} 分钟',
  'dur.hours': '{h} 小时 {m} 分钟',
  'dur.days': '约 {d} 天',

  // Meter guide (no dataset loaded)
  'guide.title': '建议的对话数量',
  'guide.text': '在 {size} 模型上使用{method}：少于 {red} 条太少，{red} 到 {greenMinus} 条可以一试，{green} 条或以上足够。加载数据集，看看你的数据落在哪个区间。',

  // GPU checkbox and rerun button
  'hw.useGpu': '使用 GPU',
  'compute.rerun': '重新计算结果',
  'compute.stale': '设置已更改。点击“重新计算结果”进行更新。',

  // Disk space
  'cpu.disk': '可用磁盘空间（GB）',
  'help.disk': '用于存放下载的模型、训练后的副本、导出文件和检查点的磁盘空间。小模型用 LoRA 只需几 GB；大模型全量微调可能需要数百 GB。',
  'compute.disk': '磁盘空间',
  'disk.fits': '足够（约 {need} / {have} GB）',
  'disk.no': '不够：大约需要 {need} GB，你只有 {have} GB',
};

export default zh;
