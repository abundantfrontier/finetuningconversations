import type { Dict } from './en';

const fr: Dict = {
  // Top bar & masthead
  'nav.github': "Voir sur GitHub",
  'nav.language': "Langue",
  'title.line1': "Fine-tuning",
  'title.line2': "Estimateur de conversations",
  'tagline': "Connaissez vos données avant d’entraîner",
  'lede': "Chargez un jeu de données pour compter les conversations utilisables pour le fine-tuning, puis voyez si cela suffit pour la taille de votre modèle.",
  'privacy': "🔒 Votre fichier est lu dans cet onglet du navigateur et n’est jamais envoyé nulle part.",
  'help.toggle': "Qu’est-ce que cela veut dire ?",

  // Beginner intro
  'intro.summary': "Débutant en fine-tuning ? Commencez ici",
  'intro.bodyHtml':
    "<p>Le <strong>fine-tuning</strong> (ou affinage) consiste à prendre un modèle d’IA existant et à l’entraîner encore un peu sur vos propres exemples, pour qu’il apprenne votre style, votre sujet ou votre tâche.</p>" +
    "<p>Pour les modèles de chat, chaque exemple est une <strong>conversation</strong> : un message d’une personne (l’<em>utilisateur</em>) et la réponse que vous voulez apprendre au modèle à donner (l’<em>assistant</em>). Certaines conversations comportent plusieurs échanges.</p>" +
    "<p>Un <strong>token</strong> (ou jeton) est un petit morceau de texte, environ les trois quarts d’un mot anglais (un peu moins en français). Les modèles lisent le texte sous forme de tokens et leurs limites se mesurent en tokens : les longueurs de cette page sont donc en tokens.</p>" +
    "<p>Les <strong>paramètres</strong> d’un modèle sont les nombres qu’il a appris pendant son entraînement d’origine. Leur nombre (par exemple 7 milliards, noté 7B) donne une idée approximative de la taille du modèle. Il figure généralement dans son nom, comme « Llama-3.1-8B ».</p>" +
    "<p><strong>Mode d’emploi :</strong> 1) chargez vos données, 2) ajustez les filtres si besoin, 3) indiquez le modèle que vous comptez affiner. La jauge vous dit si vous avez assez d’exemples.</p>",

  // Step 1: dataset
  'step.dataset': "Jeu de données",
  'drop.promptHtml': '<strong>Déposez un fichier ici</strong> ou <span class="link">choisissez-en un</span>',
  'drop.formats': "JSONL, JSON, CSV ou TSV · messages de chat, ShareGPT, instruction/output, ou colonnes prompt/réponse",
  'samples.label': "Ou essayez un exemple :",
  'samples.chat': "Chat JSONL",
  'samples.qa': "Questions-réponses CSV",
  'samples.sharegpt': "ShareGPT JSON",
  'samples.text': "Texte brut",
  'help.dataset':
    "Votre fichier doit déjà contenir des conversations. Formats courants : un fichier JSONL où chaque ligne est une conversation avec une liste de messages ; un fichier JSON contenant une liste de conversations ; ou un tableur enregistré en CSV ou TSV, avec une colonne pour la question (le prompt) et une pour la réponse. Si vous n’avez que des documents ou des notes, transformez-les d’abord en paires question-réponse. Vous hésitez ? Essayez un fichier d’exemple pour voir ce qui fonctionne.",

  // Loading status
  'status.reading': "Lecture de {name}…",
  'status.progress': "{stage} : {done} sur {total}",
  'status.error': "Impossible de lire ce fichier : {message}",
  'stage.read': "Lecture du fichier",
  'stage.parse': "Analyse des enregistrements",
  'stage.tokenizer': "Chargement du tokeniseur",
  'stage.tokens': "Comptage des tokens",

  // Detection
  'detect.records': "{n} enregistrements",
  'detect.parseErrors': "{n} lignes n’ont pas pu être lues",
  'format.openai-messages': "Messages de chat (role / content)",
  'format.sharegpt': "ShareGPT (from / value)",
  'format.alpaca': "Instruction / input / output (style Alpaca)",
  'format.prompt-response': "Paires prompt / réponse",
  'format.csv-paired': "Tableau avec des colonnes prompt et réponse",
  'format.csv-long': "Tableau avec un message par ligne",
  'format.csv-messages-column': "Tableau avec une colonne de messages en JSON",
  'msg.notConversations': "Aucun des {n} enregistrements ne ressemble à une conversation.",
  'msg.fieldsFound': "Champs trouvés : {keys}.",
  'msg.expected': "Champs attendus, par exemple : messages, conversations, instruction/output ou prompt/response.",
  'msg.noRecords': "Aucun enregistrement trouvé dans ce fichier.",
  'msg.mapColumns': "Impossible de savoir quelles colonnes contiennent le prompt et la réponse (colonnes : {columns}). Indiquez-les ci-dessous.",
  'msg.plainText':
    "Cela ressemble à du texte brut, pas à des conversations. Cet outil ne compte que des données déjà sous forme de conversations : des enregistrements de chat en JSONL/JSON, ou un CSV/TSV avec des colonnes prompt et réponse. Transformez d’abord le texte en paires question/réponse.",
  'preview.summary': "Aperçu des premières conversations",
  'preview.empty': "(vide)",

  // Column mapping
  'map.summary': "Correspondance des colonnes",
  'map.layout': "Disposition",
  'map.paired': "Une paire prompt/réponse par ligne",
  'map.long': "Un message par ligne",
  'map.prompt': "Colonne du prompt",
  'map.response': "Colonne de la réponse",
  'map.context': "Colonne d’entrée supplémentaire",
  'map.system': "Colonne du prompt système",
  'map.id': "Colonne d’identifiant de conversation",
  'map.role': "Colonne du rôle",
  'map.content': "Colonne du message",
  'map.none': "(aucune)",
  'map.apply': "Appliquer",
  'help.mapping':
    "Indiquez à la page quelle colonne contient le message de la personne (le prompt) et laquelle contient la réponse. Une colonne d’entrée supplémentaire est ajoutée au prompt, et une colonne de prompt système contient des consignes permanentes comme « Tu es un assistant serviable ». Choisissez « Un message par ligne » si chaque ligne est un seul message, avec un identifiant de conversation et un rôle comme user ou assistant.",

  // Step 2: filters
  'step.filters': "Filtres",
  'filters.intro': "Les filtres écartent les exemples qui n’aideraient pas l’entraînement. Les réglages par défaut conviennent à la plupart des cas.",
  'minTokens.label': "Longueur minimale (tokens)",
  'help.minTokens':
    "Les conversations plus courtes ne sont pas comptées. Les échanges très courts, comme « salut » et « bonjour », n’apprennent presque rien au modèle. 16 tokens correspondent à peu près à une phrase courte.",
  'maxTokens.label': "Longueur maximale (tokens)",
  'maxTokens.hint': "En général, la longueur de contexte utilisée pour l’entraînement.",
  'help.maxTokens':
    "Les conversations plus longues ne sont pas comptées : pendant l’entraînement, le modèle ne peut pas lire au-delà de sa limite (sa « longueur de contexte »), donc la fin serait coupée. Vérifiez les réglages de votre modèle ou de votre outil d’entraînement ; 2 048, 4 096 et 8 192 sont des valeurs courantes. En cas de doute, gardez 8 192.",
  'dedupe.label': "Supprimer les doublons exacts",
  'help.dedupe':
    "Ignore les conversations identiques à une conversation précédente. Les exemples répétés poussent le modèle à les apprendre par cœur au lieu de généraliser, et font paraître le jeu de données plus grand qu’il ne l’est. Laissez cette option activée.",
  'sample.summary': "Ce fichier est un extrait d’un jeu de données plus grand",
  'fullRecords.label': "Enregistrements dans le jeu complet (lignes)",
  'fullRecords.placeholder': "ex. 250000",
  'fullRecords.hint': "La proportion utilisable de cet extrait est appliquée au total.",
  'help.fullRecords':
    "Si vous n’avez chargé qu’une partie de vos données (par exemple les 1 000 premières lignes d’un gros fichier), indiquez combien de lignes contient le jeu de données complet. La page mesure la part utilisable de l’extrait et suppose la même part pour l’ensemble. Un extrait plus grand et plus aléatoire donne une meilleure estimation.",

  // Step 3: model
  'step.model': "Modèle cible",
  'params.label': "Paramètres",
  'unit.billion': "milliards",
  'unit.million': "millions",
  'unit.aria': "Unité",
  'params.error': "Saisissez un nombre comme 7, 1.5 ou 350M.",
  'presets.aria': "Tailles de modèle courantes",
  'help.params':
    "La taille du modèle que vous comptez affiner. Elle figure généralement dans son nom : « Llama-3.1-8B » a 8 milliards de paramètres et « Qwen2.5-0.5B » en a 0,5 milliard (500 millions). Les grands modèles en savent déjà plus, ils ont donc généralement besoin de moins d’exemples pour apprendre quelque chose de nouveau.",
  'method.label': "Méthode de fine-tuning",
  'method.lora': "LoRA / QLoRA (adaptateurs)",
  'method.full': "Fine-tuning complet",
  'help.method':
    "LoRA et QLoRA entraînent un petit module complémentaire (un « adaptateur ») sans modifier le modèle d’origine. Ces méthodes coûtent moins cher, tiennent souvent sur une seule carte graphique, et ce sont celles que la plupart des gens utilisent. Le fine-tuning complet modifie tous les paramètres du modèle ; il demande beaucoup plus de puissance de calcul et environ 5 fois plus d’exemples pour ne pas abîmer ce que le modèle sait déjà. En cas de doute, choisissez LoRA.",
  'task.label': "Ce que vous voulez lui apprendre",
  'task.style': "Ton, style ou format de sortie",
  'task.domain': "Connaissances d’un domaine ou tâche précise",
  'task.skill': "Nouvelle compétence ou raisonnement complexe",
  'help.taskHtml':
    "<strong>Ton, style ou format de sortie :</strong> donner aux réponses un certain ton ou leur faire suivre une présentation fixe. Le plus facile ; demande le moins d’exemples.<br>" +
    "<strong>Connaissances d’un domaine ou tâche précise :</strong> répondre à des questions sur votre sujet, ou bien faire une tâche, comme répondre au service client.<br>" +
    "<strong>Nouvelle compétence ou raisonnement complexe :</strong> quelque chose que le modèle ne sait pas encore faire, comme résoudre des problèmes en plusieurs étapes. Demande le plus d’exemples.",

  // Step 4: results
  'step.results': "Résultats",
  'results.empty': "Chargez un jeu de données pour voir les résultats.",
  'results.nothing': "Aucune conversation à compter dans ce fichier. Voir la remarque sous Jeu de données.",
  'hero.usable': "Conversations utilisables",
  'hero.projected': "Conversations utilisables estimées (jeu complet)",
  'hero.sub': "sur {found} conversations trouvées dans {records} enregistrements",
  'hero.subSample': "{usable} utilisables sur {records} enregistrements dans cet extrait ({pct}), appliqué à {full} enregistrements",
  'level.red': "Trop peu",
  'level.yellow': "Exploitable",
  'level.green': "Suffisant",
  'method.loraShort': "LoRA",
  'method.fullShort': "fine-tuning complet",
  'explain.red': "Trop peu pour du {method} sur un modèle de {size}. Visez au moins {red}, et {green}+ pour des résultats solides.",
  'explain.yellow': "Exploitable pour du {method} sur un modèle de {size}. {green}+ est recommandé pour des résultats solides.",
  'explain.green': "Suffisant pour du {method} sur un modèle de {size} (vert à partir de {green}). Concentrez désormais vos efforts sur la qualité et la variété.",
  'rating.downgraded':
    "Note abaissée d’un niveau car la conversation médiane ne fait que {median} tokens (moins de {min}) ; les exemples très courts apprennent peu au modèle.",
  'meter.needParams': "Indiquez le nombre de paramètres du modèle pour voir l’évaluation.",
  'meter.zoneRed': "Trop peu : moins de {n}",
  'meter.zoneYellow': "Exploitable : de {a} à {b}",
  'meter.zoneGreen': "Suffisant : {n} ou plus",
  'meter.aria': "{count} conversations : {label}. Rouge en dessous de {red}, vert à partir de {green}.",
  'meter.note':
    "ℹ️ Les grands modèles apprennent avec moins d’exemples : les seuils baissent donc quand le nombre de paramètres augmente. Ce sont des points de départ, pas des garanties : 1 000 conversations propres et variées valent mieux que 10 000 conversations bruitées.",
  'help.meterHtml':
    "<strong>Rouge, trop peu :</strong> le modèle n’apprendra probablement pas le comportement de façon fiable, ou se contentera de mémoriser vos exemples. Rassemblez-en davantage avant d’entraîner.<br>" +
    "<strong>Jaune, exploitable :</strong> assez pour essayer et voir des résultats, mais la qualité risque d’être inégale.<br>" +
    "<strong>Vert, suffisant :</strong> une quantité solide. Améliorer la qualité et la variété de vos exemples compte désormais plus qu’en ajouter.<br>" +
    "Le repère indique votre total. L’échelle progresse par multiples (10, 100, 1 000…) pour que les petits comme les grands nombres y trouvent leur place.",
  'kpi.totalTokens': "Tokens au total",
  'kpi.median': "Longueur médiane",
  'kpi.p95': "95e centile",
  'kpi.turns': "Tours en moyenne",
  'kpi.tok': "{n} tokens",
  'help.kpiHtml':
    "<strong>Tokens au total :</strong> la taille de toutes les conversations utilisables réunies ; le temps et le coût d’entraînement augmentent avec elle.<br>" +
    "<strong>Longueur médiane :</strong> la moitié des conversations sont plus courtes, l’autre moitié plus longues.<br>" +
    "<strong>95e centile :</strong> seule 1 conversation sur 20 est plus longue. Utile pour choisir la longueur maximale.<br>" +
    "<strong>Tours en moyenne :</strong> nombre moyen de messages par conversation ; 2 signifie une question et une réponse.",
  'hist.title': "Longueur des conversations",
  'hist.axis': "tokens par conversation",
  'hist.aria': "Histogramme de la longueur des conversations en tokens",
  'hist.table': "Afficher sous forme de tableau",
  'hist.colTokens': "Tokens",
  'hist.colConvs': "Conversations",
  'hist.none': "Aucune conversation utilisable.",
  'hist.tip': "{range} tokens : {n} conversations",
  'help.hist':
    "Chaque barre indique combien de conversations se situent dans une tranche de longueur. Une haute barre tout à gauche signale beaucoup d’exemples très courts ; une haute barre tout à droite signale beaucoup d’exemples longs, qui peuvent nécessiter une longueur maximale plus grande.",
  'drops.title': "Exclues par les filtres",
  'drops.none': "Rien n’a été exclu.",
  'help.drops':
    "Les conversations qui n’ont pas été comptées, et pourquoi. Pour être comptée, une conversation doit contenir au moins un message de l’utilisateur suivi d’une réponse de l’assistant, et passer les filtres de l’étape 2.",
  'drop.unrecognized': "Illisible en tant que conversation",
  'drop.empty': "Vide",
  'drop.no_pair': "Aucun message de l’utilisateur suivi d’une réponse de l’assistant",
  'drop.duplicate': "Doublon exact",
  'drop.too_short': "Plus courte que la longueur minimale",
  'drop.too_long': "Plus longue que la longueur maximale",
  'warn.unknownRoles':
    "{n} conversations utilisables contiennent des messages dont le rôle n’est pas reconnu. Vérifiez que les rôles sont user / assistant / system.",
  'warn.approx': "Le tokeniseur n’a pas pu être chargé : le nombre de tokens est estimé à raison de 4 caractères par token.",
  'warn.smallSample': "L’extrait contient moins de 100 enregistrements : l’estimation risque d’être très imprécise.",
  'dl.md': "Télécharger le rapport (Markdown)",
  'dl.json': "Télécharger le rapport (JSON)",

  // Report (Markdown download)
  'report.title': "Estimation des conversations pour le fine-tuning",
  'report.file': "Fichier",
  'report.unrecognized': "non reconnu",
  'report.records': "{n} enregistrements",
  'report.usable': "Conversations utilisables",
  'report.projected': "{n} estimées pour le jeu complet",
  'report.model': "Modèle",
  'report.modelValue': "{size} paramètres, {method}, tâche : {task}",
  'report.rating': "Évaluation",
  'report.ratingValue': "{label} (rouge en dessous de {red}, vert à partir de {green})",
  'report.note': "Remarque",
  'report.tokens': "Tokens",
  'report.mean': "Moyenne",
  'report.filters': "Filtres : de {min} à {max} tokens, doublons {dedupe}. Tokeniseur : {tokenizer}.",
  'report.removed': "supprimés",
  'report.kept': "conservés",

  // Demo button
  'demo.button': "Essayer la démo de la Costa Rica Big Data School",
  'demo.hint':
    "Charge 100 conversations sur la CRBDS 2026 et remplit tous les réglages du sprint de fine-tuning de l’école : un modèle Qwen3-0.6B entraîné avec LoRA, uniquement sur CPU, en moins de 3 heures.",

  // Generate a dataset with AI
  'gen.summary': "Pas encore de jeu de données ? Des prompts pour en faire écrire un par une IA générative",
  'gen.intro':
    "Indiquez votre sujet, choisissez une étape dans la liste et copiez le prompt dans n’importe quelle IA conversationnelle (ChatGPT, Claude, Gemini, etc.). Suivez les étapes dans l’ordre, dans la même conversation. Enregistrez les conversations obtenues dans un fichier .jsonl, puis chargez-le ci-dessus.",
  'gen.topic': "Sujet",
  'gen.topicPlaceholder': "ex. la Costa Rica Big Data School",
  'gen.audience': "Qui utilisera le chatbot ?",
  'gen.audiencePlaceholder': "ex. des participants qui viennent pour la première fois",
  'gen.count': "Nombre de conversations à écrire",
  'gen.step': "Prompt",
  'gen.copy': "Copier le prompt",
  'gen.copied': "Copié !",
  'gen.defaultTopic': "mon sujet",
  'gen.defaultAudience': "des débutants",
  'gen.warning':
    "⚠️ L’IA peut inventer des faits qui semblent exacts. Vérifiez chaque réponse auprès d’une source fiable avant de vous en servir pour l’entraînement, et n’incluez jamais de données privées ou personnelles.",
  'gen.facts.title': "1. Créer une fiche de faits",
  'gen.facts.text':
    "Je prépare un jeu de données d’entraînement pour un petit chatbot sur {topic}, destiné à {audience}.\n\n" +
    "Dresse la liste des 40 faits les plus importants sur {topic} au sujet desquels {audience} poseraient des questions. Écris chaque fait en une phrase courte et simple. Regroupe les faits sous 4 à 6 titres. Après chaque fait, indique une source publique fiable (organisme et titre de la page) où il peut être vérifié. Si tu n’es pas sûr qu’un fait est exact, laisse-le de côté.",
  'gen.system.title': "2. Écrire le prompt système",
  'gen.system.text':
    "Écris un prompt système pour un chatbot qui aide {audience} à comprendre {topic}.\n\n" +
    "En 3 ou 4 phrases, précise : le rôle du bot ; son ton (simple, bienveillant, réponses courtes) ; ce qu’il ne doit pas faire ; et ce qu’il répond quand il ne sait pas quelque chose. Renvoie uniquement le texte du prompt système.",
  'gen.conversations.title': "3. Écrire les conversations (JSONL)",
  'gen.conversations.text':
    "À partir de la fiche de faits et du prompt système ci-dessus, écris {count} conversations d’entraînement pour un chatbot sur {topic}, destiné à {audience}.\n\n" +
    "Format de sortie JSONL : un objet JSON par ligne, rien d’autre, sans blocs de code. Chaque ligne doit avoir exactement cette forme :\n" +
    '{"messages": [{"role": "system", "content": "<le prompt système>"}, {"role": "user", "content": "<une question>"}, {"role": "assistant", "content": "<la réponse>"}]}\n\n' +
    "Règles :\n" +
    "- Utilise le même prompt système sur chaque ligne.\n" +
    "- Varie la façon de poser les questions : courtes et longues, familières et formelles, certaines avec de petites fautes de frappe, comme les écriraient de vrais {audience}.\n" +
    "- Les réponses font 40 à 120 mots, sont exactes et n’utilisent que des faits de la fiche.\n" +
    "- Environ 1 conversation sur 5 ajoute une question de suivi et sa réponse (des messages user/assistant supplémentaires sur la même ligne).\n" +
    "- Ne répète jamais une question.\n" +
    "- Si la réponse devient longue, arrête-toi après 50 lignes et attends que je dise « continue ».",
  'gen.paraphrase.title': "4. Ajouter d’autres façons de demander",
  'gen.paraphrase.text':
    "Voici des lignes de mes données d’entraînement sur {topic}, au format JSONL. Pour chaque ligne, écris 3 nouvelles lignes où l’utilisateur demande la même chose autrement, comme pourraient le faire {audience} : autres mots, autre longueur, autre registre. Garde exactement le même sens et la même réponse de l’assistant. Renvoie uniquement du JSONL dans le même format.\n\n" +
    "Lignes :\n<collez ici 10 à 20 lignes de votre JSONL>",
  'gen.boundaries.title': "5. Lui apprendre ce à quoi il ne doit pas répondre",
  'gen.boundaries.text':
    "Écris 25 conversations d’entraînement de plus pour le chatbot sur {topic}, dans le même format JSONL et avec le même prompt système.\n\n" +
    "Dans chacune, {audience} demandent quelque chose à quoi le bot ne doit pas répondre : une question hors de {topic}, une demande de conseil personnel, médical, juridique ou financier, ou un fait absent de la fiche. L’assistant répond poliment en 1 à 3 phrases, explique ce pour quoi il ne peut pas aider, et oriente vers la bonne personne (un professionnel, un service officiel ou la source d’origine).",
  'gen.check.title': "6. Vérifier la qualité",
  'gen.check.text':
    "Relis ces données d’entraînement JSONL pour un chatbot sur {topic}. Liste, avec les numéros de ligne et une correction proposée pour chacune :\n" +
    "- les lignes qui ne sont pas du JSON valide ;\n" +
    "- les lignes auxquelles il manque un message system, user ou assistant ;\n" +
    "- les questions en double ou presque identiques ;\n" +
    "- les réponses qui se contredisent ou contredisent la fiche de faits ;\n" +
    "- les réponses trop longues (plus de 150 mots) ou trop courtes (moins de 15 mots).\n\n" +
    "Données :\n<collez ici votre JSONL>",

  // Footer
  'footer.slogan': "Construisez la SI (superintelligence). Ne vous contentez pas de l’utiliser.",
  'footer.note':
    "Le nombre de tokens est calculé avec le tokeniseur o200k et reste approximatif ; d’autres familles de modèles peuvent compter 10 à 20 % différemment. Les seuils se trouvent dans src/config/thresholds.json.",

  // Theme switch
  'theme.label': 'Thème',
  'theme.light': 'Clair',
  'theme.dark': 'Sombre',
  'theme.system': 'Système',

  // Step 4: training hardware and time
  'step.compute': "Matériel et durée d’entraînement",
  'compute.intro': "La vitesse de l’entraînement dépend de votre ordinateur et du temps pendant lequel vous pouvez le laisser tourner. Ces estimations sont approximatives (elles peuvent se tromper d’un facteur 2 à 3) ; un court essai vous donnera la vitesse réelle.",
  'hw.label': "Matériel",
  'hw.cpu': "CPU uniquement",
  'hw.gpu': "GPU",
  'help.hw': "Un CPU est le processeur ordinaire présent dans tout ordinateur ou serveur. Un GPU (carte graphique) fait les calculs de l’entraînement des dizaines à des centaines de fois plus vite. Les petits modèles comme Qwen3-0.6B peuvent être affinés avec LoRA sur un CPU en une heure ou deux ; les modèles plus grands ont besoin d’un GPU.",
  'cpu.cores': "Cœurs de CPU",
  'help.cores': "Le nombre de cœurs de processeur que l’entraînement peut utiliser. Sur un serveur partagé ou un conteneur Jupyter, c’est votre part, pas toute la machine. Sous Linux, la commande cat /sys/fs/cgroup/cpu.max l’indique : « 800000 100000 » signifie 8 cœurs. La vitesse augmente presque proportionnellement au nombre de cœurs.",
  'cpu.ram': "Mémoire (RAM, Go)",
  'help.ram': "La quantité de mémoire que l’entraînement peut utiliser. Le modèle (et, pour un fine-tuning complet, tout son état d’entraînement) doit tenir en mémoire, sinon l’exécution plantera.",
  'gpu.type': "Type de GPU",
  'gpu.t4': "Entrée de gamme, 16 Go (T4, Colab gratuit)",
  'gpu.rtx': "Station de travail, 24 Go (RTX 4090, A10)",
  'gpu.a100': "Centre de données, 80 Go (A100)",
  'gpu.h100': "Centre de données dernière génération, 80 Go (H100)",
  'gpu.count': "Nombre de GPU",
  'help.gpu': "Choisissez la catégorie la plus proche de votre carte graphique. Sa mémoire (en Go) détermine quels modèles peuvent tenir, et sa catégorie détermine la vitesse. Plusieurs GPU apportent plus de mémoire et de vitesse, mais pas de façon parfaitement proportionnelle.",
  'time.label': "Temps disponible pour l’entraînement (heures)",
  'help.time': "Combien de temps vous pouvez laisser tourner l’entraînement, du début à la fin. Gardez de la marge en cas d’erreur : si l’entraînement ne se termine pas à temps, vous devrez présenter un modèle inachevé.",
  'epochs.label': "Époques (passages sur les données)",
  'help.epochs': "Une époque signifie que le modèle lit chaque conversation une fois. 2 à 3 époques est courant pour les petits jeux de données. Chaque époque supplémentaire ajoute de nouveau la même durée, et trop d’époques peuvent pousser le modèle à mémoriser au lieu d’apprendre.",

  // Training-time results
  'compute.title': "Durée d’entraînement",
  'compute.time': "Durée d’entraînement estimée",
  'compute.fits': "Terminé dans le temps imparti ?",
  'compute.yes': "Oui",
  'compute.no': "Non",
  'compute.capacity': "Nombre maximal de conversations dans votre temps",
  'compute.memory': "Mémoire",
  'mem.fits': "Tient en mémoire (environ {need} Go sur {have})",
  'mem.qlora': "Tient seulement avec QLoRA en 4 bits (environ {need} Go sur {have})",
  'mem.no': "Ne tient pas : il faut environ {need} Go, vous en avez {have}",
  'compute.summary': "Avec environ {tokens} tokens par conversation et {epochs} époques, {hardware} peut entraîner environ {capacity} conversations en {time}.",
  'compute.over': "Vos {usable} conversations utilisables demanderaient environ {need}, soit plus que les {time} dont vous disposez. Utilisez moins de conversations ou d’époques, prévoyez plus de temps, ou utilisez un GPU.",
  'compute.cappedRating': "Les {n} conversations que vous pouvez entraîner dans votre temps sont jugées : {label}.",
  'compute.limit': "limite de temps",
  'help.computeResults': "La durée d’entraînement est estimée ainsi : époques × tokens × taille du modèle ÷ vitesse du matériel. La vitesse CPU est calibrée pour que LoRA sur Qwen3-0.6B avec 8 cœurs prenne environ 60 secondes par étape de 8 conversations, comme lors du sprint de la Costa Rica Big Data School. La ligne en pointillés sur la jauge indique le nombre maximal de conversations que vous pouvez entraîner dans votre temps. Mémoire : LoRA demande environ 2,4 octets par paramètre sur un GPU (4,8 sur un CPU), QLoRA environ 0,8 et le fine-tuning complet environ 16, plus une marge pendant l’entraînement.",
  'hwname.cpu': "{n} cœurs de CPU",
  'hwname.gpu': "{n} × GPU {gpu}",
  'gpushort.t4': "type T4",
  'gpushort.rtx': "type RTX 4090",
  'gpushort.a100': "type A100",
  'gpushort.h100': "type H100",
  'dur.lessMinute': "moins d’une minute",
  'dur.minutes': "{m} min",
  'dur.hours': "{h} h {m} min",
  'dur.days': "environ {d} jours",

  // Meter guide (no dataset loaded)
  'guide.title': 'Nombre de conversations recommandé',
  'guide.text': 'Pour {method} sur un modèle de {size} : moins de {red}, c’est trop peu ; de {red} à {greenMinus}, c’est exploitable ; {green} ou plus, c’est suffisant. Chargez un jeu de données pour voir où se situe le vôtre.',

  // GPU checkbox and rerun button
  'hw.useGpu': 'Utiliser un GPU',
  'compute.rerun': 'Relancer le calcul',
  'compute.stale': 'Les réglages ont changé. Cliquez sur « Relancer le calcul » pour mettre à jour.',

  // Disk space
  'cpu.disk': 'Espace disque libre (Go)',
  'help.disk': 'Place sur le disque pour le modèle téléchargé, la copie entraînée, les exports et les points de sauvegarde. LoRA sur un petit modèle ne demande que quelques Go ; le fine-tuning complet d’un grand modèle peut en demander des centaines.',
  'compute.disk': 'Espace disque',
  'disk.fits': 'Suffisant (environ {need} Go sur {have})',
  'disk.no': 'Insuffisant : il faut environ {need} Go, vous avez {have} Go',
};

export default fr;
