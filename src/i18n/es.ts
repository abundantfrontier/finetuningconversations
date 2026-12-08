import type { Dict } from './en';

const es: Dict = {
  // Top bar & masthead
  'nav.github': 'Ver en GitHub',
  'nav.language': 'Idioma',
  'title.line1': 'Ajuste fino',
  'title.line2': 'Estimador de conversaciones',
  'tagline': 'Conoce tus datos antes de entrenar',
  'lede': 'Sube un conjunto de datos para contar cuántas conversaciones puedes usar en el ajuste fino y ver si son suficientes para el tamaño de tu modelo.',
  'privacy': '🔒 Tu archivo se lee en esta pestaña del navegador y nunca se sube a ningún lado.',
  'help.toggle': '¿Qué significa esto?',

  // Beginner intro
  'intro.summary': '¿Nuevo en el ajuste fino? Empieza aquí',
  'intro.bodyHtml':
    '<p>El <strong>ajuste fino</strong> (en inglés, <em>fine-tuning</em>) consiste en tomar un modelo de IA ya existente y entrenarlo un poco más con tus propios ejemplos, para que aprenda tu estilo, tu tema o tu tarea.</p>' +
    '<p>En los modelos de chat, cada ejemplo es una <strong>conversación</strong>: un mensaje de una persona (el <em>user</em>, o usuario) y la respuesta que quieres que el modelo aprenda a dar (el <em>assistant</em>, o asistente). Algunas conversaciones tienen varios turnos de ida y vuelta.</p>' +
    '<p>Un <strong>token</strong> es un pedacito de texto, más o menos tres cuartos de una palabra en inglés (en español, las palabras suelen ocupar algo más). Los modelos leen el texto como tokens y sus límites se miden en tokens, por eso las longitudes en esta página están en tokens.</p>' +
    '<p>Los <strong>parámetros</strong> de un modelo son los números que aprendió durante su entrenamiento original. Su cantidad (por ejemplo, 7 mil millones, que se escribe 7B) da una idea aproximada del tamaño del modelo. Suele aparecer en el nombre del modelo, como en “Llama-3.1-8B”.</p>' +
    '<p><strong>Cómo usar esta página:</strong> 1) carga tus datos, 2) ajusta los filtros si hace falta, 3) indica el modelo al que quieres hacerle ajuste fino. El medidor te dice si tienes suficientes ejemplos.</p>',

  // Step 1: dataset
  'step.dataset': 'Datos',
  'drop.promptHtml': '<strong>Suelta un archivo aquí</strong> o <span class="link">elige uno</span>',
  'drop.formats': 'JSONL, JSON, CSV o TSV · mensajes de chat, ShareGPT, instrucción/salida o columnas de prompt/respuesta',
  'samples.label': 'O prueba un ejemplo:',
  'samples.chat': 'Chat JSONL',
  'samples.qa': 'Preguntas y respuestas CSV',
  'samples.sharegpt': 'ShareGPT JSON',
  'samples.text': 'Texto plano',
  'help.dataset':
    'Tu archivo ya debe contener conversaciones. Formatos comunes: un archivo JSONL donde cada línea es una conversación con una lista de mensajes; un archivo JSON con una lista de conversaciones; o una hoja de cálculo guardada como CSV o TSV con una columna para la pregunta (el prompt, es decir, la instrucción que recibe el modelo) y otra para la respuesta. Si solo tienes documentos o notas, primero conviértelos en pares de pregunta y respuesta. ¿No estás seguro? Prueba un archivo de ejemplo para ver qué funciona.',

  // Loading status
  'status.reading': 'Leyendo {name}…',
  'status.progress': '{stage}: {done} de {total}',
  'status.error': 'No se pudo leer este archivo: {message}',
  'stage.read': 'Leyendo el archivo',
  'stage.parse': 'Analizando los registros',
  'stage.tokenizer': 'Cargando el tokenizador',
  'stage.tokens': 'Contando tokens',

  // Detection
  'detect.records': '{n} registros',
  'detect.parseErrors': 'No se pudieron leer {n} líneas',
  'format.openai-messages': 'Mensajes de chat (role / content)',
  'format.sharegpt': 'ShareGPT (from / value)',
  'format.alpaca': 'Instrucción / entrada / salida (estilo Alpaca)',
  'format.prompt-response': 'Pares de prompt / respuesta',
  'format.csv-paired': 'Tabla con columnas de prompt y respuesta',
  'format.csv-long': 'Tabla con un mensaje por fila',
  'format.csv-messages-column': 'Tabla con una columna de mensajes en JSON',
  'msg.notConversations': 'Ninguno de los {n} registros parece una conversación.',
  'msg.fieldsFound': 'Campos encontrados: {keys}.',
  'msg.expected': 'Se esperaban campos como messages, conversations, instruction/output o prompt/response.',
  'msg.noRecords': 'No se encontraron registros en este archivo.',
  'msg.mapColumns': 'No pudimos saber qué columnas tienen el prompt y la respuesta (columnas: {columns}). Asígnalas abajo.',
  'msg.plainText':
    'Esto parece texto plano, no conversaciones. Esta herramienta solo cuenta datos que ya están en forma de conversación: registros de chat en JSONL/JSON, o un CSV/TSV con columnas de prompt y respuesta. Primero convierte el texto en pares de pregunta y respuesta.',
  'preview.summary': 'Ver las primeras conversaciones',
  'preview.empty': '(vacío)',

  // Column mapping
  'map.summary': 'Asignación de columnas',
  'map.layout': 'Estructura',
  'map.paired': 'Un par prompt/respuesta por fila',
  'map.long': 'Un mensaje por fila',
  'map.prompt': 'Columna del prompt',
  'map.response': 'Columna de la respuesta',
  'map.context': 'Columna de entrada adicional',
  'map.system': 'Columna del prompt de sistema',
  'map.id': 'Columna del ID de conversación',
  'map.role': 'Columna del rol',
  'map.content': 'Columna del mensaje',
  'map.none': '(ninguna)',
  'map.apply': 'Aplicar asignación',
  'help.mapping':
    'Indica a la página qué columna tiene el mensaje de la persona (el prompt) y cuál tiene la respuesta. Una columna de entrada adicional se añade al prompt, y una columna de prompt de sistema contiene instrucciones fijas, como “Eres un asistente útil”. Elige “Un mensaje por fila” si cada fila es un solo mensaje con un ID de conversación y un rol, como user o assistant.',

  // Step 2: filters
  'step.filters': 'Filtros',
  'filters.intro': 'Los filtros quitan ejemplos que no ayudarían al entrenamiento. Los valores predeterminados funcionan bien en la mayoría de los casos.',
  'minTokens.label': 'Longitud mínima (tokens)',
  'help.minTokens':
    'Las conversaciones más cortas que esto no se cuentan. Los intercambios muy breves, como “hola” y “buenas”, casi no le enseñan nada al modelo. 16 tokens equivalen más o menos a una oración corta.',
  'maxTokens.label': 'Longitud máxima (tokens)',
  'maxTokens.hint': 'Normalmente, la longitud de contexto de tu entrenamiento.',
  'help.maxTokens':
    'Las conversaciones más largas que esto no se cuentan, porque durante el entrenamiento el modelo no puede leer más allá de su límite (su “longitud de contexto”) y el final quedaría cortado. Revisa la configuración de tu modelo o de tu herramienta de entrenamiento; 2.048, 4.096 y 8.192 son valores comunes. Si no estás seguro, deja 8.192.',
  'dedupe.label': 'Quitar duplicados exactos',
  'help.dedupe':
    'Omite las conversaciones que son exactamente iguales a una anterior. Los ejemplos repetidos hacen que el modelo los memorice en lugar de aprender de forma general, y hacen que el conjunto de datos parezca más grande de lo que es. Déjalo activado.',
  'sample.summary': 'Este archivo es una muestra de un conjunto de datos más grande',
  'fullRecords.label': 'Registros en el conjunto completo (líneas o filas)',
  'fullRecords.placeholder': 'p. ej., 250000',
  'fullRecords.hint': 'El porcentaje aprovechable de esta muestra se aplica al total.',
  'help.fullRecords':
    'Si subiste solo una parte de tus datos (por ejemplo, las primeras 1.000 líneas de un archivo grande), indica cuántas líneas o filas tiene el conjunto completo. La página mide qué parte de la muestra se puede usar y supone la misma proporción para todo el conjunto. Una muestra más grande y más aleatoria da una mejor estimación.',

  // Step 3: model
  'step.model': 'Modelo',
  'params.label': 'Parámetros',
  'unit.billion': 'mil millones',
  'unit.million': 'millones',
  'unit.aria': 'Unidad',
  'params.error': 'Escribe un número como 7, 1.5 o 350M.',
  'presets.aria': 'Tamaños de modelo comunes',
  'help.params':
    'El tamaño del modelo al que quieres hacerle ajuste fino. Suele estar en el nombre: “Llama-3.1-8B” tiene 8 mil millones de parámetros y “Qwen2.5-0.5B” tiene 0,5 mil millones (500 millones). La B viene de billion, que en inglés significa mil millones. Los modelos más grandes ya saben más, así que normalmente necesitan menos ejemplos para aprender algo nuevo.',
  'method.label': 'Método de ajuste fino',
  'method.lora': 'LoRA / QLoRA (adaptadores)',
  'method.full': 'Ajuste fino completo',
  'help.method':
    'LoRA y QLoRA entrenan un pequeño complemento (un “adaptador”) mientras el modelo original queda intacto. Son más baratos, a menudo caben en una sola tarjeta gráfica y son lo que usa la mayoría de la gente. El ajuste fino completo modifica todos los parámetros del modelo; requiere mucha más capacidad de cómputo y unas 5 veces más ejemplos para no dañar lo que el modelo ya sabe. Si no estás seguro, elige LoRA.',
  'task.label': 'Qué le quieres enseñar',
  'task.style': 'Tono, estilo o formato de salida',
  'task.domain': 'Conocimiento de un área o una tarea concreta',
  'task.skill': 'Una habilidad nueva o razonamiento complejo',
  'help.taskHtml':
    '<strong>Tono, estilo o formato de salida:</strong> que las respuestas suenen de cierta manera o sigan una estructura fija. Es lo más fácil; necesita la menor cantidad de ejemplos.<br>' +
    '<strong>Conocimiento de un área o una tarea concreta:</strong> responder preguntas sobre tu tema o hacer bien un trabajo específico, como responder a clientes en soporte.<br>' +
    '<strong>Una habilidad nueva o razonamiento complejo:</strong> algo que el modelo todavía no sabe hacer, como resolver problemas en varios pasos. Es lo que más ejemplos necesita.',

  // Step 4: results
  'step.results': 'Resultados',
  'results.empty': 'Carga un conjunto de datos para ver los resultados.',
  'results.nothing': 'No hay conversaciones que contar en este archivo. Mira la nota en la sección Datos.',
  'hero.usable': 'Conversaciones aprovechables',
  'hero.projected': 'Conversaciones aprovechables estimadas (conjunto completo)',
  'hero.sub': 'de {found} conversaciones encontradas en {records} registros',
  'hero.subSample': '{usable} aprovechables de {records} registros en esta muestra ({pct}), aplicado a {full} registros',
  'level.red': 'Muy pocas',
  'level.yellow': 'Aceptable',
  'level.green': 'Suficientes',
  'method.loraShort': 'LoRA',
  'method.fullShort': 'ajuste fino completo',
  'explain.red': 'Muy pocas para {method} en un modelo de {size}. Apunta a por lo menos {red}, y a {green} o más para resultados sólidos.',
  'explain.yellow': 'Aceptable para {method} en un modelo de {size}. Se recomiendan {green} o más para resultados sólidos.',
  'explain.green': 'Suficientes para {method} en un modelo de {size} (verde desde {green}). Ahora conviene invertir el esfuerzo en la calidad y la variedad.',
  'rating.downgraded':
    'Se bajó un nivel la calificación porque la conversación mediana tiene solo {median} tokens (menos de {min}); los ejemplos muy cortos le enseñan poco al modelo.',
  'meter.needParams': 'Escribe la cantidad de parámetros del modelo para ver la calificación.',
  'meter.zoneRed': 'Muy pocas: menos de {n}',
  'meter.zoneYellow': 'Aceptable: de {a} a {b}',
  'meter.zoneGreen': 'Suficientes: {n} o más',
  'meter.aria': '{count} conversaciones: {label}. Rojo por debajo de {red}, verde desde {green}.',
  'meter.note':
    'ℹ️ Los modelos más grandes aprenden con menos ejemplos, por eso los umbrales bajan a medida que sube la cantidad de parámetros. Son un punto de partida, no una garantía: 1.000 conversaciones limpias y variadas valen más que 10.000 con ruido.',
  'help.meterHtml':
    '<strong>Rojo, muy pocas:</strong> probablemente el modelo no aprenderá el patrón de forma confiable o solo memorizará tus ejemplos. Reúne más antes de entrenar.<br>' +
    '<strong>Amarillo, aceptable:</strong> suficiente para probar y ver resultados, pero la calidad puede ser irregular.<br>' +
    '<strong>Verde, suficientes:</strong> una buena cantidad. Ahora importa más mejorar la calidad y la variedad de tus ejemplos que agregar más.<br>' +
    'El marcador muestra tu cantidad. La escala crece por múltiplos (10, 100, 1.000…) para que quepan tanto los números pequeños como los grandes.',
  'kpi.totalTokens': 'Tokens totales',
  'kpi.median': 'Longitud mediana',
  'kpi.p95': 'Percentil 95',
  'kpi.turns': 'Turnos promedio',
  'kpi.tok': '{n} tok',
  'help.kpiHtml':
    '<strong>Tokens totales:</strong> el tamaño de todas las conversaciones aprovechables juntas; el tiempo y el costo del entrenamiento crecen con él.<br>' +
    '<strong>Longitud mediana:</strong> la mitad de las conversaciones son más cortas que esto y la otra mitad, más largas.<br>' +
    '<strong>Percentil 95:</strong> solo 1 de cada 20 conversaciones es más larga que esto. Es útil para elegir la longitud máxima.<br>' +
    '<strong>Turnos promedio:</strong> cantidad media de mensajes por conversación; 2 significa una pregunta y una respuesta.',
  'hist.title': 'Longitud de las conversaciones',
  'hist.axis': 'tokens por conversación',
  'hist.aria': 'Histograma de la longitud de las conversaciones en tokens',
  'hist.table': 'Ver como tabla',
  'hist.colTokens': 'Tokens',
  'hist.colConvs': 'Conversaciones',
  'hist.none': 'No hay conversaciones aprovechables.',
  'hist.tip': '{range} tokens: {n} conversaciones',
  'help.hist':
    'Cada barra muestra cuántas conversaciones caen en un rango de longitud. Una barra alta en el extremo izquierdo indica muchos ejemplos muy cortos; una barra alta en el extremo derecho indica muchos largos, que quizá necesiten una longitud máxima mayor.',
  'drops.title': 'Descartadas',
  'drops.none': 'No se descartó nada.',
  'help.drops':
    'Las conversaciones que no se contaron y por qué. Para contar, una conversación necesita al menos un mensaje del user seguido de una respuesta del assistant, y debe pasar los filtros del paso 2.',
  'drop.unrecognized': 'No se puede leer como conversación',
  'drop.empty': 'Vacía',
  'drop.no_pair': 'No hay un turno del user seguido de una respuesta del assistant',
  'drop.duplicate': 'Duplicado exacto',
  'drop.too_short': 'Más corta que la longitud mínima',
  'drop.too_long': 'Más larga que la longitud máxima',
  'warn.unknownRoles':
    '{n} conversaciones aprovechables tienen turnos con un rol no reconocido. Revisa que los roles sean user / assistant / system.',
  'warn.approx': 'No se pudo cargar el tokenizador, así que el conteo de tokens usa una estimación de 4 caracteres por token.',
  'warn.smallSample': 'La muestra tiene menos de 100 registros, así que la estimación puede estar muy desviada.',
  'dl.md': 'Descargar informe (Markdown)',
  'dl.json': 'Descargar informe (JSON)',

  // Report (Markdown download)
  'report.title': 'Estimación de conversaciones para ajuste fino',
  'report.file': 'Archivo',
  'report.unrecognized': 'no reconocido',
  'report.records': '{n} registros',
  'report.usable': 'Conversaciones aprovechables',
  'report.projected': '{n} estimadas para el conjunto completo',
  'report.model': 'Modelo',
  'report.modelValue': '{size} parámetros, {method}, tarea: {task}',
  'report.rating': 'Calificación',
  'report.ratingValue': '{label} (rojo por debajo de {red}, verde desde {green})',
  'report.note': 'Nota',
  'report.tokens': 'Tokens',
  'report.mean': 'Media',
  'report.filters': 'Filtros: de {min} a {max} tokens, duplicados {dedupe}. Tokenizador: {tokenizer}.',
  'report.removed': 'eliminados',
  'report.kept': 'conservados',

  // Demo button
  'demo.button': 'Prueba la demo de la Costa Rica Big Data School',
  'demo.hint':
    'Carga 100 conversaciones sobre la CRBDS 2026 y completa todos los ajustes del sprint de ajuste fino de la escuela: un modelo Qwen3-0.6B entrenado con LoRA solo con CPU, en menos de 3 horas.',

  // Generate a dataset with AI
  'gen.summary': '¿Todavía no tienes datos? Prompts para que una IA generativa los escriba por ti',
  'gen.intro':
    'Escribe tu tema, elige un paso de la lista y copia el prompt en cualquier chat de IA (ChatGPT, Claude, Gemini y otros). Sigue los pasos en orden dentro del mismo chat. Guarda las conversaciones que escriba en un archivo .jsonl y cárgalo arriba.',
  'gen.topic': 'Tema',
  'gen.topicPlaceholder': 'p. ej., la Costa Rica Big Data School',
  'gen.audience': '¿Quién usará el chatbot?',
  'gen.audiencePlaceholder': 'p. ej., participantes que vienen por primera vez',
  'gen.count': 'Conversaciones que escribir',
  'gen.step': 'Prompt',
  'gen.copy': 'Copiar prompt',
  'gen.copied': '¡Copiado!',
  'gen.defaultTopic': 'mi tema',
  'gen.defaultAudience': 'principiantes',
  'gen.warning':
    '⚠️ La IA puede inventar datos que suenan correctos. Verifica cada respuesta con una fuente confiable antes de entrenar con ella, y nunca incluyas datos privados o personales.',
  'gen.facts.title': '1. Crea una hoja de datos',
  'gen.facts.text':
    'Estoy creando un conjunto de datos de entrenamiento para un chatbot pequeño sobre {topic}, dirigido a {audience}.\n\n' +
    'Haz una lista de los 40 datos más importantes sobre {topic} por los que preguntarían {audience}. Escribe cada dato como una sola oración corta y sencilla. Agrupa los datos bajo 4 a 6 títulos. Después de cada dato, indica una fuente pública confiable (organización y título de la página) donde se pueda comprobar. Si no estás seguro de que un dato sea correcto, no lo incluyas.',
  'gen.system.title': '2. Escribe el prompt de sistema',
  'gen.system.text':
    'Escribe un prompt de sistema para un chatbot que ayude a {audience} a entender {topic}.\n\n' +
    'Usa 3 o 4 oraciones que indiquen: el papel del bot; su tono (sencillo, amable, respuestas cortas); lo que no debe hacer; y lo que dice cuando no sabe algo. Devuelve solo el texto del prompt de sistema.',
  'gen.conversations.title': '3. Escribe las conversaciones (JSONL)',
  'gen.conversations.text':
    'Con la hoja de datos y el prompt de sistema anteriores, escribe {count} conversaciones de entrenamiento para un chatbot sobre {topic} dirigido a {audience}.\n\n' +
    'Formato de salida JSONL: un objeto JSON por línea, nada más, sin bloques de código. Cada línea debe verse exactamente así:\n' +
    '{"messages": [{"role": "system", "content": "<el prompt de sistema>"}, {"role": "user", "content": "<una pregunta>"}, {"role": "assistant", "content": "<la respuesta>"}]}\n\n' +
    'Reglas:\n' +
    '- Usa el mismo prompt de sistema en todas las líneas.\n' +
    '- Varía la forma de preguntar: preguntas cortas y largas, informales y formales, algunas con pequeños errores de escritura, como las escribirían {audience} de verdad.\n' +
    '- Las respuestas tienen entre 40 y 120 palabras, son precisas y usan solo datos de la hoja de datos.\n' +
    '- Más o menos 1 de cada 5 conversaciones agrega una pregunta de seguimiento y su respuesta (más mensajes user/assistant en la misma línea).\n' +
    '- Nunca repitas una pregunta.\n' +
    '- Si la respuesta se alarga, detente después de 50 líneas y espera a que yo diga «continúa».',
  'gen.paraphrase.title': '4. Agrega más formas de preguntar',
  'gen.paraphrase.text':
    'Abajo hay líneas de mis datos de entrenamiento sobre {topic} en JSONL. Para cada línea, escribe 3 líneas nuevas en las que el user pregunte lo mismo de otra manera, como lo harían {audience}: con otras palabras, otra longitud y otro nivel de formalidad. Mantén el significado y la respuesta del assistant exactamente iguales. Devuelve solo JSONL en el mismo formato.\n\n' +
    'Líneas:\n<pega aquí entre 10 y 20 líneas de tu JSONL>',
  'gen.boundaries.title': '5. Enséñale lo que no debe responder',
  'gen.boundaries.text':
    'Escribe 25 conversaciones de entrenamiento más para el chatbot sobre {topic}, en el mismo formato JSONL y con el mismo prompt de sistema.\n\n' +
    'En cada una, {audience} pregunta algo que el bot no debería responder: una pregunta que no tiene que ver con {topic}, una solicitud de consejo personal, médico, legal o financiero, o un dato que no está en la hoja de datos. El assistant responde con amabilidad en 1 a 3 oraciones, dice en qué no puede ayudar e indica quién sí puede (un profesional, una oficina oficial o la fuente original).',
  'gen.check.title': '6. Revisa la calidad',
  'gen.check.text':
    'Revisa estos datos de entrenamiento en JSONL para un chatbot sobre {topic}. Haz una lista, con el número de línea y una corrección sugerida para cada caso, de:\n' +
    '- líneas que no son JSON válido;\n' +
    '- líneas a las que les falta un mensaje system, user o assistant;\n' +
    '- preguntas duplicadas o casi duplicadas;\n' +
    '- respuestas que se contradicen entre sí o con la hoja de datos;\n' +
    '- respuestas demasiado largas (más de 150 palabras) o demasiado cortas (menos de 15 palabras).\n\n' +
    'Datos:\n<pega aquí tu JSONL>',

  // Footer
  'footer.slogan': 'Construye SI. No te limites a usarla.',
  'footer.note':
    'El conteo de tokens usa el tokenizador o200k y es aproximado; otras familias de modelos pueden contar entre un 10 % y un 20 % distinto. Los umbrales están en src/config/thresholds.json.',

  // Theme switch
  'theme.label': 'Tema',
  'theme.light': 'Claro',
  'theme.dark': 'Oscuro',
  'theme.system': 'Sistema',

  // Step 4: training hardware and time
  'step.compute': 'Equipo y tiempo de entrenamiento',
  'compute.intro': 'La velocidad del entrenamiento depende de tu computadora y de cuánto tiempo puedas dejarlo correr. Estas estimaciones son aproximadas (pueden desviarse entre 2 y 3 veces); una prueba corta te dirá la velocidad real.',
  'hw.label': 'Equipo',
  'hw.cpu': 'Solo CPU',
  'hw.gpu': 'GPU',
  'help.hw': 'La CPU es el procesador normal que tiene cualquier computadora o servidor. Una GPU (tarjeta gráfica) hace los cálculos del entrenamiento de decenas a cientos de veces más rápido. Los modelos pequeños, como Qwen3-0.6B, se pueden ajustar con LoRA en una CPU en una o dos horas; los modelos más grandes necesitan una GPU.',
  'cpu.cores': 'Núcleos de CPU',
  'help.cores': 'Cuántos núcleos del procesador puede usar el entrenamiento. En un servidor compartido o en un contenedor de Jupyter, es tu parte asignada, no la máquina completa. En Linux, cat /sys/fs/cgroup/cpu.max lo muestra: "800000 100000" significa 8 núcleos. La velocidad aumenta casi en la misma proporción que la cantidad de núcleos.',
  'cpu.ram': 'Memoria (RAM, GB)',
  'help.ram': 'Cuánta memoria puede usar el entrenamiento. El modelo, y en el ajuste fino completo todo su estado de entrenamiento, debe caber en la memoria; si no, el proceso se cae.',
  'gpu.type': 'Tipo de GPU',
  'gpu.t4': 'Básica, 16 GB (T4, Colab gratis)',
  'gpu.rtx': 'Estación de trabajo, 24 GB (RTX 4090, A10)',
  'gpu.a100': 'Centro de datos, 80 GB (A100)',
  'gpu.h100': 'Centro de datos de última generación, 80 GB (H100)',
  'gpu.count': 'Cantidad de GPU',
  'help.gpu': 'Elige la categoría más parecida a tu tarjeta gráfica. Su memoria (GB) determina qué modelos caben, y su categoría determina la velocidad. Varias GPU suman memoria y velocidad, aunque no de forma perfecta.',
  'time.label': 'Tiempo disponible para entrenar (horas)',
  'help.time': 'Cuánto tiempo puedes dejar correr el entrenamiento, de principio a fin. Deja margen para imprevistos: si el entrenamiento no termina a tiempo, tendrás que presentar un modelo sin terminar.',
  'epochs.label': 'Épocas (pasadas por los datos)',
  'help.epochs': 'Una época significa que el modelo lee cada conversación una vez. Lo habitual con conjuntos de datos pequeños es de 2 a 3. Cada época extra suma de nuevo el mismo tiempo, y demasiadas pueden hacer que el modelo memorice en lugar de aprender.',

  // Training-time results
  'compute.title': 'Tiempo de entrenamiento',
  'compute.time': 'Tiempo de entrenamiento estimado',
  'compute.fits': '¿Termina a tiempo?',
  'compute.yes': 'Sí',
  'compute.no': 'No',
  'compute.capacity': 'Máximo de conversaciones que caben en tu tiempo',
  'compute.memory': 'Memoria',
  'mem.fits': 'Cabe (unos {need} de {have} GB)',
  'mem.qlora': 'Solo cabe con QLoRA de 4 bits (unos {need} de {have} GB)',
  'mem.no': 'No cabe: necesita unos {need} GB y tienes {have} GB',
  'compute.summary': 'Con unos {tokens} tokens por conversación y {epochs} épocas, con {hardware} puedes entrenar unas {capacity} conversaciones en {time}.',
  'compute.over': 'Tus {usable} conversaciones aprovechables necesitarían {need}, más que el tiempo que tienes ({time}). Usa menos conversaciones o épocas, date más tiempo o usa una GPU.',
  'compute.cappedRating': 'Las {n} conversaciones que puedes entrenar en tu tiempo se califican como: {label}.',
  'compute.limit': 'límite de tiempo',
  'help.computeResults': 'El tiempo de entrenamiento se estima como épocas × tokens × tamaño del modelo ÷ velocidad del equipo. La velocidad de la CPU está calibrada para que LoRA con Qwen3-0.6B y 8 núcleos tarde unos 60 segundos por paso de 8 conversaciones, como en el sprint de la Costa Rica Big Data School. La línea discontinua del medidor marca el máximo de conversaciones que puedes entrenar en tu tiempo. Memoria: LoRA necesita unos 2,4 bytes por parámetro en una GPU (4,8 en una CPU), QLoRA unos 0,8 y el ajuste fino completo unos 16, más un margen adicional durante el entrenamiento.',
  'hwname.cpu': '{n} núcleos de CPU',
  'hwname.gpu': '{n} × GPU {gpu}',
  'gpushort.t4': 'tipo T4',
  'gpushort.rtx': 'tipo RTX 4090',
  'gpushort.a100': 'tipo A100',
  'gpushort.h100': 'tipo H100',
  'dur.lessMinute': 'menos de 1 minuto',
  'dur.minutes': '{m} min',
  'dur.hours': '{h} h {m} min',
  'dur.days': 'unos {d} días',

  // Meter guide (no dataset loaded)
  'guide.title': 'Número de conversaciones sugerido',
  'guide.text': 'Para {method} en un modelo de {size}: menos de {red} son muy pocas, de {red} a {greenMinus} es aceptable y {green} o más son suficientes. Carga un conjunto de datos para ver dónde queda el tuyo.',

  // GPU checkbox and rerun button
  'hw.useGpu': 'Usar una GPU',
  'compute.rerun': 'Recalcular resultados',
  'compute.stale': 'Cambiaste la configuración. Haz clic en «Recalcular resultados» para actualizar.',

  // Disk space
  'cpu.disk': 'Espacio libre en disco (GB)',
  'help.disk': 'Espacio en disco para el modelo descargado, la copia entrenada, las exportaciones y los puntos de control. LoRA en un modelo pequeño necesita solo unos pocos GB; el ajuste fino completo de un modelo grande puede necesitar cientos.',
  'compute.disk': 'Espacio en disco',
  'disk.fits': 'Suficiente (unos {need} de {have} GB)',
  'disk.no': 'No alcanza: necesita unos {need} GB y tienes {have} GB',
};

export default es;
