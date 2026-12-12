const TOPICS = [
  "Todos",
  "Productividad y Deep Work",
  "Psicología Cognitiva",
  "Filosofía y Estoicismo",
  "Finanzas e Inversión",
  "Sistemas y Modelos Mentales",
  "Liderazgo y Negociación",
  "Neurociencia y Aprendizaje",
  "Diseño y Arquitectura",
  "Tecnología y Software",
  "Historia y Geopolítica",
  "Salud y Rendimiento Físico",
  "Creatividad y Arte",
  "Comunicación y Retórica",
  "Ciencia y Complejidad",
  "Pedagogía y Didáctica",
  "Música y Acústica",
  "Diseño de Juegos",
  "Ciberseguridad y Privacidad"
];

const DEFAULT_BOOKS = [
  {
    id: "deep-work",
    title: "Enfócate (Deep Work)",
    author: "Cal Newport",
    year: 2016,
    topic: "Productividad y Deep Work",
    accent: "#2E6F56",
    readTime: "4 min",
    summary: "Por qué la capacidad de concentrarse sin distracciones se ha convertido en la habilidad económica más escasa y rentable.",
    ideas: [
      {
        id: "dw-1",
        title: "El residuo de atención destruye el rendimiento",
        body: "Cada vez que cambias de una tarea compleja a mirar un mensaje durante 15 segundos, tu atención no regresa al 100%. Una parte queda pegada a la interrupción anterior.",
        bullets: [
          "Trabaja en bloques cerrados de 60 a 90 minutos sin pestañas de correo ni mensajería.",
          "Define de antemano qué harás en los descansos para evitar el reflejo de revisar el móvil."
        ],
        question: "¿Qué es el residuo de atención y por qué perjudica el trabajo profundo?"
      },
      {
        id: "dw-2",
        title: "Ritualiza el cierre de la jornada",
        body: "El efecto Zeigarnik mantiene activos los bucles abiertos en tu cabeza durante la noche si no los descargas en un sistema fiable antes de apagar el ordenador.",
        bullets: [
          "Revisa tus tareas pendientes y anota el primer paso físico para el día siguiente.",
          "Usa una frase o gesto de cierre para cortar la rumiación laboral."
        ],
        question: "¿Por qué conviene tener un ritual explícito de cierre al terminar de trabajar?"
      },
      {
        id: "dw-3",
        title: "Mide el trabajo superficial y ponle techo",
        body: "Las reuniones sin agenda, correos triviales y reportes cosméticos expanden su tamaño hasta ocupar toda la semana si no les asignas un presupuesto fijo.",
        bullets: [
          "Limita el trabajo superficial a un máximo del 30-40% de tu jornada.",
          "Agrupa las respuestas de correo en dos franjas concretas al día."
        ],
        question: "¿Cómo evitar que las tareas superficiales devoren las horas de mayor energía?"
      }
    ]
  },
  {
    id: "thinking-fast-slow",
    title: "Pensar rápido, pensar despacio",
    author: "Daniel Kahneman",
    year: 2011,
    topic: "Psicología Cognitiva",
    accent: "#3D5A80",
    readTime: "5 min",
    summary: "Una radiografía de los dos sistemas que gobiernan el juicio humano: la intuición automática y el razonamiento deliberado.",
    ideas: [
      {
        id: "tfs-1",
        title: "WYSIATI: lo que ves es todo lo que hay",
        body: "El Sistema 1 construye historias coherentes con la poca información que tiene delante, ignorando por completo la calidad o el volumen de los datos que faltan.",
        bullets: [
          "La confianza subjetiva mide la coherencia de tu historia, no su precisión real.",
          "Antes de decidir, haz una lista de qué evidencia contraria necesitarías para cambiar de opinión."
        ],
        question: "¿Qué significa el principio WYSIATI en la toma de decisiones?"
      },
      {
        id: "tfs-2",
        title: "La aversión a la pérdida pesa el doble",
        body: "Perder 100 euros genera aproximadamente el doble de impacto emocional negativo que el placer de ganar 100 euros. Esto paraliza cambios necesarios.",
        bullets: [
          "Reencuadra las decisiones desde el coste de oportunidad de no actuar.",
          "Evalúa una cartera o proyecto de forma periódica, no minuto a minuto."
        ],
        question: "¿En qué proporción aproximada supera el dolor de perder al placer de ganar?"
      },
      {
        id: "tfs-3",
        title: "El efecto anclaje contamina estimaciones",
        body: "Cualquier número arbitrario expuesto antes de negociar o presupuestar arrastra tu estimación hacia ese punto de referencia, incluso sabiendo que es irrelevante.",
        bullets: [
          "En negociaciones, calcula tu cifra objetivo antes de escuchar la primera oferta.",
          "Si la ancla del otro es absurda, ignórala explícitamente y reinicia el marco."
        ],
        question: "¿Cómo defenderte del efecto anclaje en una negociación?"
      }
    ]
  },
  {
    id: "meditations",
    title: "Meditaciones",
    author: "Marco Aurelio",
    year: 180,
    topic: "Filosofía y Estoicismo",
    accent: "#7A6A4F",
    readTime: "4 min",
    summary: "El diario privado de un emperador romano recordándose cómo mantener la templanza, la justicia y el foco en medio del caos.",
    ideas: [
      {
        id: "med-1",
        title: "Separa el hecho objetivo de tu juicio",
        body: "Los acontecimientos externos no tienen acceso a tu mente hasta que les añades una etiqueta emocional. El daño suele nacer de la interpretación, no del suceso.",
        bullets: [
          "Describe el problema en términos puramente físicos y neutros.",
          "Elimina la queja ('esto es terrible') y sustitúyela por la acción ('esto es lo que toca resolver')."
        ],
        question: "¿Dónde ocurre realmente el sufrimiento ante un contratiempo según el estoicismo?"
      },
      {
        id: "med-2",
        title: "El obstáculo se convierte en el camino",
        body: "Un impedimento en una acción no frena tu propósito general; simplemente redefine la materia prima con la que practicas paciencia, ingenio o disciplina.",
        bullets: [
          "Ante un bloqueo, pregunta qué virtud o habilidad te permite entrenar ahora mismo.",
          "Acepta los hechos irreversibles rápido para liberar energía hacia lo modificable."
        ],
        question: "¿Cómo transforma Marco Aurelio un obstáculo en progreso?"
      }
    ]
  },
  {
    id: "psychology-of-money",
    title: "La psicología del dinero",
    author: "Morgan Housel",
    year: 2020,
    topic: "Finanzas e Inversión",
    accent: "#2A5C45",
    readTime: "4 min",
    summary: "El éxito financiero depende menos de fórmulas matemáticas avanzadas y más de controlar la codicia, el miedo y el horizonte temporal.",
    ideas: [
      {
        id: "pom-1",
        title: "El interés compuesto exige supervivencia, no genialidad",
        body: "Más del 90% de la fortuna de los grandes inversores llegó tras décadas de permanencia sin ser expulsados del mercado por apalancamiento o pánico.",
        bullets: [
          "Prioriza una estrategia razonable que puedas sostener 20 años frente a una óptima que abandones en una caída.",
          "Mantén un margen de seguridad en liquidez para no vender activos en mal momento."
        ],
        question: "¿Cuál es el requisito más importante para que funcione el interés compuesto?"
      },
      {
        id: "pom-2",
        title: "La riqueza es lo que no se ve",
        body: "Gastar dinero para demostrar que tienes dinero es la forma más rápida de dejar de tenerlo. La riqueza real es la libertad de controlar tu agenda.",
        bullets: [
          "El ahorro no necesita un objetivo de compra; comprar tiempo y opciones ya es un fin.",
          "Define tu número de 'suficiente' para no arriesgar lo que necesitas por lo que no necesitas."
        ],
        question: "¿Qué diferencia existe entre ser rico (apariencia) y tener riqueza?"
      }
    ]
  },
  {
    id: "thinking-in-systems",
    title: "Pensar en sistemas",
    author: "Donella H. Meadows",
    year: 2008,
    topic: "Sistemas y Modelos Mentales",
    accent: "#4A5568",
    readTime: "5 min",
    summary: "Cómo entender flujos, bucles de retroalimentación y puntos de apalancamiento para resolver problemas complejos sin empeorarlos.",
    ideas: [
      {
        id: "tis-1",
        title: "La estructura genera el comportamiento",
        body: "Cuando un problema se repite con personas distintas, culpar al individuo es inútil. El sistema está incentivando exactamente el resultado que observas.",
        bullets: [
          "Antes de corregir a alguien, mapea qué incentivos y retrasos de información moldean su conducta.",
          "Observa los bucles de refuerzo (crecimiento exponencial) y los de equilibrio (estabilidad)."
        ],
        question: "¿Por qué cambiar a las personas rara vez resuelve un fallo sistémico?"
      },
      {
        id: "tis-2",
        title: "Puntos de apalancamiento: cambia las reglas, no los parámetros",
        body: "Ajustar números pequeños (impuestos, cuotas) suele tener poco efecto. Cambiar el flujo de información, las reglas del juego o el objetivo del sistema lo transforma todo.",
        bullets: [
          "Hacer visible un dato en tiempo real (como un contador de consumo) altera hábitos sin prohibiciones.",
          "Cuestiona el objetivo implícito del sistema antes de optimizar su eficiencia."
        ],
        question: "¿Por qué modificar las reglas o el flujo de información es más potente que ajustar parámetros?"
      }
    ]
  },
  {
    id: "never-split-difference",
    title: "Rompe la barrera del no",
    author: "Chris Voss",
    year: 2016,
    topic: "Liderazgo y Negociación",
    accent: "#8C3B3B",
    readTime: "4 min",
    summary: "Tácticas de negociación desarrolladas en situaciones de alta tensión basadas en empatía táctica y escucha calibrada.",
    ideas: [
      {
        id: "nsd-1",
        title: "El etiquetado emocional desactiva la defensiva",
        body: "Nombrar en voz alta la preocupación o emoción del otro ('Parece que te preocupa el plazo de entrega') reduce la activación de la amígdala y abre la conversación.",
        bullets: [
          "Empieza con 'Parece que...', 'Suena como si...' y evita 'Yo siento que tú...'.",
          "Tras lanzar una etiqueta, guarda silencio y deja que el otro complete la información."
        ],
        question: "¿Cómo funciona el etiquetado emocional en una negociación difícil?"
      },
      {
        id: "nsd-2",
        title: "Preguntas calibradas con 'Cómo' y 'Qué'",
        body: "Preguntar '¿Por qué?' suena acusatorio. Preguntar '¿Cómo se supone que debo hacer eso?' obliga a la otra parte a ayudarte a resolver el obstáculo.",
        bullets: [
          "Usa '¿Qué nos impide avanzar hoy?' en lugar de presionar con un 'Sí' forzado.",
          "Un 'No' inicial suele ser el verdadero inicio de la negociación porque da sensación de control."
        ],
        question: "¿Por qué son más eficaces las preguntas con 'Cómo' y 'Qué' que con 'Por qué'?"
      }
    ]
  },
  {
    id: "make-it-stick",
    title: "Apréndetelo (Make It Stick)",
    author: "Peter C. Brown",
    year: 2014,
    topic: "Neurociencia y Aprendizaje",
    accent: "#28587B",
    readTime: "5 min",
    summary: "Por qué releer y subrayar crean una ilusión de competencia y qué métodos científicos consolidan la memoria a largo plazo.",
    ideas: [
      {
        id: "mis-1",
        title: "La recuperación activa vence a la relectura",
        body: "Forzar al cerebro a extraer un dato sin mirar los apuntes fortalece las rutas neuronales mucho más que volver a leer el texto diez veces.",
        bullets: [
          "Cierra el libro tras cada sección y escribe de memoria los 3 puntos esenciales.",
          "Cometer errores al intentar recordar y corregirlos después acelera la fijación."
        ],
        question: "¿Por qué la relectura repetida genera una falsa sensación de dominio?"
      },
      {
        id: "mis-2",
        title: "Práctica espaciada e intercalada",
        body: "Estudiar en bloques masivos sirve para aprobar mañana y olvidar el lunes. Espaciar los repasos y mezclar tipos de problemas obliga a discriminar qué estrategia aplicar.",
        bullets: [
          "Deja que ocurra un ligero olvido antes de volver a repasar un concepto.",
          "Mezcla temas relacionados en una misma sesión en lugar de repetir el mismo ejercicio 20 veces."
        ],
        question: "¿Qué ventaja tiene la práctica intercalada frente a la práctica en bloque?"
      }
    ]
  },
  {
    id: "design-everyday-things",
    title: "El diseño de los objetos cotidianos",
    author: "Don Norman",
    year: 1988,
    topic: "Diseño y Arquitectura",
    accent: "#C95827",
    readTime: "4 min",
    summary: "Si una persona empuja una puerta que debía tirar, el error no es del usuario: es un fallo de diseño en los significantes.",
    ideas: [
      {
        id: "det-1",
        title: "Prestaciones (Affordances) y Significantes",
        body: "Una prestación es lo que un objeto permite hacer; un significante es la señal visual o táctil que comunica dónde y cómo actuar sin necesidad de un manual.",
        bullets: [
          "Una placa plana indica empujar; un tirador indica tirar. Si hace falta un cartel, el diseño falló.",
          "Usa mapeo natural: ordena los controles en la misma disposición espacial que los elementos que controlan."
        ],
        question: "¿Cuál es la diferencia entre una prestación (affordance) y un significante?"
      },
      {
        id: "det-2",
        title: "Feedback inmediato y restricciones útiles",
        body: "Cada acción del usuario necesita una confirmación clara en menos de 100 milisegundos. Las restricciones físicas o lógicas previenen errores antes de que ocurran.",
        bullets: [
          "Deshabilita opciones inválidas o usa conectores asimétricos para evitar fallos irreversibles.",
          "El feedback debe ser informativo, no ruidoso ni molesto."
        ],
        question: "¿Cómo reducen los errores humanos las restricciones de diseño?"
      }
    ]
  },
  {
    id: "pragmatic-programmer",
    title: "El programador pragmático",
    author: "David Thomas & Andrew Hunt",
    year: 1999,
    topic: "Tecnología y Software",
    accent: "#2B4C59",
    readTime: "4 min",
    summary: "Principios atemporales de oficio para escribir software mantenible, modular y resistente al paso del tiempo.",
    ideas: [
      {
        id: "pp-1",
        title: "No vivas con ventanas rotas",
        body: "Un trozo de código descuidado o un parche temporal abandonado envía la señal de que la calidad ya no importa, acelerando el deterioro de todo el proyecto.",
        bullets: [
          "Arregla los pequeños defectos en cuanto los detectes o tápalos de forma explícita y visible.",
          "Mantén la ortogonalidad: cambiar un módulo no debería romper otro no relacionado."
        ],
        question: "¿Qué consecuencias tiene la teoría de las ventanas rotas en un repositorio de código?"
      },
      {
        id: "pp-2",
        title: "Balas trazadoras frente a prototipos",
        body: "Un prototipo se tira a la basura tras validar una hipótesis; una bala trazadora es un esqueleto funcional de extremo a extremo sobre el que luego construyes el producto real.",
        bullets: [
          "Conecta todas las capas mínimas desde el primer día para recibir feedback real temprano.",
          "Aplica DRY (Don't Repeat Yourself) al conocimiento del dominio, no solo a líneas parecidas."
        ],
        question: "¿En qué se diferencia una bala trazadora de un prototipo desechable?"
      }
    ]
  },
  {
    id: "prisoners-of-geography",
    title: "Prisioneros de la geografía",
    author: "Tim Marshall",
    year: 2015,
    topic: "Historia y Geopolítica",
    accent: "#6B4F3B",
    readTime: "4 min",
    summary: "Ríos navegables, cordilleras, puertos de aguas cálidas y llanuras explican gran parte de los conflictos y alianzas modernas.",
    ideas: [
      {
        id: "pog-1",
        title: "La geografía restringe las opciones de cualquier líder",
        body: "La tecnología acorta distancias, pero no elimina el coste energético de cruzar montañas, mantener rutas marítimas abiertas o defender fronteras sin barreras naturales.",
        bullets: [
          "Los países con ríos navegables conectados entre sí acumulan capital comercial mucho más rápido.",
          "Los estrechos marítimos (Ormuz, Malaca, Gibraltar) actúan como arterias críticas del comercio global."
        ],
        question: "¿Por qué los ríos navegables aceleran el desarrollo económico histórico de una región?"
      }
    ]
  },
  {
    id: "why-we-sleep",
    title: "Por qué dormimos",
    author: "Matthew Walker",
    year: 2017,
    topic: "Salud y Rendimiento Físico",
    accent: "#3B4268",
    readTime: "4 min",
    summary: "El sueño no es tiempo perdido: es el proceso biológico que consolida la memoria, repara tejidos y regula el sistema inmune.",
    ideas: [
      {
        id: "wws-1",
        title: "Regularidad antes que recuperación de fin de semana",
        body: "La deuda de sueño no funciona como un banco: dormir 10 horas el domingo no revierte el déficit metabólico y cognitivo acumulado de lunes a viernes.",
        bullets: [
          "Fija una hora constante para despertarte, incluso los fines de semana.",
          "Evita la cafeína entre 8 y 10 horas antes de acostarte; su vida media bloquea la adenosina."
        ],
        question: "¿Por qué no es posible compensar la deuda de sueño durmiendo más el fin de semana?"
      },
      {
        id: "wws-2",
        title: "Temperatura fresca y oscuridad activan la melatonina",
        body: "Para conciliar el sueño profundo, la temperatura central del cuerpo debe descender alrededor de 1 grado centígrado.",
        bullets: [
          "Mantén el dormitorio fresco (aprox. 18-19 °C) y reduce luces brillantes una hora antes.",
          "La exposición a luz natural al despertar calibra tu reloj circadiano para la noche."
        ],
        question: "¿Qué papel juega la temperatura corporal en el inicio del sueño profundo?"
      }
    ]
  },
  {
    id: "steal-like-an-artist",
    title: "Roba como un artista",
    author: "Austin Kleon",
    year: 2012,
    topic: "Creatividad y Arte",
    accent: "#B85D3B",
    readTime: "3 min",
    summary: "Ninguna obra creativa nace de la nada: la originalidad consiste en combinar influencias diversas y documentar el proceso.",
    ideas: [
      {
        id: "sla-1",
        title: "Construye tu propio árbol genealógico creativo",
        body: "Si copias a una sola persona es plagio; si sintetizas la sensibilidad de diez referentes distintos mientras resuelves tus propios problemas, emerge tu voz.",
        bullets: [
          "Imita el modo de pensar de tus referentes, no solo su estilo superficial.",
          "Mantén un archivo local de referencias que realmente te emocionen."
        ],
        question: "¿Cómo surge un estilo propio a partir de influencias externas?"
      }
    ]
  },
  {
    id: "made-to-stick",
    title: "Ideas que pegan",
    author: "Chip & Dan Heath",
    year: 2007,
    topic: "Comunicación y Retórica",
    accent: "#9E4747",
    readTime: "4 min",
    summary: "Por qué unas ideas se recuerdan años después y otras se evaporan en diez minutos: el marco SUCCESs.",
    ideas: [
      {
        id: "mts-1",
        title: "La maldición del conocimiento",
        body: "Una vez que dominas un tema, te resulta casi imposible imaginar cómo es no saberlo. Por eso los expertos hablan en abstracciones incomprensibles.",
        bullets: [
          "Sustituye datos abstractos por imágenes concretas y sensoriales.",
          "Abre una brecha de curiosidad antes de entregar la respuesta."
        ],
        question: "¿Qué es la maldición del conocimiento y cómo se combate al explicar algo?"
      }
    ]
  },
  {
    id: "antifragile",
    title: "Antifrágil",
    author: "Nassim Nicholas Taleb",
    year: 2012,
    topic: "Ciencia y Complejidad",
    accent: "#4A3F55",
    readTime: "4 min",
    summary: "Más allá de lo resistente: sistemas, cuerpos y carreras que se fortalecen gracias al estrés moderado y la volatilidad.",
    ideas: [
      {
        id: "ant-1",
        title: "Estrategia de la barra (Barbell)",
        body: "Evita el término medio engañosamente seguro. Combina un 85-90% de extrema seguridad con un 10-15% de experimentos con riesgo limitado y beneficio asimétrico.",
        bullets: [
          "Protege siempre tu base frente a la ruina irreversible.",
          "Usa pequeñas apuestas donde perder cueste poco pero acertar cambie el tablero."
        ],
        question: "¿En qué consiste la estrategia de la barra (Barbell) de Taleb?"
      }
    ]
  },
  {
    id: "how-learning-works",
    title: "Cómo funciona el aprendizaje",
    author: "Susan A. Ambrose et al.",
    year: 2010,
    topic: "Pedagogía y Didáctica",
    accent: "#2D6A6A",
    readTime: "4 min",
    summary: "Siete principios basados en investigación educativa para diseñar clases, materiales y prácticas deliberadas de alto impacto.",
    ideas: [
      {
        id: "hlw-1",
        title: "El conocimiento previo activa o bloquea el nuevo",
        body: "Los estudiantes no llegan como pizarras en blanco. Si existen concepciones erróneas previas sin detectar, el nuevo contenido se distorsiona para encajar en ellas.",
        bullets: [
          "Empieza cada unidad diagnosticando qué creen saber ya los alumnos.",
          "Conecta el concepto nuevo con analogías cotidianas verificando dónde falla la analogía."
        ],
        question: "¿Por qué es imprescindible explorar el conocimiento previo antes de explicar un tema?"
      },
      {
        id: "hlw-2",
        title: "Práctica orientada a metas y feedback específico",
        body: "Practicar mucho sin criterio solo automatiza errores. El progreso requiere objetivos claros, dificultad calibrada y retroalimentación oportuna.",
        bullets: [
          "Da feedback centrado en 2 o 3 aspectos accionables, no una lista interminable de fallos.",
          "Permite aplicar la corrección en una tarea inmediatamente posterior."
        ],
        question: "¿Qué convierte una simple repetición en práctica deliberada?"
      }
    ]
  },
  {
    id: "this-is-your-brain-on-music",
    title: "Tu cerebro y la música",
    author: "Daniel J. Levitin",
    year: 2006,
    topic: "Música y Acústica",
    accent: "#5A3E5C",
    readTime: "4 min",
    summary: "Cómo el cerebro transforma variaciones de presión del aire en ritmo, armonía, anticipación y emoción profunda.",
    ideas: [
      {
        id: "mus-1",
        title: "El placer musical vive entre la expectativa y la sorpresa",
        body: "Una melodía completamente predecible aburre; una caótica estresa. Los grandes compositores retrasan o desvían ligeramente la resolución armónica esperada.",
        bullets: [
          "El cerebro construye mapas estadísticos de escalas y cadencias desde la infancia.",
          "El timbre y las microvariaciones de tempo humanizan la interpretación más que la perfección mecánica."
        ],
        question: "¿Por qué la música que más emociona combina patrones familiares con pequeñas sorpresas?"
      }
    ]
  },
  {
    id: "art-of-game-design",
    title: "El arte del diseño de juegos",
    author: "Jesse Schell",
    year: 2008,
    topic: "Diseño de Juegos",
    accent: "#C86428",
    readTime: "4 min",
    summary: "Cien lentes prácticas para diseñar experiencias interactivas donde las mecánicas generan emoción y flujo real.",
    ideas: [
      {
        id: "agd-1",
        title: "El juego no es el código: es la experiencia",
        body: "Las reglas, los gráficos y el sonido son solo el vehículo. El diseño empieza preguntando qué sensación concreta quieres provocar en la mente del jugador.",
        bullets: [
          "Equilibra el canal de flujo: reto demasiado alto frustra; demasiado bajo aburre.",
          "Itera rápido con prototipos jugables en papel o bloques simples antes de pulir arte."
        ],
        question: "¿Cuál es la diferencia entre el artefacto del juego y la experiencia del jugador?"
      }
    ]
  },
  {
    id: "art-of-invisibility",
    title: "El arte de la invisibilidad",
    author: "Kevin Mitnick",
    year: 2017,
    topic: "Ciberseguridad y Privacidad",
    accent: "#2C3539",
    readTime: "4 min",
    summary: "Higiene digital práctica para reducir tu superficie de exposición frente a rastreo comercial, phishing y brechas de datos.",
    ideas: [
      {
        id: "aoi-1",
        title: "El eslabón más débil rara vez es el cifrado",
        body: "La mayoría de intrusiones no rompen algoritmos matemáticos: explotan contraseñas reutilizadas, ingeniería social y exceso de permisos.",
        bullets: [
          "Usa un gestor de contraseñas con claves únicas y 2FA basado en aplicación o llave física, no SMS.",
          "Aplica el principio de mínimo privilegio: instala menos extensiones y revoca accesos antiguos."
        ],
        question: "¿Por qué la mayoría de compromisos de seguridad ocurren sin romper el cifrado?"
      }
    ]
  }
];
