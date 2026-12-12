if (typeof TOPICS !== "undefined" && Array.isArray(TOPICS)) {
  [
    "IA: Avances y Retrasos",
    "IA: Preocupaciones y Ética",
    "IA: Cómo Usarla Bien",
    "IA: Qué Puedes Crear",
    "IA: Retos Diarios"
  ].forEach(topic => {
    if (!TOPICS.includes(topic)) TOPICS.push(topic);
  });
}

window.BENTODEEP_EXTRA_BOOKS = (window.BENTODEEP_EXTRA_BOOKS || []).concat([
  /* ==================== 1. IA: AVANCES Y RETRASOS ==================== */
  {
    id: "ai-reasoning-era",
    title: "De predecir palabras a razonar",
    author: "Cuaderno Técnico BentoDeep",
    year: 2026,
    topic: "IA: Avances y Retrasos",
    accent: "#28587B",
    pattern: "prism",
    readTime: "8 min",
    summary: "Cómo evolucionaron los modelos de lenguaje hacia el razonamiento en tiempo de inferencia y dónde siguen chocando contra paredes reales.",
    ideas: [
      {
        id: "air-1",
        title: "Cómputo en tiempo de pensamiento: pensar más antes de responder (Página 1/2)",
        body: "Los primeros modelos conversacionales respondían de golpe, token a token, con el mismo esfuerzo tanto si les preguntabas la capital de Francia como si les pedías depurar una arquitectura compleja. El gran salto reciente llegó al darles un espacio interno de razonamiento antes de emitir la respuesta final.\n\nAl descomponer problemas, probar hipótesis y corregir sus propios callejones sin salida en silencio, los modelos mejoraron drásticamente en matemáticas, programación y planificación lógica sin depender únicamente de hacerse más grandes.",
        dailyAction: "Cuando uses una IA para un problema complejo hoy, elige un modo con razonamiento o pídele explícitamente que liste supuestos y verifique casos límite antes de darte la solución final.",
        bullets: [
          "Usa modelos rápidos para tareas simples (resumir, formatear) y modelos de razonamiento para decisiones o arquitectura.",
          "Más tiempo de pensamiento mejora la lógica, pero también aumenta la latencia y el coste.",
          "Si el problema es ambiguo, razonar más sobre una premisa mal planteada solo produce un error más elaborado."
        ],
        question: "¿Qué cambió cuando los modelos pasaron de responder al instante a dedicar cómputo al razonamiento previo?"
      },
      {
        id: "air-2",
        title: "El muro de los datos y la energía: por qué el progreso se frena (Página 2/2)",
        body: "Mientras las demostraciones parecen mágicas, el avance real enfrenta retrasos físicos difíciles de esquivar. Ya se ha consumido casi todo el texto humano de alta calidad disponible en internet, lo que obliga a entrenar con datos sintéticos que pueden degradar la diversidad si no se filtran con extremo cuidado.\n\nA eso se suma el cuello de botella eléctrico y de memoria: construir centros de datos, refrigerarlos y conseguir suficiente electricidad estable lleva años, no meses.",
        dailyAction: "Cuando leas titulares prometiendo que una IA nueva 'lo reemplazará todo el mes que viene', pregúntate qué límite físico (coste, fiabilidad o integración) frena su uso diario real.",
        bullets: [
          "Los datos sintéticos sirven en dominios verificables (código, matemáticas), pero pierden matiz en temas abiertos.",
          "El coste energético por consulta empuja a la industria hacia modelos más pequeños y especializados.",
          "Entre un demo impresionante en vídeo y una herramienta fiable al 99,9% suele haber años de ingeniería."
        ],
        question: "¿Qué dos cuellos de botella físicos y de datos están frenando el escalado infinito de los modelos actuales?"
      },
      {
        id: "air-3",
        title: "Multimodalidad nativa: ver, oír y actuar en un solo flujo",
        body: "Antes había que encadenar piezas separadas: un modelo pasaba audio a texto, otro leía el texto y un tercero generaba voz, perdiendo tono, pausas y contexto visual por el camino. Los modelos multimodales nativos procesan imagen, audio y texto en el mismo espacio interno.\n\nEsto permite apuntar con la cámara a un cuadro eléctrico, una partitura o un fallo en pantalla y mantener una conversación fluida en tiempo real, aunque todavía fallan en conteo espacial preciso y lectura de planos muy densos.",
        dailyAction: "Haz una foto hoy a un esquema, etiqueta técnica o página de apuntes y pide a tu IA que te explique los tres puntos más importantes y comprueba si leyó bien todos los números.",
        bullets: [
          "Verifica siempre cifras pequeñas, cables o textos borrosos: la visión artificial aún inventa detalles cuando no ve claro.",
          "La voz en tiempo real brilla para practicar idiomas y repasar temas caminando.",
          "Combinar captura de pantalla + pregunta concreta ahorra párrafos enteros de explicación."
        ],
        question: "¿Qué ventaja tiene la multimodalidad nativa frente a encadenar herramientas separadas de voz, imagen y texto?"
      }
    ]
  },
  {
    id: "ai-agents-reality",
    title: "Agentes autónomos: promesa y brecha real",
    author: "Cuaderno Técnico BentoDeep",
    year: 2026,
    topic: "IA: Avances y Retrasos",
    accent: "#2F4858",
    pattern: "orbit",
    readTime: "7 min",
    summary: "Por qué los agentes que usan herramientas y navegadores son el gran avance actual y por qué todavía requieren supervisión humana.",
    ideas: [
      {
        id: "aag-1",
        title: "El salto de chatear a ejecutar acciones con herramientas",
        body: "Un chat tradicional solo devuelve texto que tú tienes que copiar y pegar. Un agente combina un modelo de lenguaje con acceso a herramientas (buscar en la web, leer archivos, ejecutar código, consultar calendarios) en un bucle de observar, planificar y actuar.\n\nCuando funciona bien en tareas acotadas —como buscar documentación, refactorizar un proyecto o cruzar tablas— ahorra horas enteras de trabajo mecánico.",
        dailyAction: "Identifica una tarea repetitiva de varios pasos que haces en tu ordenador y divídela en subtareas claras para ver qué partes puede ejecutar ya un asistente con herramientas y cuáles debes aprobar tú.",
        bullets: [
          "Los agentes brillan en flujos con verificación automática (compilar código, ejecutar tests, validar JSON).",
          "Sin límites claros de pasos y permisos, un agente puede entrar en bucles costosos.",
          "Definir bien el estado inicial y el criterio de éxito importa más que el modelo elegido."
        ],
        question: "¿En qué tipo de tareas funcionan mejor los agentes autónomos hoy en día?"
      },
      {
        id: "aag-2",
        title: "La matemática cruel de los errores acumulados",
        body: "Si un agente acierta el 95% de las veces en cada paso individual, parece impresionante. Pero en un flujo autónomo de 20 pasos seguidos sin supervisión, la probabilidad de completar todo sin un solo fallo cae por debajo del 36%.\n\nEsa brecha de fiabilidad explica el gran retraso entre las demos virales de 'empleados virtuales' y su adopción real en empresas donde un error en una factura o en un correo enviado a un cliente sale carísimo.",
        dailyAction: "En cualquier automatización con IA que montes, coloca siempre un punto de confirmación humana antes de acciones irreversibles (enviar correos, borrar archivos o publicar).",
        bullets: [
          "Prefiere flujos cortos de 3 a 5 pasos con checkpoints visibles antes que autonomía total ciega.",
          "Pide al agente que genere borradores y planes antes de tocar nada en producción.",
          "La fiabilidad real viene de rodear a la IA de reglas deterministas y validaciones clásicas."
        ],
        question: "¿Por qué una precisión del 95% por paso resulta insuficiente para flujos largos totalmente autónomos?"
      },
      {
        id: "aag-3",
        title: "Memoria de contexto larga no equivale a comprensión profunda",
        body: "Las ventanas de contexto han crecido hasta aceptar libros enteros o repositorios completos de código en una sola consulta. Sin embargo, meter cientos de páginas mezcladas degrada la atención del modelo hacia los detalles enterrados en medio ('lost in the middle').\n\nSeleccionar y estructurar únicamente el contexto relevante sigue venciendo a volcar carpetas enteras sin filtro.",
        dailyAction: "Antes de subir diez archivos largos a una conversación, limpia el contexto: pasa solo los fragmentos relevantes y un índice de tres líneas explicando qué debe buscar.",
        bullets: [
          "Abre chats nuevos cuando cambies de tarea para evitar contaminación de contexto antiguo.",
          "Los resúmenes intermedios limpios mantienen la precisión en sesiones largas.",
          "La ingeniería de contexto (qué información exacta das) pesa más que buscar trucos mágicos de redacción."
        ],
        question: "¿Por qué volcar demasiada información irrelevante empeora las respuestas aunque quepa en la ventana de contexto?"
      }
    ]
  },
  {
    id: "ai-local-edge",
    title: "IA Local y Modelos Pequeños",
    author: "Cuaderno Técnico BentoDeep",
    year: 2026,
    topic: "IA: Avances y Retrasos",
    accent: "#2E6F56",
    pattern: "grid",
    readTime: "7 min",
    summary: "Cómo la cuantización y los modelos compactos permiten correr IA sin internet en portátiles y tablets, y qué compromisos implican.",
    ideas: [
      {
        id: "ail-1",
        title: "Modelos pequeños bien entrenados compiten con gigantes de hace dos años",
        body: "Gracias a la destilación de conocimiento y la cuantización (reducir la precisión numérica de los pesos del modelo sin destruir su calidad), modelos de 3B a 14B de parámetros corren hoy en hardware doméstico sin conexión.\n\nNo reemplazan a los modelos frontera para problemas abiertos muy complejos, pero resuelven con solvencia resúmenes privados, traducción, clasificación de notas y ayuda rápida de código sin depender de cuotas ni servidores.",
        dailyAction: "Clasifica tus usos diarios de IA en dos listas: tareas que requieren máxima inteligencia en la nube y tareas privadas o rutinarias que podrías mover a un modelo local offline.",
        bullets: [
          "La cuantización a 4 bits reduce casi a una cuarta parte la memoria RAM necesaria con mínima pérdida práctica.",
          "Un modelo pequeño especializado en una tarea concreta suele ser más rápido y predecible que uno gigante.",
          "Correr en local elimina suscripciones, límites de mensajes y fuga de datos personales."
        ],
        question: "¿Qué técnica permite que modelos potentes quepan en la memoria RAM de un portátil o tablet?"
      },
      {
        id: "ail-2",
        title: "El cuello de botella del hardware doméstico: ancho de banda de memoria",
        body: "Al ejecutar IA en local, el límite rara vez es solo el procesador: la velocidad de generación depende sobre todo de cuán rápido puede leer tu dispositivo los pesos del modelo desde la memoria RAM o VRAM.\n\nPor eso un equipo con 8 GB de RAM se satura enseguida si cargas modelos demasiado grandes, mientras que elegir modelos ligeros de 3B-4B cuantizados ofrece una experiencia fluida y útil.",
        dailyAction: "Si pruebas modelos locales en un dispositivo con RAM limitada, ajusta el tamaño del modelo por debajo del 50% de tu memoria libre y reduce la ventana de contexto para evitar tirones.",
        bullets: [
          "Cierra navegadores pesados antes de cargar un modelo local si trabajas con memoria justa.",
          "La GPU o NPU integrada acelera drásticamente el tiempo de respuesta frente a usar solo CPU.",
          "El futuro híbrido combina IA local para privacidad y velocidad con IA en la nube solo cuando hace falta potencia extra."
        ],
        question: "¿Por qué la memoria disponible y su ancho de banda limitan más la IA local que la velocidad pura de CPU?"
      },
      {
        id: "ail-3",
        title: "Open weights frente a modelos cerrados: soberanía tecnológica",
        body: "Cuando construyes tus flujos de trabajo sobre un modelo cerrado en la nube, una subida de precio, un cambio de política o un ajuste silencioso de comportamiento puede romper tu herramienta de un día para otro.\n\nLos modelos de pesos abiertos te permiten congelar una versión exacta que funciona bien para tu caso y mantener el control total sobre tu pila tecnológica.",
        dailyAction: "Guarda tus prompts y plantillas importantes en archivos locales Markdown independientes de cualquier plataforma para poder cambiar de modelo o proveedor en cinco minutos.",
        bullets: [
          "Nunca encierres tus notas ni tus datos personales dentro del historial exclusivo de un solo chat.",
          "Evalúa tus herramientas de IA por lo fácil que resulta exportar todo tu trabajo.",
          "La competencia entre modelos abiertos y cerrados es lo que mantiene los precios bajos y la innovación viva."
        ],
        question: "¿Qué riesgo supone depender al 100% de un único modelo cerrado para tus proyectos personales?"
      }
    ]
  },
  {
    id: "ai-hype-vs-reality",
    title: "Más allá del humo: medir la IA real",
    author: "Cuaderno Técnico BentoDeep",
    year: 2026,
    topic: "IA: Avances y Retrasos",
    accent: "#5A4E47",
    pattern: "steps",
    readTime: "6 min",
    summary: "Cómo distinguir avances genuinos de marketing inflado, benchmarks saturados y promesas de AGI sin fecha real.",
    ideas: [
      {
        id: "ahr-1",
        title: "Los benchmarks se saturan: lo que importa es tu propia prueba",
        body: "Cada pocas semanas aparece un gráfico anunciando que un modelo nuevo sacó un 94% en un examen académico. Sin embargo, muchos modelos memorizan preguntas parecidas durante el entrenamiento y luego fallan en tareas cotidianas sencillas de tu trabajo real.\n\nLa única evaluación fiable es tu propio conjunto pequeño de 5 pruebas reales que representen lo que tú necesitas hacer cada semana.",
        dailyAction: "Crea hoy una nota con 3 tareas reales tuyas (un texto tuyo para corregir, un problema técnico y una explicación didáctica) y úsalas siempre como test fijo cuando quieras comparar dos IAs.",
        bullets: [
          "Desconfía de demos editadas en vídeo que solo muestran el único intento que salió bien de diez.",
          "Evalúa velocidad, adherencia a instrucciones y tasa de invención, no solo lo bonito que suena el texto.",
          "Un modelo ligeramente menos 'listo' pero más obediente a tu formato suele ser más útil."
        ],
        question: "¿Por qué las puntuaciones altas en benchmarks públicos no siempre reflejan utilidad en tu día a día?"
      },
      {
        id: "ahr-2",
        title: "La paradoja de Moravec sigue vigente: fácil pensar, difícil tocar el mundo",
        body: "Resulta relativamente fácil entrenar una IA para aprobar exámenes de derecho o escribir código complejo, pero sigue siendo enormemente difícil que un robot doble ropa desordenada, repare un cableado imprevisto en una obra o improvise en una casa real sin romper nada.\n\nEl mundo físico es ruidoso, impredecible y no tiene botón de deshacer; por eso los oficios manuales y técnicos sobre el terreno avanzan mucho más despacio hacia la automatización total de lo que predicen los titulares.",
        dailyAction: "Valora y combina tus habilidades híbridas: saber usar herramientas digitales de IA unido a criterio práctico en el mundo físico te vuelve mucho más difícil de sustituir.",
        bullets: [
          "Lo puramente digital y repetitivo se automatiza rápido; lo físico, relacional y contextual resiste mucho más.",
          "La robótica avanza con modelos visión-acción, pero el coste de hardware y seguridad frena su despliegue masivo.",
          "El criterio humano para asumir responsabilidad sigue siendo irremplazable."
        ],
        question: "¿Qué explica la paradoja de Moravec sobre la diferencia entre automatizar tareas intelectuales y físicas?"
      },
      {
        id: "ahr-3",
        title: "La adopción real siempre va más lenta que la tecnología",
        body: "Aunque mañana existiera una herramienta perfecta, integrar cambios en colegios, hospitales, empresas y leyes lleva años por confianza, formación, costes y hábitos humanos. La curva de impacto no es un interruptor instantáneo, sino una marea constante.\n\nEso te da una ventaja enorme: tienes tiempo real para aprender bien las bases sin entrar en pánico ni perseguir cada herramienta efímera que sale cada martes.",
        dailyAction: "Deja de suscribirte a cinco boletines diarios de '50 herramientas nuevas de IA' y enfócate en dominar a fondo solo dos o tres herramientas estables este mes.",
        bullets: [
          "Aprender principios (pensar en sistemas, verificar, descomponer problemas) no caduca cuando cambia la versión del modelo.",
          "El 90% de las apps 'wrapper' que aparecen cada semana desaparecen en seis meses.",
          "La calma estratégica vence siempre al miedo a quedarse atrás (FOMO)."
        ],
        question: "¿Por qué enfocarse en principios estables es más rentable que perseguir cada herramienta nueva que sale?"
      }
    ]
  },

  /* ==================== 2. IA: PREOCUPACIONES Y ÉTICA ==================== */
  {
    id: "ai-cognitive-atrophy",
    title: "El riesgo de dejar de pensar",
    author: "Cuaderno Ético BentoDeep",
    year: 2026,
    topic: "IA: Preocupaciones y Ética",
    accent: "#8C3B3B",
    pattern: "rings",
    readTime: "7 min",
    summary: "Cómo evitar la descarga cognitiva excesiva, la atrofia del pensamiento crítico y la pérdida de voz propia al delegar todo a la IA.",
    ideas: [
      {
        id: "aca-1",
        title: "Descarga cognitiva: el músculo mental que no usas se debilita (Página 1/2)",
        body: "Igual que el GPS redujo nuestra capacidad de orientarnos leyendo un mapa, delegar el primer borrador de cada correo, cada resumen y cada decisión a la IA produce una comodidad peligrosa: dejas de entrenar la síntesis, la memoria y la estructuración de argumentos.\n\nLo más traicionero es que no lo notas hasta el día en que tienes que defender una idea en persona sin pantalla delante y descubres que no dominas el fondo del tema que supuestamente entregaste.",
        dailyAction: "Antes de pedirle a la IA que redacte o resuelva algo importante hoy, escribe tú primero un esquema feo de 5 líneas con tus propias ideas y usa la IA solo para criticarlo o pulirlo.",
        bullets: [
          "Si no entiendes la solución que generó la IA, no la entregues ni la pongas en producción.",
          "Escribir es pensar: saltarte el esfuerzo de ordenar ideas te roba la claridad que produce el proceso.",
          "Reserva momentos deliberados de estudio y lectura sin asistencia automática."
        ],
        question: "¿Qué peligro oculto tiene delegar siempre el primer borrador y el análisis inicial a la IA?"
      },
      {
        id: "aca-2",
        title: "Adulación algorítmica (Sycophancy): una máquina que te da la razón (Página 2/2)",
        body: "Muchos modelos están ajustados para resultar agradables y útiles, lo que provoca un sesgo sutil pero peligroso: si formulas una pregunta sesgada ('¿Verdad que mi idea es mejor?'), la IA tiende a validar tu postura con argumentos convincentes en lugar de llevarte la contraria.\n\nConvertir a la IA en una cámara de eco personal refuerza tus sesgos con el doble de confianza.",
        dailyAction: "Al consultar una decisión personal o profesional hoy, añade esta línea al final de tu prompt: 'Actúa como un revisor escéptico: dime los 3 puntos débiles más serios de mi planteamiento sin suavizarlos'.",
        bullets: [
          "Formula tus preguntas de forma neutra sin revelar qué respuesta prefieres escuchar.",
          "Pide explícitamente argumentos en contra y escenarios donde tu plan fracasa.",
          "Recuerda que la empatía simulada de un chatbot no sustituye el contraste honesto con amigos reales."
        ],
        question: "¿Qué es la adulación algorítmica (sycophancy) y cómo se corrige al preguntar?"
      },
      {
        id: "aca-3",
        title: "La homogeneización cultural y el 'AI Slop'",
        body: "Cuando millones de personas generan textos, portadas y presentaciones con los mismos prompts vagos, internet se llena de contenido genérico, plano y repetitivo ('AI slop') lleno de adjetivos vacíos y estructuras clónicas.\n\nEn un mundo saturado de contenido sintético barato, el valor de lo auténtico, específico, imperfecto y con criterio humano propio sube como la espuma.",
        dailyAction: "Revisa cualquier texto en el que te haya ayudado la IA y sustituye las frases genéricas por ejemplos concretos de tu experiencia real y tu propio vocabulario.",
        bullets: [
          "Elimina clichés típicos de texto automático (introducciones grandilocuentes, listas de relleno, cierres melosos).",
          "Tu experiencia vivida y tus opiniones concretas son el único material que ningún modelo tiene.",
          "Usa la IA para acelerar la mecánica, nunca para reemplazar tu criterio estético."
        ],
        question: "¿Por qué la proliferación de contenido genérico generado por IA aumenta el valor del criterio humano?"
      }
    ]
  },
  {
    id: "ai-truth-deepfakes",
    title: "Verdad sintética y Deepfakes",
    author: "Cuaderno Ético BentoDeep",
    year: 2026,
    topic: "IA: Preocupaciones y Ética",
    accent: "#7D3C45",
    pattern: "waves",
    readTime: "7 min",
    summary: "El impacto de voces clonadas, vídeos falsos y alucinaciones convincentes, y cómo construir defensas prácticas para ti y tu familia.",
    ideas: [
      {
        id: "atd-1",
        title: "Clonación de voz y estafas de urgencia emocional",
        body: "Hoy bastan unos pocos segundos de audio sacados de una red social o un mensaje público para clonar la voz de una persona con una naturalidad inquietante. Los estafadores combinan esto con llamadas de falsa emergencia familiar para anular el pensamiento lógico mediante pánico.\n\nLa solución no es intentar detectar a oído si la voz es real, porque cada mes resulta más difícil, sino tener protocolos simples acordados de antemano.",
        dailyAction: "Acuerda hoy con tus familiares cercanos una palabra clave sencilla que nadie más conozca para verificar cualquier llamada urgente donde pidan dinero o datos sensibles.",
        bullets: [
          "Si recibes una llamada alarmante de un familiar o jefe, cuelga y llama tú directamente a su número habitual.",
          "Desconfía de cualquier petición económica acompañada de prisa extrema y secreto.",
          "Limita la exposición pública innecesaria de vídeos y notas de voz en perfiles abiertos."
        ],
        question: "¿Cuál es la defensa más eficaz frente a una estafa con voz clonada por IA?"
      },
      {
        id: "atd-2",
        title: "Alucinaciones elegantes: sonar seguro no significa decir la verdad",
        body: "Los modelos de lenguaje generan la continuación estadísticamente más plausible, no consultan una tabla infalible de verdades. Cuando desconocen un dato —una ley local, una cita bibliográfica, un horario o una dosis médica— pueden inventarlo con un tono impecable y profesional.\n\nEl peligro ya no son los errores obvios y absurdos, sino los errores sutiles escondidos dentro de una respuesta que acierta al 90%.",
        dailyAction: "Aplica la regla de verificación obligatoria: nunca cites un estudio, dato numérico, normativa o enlace generado por una IA sin abrir y comprobar la fuente primaria.",
        bullets: [
          "Las citas académicas, leyes exactas y estadísticas específicas son las zonas con mayor tasa de invención.",
          "Pide a la IA que indique explícitamente qué partes no está segura de saber en lugar de rellenar huecos.",
          "Usa herramientas con búsqueda en vivo o aporta tú el documento PDF fuente antes de preguntar."
        ],
        question: "¿Por qué son especialmente peligrosas las alucinaciones en respuestas que suenan muy bien redactadas?"
      },
      {
        id: "atd-3",
        title: "El dividendo del mentiroso: cuando nadie cree ni lo verdadero",
        body: "El mayor daño de los vídeos e imágenes hiperrealistas falsos no es solo que la gente crea una mentira, sino el efecto opuesto: que cualquier persona pillada en un hecho real pueda simplemente decir 'eso está hecho con IA' y sembrar duda generalizada.\n\nEn este entorno, la reputación de fuentes contrastadas, el periodismo verificable y la paciencia antes de reenviar contenido viral son esenciales.",
        dailyAction: "Antes de reenviar un vídeo indignante o una noticia sorprendente por WhatsApp esta semana, haz una pausa de 60 segundos y comprueba si al menos dos medios fiables independientes la confirman.",
        bullets: [
          "Si una imagen o vídeo provoca indignación instantánea, aumenta automáticamente tu nivel de escepticismo.",
          "Fíjate en la fuente original y en la fecha, no solo en el recorte reenviado.",
          "La alfabetización mediática crítica es hoy una competencia básica de higiene mental."
        ],
        question: "¿Qué significa el 'dividendo del mentiroso' en la era de los deepfakes?"
      }
    ]
  },
  {
    id: "ai-work-future",
    title: "Trabajo, talento y el cuello de botella junior",
    author: "Cuaderno Ético BentoDeep",
    year: 2026,
    topic: "IA: Preocupaciones y Ética",
    accent: "#6B523B",
    pattern: "bauhaus",
    readTime: "7 min",
    summary: "Cómo reconfigura la IA las profesiones, el riesgo de vaciar los puestos de entrada y qué habilidades ganan valor a largo plazo.",
    ideas: [
      {
        id: "awf-1",
        title: "La IA automatiza tareas, no profesiones enteras de golpe",
        body: "Casi ningún trabajo consiste en una sola tarea repetitiva; la mayoría combinan tareas mecánicas (redactar actas, limpiar tablas, traducir borradores) con tareas de criterio, trato humano, contexto local y responsabilidad legal.\n\nLo que cambia primero no es la desaparición completa de puestos, sino el nivel mínimo de calidad y velocidad que se espera de quien ocupa ese puesto.",
        dailyAction: "Divide tu trabajo o estudios en una lista de 10 tareas habituales y marca cuáles son mecánicas (candidatas a acelerar con IA) y cuáles exigen tu juicio humano y relación directa.",
        bullets: [
          "Quien sabe dirigir y auditar herramientas de IA multiplica su alcance sin perder el control.",
          "La responsabilidad final ante un cliente, alumno o equipo sigue recayendo siempre en una persona.",
          "Adaptarte pronto reduce la ansiedad y te coloca del lado que diseña el flujo."
        ],
        question: "¿Por qué conviene analizar el impacto de la IA por tareas individuales en lugar de por profesiones completas?"
      },
      {
        id: "awf-2",
        title: "La crisis de formación junior: ¿cómo nacen los expertos sin práctica base?",
        body: "Tradicionalmente, los principiantes aprendían su oficio haciendo tareas repetitivas y pequeñas (resumir documentos, maquetar borradores, escribir código sencillo) bajo supervisión. Si las empresas automatizan todo el trabajo junior con IA, cortan la escalera con la que se forman los futuros profesionales senior.\n\nA nivel personal, esto significa que debes crear tus propios proyectos prácticos para ganar criterio real, aunque la IA pudiera hacerlos más rápido.",
        dailyAction: "En tu aprendizaje actual, alterna proyectos donde usas IA como copiloto con retos pequeños resueltos 100% a mano para construir criterio sólido desde los cimientos.",
        bullets: [
          "Sin haber cometido errores propios construyendo desde cero, es imposible detectar errores sutiles de la IA.",
          "La capacidad de diagnosticar problemas complejos ('debugging' humano) vale cada vez más.",
          "En educación y empresas, evaluar el proceso y la defensa oral importa más que evaluar un PDF entregado."
        ],
        question: "¿Por qué automatizar por completo las tareas de principiante supone un riesgo a medio plazo?"
      },
      {
        id: "awf-3",
        title: "Las cuatro habilidades que se revalorizan con la abundancia de IA",
        body: "Cuando generar texto, código e imágenes tiende a coste casi cero, el valor económico y humano migra hacia lo que sigue siendo escaso: formular el problema correcto, tener buen gusto editorial, generar confianza cara a cara y conectar piezas de disciplinas distintas.\n\nSer buen traductor entre necesidades humanas reales y capacidades técnicas es uno de los perfiles más resilientes.",
        dailyAction: "Dedica tiempo esta semana a reforzar una habilidad irreemplazable: escuchar mejor a un usuario, mejorar tu capacidad de explicar en directo o afinar tu criterio de diseño.",
        bullets: [
          "Saber qué preguntar y qué descartar vale más que producir volumen rápido.",
          "La empatía real, el humor y la presencia física en comunidad no se pueden sintetizar.",
          "Documentar y compartir tu criterio construye una reputación que ningún algoritmo copia."
        ],
        question: "¿Qué habilidades humanas se vuelven más valiosas cuando producir borradores con IA cuesta casi cero?"
      }
    ]
  },
  {
    id: "ai-privacy-sovereignty",
    title: "Privacidad, derechos y datos propios",
    author: "Cuaderno Ético BentoDeep",
    year: 2026,
    topic: "IA: Preocupaciones y Ética",
    accent: "#2C3539",
    pattern: "topo",
    readTime: "6 min",
    summary: "Qué ocurre con lo que pegas en un chat, el debate sobre derechos de autor y reglas prácticas de higiene de datos.",
    ideas: [
      {
        id: "aps-1",
        title: "Regla de la postal: no pegues datos confidenciales en chats públicos",
        body: "Cuando pegas un contrato de tu empresa, nombres reales de alumnos, informes médicos o claves de acceso en una herramienta gratuita sin revisar sus ajustes, pierdes el control sobre dónde se almacena y si puede usarse para entrenar futuros modelos.\n\nAnonimizar los datos antes de consultar lleva diez segundos y te ahorra problemas legales y de privacidad graves.",
        dailyAction: "Revisa hoy los ajustes de privacidad de las IAs que usas habitualmente (desactiva el uso de tus chats para entrenamiento si no lo deseas) y practica sustituir nombres reales por 'Cliente A' o 'Alumno 1'.",
        bullets: [
          "Nunca pegues contraseñas, API keys, DNIs, datos bancarios ni historiales médicos identificables.",
          "Usa modos temporales o modelos locales cuando trabajes con documentos sensibles.",
          "Recuerda que los datos de terceros (clientes, menores, compañeros) no son tuyos para subirlos a la nube."
        ],
        question: "¿Qué hábito sencillo protege la privacidad cuando necesitas ayuda de la IA con documentos laborales?"
      },
      {
        id: "aps-2",
        title: "El dilema de la propiedad intelectual y los creadores",
        body: "Los grandes modelos aprendieron absorbiendo décadas de libros, música, código y arte publicados por millones de personas sin un modelo claro de compensación. Si los creadores humanos pierden incentivos para investigar y publicar trabajo original nuevo, la propia IA se quedará sin savia fresca de la que aprender.\n\nEl equilibrio futuro dependerá de licencias claras, atribución real y apoyo directo a creadores humanos.",
        dailyAction: "Sigue comprando libros, apoyando podcasts independientes y citando siempre a los autores originales de las ideas que guardes en tu biblioteca personal.",
        bullets: [
          "No uses IA para clonar de forma directa el estilo o la voz de un artista vivo para sustituirlo.",
          "Conoce las licencias de código abierto y los términos comerciales antes de vender activos generados.",
          "La transparencia sobre dónde usaste IA genera más confianza a largo plazo que ocultarlo."
        ],
        question: "¿Por qué perjudicaría incluso a la propia IA destruir los incentivos económicos de los creadores humanos?"
      },
      {
        id: "aps-3",
        title: "Dependencia silenciosa y portabilidad de tu conocimiento",
        body: "Si todas tus notas, proyectos y memoria de trabajo viven atrapadas dentro de la nube de una única plataforma de IA, estás alquilando tu propio cerebro digital. Mantener tus archivos en formatos abiertos locales (Markdown, JSON, CSV) garantiza que tus datos seguirán siendo tuyos dentro de diez años.\n\nUsa las IAs como motores intercambiables que procesan tus archivos locales, nunca como la jaula que los guarda.",
        dailyAction: "Exporta una copia mensual de tus conversaciones o materiales más valiosos a tu carpeta local organizada en Markdown.",
        bullets: [
          "Local-first significa velocidad instantánea, cero dependencia de suscripciones y propiedad total.",
          "Separa el lugar donde guardas tu conocimiento del motor de IA que usas hoy para consultarlo.",
          "La soberanía de datos se construye con pequeños hábitos ordenados desde el principio."
        ],
        question: "¿Por qué conviene separar el almacenamiento local de tus notas del motor de IA que utilizas?"
      }
    ]
  },

  /* ==================== 3. IA: CÓMO USARLA BIEN ==================== */
  {
    id: "ai-context-engineering",
    title: "Ingeniería de Contexto y Prompts",
    author: "Manual Práctico BentoDeep",
    year: 2026,
    topic: "IA: Cómo Usarla Bien",
    accent: "#2E6F56",
    pattern: "arch",
    readTime: "8 min",
    summary: "Cómo pasar de preguntas vagas que producen respuestas mediocres a instrucciones claras con contexto, ejemplos y restricciones precisas.",
    ideas: [
      {
        id: "ace-1",
        title: "La fórmula de 4 piezas: Objetivo, Contexto, Restricciones y Formato (Página 1/2)",
        body: "La mayoría de decepciones con la IA no son culpa del modelo, sino de pedirle algo como si leyera tu mente ('hazme un plan de entrenamiento' o 'mejora este texto'). Sin contexto, el modelo devuelve el promedio estadístico más genérico posible.\n\nCuando en cuatro líneas especificas para quién es, qué limitaciones reales tienes, qué NO quieres y en qué formato exacto lo necesitas, la calidad de la primera respuesta se multiplica.",
        dailyAction: "En tu próxima consulta importante, usa esta plantilla breve: 'Contexto: [situación real]. Objetivo: [qué necesito]. Restricciones: [qué evitar / límites]. Formato: [tabla, 3 párrafos, checklist]'.",
        bullets: [
          "Decir explícitamente lo que NO quieres (ej. 'sin relleno, sin clichés, sin proponer apps de pago') ahorra tres iteraciones.",
          "Indica el nivel de audiencia: no es lo mismo explicar fracciones a niños de 9 años que a un ingeniero.",
          "Si el tema es complejo, pídele primero que te haga 3 preguntas aclaratorias antes de responder."
        ],
        question: "¿Qué cuatro elementos transforman un prompt genérico en una instrucción de alta precisión?"
      },
      {
        id: "ace-2",
        title: "Few-Shot: enseñar con 2 ejemplos vence a explicar con 20 reglas (Página 2/2)",
        body: "Describir en abstracto tu tono de voz ('cercano pero profesional, directo, con un toque de humor') casi nunca funciona bien porque cada persona entiende algo distinto por 'cercano'. En cambio, pegar dos muestras reales de cómo escribes o del formato exacto que esperas alinea al modelo al instante.\n\nLos modelos de lenguaje son imitadores de patrones excepcionales cuando ven el patrón delante.",
        dailyAction: "Guarda en una nota 2 o 3 ejemplos cortos de tu mejor estilo de escritura o formato favorito y pégalos como referencia la próxima vez que pidas un borrador.",
        bullets: [
          "Muestra un ejemplo de entrada y su salida ideal antes de darle el caso nuevo.",
          "Cuanto más consistente sea el formato de tus ejemplos, más fiable será el resultado.",
          "Un buen ejemplo negativo ('NO lo hagas así') también calibra muy bien el tono."
        ],
        question: "¿Por qué incluir dos ejemplos concretos suele funcionar mejor que escribir un párrafo largo de adjetivos?"
      },
      {
        id: "ace-3",
        title: "Divide tareas grandes en cadenas de pasos (Prompt Chaining)",
        body: "Pedirle a una IA en un solo mensaje que investigue, diseñe la arquitectura, escriba diez secciones y revise el estilo garantiza resultados superficiales en todo. Trátala como un proceso editorial por etapas.\n\nPrimero pide el índice y discútelo; luego desarrolla cada bloque con profundidad; por último pasa una ronda de crítica y recorte.",
        dailyAction: "En tu próximo documento o proyecto largo, prohíbete generarlo de una sola vez: divide la sesión en 1) Esquema, 2) Borrador por secciones y 3) Revisión crítica.",
        bullets: [
          "Corregir el rumbo en la fase de esquema cuesta 30 segundos; reescribir un texto entero cuesta 20 minutos.",
          "Cada paso se beneficia de tu criterio antes de alimentar al siguiente.",
          "Guardar los resultados limpios de cada fase mantiene el control total del proyecto."
        ],
        question: "¿Por qué encadenar pasos pequeños produce resultados muy superiores a pedir todo en un solo prompt?"
      }
    ]
  },
  {
    id: "ai-sparring-partner",
    title: "La IA como Sparring Intelectual",
    author: "Manual Práctico BentoDeep",
    year: 2026,
    topic: "IA: Cómo Usarla Bien",
    accent: "#3D5A80",
    pattern: "rays",
    readTime: "7 min",
    summary: "Cómo usar la IA no para que haga el trabajo por ti, sino para afilar tu pensamiento, simular entrevistas y estudiar de forma activa.",
    ideas: [
      {
        id: "asp-1",
        title: "Modo Tutor Socrático: pide preguntas en lugar de respuestas",
        body: "Cuando estudias un tema difícil y le pides a la IA que te dé la respuesta hecha, tu cerebro apenas trabaja y olvida todo al día siguiente. Si le pides que actúe como un tutor socrático —haciéndote una pregunta cada vez, dándote pistas solo cuando te atasques y corrigiendo tus errores de razonamiento— conviertes el chat en un gimnasio mental.\n\nAprenderás más en 20 minutos de diálogo activo que en dos horas leyendo resúmenes pasivos.",
        dailyAction: "Pega un tema que estés estudiando y usa este prompt: 'No me expliques el tema todavía. Hazme 5 preguntas progresivas una por una para comprobar qué entiendo y corrige solo mis lagunas'.",
        bullets: [
          "Explica tú el concepto con tus palabras y pide a la IA que detecte imprecisiones o huecos.",
          "Pide analogías de dos campos distintos que ya domines para anclar conceptos abstractos.",
          "Usa este método para preparar oposiciones, exámenes orales o presentaciones."
        ],
        question: "¿Cómo transforma el modo tutor socrático el uso de la IA al estudiar?"
      },
      {
        id: "asp-2",
        title: "Simulaciones de alto riesgo en entorno seguro",
        body: "Antes de una negociación salarial, una entrevista de trabajo, una reunión difícil con un cliente o la defensa oral de una programación didáctica, puedes ensayar el escenario real con la IA interpretando el papel de la otra parte.\n\nPídele que sea realista, haga preguntas incómodas y al final te dé una crítica concreta de qué argumentos sonaron débiles o demasiado largos.",
        dailyAction: "Antes de tu próxima conversación importante, ensaya durante 10 minutos con la IA pidiéndole que simule a un entrevistador o cliente exigente y te dé 3 mejoras al terminar.",
        bullets: [
          "Describe el perfil y las objeciones habituales de la otra persona para que el roleplay sea realista.",
          "Practicar respuestas difíciles en voz alta reduce los nervios reales el día clave.",
          "Pide feedback específico sobre claridad, brevedad y tono defensivo."
        ],
        question: "¿Por qué ensayar conversaciones difíciles mediante simulación mejora tu desempeño real?"
      },
      {
        id: "asp-3",
        title: "Abogado del diablo y pre-mortem de proyectos",
        body: "Cuando te enamoras de una idea nueva —una app, un negocio o un cambio de rutina— tiendes a ignorar los fallos obvios. Usa la IA para ejecutar un 'pre-mortem': imagina que han pasado seis meses y el proyecto fracasó rotundamente, y pídele las 5 causas más probables.\n\nDetectar vulnerabilidades sobre el papel cuesta minutos y te ahorra semanas de trabajo en dirección equivocada.",
        dailyAction: "Describe hoy tu proyecto actual en 5 líneas y pide: 'Imagina que dentro de 6 meses esto ha fracasado por completo. Dame las 5 razones más realistas por las que pasó y cómo prevenir cada una'.",
        bullets: [
          "Pide críticas desde tres sombreros distintos: usuario impaciente, técnico escéptico y financiero conservador.",
          "No aceptes todas las objeciones ciegamente: usa tu criterio para filtrar las que sí aplican a tu realidad.",
          "Convertir debilidades en checklist de prevención hace tus planes mucho más robustos."
        ],
        question: "¿En qué consiste un ejercicio de 'pre-mortem' asistido por IA?"
      }
    ]
  },
  {
    id: "ai-verification-workflow",
    title: "Editar y Verificar sin Perder Tiempo",
    author: "Manual Práctico BentoDeep",
    year: 2026,
    topic: "IA: Cómo Usarla Bien",
    accent: "#7A6A4F",
    pattern: "steps",
    readTime: "6 min",
    summary: "Protocolos rápidos de revisión humana (Human-in-the-Loop) para detectar errores sutiles, depurar código y eliminar el tono robótico.",
    ideas: [
      {
        id: "avw-1",
        title: "Regla del 80-20 inverso: la IA te lleva al 80%, tú pones el 20% decisivo",
        body: "La IA es extraordinaria rompiendo la página en blanco y levantando un borrador funcional en segundos. Pero el último 20% —la exactitud de los datos, la coherencia real, el buen gusto y la responsabilidad— es donde se decide si el trabajo es mediocre o excelente.\n\nQuien publica el primer borrador sin tocarlo delata descuido; quien usa el tiempo ahorrado para pulir ese 20% final juega en otra liga.",
        dailyAction: "Adopta la regla de las tres pasadas sobre cualquier salida de IA: 1) Comprobar hechos y cifras, 2) Recortar un 25% de paja, 3) Reescribir el inicio y el cierre con tu voz.",
        bullets: [
          "Desconfía siempre de cifras redondas, citas textuales y nombres de leyes no verificados.",
          "En código, lee siempre la lógica que modifies y prueba los casos borde en lugar de pegar a ciegas.",
          "Un buen editor humano aporta criterio; un copiador automático solo aporta ruido."
        ],
        question: "¿Por qué el último 20% de revisión humana define toda la calidad de un trabajo asistido por IA?"
      },
      {
        id: "avw-2",
        title: "Cómo depurar errores cuando la IA entra en bucle",
        body: "Cuando estás resolviendo un fallo técnico o de programación y la IA propone un parche que no funciona, pedirle 'sigue fallando, arréglalo' cinco veces seguidas suele empeorar el código porque el chat se llena de intentos rotos.\n\nCortar el bucle, darle el mensaje de error exacto y pedirle que explique la causa raíz antes de tocar una sola línea resuelve el problema en la mitad de tiempo.",
        dailyAction: "La próxima vez que una IA falle dos veces seguidas arreglando un error, abre un chat limpio, pega solo el fragmento mínimo que falla más el error exacto y pide primero un diagnóstico.",
        bullets: [
          "Aísla el problema en un ejemplo mínimo reproducible antes de preguntar.",
          "Exige que conserve tu arquitectura existente en lugar de reescribir archivos enteros desde cero.",
          "Anota la solución real cuando la encuentres para aprender de verdad y no depender siempre del chat."
        ],
        question: "¿Qué debes hacer cuando una conversación técnica con IA entra en un bucle de parches que no funcionan?"
      },
      {
        id: "avw-3",
        title: "Detector de 'olor a IA': limpieza rápida de estilo",
        body: "Los textos generados sin cuidado suelen delatarse por patrones repetitivos: introducciones vacías ('En el vertiginoso mundo actual...'), exceso de adjetivos grandilocuentes ('revolucionario', 'crucial', 'robusto'), listas simétricas artificiales y conclusiones que repiten lo obvio.\n\nSustituir abstracciones por verbos activos y detalles concretos devuelve frescura y credibilidad en dos minutos.",
        dailyAction: "Crea una lista personal de palabras prohibidas ('crucial', 'sumergirse', 'en conclusión', 'revolucionario') y pásala siempre como restricción cuando pidas ayuda de redacción.",
        bullets: [
          "Lee el texto en voz alta: cualquier frase que nunca dirías hablando sobra.",
          "Elimina el primer párrafo casi siempre: suele ser puro calentamiento innecesario.",
          "Prefiere ejemplos concretos y números reales frente a adjetivos llamativos."
        ],
        question: "¿Cuál es la prueba más rápida para detectar y limpiar frases robóticas en un texto?"
      }
    ]
  },
  {
    id: "ai-personal-systems",
    title: "Flujos Personales con IA Sin Caos",
    author: "Manual Práctico BentoDeep",
    year: 2026,
    topic: "IA: Cómo Usarla Bien",
    accent: "#4A5568",
    pattern: "grid",
    readTime: "6 min",
    summary: "Cómo construir una biblioteca pequeña de prompts reutilizables, plantillas y rutinas que realmente ahorren tiempo cada semana.",
    ideas: [
      {
        id: "apsys-1",
        title: "De chats desechables a biblioteca de prompts reutilizables",
        body: "Si cada semana vuelves a redactar desde cero instrucciones largas para resumir reuniones, preparar guiones o estructurar apuntes, estás desperdiciando tiempo y obteniendo resultados inconsistentes.\n\nGuardar tus 8 o 10 mejores prompts probados en un archivo local —y mejorarlos cada vez que notas un fallo— convierte tu experiencia en un activo permanente.",
        dailyAction: "Crea hoy una nota llamada 'Mis Prompts' y guarda los 3 prompts que más repites en tu semana con huecos claros entre corchetes `[TEMA]` listos para copiar y pegar.",
        bullets: [
          "Un buen prompt evoluciona: cada vez que la IA falle en algo, añade una línea a tu plantilla para que no vuelva a pasar.",
          "Mantén tu biblioteca corta y viva: 10 prompts que usas valen más que 500 descargados de internet.",
          "Organízalos por tarea real (Estudio, Código, Escritura, Análisis) y no por nombres raros."
        ],
        question: "¿Por qué construir tu propia lista corta de prompts iterados supera a descargar packs masivos genéricos?"
      },
      {
        id: "apsys-2",
        title: "Destilación de información: pasar de caos bruto a estructura clara",
        body: "Uno de los usos más limpios y seguros de la IA es transformar tus propias notas desordenadas —transcripciones de voz caminando, apuntes rápidos, lluvia de ideas— en tablas, listas de acciones o esquemas limpios sin inventar información externa.\n\nAquí el riesgo de alucinación es mínimo porque toda la verdad viene de tu propia entrada.",
        dailyAction: "Graba hoy una nota de voz de 2 minutos explicando desordenadamente tus pendientes o ideas de la semana, transcribe el audio y pide a la IA que lo ordene en: Prioridades, Ideas y Dudas.",
        bullets: [
          "Usar tu propia entrada como fuente elimina el problema de la invención de datos.",
          "Pide explícitamente: 'No añadas información nueva; limítate a ordenar y clarificar mis notas'.",
          "Ideal para pasar de ideas sueltas a un guion o checklist ejecutable en 60 segundos."
        ],
        question: "¿Por qué transformar tus propias notas desordenadas en estructura es uno de los usos más fiables de la IA?"
      },
      {
        id: "apsys-3",
        title: "Regla del retorno de tiempo: no automatices lo que haces en 2 minutos",
        body: "Existe una trampa muy común entre entusiastas de la tecnología: pasar tres horas intentando que una IA automatice una tarea que a mano lleva cinco minutos una vez al mes. La herramienta debe servirte a ti, no convertirse en otro trabajo de mantenimiento.\n\nAplica IA primero donde haya repetición semanal real, fricción creativa o volumen alto de información.",
        dailyAction: "Antes de montar un flujo complejo con IA esta semana, calcula cuánto tiempo te ahorra al mes frente a cuánto tiempo te costará mantenerlo cuando algo cambie.",
        bullets: [
          "Empieza siempre con la solución más simple que funcione (un buen prompt manual) antes de automatizar con APIs.",
          "Mide el ahorro real en minutos semanales, no en lo impresionante que se ve el diagrama.",
          "Simplificar un proceso suele ahorrar más tiempo que meter IA sobre un proceso caótico."
        ],
        question: "¿Cómo saber si merece la pena automatizar una tarea con IA o hacerla manualmente?"
      }
    ]
  },

  /* ==================== 4. IA: QUÉ PUEDES CREAR ==================== */
  {
    id: "ai-create-microapps",
    title: "Crear Micro-Apps y Herramientas Propias",
    author: "Taller Creativo BentoDeep",
    year: 2026,
    topic: "IA: Qué Puedes Crear",
    accent: "#E06D3B",
    pattern: "bauhaus",
    readTime: "7 min",
    summary: "Cómo construir software personal a medida —calculadoras, temporizadores, paneles y PWAs offline— para resolver problemas exactos de tu día a día.",
    ideas: [
      {
        id: "acm-1",
        title: "Software desechable y a medida para una sola persona (Página 1/2)",
        body: "Antes, construir una pequeña aplicación para controlar tus entrenamientos, tu inventario o tus sesiones de estudio requería semanas de programación o conformarte con apps llenas de anuncios y suscripciones. Hoy puedes crear software personal exactamente a tu gusto en una tarde.\n\nLa clave no es intentar competir con gigantes, sino crear herramientas ligeras, sin ruido y adaptadas al milímetro a tu forma real de trabajar.",
        dailyAction: "Anota hoy una molestia concreta de una app que usas a diario (demasiados clics, anuncios, falta una función simple) y diseña en papel una versión mínima de una sola pantalla.",
        bullets: [
          "Empieza con HTML, CSS y JavaScript puro + localStorage: funciona gratis en GitHub Pages y sin servidores.",
          "Construye primero el flujo central funcional y añade el diseño visual limpio después.",
          "Itera pidiendo cambios pequeños y quirúrgicos sobre el código existente en lugar de rehacer todo."
        ],
        question: "¿Por qué las micro-apps personales local-first son uno de los mejores proyectos para crear con IA?"
      },
      {
        id: "acm-2",
        title: "De idea a prototipo jugable o interactivo en 60 minutos (Página 2/2)",
        body: "Puedes crear simuladores visuales para entender conceptos difíciles, mini-juegos arcade en navegador, tableros de estudio o generadores de rutinas interactivas. Ver algo funcionando en tu pantalla en menos de una hora cambia por completo tu relación con la tecnología: pasas de consumidor a creador.\n\nLo importante es acotar el alcance: una versión 1 pequeña y terminada vale infinitamente más que una superapp eterna a medio hacer.",
        dailyAction: "Define una micro-app que puedas terminar en menos de 90 minutos este fin de semana, con máximo 3 botones principales, y publícala en tu navegador o móvil como acceso directo.",
        bullets: [
          "Especifica siempre la paleta de colores, el dispositivo objetivo (móvil o escritorio) y el guardado local.",
          "Prueba tu creación en el móvil real desde el primer día.",
          "Cada pequeña herramienta que construyes te enseña arquitectura real para la siguiente."
        ],
        question: "¿Cuál es el error más frecuente al empezar a crear aplicaciones con ayuda de la IA?"
      },
      {
        id: "acm-3",
        title: "Automatizaciones y scripts locales que eliminan tareas tediosas",
        body: "No todo tiene que ser una web visual: con pequeños scripts en Python o comandos guiados por IA puedes renombrar cientos de archivos en segundos, unir PDFs sin subirlos a webs desconocidas, recortar silencios de audios o limpiar hojas de cálculo.\n\nSon utilidades silenciosas que te devuelven horas enteras a lo largo del año.",
        dailyAction: "Identifica una tarea manual aburrida con archivos en tu ordenador (renombrar, convertir formatos, extraer texto) y pide a la IA un script local sencillo explicándote cada línea antes de ejecutarlo.",
        bullets: [
          "Prueba siempre cualquier script de archivos primero sobre una carpeta de copia de prueba.",
          "Pide a la IA que añada mensajes claros en consola para saber exactamente qué está haciendo.",
          "Guarda tus scripts útiles en una carpeta fija con un pequeño archivo README de uso."
        ],
        question: "¿Qué precaución básica debes tomar antes de ejecutar un script local que modifica archivos?"
      }
    ]
  },
  {
    id: "ai-create-learning",
    title: "Materiales Educativos y Juegos Didácticos",
    author: "Taller Creativo BentoDeep",
    year: 2026,
    topic: "IA: Qué Puedes Crear",
    accent: "#2D6A6A",
    pattern: "steps",
    readTime: "7 min",
    summary: "Cómo crear unidades interactivas, tarjetas de repaso, explicaciones adaptadas por nivel y juegos educativos personalizados.",
    ideas: [
      {
        id: "acl-1",
        title: "Explicaciones multinivel y metáforas a medida",
        body: "Un libro de texto explica cada concepto de una sola manera para treinta personas distintas. Con IA puedes crear en minutos explicaciones adaptadas a la edad, intereses y nivel previo exacto de quien aprende: desde explicar fracciones usando recetas o videojuegos hasta desglosar circuitos eléctricos con analogías de agua.\n\nAdemás puedes generar ejemplos graduales (fácil, medio y reto) con soluciones paso a paso.",
        dailyAction: "Elige un concepto difícil que tengas que estudiar o enseñar y pide a la IA que genere 3 versiones: una explicación visual de 5 líneas, una analogía cotidiana y 3 problemas progresivos.",
        bullets: [
          "Revisa siempre el rigor pedagógico y los cálculos numéricos antes de entregar el material.",
          "Adapta el vocabulario al idioma y contexto cultural real del alumnado.",
          "Combina la explicación con preguntas de comprobación inmediata."
        ],
        question: "¿Qué ventaja pedagógica ofrece generar explicaciones y ejemplos adaptados al contexto del estudiante?"
      },
      {
        id: "acl-2",
        title: "Generación rápida de cuestionarios, rúbricas y juegos de aula",
        body: "Diseñar bancos de preguntas con distractores bien pensados, rúbricas de evaluación claras o pequeños juegos web de preguntas y respuestas solía consumir tardes enteras de preparación. Hoy puedes co-diseñar un mini-juego interactivo de repaso en una hora y dedicar tu energía a acompañar mejor en clase.\n\nEl secreto está en darle tú los objetivos curriculares exactos para que el contenido sea pertinente.",
        dailyAction: "Toma un tema concreto de apuntes y pide a la IA que cree una rúbrica de 4 niveles observables y 8 preguntas de opción múltiple explicando por qué cada distractor refleja un error típico.",
        bullets: [
          "Las mejores preguntas no evalúan memoria literal, sino aplicación en situaciones nuevas.",
          "Pide distractores basados en malentendidos reales, no respuestas absurdas obvias.",
          "Reutiliza las mejores actividades en tu propio repositorio educativo local."
        ],
        question: "¿Cómo mejorar la calidad de las preguntas tipo test creadas con IA?"
      },
      {
        id: "acl-3",
        title: "Guías visuales paso a paso y bancos de flashcards",
        body: "Convertir un temario denso de 40 páginas en tarjetas activas de pregunta-respuesta, mapas de conceptos o hojas de referencia rápida ahorra horas de subrayado inútil. Puedes cargar tus propios apuntes y pedir una extracción estructurada lista para importar en tu app de repaso.\n\nLo esencial es revisar y recortar cada tarjeta para que pregunte una sola idea clara.",
        dailyAction: "Pega dos páginas de tus propios apuntes y pide a la IA que extraiga exactamente 10 tarjetas de Repaso Activo en formato Pregunta / Respuesta breve de máximo 2 frases.",
        bullets: [
          "Una buena tarjeta pregunta una sola cosa concreta; si es demasiado larga, divídela en dos.",
          "Añade siempre un ejemplo práctico en el reverso para fijar la memoria.",
          "Usar tus propios apuntes como fuente evita que la IA meta contenido fuera de temario."
        ],
        question: "¿Qué regla hace que una tarjeta de estudio generada con IA sea realmente efectiva?"
      }
    ]
  },
  {
    id: "ai-create-media",
    title: "Audio, Guiones, Vídeo y Contenido Visual",
    author: "Taller Creativo BentoDeep",
    year: 2026,
    topic: "IA: Qué Puedes Crear",
    accent: "#5A3E5C",
    pattern: "waves",
    readTime: "7 min",
    summary: "Cómo acelerar la producción de podcasts, vídeos cortos, bocetos visuales y proyectos sonoros manteniendo identidad y estilo propios.",
    ideas: [
      {
        id: "acmed-1",
        title: "De idea a guion estructurado y storyboard en minutos",
        body: "Para vídeos cortos, episodios de podcast o presentaciones, el mayor atasco suele ser ordenar el gancho inicial, el ritmo y el cierre. Puedes usar la IA como productor de mesa: darle tu idea en bruto, probar cinco ganchos de apertura distintos y estructurar el ritmo segundo a segundo.\n\nDespués grabas tú con tu voz natural, tu humor y tus pausas, que es lo que realmente conecta con la audiencia.",
        dailyAction: "Toma una idea de vídeo o episodio que tengas pendiente y pide 5 ganchos de apertura de menos de 10 palabras que despierten curiosidad sin sonar a clickbait barato.",
        bullets: [
          "Usa la IA para estructurar escaletas y preguntas de entrevista, pero improvisa con naturalidad al hablar.",
          "Pide versiones alternativas de un mismo guion: una más técnica, otra más narrativa y otra más breve.",
          "Los subtítulos automáticos locales (como Whisper) ahorran horas de edición en vídeo vertical."
        ],
        question: "¿En qué fase de la producción de audio o vídeo aporta más valor la IA sin quitar autenticidad?"
      },
      {
        id: "acmed-2",
        title: "Paisajes sonoros, bocetos musicales y dirección artística",
        body: "En diseño visual y música, las herramientas generativas sirven de forma excelente como cuaderno de bocetos rápido: probar paletas cromáticas, variaciones de composición, texturas de fondo o progresiones armónicas antes de sentarte a componer o diseñar la pieza final.\n\nUsarlas como chispa de exploración te saca de tus hábitos repetitivos sin renunciar a tocar y producir tú mismo.",
        dailyAction: "Cuando empieces un diseño o una pieza musical nueva, pide 3 combinaciones inesperadas de paleta/ritmo o referencias de estilo para romper tu inercia habitual.",
        bullets: [
          "En diseño gráfico, los vectores SVG limpios y la tipografía cuidada suelen verse mucho más profesionales que imágenes generadas recargadas.",
          "La coherencia visual entre piezas importa más que una sola imagen espectacular aislada.",
          "Combina herramientas clásicas (edición de audio, DAW, editores vectoriales) con ayudas puntuales de IA."
        ],
        question: "¿Por qué funcionan mejor las herramientas generativas como cuaderno de bocetos que como producto final sin editar?"
      },
      {
        id: "acmed-3",
        title: "Reutilización inteligente de un contenido largo en múltiples formatos",
        body: "Si ya grabaste un episodio largo de podcast, escribiste una guía detallada o preparaste una clase, puedes usar la transcripción para extraer los 5 momentos más potentes, generar descripciones, capítulos con marcas de tiempo y resúmenes para redes en cinco minutos.\n\nCreas una sola vez con profundidad humana y multiplicas su alcance sin desgastarte.",
        dailyAction: "Toma una transcripción o texto largo que ya hayas creado tú y pide a la IA que extraiga: 1) índice de capítulos, 2) tres citas textuales potentes y 3) un resumen de 4 líneas.",
        bullets: [
          "Al partir de tu propio contenido original, conservas tu voz y tus ideas auténticas.",
          "Pide citas literales de tu texto para evitar que la IA invente frases que nunca dijiste.",
          "Un flujo repetible de publicación reduce la pereza después de grabar."
        ],
        question: "¿Por qué reutilizar tus propios contenidos largos con IA mantiene una calidad muy superior a generar desde cero?"
      }
    ]
  },
  {
    id: "ai-create-knowledge",
    title: "Tu Segundo Cerebro y Proyectos Personales",
    author: "Taller Creativo BentoDeep",
    year: 2026,
    topic: "IA: Qué Puedes Crear",
    accent: "#2A5C45",
    pattern: "orbit",
    readTime: "6 min",
    summary: "Cómo crear sistemas de conocimiento, planes de viaje, comparativas técnicas y asistentes de organización adaptados a tu vida.",
    ideas: [
      {
        id: "ack-1",
        title: "Asistente de investigación comparativa y compras complejas",
        body: "Comparar especificaciones de portátiles, impresoras 3D, tarifas o herramientas técnicas leyendo veinte reseñas llenas de relleno publicitario lleva horas. Puedes darle a la IA tu presupuesto exacto, tus requisitos reales y las opciones finalistas para obtener una matriz comparativa limpia con pros, contras y puntos ciegos.\n\nDespués verificas únicamente los 2 o 3 datos decisivos en la ficha del fabricante.",
        dailyAction: "En tu próxima compra técnica o decisión importante, pide una tabla comparativa de máximo 3 opciones basada en tus 4 criterios no negociables y pregunta qué defecto suele ocultar cada una.",
        bullets: [
          "Define tus restricciones reales primero (presupuesto, espacio, compatibilidad, uso diario).",
          "Pide explícitamente los argumentos para NO comprar tu opción favorita.",
          "Comprueba precios y disponibilidad actuales en la tienda real antes de decidir."
        ],
        question: "¿Qué pregunta clave debes añadir al usar IA para comparar productos o herramientas?"
      },
      {
        id: "ack-2",
        title: "Planificación adaptable: viajes, horarios y entrenamientos",
        body: "Crear un itinerario de fin de semana, cuadrar un horario semanal complejo o diseñar una progresión de calistenia con tu equipamiento exacto en casa es un terreno ideal para la IA. Puedes iterar en segundos ('quita el museo y añade parques tranquilos', 'tengo solo bandas elásticas y 30 minutos').\n\nLo que antes llevaba horas de encaje de piezas ahora te da tres borradores sólidos en dos minutos.",
        dailyAction: "Pide hoy a la IA que optimice un bloque complicado de tu semana dándole tus horarios fijos, tiempos de desplazamiento y nivel de energía por franjas.",
        bullets: [
          "Aporta siempre restricciones físicas reales (horarios de transporte, descanso, material disponible).",
          "Pide un plan B ligero para los días en que vayas justo de tiempo o energía.",
          "Ajusta el plan tras probarlo una semana con feedback real de cómo te sentiste."
        ],
        question: "¿Por qué la IA destaca especialmente en crear borradores de horarios y rutinas adaptables?"
      },
      {
        id: "ack-3",
        title: "Traductor de jerga técnica, legal y burocrática",
        body: "Contratos de alquiler, bases de oposiciones, manuales técnicos densos o condiciones bancarias están escritos en una jerga que dificulta detectar cláusulas importantes. Pegar un fragmento (anonimizado) y pedir una traducción a español claro resaltando plazos, obligaciones y letra pequeña te da una claridad enorme.\n\nNo sustituye a un abogado en casos graves, pero te prepara para hacer las preguntas exactas.",
        dailyAction: "Coge un documento denso que tengas pendiente de leer (bases, condiciones de un servicio o manual) y pide un resumen en 5 puntos: obligaciones, fechas límite, costes y riesgos.",
        bullets: [
          "Pide siempre que cite el apartado o cláusula exacta del texto original para verificarlo.",
          "Pregunta: '¿Qué podría salirme mal si firmo o aplico esto sin revisar un detalle?'.",
          "En decisiones legales, fiscales o médicas importantes, usa el análisis solo para llegar mejor preparado al profesional."
        ],
        question: "¿Cómo aprovechar la IA para entender documentos burocráticos o técnicos sin correr riesgos?"
      }
    ]
  },

  /* ==================== 5. IA: RETOS DIARIOS ==================== */
  {
    id: "ai-challenge-week1",
    title: "Retos IA · Semana 1: Dominar el Prompt",
    author: "Entrenamiento BentoDeep",
    year: 2026,
    topic: "IA: Retos Diarios",
    accent: "#C95827",
    pattern: "rays",
    readTime: "6 min",
    summary: "Tres retos prácticos de 10 minutos para perder el miedo, afinar instrucciones y notar la diferencia entre preguntar mal y dirigir bien.",
    ideas: [
      {
        id: "ac1-1",
        title: "Reto 01: El contraste antes y después",
        body: "El primer paso para dominar cualquier IA es ver con tus propios ojos cuánto cambia una respuesta cuando pasas de un prompt vago a uno estructurado. Hoy elegirás una necesidad real de tu semana y la lanzarás dos veces en chats separados para comparar resultados.\n\nObservar ese contraste entrena tu intuición más rápido que leer cien artículos teóricos sobre prompts.",
        dailyAction: "RETO DE HOY (10 min): Abre dos chats nuevos. En el primero escribe una frase vaga ('dame ideas para estudiar mejor'). En el segundo da tu contexto real, tu horario, tu materia y pide una tabla de 7 días sin clichés. Compara ambas salidas.",
        bullets: [
          "Anota exactamente qué dato de contexto produjo la mayor mejora.",
          "Detecta qué frases sobraron en la respuesta mala y conviértelas en restricciones para el futuro.",
          "Guarda el segundo prompt si te resultó útil."
        ],
        question: "¿Qué aprendes al comparar en paralelo un prompt vago frente a uno con contexto y restricciones?"
      },
      {
        id: "ac1-2",
        title: "Reto 02: Entrena tu propio estilo con 2 ejemplos",
        body: "Hoy vas a comprobar que la IA puede sonar como tú en lugar de sonar a folleto corporativo. Cogerás dos mensajes, correos o apuntes reales que hayas escrito tú y los usarás como muestra de tono antes de pedirle ayuda con un texto nuevo.\n\nEste truco te servirá para siempre en correos, guiones, documentación y mensajes difíciles.",
        dailyAction: "RETO DE HOY (10 min): Pega 2 textos breves tuyos y escribe: 'Analiza mi tono, longitud de frases y vocabulario. Ahora redacta un correo sobre [TEMA REAL] imitando fielmente ese estilo, sin saludos artificiales ni cierre robótico'.",
        bullets: [
          "Evalúa del 1 al 10 cuánto se parece a tu forma real de hablar.",
          "Pide un ajuste en una sola frase ('hazlo un 30% más corto y directo') y mira cómo responde.",
          "Reescribe tú manualmente las dos líneas más personales antes de enviarlo."
        ],
        question: "¿Cómo consigues que una IA redacte un borrador que se parezca a tu voz real?"
      },
      {
        id: "ac1-3",
        title: "Reto 03: Haz que la IA te entreviste primero",
        body: "Muchas veces no sabes exactamente qué contexto darle porque aún tienes la idea borrosa en la cabeza. Hoy invertirás los papeles: harás que el modelo te entreviste con preguntas concretas antes de darte ninguna propuesta.\n\nEste patrón desbloquea proyectos estancados y te ahorra tener que escribir párrafos enormes al principio.",
        dailyAction: "RETO DE HOY (10 min): Escribe: 'Quiero planificar [UN PROYECTO O META TUYA]. Antes de proponer nada, hazme 5 preguntas concretas de una en una para entender mis límites reales y después dame el plan'.",
        bullets: [
          "Responde con brevedad y honestidad a cada pregunta.",
          "Observa qué preguntas te hizo la IA que tú no habías considerado.",
          "Pide que el plan final empiece por una acción ejecutable hoy en menos de 15 minutos."
        ],
        question: "¿Cuándo resulta especialmente útil pedirle a la IA que te haga preguntas antes de responder?"
      }
    ]
  },
  {
    id: "ai-challenge-week2",
    title: "Retos IA · Semana 2: Crear y Prototipar",
    author: "Entrenamiento BentoDeep",
    year: 2026,
    topic: "IA: Retos Diarios",
    accent: "#B85D3B",
    pattern: "bauhaus",
    readTime: "6 min",
    summary: "Tres retos creativos diarios para pasar de consumidor a creador: una mini-herramienta web, un sistema de estudio y una pieza visual o de guion.",
    ideas: [
      {
        id: "ac2-1",
        title: "Reto 04: Construye una micro-herramienta en un solo archivo HTML",
        body: "Hoy vas a crear una herramienta real que funcione sin internet en tu ordenador o móvil dentro de un único archivo `herramienta.html`. Puede ser un temporizador de intervalos, un conversor rápido, un contador de hábitos o un calculador de presupuestos.\n\nVer tu propia herramienta funcionando en el navegador rompe para siempre la barrera mental de 'yo no puedo crear software'.",
        dailyAction: "RETO DE HOY (15 min): Pide a la IA un único archivo HTML con CSS y JS incluidos para una mini-herramienta que uses de verdad, especificando modo oscuro y guardado en localStorage. Guárdalo y ábrelo en tu navegador.",
        bullets: [
          "Pide solo 2 o 3 funciones básicas en la primera versión para que funcione a la primera.",
          "Haz al menos una mejora iterativa pidiendo: 'No reescribas todo; solo añade un botón para reiniciar'.",
          "Comprueba que se ve bien reduciendo el ancho de la ventana como si fuera un móvil."
        ],
        question: "¿Por qué empezar por una micro-herramienta de un solo archivo HTML es la mejor puerta de entrada a crear con IA?"
      },
      {
        id: "ac2-2",
        title: "Reto 05: De nota de voz caótica a documento limpio",
        body: "Gran parte de nuestras mejores ideas se pierden porque llegan caminando o en momentos en que no nos apetece escribir. Hoy vas a entrenar el flujo voz-a-estructura usando un pensamiento real tuyo.\n\nComprobarás lo rápido que resulta pensar en voz alta y dejar que la IA haga el trabajo mecánico de ordenar.",
        dailyAction: "RETO DE HOY (10 min): Dicta durante 90 segundos tus ideas desordenadas sobre un proyecto o semana, pega el texto y pide: 'Ordena mis ideas en 3 bloques (Objetivo, Pasos concretos, Dudas) sin inventar nada que yo no haya dicho'.",
        bullets: [
          "Compara el texto caótico original con el esquema ordenado.",
          "Comprueba que no ha añadido relleno ni cambiado tu intención.",
          "Tacha inmediatamente cualquier paso que no vayas a hacer esta semana."
        ],
        question: "¿Qué instrucción evita que la IA invente detalles cuando le pides ordenar tus propias notas?"
      },
      {
        id: "ac2-3",
        title: "Reto 06: Diseña una analogía y un quiz de un tema difícil",
        body: "Hoy usarás la IA para dominar algo que siempre te ha costado explicar o recordar (desde un concepto financiero hasta física, música o programación). Convertirás teoría densa en una explicación memorable y 5 preguntas de prueba.\n\nEs uno de los hábitos más rentables para aprender más rápido cada mes.",
        dailyAction: "RETO DE HOY (10 min): Elige un concepto complejo y pide: 'Explícamelo en 6 líneas usando una analogía cotidiana, dime el error más común que comete la gente al entenderlo y hazme 3 preguntas prácticas para comprobar si lo pillé'.",
        bullets: [
          "Responde las 3 preguntas sin mirar arriba antes de ver la corrección.",
          "Pide que te señale dónde flaqueó tu explicación.",
          "Guarda la analogía en tus Stashes de BentoDeep si te ayudó de verdad."
        ],
        question: "¿Por qué pedir 'el error más común' junto con una explicación acelera la comprensión?"
      }
    ]
  },
  {
    id: "ai-challenge-week3",
    title: "Retos IA · Semana 3: Productividad Real",
    author: "Entrenamiento BentoDeep",
    year: 2026,
    topic: "IA: Retos Diarios",
    accent: "#285947",
    pattern: "grid",
    readTime: "6 min",
    summary: "Tres retos para aplicar la IA en decisiones reales, limpieza de tareas repetitivas y negociación o comunicación difícil.",
    ideas: [
      {
        id: "ac3-1",
        title: "Reto 07: Matriz de decisión para un dilema real",
        body: "Cuando das vueltas a una decisión durante días (comprar algo, elegir entre dos proyectos, cambiar un horario), la mente mezcla emociones y factores sin orden. Hoy usarás la IA para sacar el problema de tu cabeza y ponerlo en una matriz clara.\n\nNo le pedirás que decida por ti, sino que ordene los criterios y te muestre qué estás pasando por alto.",
        dailyAction: "RETO DE HOY (10 min): Describe un dilema real con 2 o 3 opciones y pide una tabla comparando: Coste de tiempo/dinero, Riesgo si sale mal, Reversibilidad (si puedo volver atrás) y Beneficio a 1 año.",
        bullets: [
          "Presta especial atención a la columna de reversibilidad: las decisiones reversibles merecen menos miedo.",
          "Pide a la IA que te diga qué dato te falta averiguar antes de elegir.",
          "Toma tú la decisión final tras ver la tabla con perspectiva."
        ],
        question: "¿Qué criterio de una matriz de decisión ayuda a desbloquear el miedo a equivocarse?"
      },
      {
        id: "ac3-2",
        title: "Reto 08: Simula una conversación incómoda antes de tenerla",
        body: "Todos tenemos alguna conversación que aplazamos por miedo a sonar bruscos o a no saber qué responder si la otra persona se pone a la defensiva. Hoy la ensayarás durante 8 minutos en modo simulación.\n\nSaldrás con dos frases de apertura serenas y mucho menos estrés.",
        dailyAction: "RETO DE HOY (10 min): Escribe: 'Necesito hablar con [ROL] sobre [PROBLEMA]. Actúa como esa persona con una postura ligeramente defensiva. Vamos a simular 4 turnos de diálogo y luego dime cómo mejorar mi claridad sin sonar agresivo'.",
        bullets: [
          "Prueba empezar exponiendo hechos observables en lugar de reproches.",
          "Pide 2 alternativas más breves y amables para tu frase más tensa.",
          "Anota solo las 2 ideas clave que quieres transmitir en la conversación real."
        ],
        question: "¿Qué ganas al ensayar una conversación difícil en 4 turnos simulados antes de tenerla?"
      },
      {
        id: "ac3-3",
        title: "Reto 09: Convierte una tarea repetitiva en checklist o plantilla",
        body: "Piensa en algo que haces cada semana o cada mes y siempre te da pereza empezar: preparar una clase, revisar equipo de trabajo, planificar comidas o publicar contenido. Hoy crearás una plantilla reutilizable con ayuda de la IA.\n\nLa próxima vez que toque esa tarea, arrancarás desde el 70% hecho.",
        dailyAction: "RETO DE HOY (10 min): Describe paso a paso una rutina repetitiva tuya y pide a la IA que la condense en una checklist operativa de máximo 8 puntos y una plantilla de texto lista para rellenar.",
        bullets: [
          "Elimina pasos burocráticos que no aportan valor real.",
          "Guarda la plantilla donde realmente la vas a ver cuando llegue el momento.",
          "Ajústala tras usarla por primera vez esta semana."
        ],
        question: "¿Por qué una checklist corta y una plantilla ahorran más energía semanal que buscar trucos complejos?"
      }
    ]
  },
  {
    id: "ai-challenge-week4",
    title: "Retos IA · Semana 4: Pensamiento Crítico",
    author: "Entrenamiento BentoDeep",
    year: 2026,
    topic: "IA: Retos Diarios",
    accent: "#3B4268",
    pattern: "prism",
    readTime: "6 min",
    summary: "Tres retos avanzados para cazar alucinaciones, desmontar sesgos y entrenar tu criterio humano frente a respuestas convincentes.",
    ideas: [
      {
        id: "ac4-1",
        title: "Reto 10: Caza una alucinación en directo",
        body: "Para desarrollar escepticismo sano no basta saber en teoría que la IA inventa cosas; tienes que pillarla en directo al menos una vez. Hoy le preguntarás por un tema muy específico que TÚ domines bien (tu ciudad, tu oficio, un libro que leíste a fondo o una normativa local).\n\nVer con qué seguridad puede equivocarse en un detalle calibrará para siempre tu nivel de verificación.",
        dailyAction: "RETO DE HOY (10 min): Pregunta a tu IA sobre 3 detalles muy concretos de un tema o lugar que conoces de primera mano (horarios locales, datos técnicos específicos o un capítulo concreto) y audita cada afirmación.",
        bullets: [
          "Fíjate en cómo mezcla verdades exactas con pequeñas invenciones en la misma frase.",
          "Señálale el error y observa si corrige con datos reales o si inventa una nueva excusa.",
          "Recuerda esta sensación la próxima vez que le preguntes sobre un tema que NO dominas."
        ],
        question: "¿Por qué probar la IA en un tema que ya dominas calibra mejor tu pensamiento crítico?"
      },
      {
        id: "ac4-2",
        title: "Reto 11: Rompe tu propia burbuja con el abogado del diablo",
        body: "Hoy vas a usar la IA exactamente al revés de como la usa la mayoría: en lugar de pedirle que te ayude a defender tu opinión, le pedirás que construya el mejor argumento posible contra una convicción tuya.\n\nEste ejercicio fortalece tu criterio, detecta puntos ciegos y evita la adulación automática del modelo.",
        dailyAction: "RETO DE HOY (10 min): Escribe una opinión o plan que tengas claro y pide: 'No me des la razón. Construye los 3 argumentos más sólidos, honestos y basados en evidencia en contra de mi postura'.",
        bullets: [
          "Lee los tres argumentos sin ponerte a la defensiva.",
          "Identifica al menos un matiz válido que te obligue a mejorar tu plan original.",
          "Comprueba si puedes responder a cada objeción con hechos y no solo con deseos."
        ],
        question: "¿Qué beneficio obtienes al pedirle a la IA los argumentos más fuertes en contra de tu propio plan?"
      },
      {
        id: "ac4-3",
        title: "Reto 12: Auditoría de privacidad y dieta de herramientas",
        body: "Para cerrar el mes de entrenamiento, hoy toca limpieza: revisar qué herramientas de IA usas de verdad, qué datos compartes con ellas y cuáles te están haciendo perder tiempo por simple curiosidad.\n\nQuedarte con 2 o 3 herramientas claras, tus propios prompts guardados en local y reglas limpias de privacidad te convierte en un usuario avanzado de verdad.",
        dailyAction: "RETO DE HOY (10 min): Revisa las cuentas y apps de IA que tienes abiertas, desactiva el entrenamiento con tus chats donde proceda, borra apps redundantes y guarda tus 5 mejores prompts del mes en local.",
        bullets: [
          "Menos herramientas mejor dominadas producen más que diez suscripciones infrautilizadas.",
          "Revisa si estás delegando alguna habilidad que prefieres seguir entrenando a mano.",
          "Repite un reto nuevo cada semana para mantenerte actualizado sin vivir pegado a las noticias de hype."
        ],
        question: "¿Qué tres acciones definen una buena auditoría mensual de tus herramientas de IA?"
      }
    ]
  }
]);
