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
    pattern: "grid",
    readTime: "6 min",
    summary: "Cómo proteger bloques de concentración sin interrupciones para producir trabajo de alto valor en menos horas.",
    ideas: [
      {
        id: "dw-1",
        title: "El residuo de atención te roba hasta 20 minutos por interrupción",
        body: "Cuando estás resolviendo un problema complejo y miras un mensaje de WhatsApp durante diez segundos, crees que solo has perdido ese instante. La neurociencia cognitiva demuestra lo contrario: parte de tu memoria de trabajo permanece pegada a la conversación anterior mientras intentas retomar la tarea principal.\n\nSi cambias de contexto cada diez minutos durante toda la mañana, jamás alcanzas la profundidad necesaria para crear algo difícil de replicar. Acabas agotado a las seis de la tarde con la sensación de haber estado ocupado todo el día sin haber movido ninguna pieza importante.",
        dailyAction: "Antes de empezar tu primera tarea importante de mañana, activa el modo No Molestar durante 60 minutos exactos, deja el móvil en otra habitación y cierra todas las pestañas de correo o chat.",
        bullets: [
          "Agrupa mensajes y correos en dos ventanas fijas (por ejemplo, 12:30 y 17:30).",
          "Anota en un papel cualquier pensamiento intrusivo en lugar de abrir una pestaña nueva para buscarlo.",
          "Planifica el descanso antes de empezar: pasear o estirarte descansa la mente; hacer scroll la fatiga."
        ],
        question: "¿Qué es el residuo de atención y por qué una mirada de 10 segundos al móvil arruina una sesión de estudio o trabajo?"
      },
      {
        id: "dw-2",
        title: "El ritual de cierre desactiva la rumiación nocturna",
        body: "El efecto Zeigarnik explica que el cerebro recuerda con mucha más insistencia las tareas inacabadas que las terminadas. Si cierras el portátil de golpe con pendientes sueltos en la cabeza, tu mente seguirá procesándolos mientras cenas o intentas dormir.\n\nUn cierre explícito convence a tu sistema nervioso de que todo lo importante está capturado en un lugar fiable y tiene un siguiente paso claro para mañana. Ese descanso real es lo que te permite volver con energía cognitiva al día siguiente.",
        dailyAction: "Dedica los últimos 10 minutos de tu jornada a escribir en una lista los tres pasos concretos con los que arrancarás mañana, cierra todas las ventanas y di una frase de cierre.",
        bullets: [
          "Revisa tu bandeja de entrada una última vez para asegurarte de que no queda nada urgente sin capturar.",
          "Pasa cada tarea pendiente a un día concreto del calendario.",
          "No vuelvas a abrir el correo ni Slack después del ritual."
        ],
        question: "¿Cómo neutraliza el ritual de cierre el efecto Zeigarnik?"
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
    pattern: "prism",
    readTime: "6 min",
    summary: "Cómo detectar los atajos mentales automáticos que distorsionan tus decisiones económicas, laborales y personales.",
    ideas: [
      {
        id: "tfs-1",
        title: "WYSIATI: tu mente inventa certeza con información incompleta",
        body: "El Sistema 1 (rápido e intuitivo) funciona bajo la regla 'Lo que ves es todo lo que hay'. Con dos o tres datos aislados construye una narrativa impecable y te genera una sensación inmediata de seguridad, sin comprobar jamás qué datos faltan en la ecuación.\n\nEn la vida diaria esto explica por qué juzgamos a una persona entera por una primera impresión o compramos un producto por dos reseñas llamativas ignorando la estadística real de fallos.",
        dailyAction: "En tu próxima decisión importante (una compra grande, un cambio laboral o una discusión), escribe en dos minutos qué información crítica NO tienes todavía antes de decidir.",
        bullets: [
          "Desconfía de la seguridad extrema cuando la historia suena demasiado limpia y simple.",
          "Busca activamente un caso que contradiga tu hipótesis inicial.",
          "Separa la calidad del proceso de decisión del resultado final por suerte."
        ],
        question: "¿Por qué sentir mucha confianza en una opinión no garantiza que sea correcta según Kahneman?"
      },
      {
        id: "tfs-2",
        title: "Aversión a la pérdida y falacia del coste hundido",
        body: "Perder 100 euros duele aproximadamente el doble de lo que alegra ganarlos. Por miedo a asumir una pequeña pérdida hoy, seguimos invirtiendo tiempo, dinero o energía en proyectos, suscripciones o relaciones que ya sabemos que no funcionan.\n\nEl tiempo y el dinero pasados ya no vuelven; lo único racional es evaluar si hoy volverías a elegir ese mismo camino empezando desde cero.",
        dailyAction: "Revisa hoy una suscripción, proyecto o compromiso que mantienes solo porque 'ya le metiste mucho tiempo' y pregúntate: si empezara hoy de cero, ¿volvería a entrar?",
        bullets: [
          "Define de antemano un criterio de salida antes de iniciar un proyecto.",
          "Reencuadra cancelar algo que no funciona como ganar libertad futura, no como fracasar.",
          "Evita comprobar precios o métricas a diario: mirar demasiado dispara el miedo a perder."
        ],
        question: "¿Qué pregunta práctica ayuda a romper la falacia del coste hundido?"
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
    pattern: "arch",
    readTime: "5 min",
    summary: "Herramientas prácticas de serenidad, autocontrol y perspectiva escritas por un emperador en medio de crisis reales.",
    ideas: [
      {
        id: "med-1",
        title: "Separa el hecho desnudo del drama que le añades",
        body: "Cuando alguien llega tarde, se estropea el coche o un cliente responde seco, ocurren dos cosas distintas: el evento físico y el juicio automático que tu mente le pega encima ('esto es una falta de respeto', 'todo me sale mal'). El segundo es el que dispara la ira o la ansiedad.\n\nDescribir la situación de forma fría y literal te devuelve el volante en segundos. Te ahorra discusiones inútiles y dirige tu energía hacia la única parte que sí controlas: tu respuesta.",
        dailyAction: "La próxima vez que algo te irrite hoy, descríbelo mentalmente como si fueras una cámara de vídeo sin adjetivos: 'El tren lleva 12 minutos de retraso' en lugar de 'Me han arruinado la tarde'.",
        bullets: [
          "Haz una pausa física de tres segundos antes de contestar un mensaje que te molesta.",
          "Divide cualquier problema en dos columnas: lo que depende de mí y lo que no.",
          "Acepta los hechos irreversibles rápido para no sufrir dos veces."
        ],
        question: "¿Cómo distingue Marco Aurelio entre el acontecimiento externo y el daño emocional?"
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
    pattern: "steps",
    readTime: "6 min",
    summary: "Por qué el comportamiento calmado y el horizonte largo importan más que las fórmulas financieras complejas.",
    ideas: [
      {
        id: "pom-1",
        title: "Ahorrar sin un objetivo concreto compra libertad de agenda",
        body: "Mucha gente cree que solo se ahorra para comprar un coche, una entrada o unas vacaciones. Pero el mayor dividendo del dinero no es material: es poder decir que no a un mal trabajo, cambiar de rumbo sin pánico o tomarte un respiro cuando la salud o la familia lo exigen.\n\nNo necesitas un sueldo desorbitado para construir ese colchón; necesitas que tu estilo de vida crezca más despacio que tus ingresos y proteger ese margen de los impulsos de estatus.",
        dailyAction: "Automatiza una transferencia fija el día después de cobrar hacia tu cuenta de ahorro o inversión, antes de ver el dinero disponible para gastos del mes.",
        bullets: [
          "La riqueza real es el dinero que no gastaste para impresionar a desconocidos.",
          "Elige una estrategia de inversión que te deje dormir tranquilo durante caídas del 30%.",
          "Deja siempre margen de seguridad en efectivo para no verte obligado a vender activos en mal momento."
        ],
        question: "¿Cuál es el mayor dividendo que ofrece el dinero según Morgan Housel?"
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
    pattern: "orbit",
    readTime: "6 min",
    summary: "Cómo analizar causas profundas, bucles de retroalimentación y puntos de apalancamiento en tu trabajo y rutina.",
    ideas: [
      {
        id: "tis-1",
        title: "Si el mismo fallo se repite, revisa el sistema y no culpes a la voluntad",
        body: "Cuando varias personas cometen el mismo error en un equipo, o tú mismo rompes una rutina cada semana, el problema casi nunca es falta de carácter. Es la estructura: incentivos mal alineados, información que llega tarde o pasos con demasiada fricción.\n\nCambiar las reglas del entorno o hacer visible un dato clave en el momento exacto produce resultados duraderos sin tener que recordar ni pelear contigo cada día.",
        dailyAction: "Identifica una fricción que se repita cada semana en tu casa o trabajo y cambia una regla física o visual (por ejemplo, una lista fija junto a la puerta o un recordatorio automático) en lugar de prometerte 'tener más cuidado'.",
        bullets: [
          "Dibuja qué ocurre antes y después de un cuello de botella para encontrar el bucle oculto.",
          "Añadir feedback inmediato (ver el consumo o el tiempo en vivo) corrige conductas sin prohibiciones.",
          "Desconfía de soluciones rápidas que solo tapan el síntoma y agravan la causa raíz."
        ],
        question: "¿Por qué mejorar el flujo de información o las reglas del sistema es más efectivo que exigir más esfuerzo individual?"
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
    pattern: "waves",
    readTime: "5 min",
    summary: "Empatía táctica, escucha activa y preguntas calibradas para llegar a mejores acuerdos sin confrontación.",
    ideas: [
      {
        id: "nsd-1",
        title: "Etiqueta las emociones para desarmar la tensión en segundos",
        body: "Cuando alguien está molesto o a la defensiva, darle argumentos lógicos suele empeorar la situación porque siente que no le escuchas. Nombrar en voz alta lo que percibes ('Parece que este cambio de fecha te complica la semana') reduce la alerta emocional de inmediato.\n\nAl usar fórmulas neutras como 'Parece que...' o 'Suena como si...' evitas sonar invasivo y, si guardas silencio después, la otra persona suele revelarte el obstáculo real que necesitas conocer para resolver el acuerdo.",
        dailyAction: "En tu próxima conversación tensa (con un cliente, familiar o compañero), valida primero su preocupación con 'Parece que te preocupa...' y guarda 4 segundos de silencio.",
        bullets: [
          "Sustituye '¿Por qué hiciste eso?' por '¿Cómo podemos encajar esto dentro del plazo?'.",
          "Repite las últimas 2-3 palabras clave del otro con tono curioso (espejo) para que amplíe detalles.",
          "No temas al 'No': decir no hace que la otra persona se sienta segura y empiece a negociar de verdad."
        ],
        question: "¿Qué efecto produce el etiquetado emocional seguido de silencio en una negociación?"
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
    pattern: "rings",
    readTime: "6 min",
    summary: "Por qué releer engaña a tu cerebro y cómo estudiar con recuperación activa y práctica espaciada para no olvidar.",
    ideas: [
      {
        id: "mis-1",
        title: "El esfuerzo al recordar es exactamente lo que graba la memoria",
        body: "Releer apuntes subrayados resulta cómodo porque el texto te resulta familiar, pero familiaridad no es dominio. Cuando llega el momento de aplicar ese conocimiento sin apuntes delante, la mente se queda en blanco.\n\nCerrar el libro y obligarte a reconstruir la explicación con tus propias palabras se siente más lento e incómodo, pero esa 'dificultad deseable' es la señal biológica que ordena al cerebro reforzar esa conexión neuronal.",
        dailyAction: "Al terminar de leer cualquier artículo, libro o vídeo formativo hoy, cierra la pantalla y explica en voz alta durante 60 segundos los tres puntos clave sin mirar nada.",
        bullets: [
          "Deja pasar un día o dos antes de repasar: un ligero olvido hace el repaso mucho más potente.",
          "Mezcla temas distintos en la misma sesión de estudio para entrenar la elección de estrategia.",
          "Usa tarjetas de pregunta-respuesta (como la pestaña Repaso de BentoDeep) en lugar de relecturas pasivas."
        ],
        question: "¿Por qué la sensación de facilidad al releer apuntes suele indicar un aprendizaje superficial?"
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
    pattern: "bauhaus",
    readTime: "5 min",
    summary: "Principios de usabilidad, significantes claros y mapeo natural aplicables a interfaces, espacios y herramientas.",
    ideas: [
      {
        id: "det-1",
        title: "Si necesita un cartel explicativo, el diseño todavía no está terminado",
        body: "Cuando empujas una puerta que había que tirar, casi siempre te sientes torpe, pero la culpa es del tirador que envía la señal equivocada. Un buen diseño comunica cómo se usa mediante pistas visuales obvias llamadas significantes.\n\nLo mismo ocurre al crear una app, una presentación o un documento compartido: cada botón, título o paso debería dejar claro qué hace y qué pasará al pulsarlo sin obligar a leer un manual.",
        dailyAction: "Mira la próxima herramienta, hoja de cálculo o pantalla que prepares para otra persona y elimina cualquier etiqueta ambigua sustituyéndola por una acción clara y directa.",
        bullets: [
          "Usa mapeo natural: coloca los controles junto a los elementos que modifican.",
          "Ofrece feedback inmediato y sutil cada vez que el usuario completa una acción.",
          "Diseña restricciones que hagan imposible cometer errores destructivos por accidente."
        ],
        question: "¿Qué diferencia existe entre una prestación (affordance) y un significante en el diseño?"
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
    pattern: "rays",
    readTime: "5 min",
    summary: "Hábitos de oficio para construir software limpio, modular y fácil de mantener sin caer en la sobreingeniería.",
    ideas: [
      {
        id: "pp-1",
        title: "Arregla la primera ventana rota antes de que degrade todo el proyecto",
        body: "Un archivo mal nombrado, una función duplicada 'por las prisas' o un error ignorado en consola parecen inofensivos el primer día. Sin embargo, envían un mensaje psicológico poderoso: aquí ya no importa el cuidado.\n\nEn pocas semanas ese desorden se contagia al resto del código y cada pequeño cambio da miedo. Mantener limpio el entorno sobre la marcha cuesta minutos; rescatar un proyecto abandonado cuesta meses.",
        dailyAction: "Cada vez que abras un proyecto o carpeta hoy, deja ese archivo ligeramente más limpio y claro de como lo encontraste (regla del boy scout).",
        bullets: [
          "Construye primero un esqueleto funcional completo (bala trazadora) y luego refina cada capa.",
          "Aplica DRY al conocimiento del negocio para tener una única fuente de verdad.",
          "Automatiza cualquier tarea repetitiva que hagas más de tres veces."
        ],
        question: "¿Por qué dejar pasar pequeños defectos de calidad acelera el deterioro de un proyecto completo?"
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
    pattern: "topo",
    readTime: "5 min",
    summary: "Cómo montañas, ríos navegables y rutas marítimas condicionan la economía y las noticias internacionales.",
    ideas: [
      {
        id: "pog-1",
        title: "El mapa físico explica lo que los titulares omiten",
        body: "Tendemos a interpretar la política internacional solo como choques de personalidades o ideologías. Pero los líderes cambian cada pocos años mientras que las cordilleras, los puertos sin hielo y los estrechos marítimos permanecen siglos.\n\nComprender las restricciones físicas de abastecimiento energético, transporte fluvial y fronteras naturales te permite leer las noticias con mucha más calma y criterio propio.",
        dailyAction: "La próxima vez que leas una noticia internacional compleja, abre un mapa topográfico durante dos minutos y mira qué ríos, puertos o pasos estrechos rodean esa zona.",
        bullets: [
          "Los ríos navegables abaratan el comercio interno en un orden de magnitud frente al transporte terrestre.",
          "Los cuellos de botella marítimos (Ormuz, Suez, Malaca) explican subidas de precios globales.",
          "El clima y la orografía moldean el coste real de construir infraestructuras."
        ],
        question: "¿Por qué mirar el mapa físico aporta más contexto que seguir solo las declaraciones políticas?"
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
    pattern: "orbit",
    readTime: "6 min",
    summary: "Cómo optimizar el sueño profundo y el ritmo circadiano para mejorar memoria, estado de ánimo y recuperación física.",
    ideas: [
      {
        id: "wws-1",
        title: "Tu hora de despertar fija ancla todo el descanso nocturno",
        body: "Dormir cinco horas entre semana e intentar compensar el sábado durmiendo diez no repara la deuda acumulada; al contrario, provoca un desfase horario social que dificulta dormir el domingo por la noche.\n\nEl reloj biológico responde a dos señales muy simples: luz solar directa durante los primeros 20 minutos tras despertarte y una temperatura fresca junto con luces bajas una hora antes de acostarte.",
        dailyAction: "Fija una alarma de 'empezar a desconectar' 45 minutos antes de tu hora objetivo de dormir, baja la intensidad de las luces y corta el consumo de cafeína al menos 8 horas antes.",
        bullets: [
          "Mantén la habitación fresca (18-19 °C): el cuerpo necesita bajar ~1 °C para entrar en sueño profundo.",
          "La cafeína bloquea los receptores de adenosina durante horas aunque no te sientas nervioso.",
          "Sal a recibir luz natural por la mañana para programar la liberación de melatonina por la noche."
        ],
        question: "¿Qué dos señales ambientales calibran mejor el reloj circadiano cada día?"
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
    pattern: "bauhaus",
    readTime: "5 min",
    summary: "Cómo vencer el bloqueo creativo combinando referencias diversas y trabajando en proyectos tangibles.",
    ideas: [
      {
        id: "sla-1",
        title: "No esperes a saber quién eres para empezar a crear",
        body: "El bloqueo de la página en blanco aparece cuando exiges originalidad absoluta desde el primer trazo. Toda obra memorable nace de digerir influencias variadas, imitar lo que admiras para entender cómo funciona por dentro y transformar esas piezas al resolver tus propios problemas.\n\nMantener un archivo personal de referencias (capturas, frases, diseños, melodías) elimina la presión de inventar de la nada cada vez que te sientas a producir.",
        dailyAction: "Crea hoy una carpeta local de 'Inspiración' y guarda 5 piezas concretas que admires anotando en una sola línea QUÉ detalle exacto hace que funcionen.",
        bullets: [
          "Imita el criterio y los principios de tus referentes, no solo su acabado superficial.",
          "Alterna el trabajo en pantalla con libreta y boli para desbloquear ideas distintas.",
          "Comparte pequeños avances del proceso en lugar de esperar a tener la obra perfecta."
        ],
        question: "¿Cómo transforma la combinación de múltiples referentes la imitación en voz propia?"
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
    pattern: "rays",
    readTime: "5 min",
    summary: "Cómo explicar conceptos complejos para que cualquiera los entienda en segundos y los recuerde semanas después.",
    ideas: [
      {
        id: "mts-1",
        title: "Rompe la maldición del conocimiento usando imágenes concretas",
        body: "Cuanto más sabes sobre un tema, más te cuesta recordar cómo era no entenderlo. Sin darte cuenta empiezas a usar siglas, abstracciones y generalidades que suenan profesionales pero no dejan ninguna imagen mental en quien te escucha.\n\nTraducir una cifra abstracta a una comparación cotidiana o abrir con una pregunta inesperada engancha la atención mucho más que una diapositiva llena de texto.",
        dailyAction: "Antes de enviar un correo importante o explicar un concepto hoy, resume la idea central en una sola frase concreta que un adolescente entendería a la primera.",
        bullets: [
          "Abre una brecha de curiosidad planteando un misterio o contraste antes de dar la solución.",
          "Sustituye adjetivos vacíos ('innovador', 'robusto') por un ejemplo específico y medible.",
          "Recorta el mensaje hasta quedarte con el núcleo irrenunciable."
        ],
        question: "¿Qué es la maldición del conocimiento y qué técnica la corrige al comunicar?"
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
    pattern: "prism",
    readTime: "5 min",
    summary: "Cómo diseñar tu carrera, tus proyectos y tu salud para beneficiarte de la incertidumbre en lugar de romperte.",
    ideas: [
      {
        id: "ant-1",
        title: "Estrategia de la barra: blinda tu base y experimenta en los extremos",
        body: "El término medio suele esconder riesgos ocultos: te da rendimientos mediocres y, si llega un cisne negro, te golpea igual. La estrategia de la barra divide tus recursos en dos extremos claros: un 85-90% ultra seguro que garantiza tu supervivencia y un 10-15% en apuestas pequeñas con pérdida limitada y potencial enorme.\n\nAplicado a tu semana, significa proteger tu fuente principal de ingresos y salud mientras dedicas unas horas fijas a proyectos propios que cuestan casi cero si fallan pero pueden cambiar tu trayectoria si despegan.",
        dailyAction: "Protege tus pilares no negociables (ahorro base, sueño, ingresos) y reserva 3 horas esta semana para un experimento propio de riesgo cero y alto aprendizaje.",
        bullets: [
          "Aplica la vía negativa: muchas veces mejoras más eliminando malos hábitos que añadiendo trucos nuevos.",
          "Busca opcionalidad: situaciones donde tienes mucho que ganar y muy poco que perder.",
          "Evita depender de un único punto de fallo."
        ],
        question: "¿Cómo se aplica la estrategia de la barra (Barbell) a proyectos personales y finanzas?"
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
    pattern: "steps",
    readTime: "6 min",
    summary: "Siete principios científicos para enseñar con claridad, diseñar actividades efectivas y acelerar el dominio real.",
    ideas: [
      {
        id: "hlw-1",
        title: "Diagnostica lo que ya creen saber antes de explicar nada nuevo",
        body: "Quien aprende nunca parte de cero: trae intuiciones, atajos y errores previos profundamente arraigados. Si explicas una unidad sin sacar a la luz esas ideas previas, el cerebro del alumno deformará tu explicación para que encaje con lo que ya creía.\n\nDos minutos de preguntas rápidas al principio revelan los malentendidos exactos y te permiten conectar el contenido nuevo con experiencias reales que ya dominan.",
        dailyAction: "Antes de enseñar un tema o guiar a alguien en una tarea, hazle dos preguntas rápidas para ver cómo se lo imagina ahora mismo y parte desde ahí.",
        bullets: [
          "Da feedback breve, específico y justo a tiempo para que pueda aplicarse en el siguiente intento.",
          "Divide habilidades complejas en sub-habilidades observables antes de exigir el conjunto completo.",
          "Muestra ejemplos de cómo se ve un buen resultado y qué errores evitar."
        ],
        question: "¿Por qué detectar las concepciones previas cambia el resultado de una clase o explicación?"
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
    pattern: "waves",
    readTime: "5 min",
    summary: "Por qué el ritmo, la armonía y la anticipación activan las emociones humanas y cómo entrenar el oído.",
    ideas: [
      {
        id: "mus-1",
        title: "La emoción musical nace de jugar con la expectativa del oyente",
        body: "Mientras escuchas una canción, tu cerebro predice constantemente qué nota o acorde viene después. Si la música cumple el 100% de tus predicciones resulta plana; si las rompe todas parece ruido. El escalofrío musical ocurre cuando una cadencia se retrasa medio segundo o resuelve en un acorde inesperado pero coherente.\n\nA nivel práctico, al tocar o componer, el fraseo, las dinámicas de volumen y las microvariaciones de tempo transmiten mucha más emoción que ejecutar cada nota con exactitud robótica.",
        dailyAction: "Al practicar un pasaje musical hoy, grábate 30 segundos concentrándote solo en variar la intensidad (suave/fuerte) y respirar antes de la resolución de cada frase.",
        bullets: [
          "El cerebro recuerda mejor el contorno melódico relativo que las notas aisladas.",
          "El silencio estratégico justo antes del estribillo multiplica el impacto del siguiente compás.",
          "Escuchar de forma activa aislando un solo instrumento (bajo, batería, voz) entrena el oído rápido."
        ],
        question: "¿Por qué una pieza demasiado predecible aburre y una demasiado impredecible genera rechazo?"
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
    pattern: "rings",
    readTime: "5 min",
    summary: "Cómo crear bucles de juego adictivos, equilibrar la dificultad y prototipar experiencias memorables.",
    ideas: [
      {
        id: "agd-1",
        title: "Diseña el sentimiento en la cabeza del jugador, no solo las mecánicas",
        body: "Muchos creadores pasan semanas puliendo menús, gráficos o sistemas complejos antes de probar si el bucle principal de 30 segundos es realmente divertido. Las reglas y el arte son solo herramientas al servicio de una experiencia emocional concreta: tensión, descubrimiento, dominio o humor.\n\nMantener al jugador dentro del canal de flujo exige que el reto suba exactamente al ritmo en que crece su habilidad, alternando picos de intensidad con breves momentos de respiro.",
        dailyAction: "En tu próximo proyecto interactivo o juego, prueba la mecánica central con rectángulos simples y cronometra si alguien se divierte en los primeros 60 segundos antes de añadir arte.",
        bullets: [
          "Define en una frase qué emoción quieres que sienta el jugador al terminar una partida.",
          "Añade 'juice' (micro-animaciones, sonido, respuesta táctil) solo sobre una mecánica que ya divierte.",
          "Observa a alguien probar tu juego en silencio: cada vez que dude, has encontrado un fallo de claridad."
        ],
        question: "¿Por qué conviene validar el bucle central con prototipos simples antes de invertir en gráficos?"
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
    pattern: "topo",
    readTime: "5 min",
    summary: "Higiene digital cotidiana para proteger tus cuentas, dispositivos y privacidad sin complicarte la vida.",
    ideas: [
      {
        id: "aoi-1",
        title: "Cinco minutos de higiene digital eliminan el 95% de los riesgos comunes",
        body: "La inmensa mayoría de robos de cuentas no requieren hackers de película: ocurren porque la misma contraseña filtrada en una tienda online antigua abre también tu correo principal, o porque un mensaje urgente con enlace falso logra que introduzcas tus claves.\n\nBlindar tu correo principal como si fuera la llave maestra de tu casa —con contraseña única larga y verificación en dos pasos por aplicación— corta de raíz casi todos los ataques cotidianos.",
        dailyAction: "Revisa hoy tu cuenta de correo principal y bancaria: activa 2FA con app autenticadora (evitando SMS si es posible) y asegúrate de que no comparten contraseña con ningún otro servicio.",
        bullets: [
          "Usa un gestor de contraseñas para no repetir claves jamás.",
          "Ante cualquier SMS o correo urgente de un banco o mensajería, cierra el mensaje y entra tú manualmente desde la app oficial.",
          "Revisa cada tres meses los permisos de extensiones del navegador y apps instaladas en el móvil."
        ],
        question: "¿Por qué proteger el correo principal con contraseña única y 2FA por app es la medida más rentable?"
      }
    ]
  }
];
