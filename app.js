/* =========================================================
   ASTRO YURGA — Multilingual Engine (7 Languages),
   Service Order Modal & Email Delivery (Web3Forms + Fallback)
   Default: English (en) | Switchable: es, pt, fr, de, uk, ru
   ========================================================= */

const CONTACT_EMAIL = "tubewind.yurga@gmail.com";
const WEB3FORMS_KEY = "c34a35fc-f92e-4e5c-bb02-c97da1b8c909";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const TRANSLATIONS = {
  en: {
    code: "EN",
    navCabinet: "Personal Cabinet",
    navEveryday: "For Everyone",
    navServices: "Services",
    navPricing: "Pricing",
    navContact: "Contacts",
    heroBadge: "Modern Practical Astrology",
    heroTitle: "Clear cosmic navigation for real life and every profession",
    heroSubtitle: "Astrology without mysticism or noise — an intuitive daily assistant and your own expandable Personal Astrological Cabinet.",
    heroCtaCabinet: "Explore Personal Cabinet",
    heroCtaServices: "All Services",
    heroNote: "Personal consultations & digital tools · Services from €20 · Worldwide online",
    heroCardLabel: "Flagship Ecosystem",
    heroCardTitle: "Personal Astrological Cabinet",
    tagNatal: "Natal Core",
    tagTransits: "Transits",
    tagCalendar: "Planner",
    cabinetKicker: "Flagship Service",
    cabinetTitle: "Your Personal Astrological Cabinet",
    cabinetLead: "A dedicated private space built around your birth chart — designed to grow with modular tools as your goals evolve.",
    btnDetails: "Details",
    btnOrder: "Order",
    mod1: "Natal Vault & Archive",
    mod2: "Personal Transit Radar",
    mod3: "Lunar & Timing Planner",
    mod4: "Compatibility & Team Lab",
    mod5: "Scalable Custom Tools",
    everydayKicker: "Universal Assistant",
    everydayTitle: "Astrology works for everyone — regardless of profession",
    everydayLead: "Select a sphere to see how astrological timing and self-knowledge support real decisions.",
    servicesKicker: "Full Spectrum",
    servicesTitle: "Astrological Services",
    servicesLead: "Open full details on any service or click Order to send your request directly.",
    pricingKicker: "Transparent Approach",
    pricingTitle: "Individual Pricing Tailored to Your Request",
    pricingText: "Every chart and life question is unique, so the exact cost is calculated individually. It depends on the depth of analysis, the complexity of your request, the number of charts or cabinet tools involved, and your preferred format. You always receive a clear quote before we begin.",
    pricingFactors: ["Depth & complexity", "Number of charts or tools", "Written, online, or cabinet format"],
    pricingFromLabel: "Astrological services start",
    pricingMinValue: "from €20",
    pricingNote: "Exact cost is confirmed individually after reviewing your request.",
    pricingCta: "Request a Quote",
    contactKicker: "Direct Connection",
    contactTitle: "Start Your Consultation or Personal Cabinet",
    contactLead: "Reach out by email or phone in any of the 7 languages.",
    contactEmailLabel: "Email",
    contactPhoneIE: "Ireland / International",
    contactPhoneUA: "Ukraine / Messengers",
    footerTagline: "Light. Precision. Personal Navigation.",
    modalIncludesTitle: "What’s included",
    modalIdealLabel: "Ideal for:",
    modalCallLink: "Contacts",
    orderKicker: "Service Request",
    orderTitle: "Order an Astrological Service",
    orderSubtitle: "Leave your details and preferred way to reply. You will receive a personal response with timing and an individual quote (services from €20).",
    fieldService: "Selected service",
    fieldName: "Your name",
    fieldNamePh: "e.g., Alex Morgan",
    fieldMethod: "Preferred contact method",
    fieldContact: "Your contact details",
    fieldBirth: "Birth date, time & city (optional)",
    fieldBirthPh: "e.g., 14.11.1990, 08:30, Dublin",
    fieldMessage: "Your request or questions (optional)",
    fieldMessagePh: "Briefly describe what you would like to explore...",
    orderSubmit: "Send Request",
    orderSending: "Sending...",
    orderSuccessTitle: "Request Sent",
    orderSuccessText: "Thank you! Your request has been sent to Astro Yurga. I will reach out shortly via your selected contact method to confirm details and individual pricing.",
    orderClose: "Close",
    orderValidationError: "Please enter your name, choose a contact method, and fill in your contact details.",
    orderNetworkError: "Direct sending did not go through right now. You can send your filled request in one click via your email app below.",
    orderFallbackMail: "Send via Email App",
    serviceGeneral: "Individual Consultation / Price Inquiry",
    methods: [
      { id: "Email", label: "✉ Email", placeholder: "you@example.com" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@username or +380..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+353 / +380..." },
      { id: "Phone / Viber", label: "☏ Phone / Viber", placeholder: "+353 / +380..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Flagship Service",
      title: "Personal Astrological Cabinet",
      desc: "Your own structured digital space built around your verified birth chart. Instead of scattered files and one-time readings, everything lives in one clean cabinet that can be continuously expanded with new analytical tools.",
      includes: [
        "Personal profile with rectified natal chart, key strengths, and consultation archive",
        "Expandable modular architecture: add transit trackers, solar calendars, business & wellness modules anytime",
        "Custom daily/monthly rhythm reminders tailored to your personal cycles",
        "Ongoing updates and private access from smartphone or desktop"
      ],
      ideal: "Anyone who wants astrology to function as a structured, evolving personal assistant year after year."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Business & Leaders", title: "Strategic timing for founders and executives", text: "Identify strong periods for launches, investments, contracts, and hiring, while spotting friction before it becomes costly." },
      { id: "tech", icon: "⌘", tab: "Specialists & IT", title: "Focus, career growth, and burnout prevention", text: "Align deep work, negotiations, promotions, and skill pivots with your personal energy and productivity cycles." },
      { id: "creative", icon: "✦", tab: "Creatives & Media", title: "Inspiration waves and public visibility", text: "Know when to create in solitude, when to publish for maximum resonance, and how to highlight your authentic signature." },
      { id: "family", icon: "♡", tab: "Family & Daily Life", title: "Harmony, parenting, and conscious choices", text: "Understand communication styles with partners and children, plan moves or milestones, and navigate change calmly." },
      { id: "growth", icon: "↗", tab: "Life Transitions", title: "Clarity at every crossroads", text: "Whether choosing education, relocating abroad, or reinventing your path, astrology turns uncertainty into clear options." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Natal Chart Reading", teaser: "Your personal blueprint of talents, psychology, and life direction.", desc: "A deep, clear interpretation of your birth chart covering core strengths, hidden resources, relationship patterns, and vocation.", includes: ["Full personality & talent map", "Financial and career potential analysis", "Practical recommendations for daily balance"], ideal: "First-time clients and anyone seeking deep self-understanding." },
      { id: "forecast", icon: "⟳", title: "Predictive & Solar Return", teaser: "Your personal 12-month roadmap of opportunities and cycles.", desc: "Comprehensive forecasting combining transits, progressions, directions, and your annual Solar Return chart.", includes: ["Month-by-month key trends and peak dates", "Risk periods and how to navigate them smoothly", "Personal theme and priorities for the year ahead"], ideal: "Birthday planning and annual strategic life mapping." },
      { id: "synastry", icon: "∞", title: "Synastry & Compatibility", teaser: "Deep insight into romantic, family, or business partnerships.", desc: "Comparison of two charts to reveal mutual attraction, communication bridges, growth points, and shared long-term potential.", includes: ["Emotional, mental, and values compatibility", "Trigger points and practical conflict keys", "Shared trajectory for couples or co-founders"], ideal: "Couples, families, and business partners." },
      { id: "business", icon: "◈", title: "Business & Career Astrology", teaser: "Vocation, scaling, finance cycles, and executive strategy.", desc: "Practical analysis of professional realization, income channels, company registration charts, and team synergy.", includes: ["Best niches and monetization formats", "Financial expansion and caution windows", "Company or project chart evaluation"], ideal: "Entrepreneurs, freelancers, managers, and career switchers." },
      { id: "electional", icon: "◷", title: "Electional Astrology", teaser: "Choosing the optimal date and time for major events.", desc: "Precise selection of a supportive moment to launch a business, sign contracts, marry, travel, or start important initiatives.", includes: ["Selection of 2–3 strongest date & time windows", "Alignment with your personal natal chart", "Clear guidance on what to prioritize on launch day"], ideal: "Weddings, company openings, property deals, and key launches." },
      { id: "horary", icon: "?", title: "Horary Astrology", teaser: "Fast, direct answers to specific urgent questions.", desc: "Classical chart cast for the exact moment a clear question is asked, offering crisp clarity on outcomes and choices.", includes: ["Focused analysis of one concrete question", "Assessment of hidden factors and timing", "Actionable summary without unnecessary theory"], ideal: "Urgent choices, negotiations, missing items, or yes/no dilemmas." },
      { id: "relocation", icon: "◎", title: "Astrocartography & Relocation", teaser: "Discover which cities and countries amplify your goals.", desc: "Mapping your planetary lines across the globe to see how different locations influence career, love, wealth, and wellbeing.", includes: ["Comparison of up to 3–5 target cities or countries", "Relocation chart shifts by life area", "Travel and long-term living recommendations"], ideal: "Relocation, international work, study abroad, or solo retreats." },
      { id: "rectification", icon: "⌖", title: "Birth Time Rectification", teaser: "Restoring your exact birth time down to the minute.", desc: "Mathematical and symbolic reconstruction of your exact birth time using documented past life events.", includes: ["Analysis of key past life milestones", "Verification of Ascendant and house cusps", "Verified birth data ready for accurate forecasting"], ideal: "Anyone whose birth time is approximate or unknown." },
      { id: "family", icon: "❀", title: "Children’s & Family Astrology", teaser: "Understanding a child’s gifts, learning style, and needs.", desc: "Gentle, empowering chart reading helping parents support a child’s natural temperament, talents, and confidence.", includes: ["Learning style, hobbies, and talent directions", "Emotional needs and supportive parenting keys", "Parent–child dynamic highlights"], ideal: "Parents wanting to nurture a child’s individuality." },
      { id: "karmic", icon: "☊", title: "Karmic & Evolutionary", teaser: "Lunar Nodes, recurring patterns, and personal evolution.", desc: "Exploration of long-term soul growth themes, inherited habits, and turning points that unlock maturity and purpose.", includes: ["North & South Lunar Nodes life vector", "Saturn and Pluto growth cycles", "Steps to move beyond repetitive patterns"], ideal: "Those at deep turning points seeking meaning and renewal." },
      { id: "wellness", icon: "∿", title: "Wellness & Rhythm Astrology", teaser: "Energy cycles, recovery rhythms, and mindful prevention.", desc: "Complementary insight into constitutional tendencies, stress load periods, and optimal lifestyle rhythms (non-medical guidance).", includes: ["Personal vitality and rest windows", "Stress-management and habit alignment", "Seasonal rhythm calendar for self-care"], ideal: "Anyone looking to align lifestyle and energy sustainably." }
    ]
  },

  es: {
    code: "ES",
    navCabinet: "Gabinete Personal",
    navEveryday: "Para Todos",
    navServices: "Servicios",
    navPricing: "Tarifas",
    navContact: "Contacto",
    heroBadge: "Astrología Moderna y Práctica",
    heroTitle: "Navegación cósmica clara para la vida real y cualquier profesión",
    heroSubtitle: "Astrología sin misticismo ni ruido: un asistente diario intuitivo y tu propio Gabinete Astrológico Personal ampliable.",
    heroCtaCabinet: "Ver Gabinete Personal",
    heroCtaServices: "Todos los Servicios",
    heroNote: "Consultas personales y herramientas digitales · Desde 20 € · Online en todo el mundo",
    heroCardLabel: "Ecosistema Principal",
    heroCardTitle: "Gabinete Astrológico Personal",
    tagNatal: "Carta Natal",
    tagTransits: "Tránsitos",
    tagCalendar: "Agenda",
    cabinetKicker: "Servicio Estrella",
    cabinetTitle: "Tu Gabinete Astrológico Personal",
    cabinetLead: "Un espacio privado creado en torno a tu carta natal, listo para crecer con nuevos módulos y herramientas según tus metas.",
    btnDetails: "Detalles",
    btnOrder: "Pedir",
    mod1: "Archivo y Carta Natal",
    mod2: "Radar Personal de Tránsitos",
    mod3: "Agenda Lunar y de Tiempos",
    mod4: "Laboratorio de Compatibilidad",
    mod5: "Herramientas Ampliables",
    everydayKicker: "Asistente Universal",
    everydayTitle: "La astrología ayuda a todos, sin importar su profesión",
    everydayLead: "Elige un ámbito para descubrir cómo el ritmo astrológico respalda decisiones reales.",
    servicesKicker: "Catálogo Completo",
    servicesTitle: "Servicios Astrológicos",
    servicesLead: "Abre los detalles de cualquier servicio o pulsa Pedir para enviar tu solicitud.",
    pricingKicker: "Enfoque Transparente",
    pricingTitle: "Cálculo Individual Adaptado a tu Consulta",
    pricingText: "Cada carta y situación es única, por lo que el precio se calcula de forma individual. Depende de la profundidad del estudio, la complejidad de la solicitud, el número de cartas o herramientas del gabinete y el formato elegido. Siempre acordamos el presupuesto antes de comenzar.",
    pricingFactors: ["Profundidad y complejidad", "Número de cartas o módulos", "Formato escrito, online o gabinete"],
    pricingFromLabel: "Servicios astrológicos",
    pricingMinValue: "desde 20 €",
    pricingNote: "El importe exacto se confirma de forma individual tras revisar tu solicitud.",
    pricingCta: "Solicitar presupuesto",
    contactKicker: "Contacto Directo",
    contactTitle: "Inicia tu consulta o Gabinete Personal",
    contactLead: "Escríbeme por correo o teléfono en cualquiera de los 7 idiomas.",
    contactEmailLabel: "Correo electrónico",
    contactPhoneIE: "Irlanda / Internacional",
    contactPhoneUA: "Ucrania / Mensajería",
    footerTagline: "Ligereza. Precisión. Navegación Personal.",
    modalIncludesTitle: "Qué incluye",
    modalIdealLabel: "Ideal para:",
    modalCallLink: "Contactos",
    orderKicker: "Solicitud de Servicio",
    orderTitle: "Solicitar Servicio Astrológico",
    orderSubtitle: "Deja tus datos y el medio por el que prefieres recibir respuesta. Te responderé personalmente con plazos y presupuesto individual (desde 20 €).",
    fieldService: "Servicio elegido",
    fieldName: "Tu nombre",
    fieldNamePh: "Ej.: Sofía Martínez",
    fieldMethod: "Medio de respuesta preferido",
    fieldContact: "Tus datos de contacto",
    fieldBirth: "Fecha, hora y ciudad de nacimiento (opcional)",
    fieldBirthPh: "Ej.: 14.11.1990, 08:30, Madrid",
    fieldMessage: "Tu consulta o comentarios (opcional)",
    fieldMessagePh: "Cuéntame brevemente qué te gustaría explorar...",
    orderSubmit: "Enviar solicitud",
    orderSending: "Enviando...",
    orderSuccessTitle: "Solicitud enviada",
    orderSuccessText: "¡Gracias! Tu solicitud ha sido enviada a Astro Yurga. Me pondré en contacto contigo muy pronto por el medio elegido para confirmar detalles y precio.",
    orderClose: "Cerrar",
    orderValidationError: "Por favor, indica tu nombre, selecciona un medio de contacto y escribe tus datos.",
    orderNetworkError: "El envío directo no pudo completarse ahora. Puedes enviar tu solicitud en un clic desde tu app de correo.",
    orderFallbackMail: "Enviar por app de correo",
    serviceGeneral: "Consulta individual / Presupuesto",
    methods: [
      { id: "Email", label: "✉ Email", placeholder: "nombre@ejemplo.com" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@usuario o +34..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+34 / +353..." },
      { id: "Phone / Viber", label: "☏ Teléfono / Viber", placeholder: "+34 / +353..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Servicio Estrella",
      title: "Gabinete Astrológico Personal",
      desc: "Tu propio espacio digital estructurado en torno a tu carta natal verificada. En lugar de notas dispersas, todo convive en un gabinete limpio que puede ampliarse continuamente con nuevas herramientas.",
      includes: [
        "Perfil personal con carta natal rectificada, fortalezas clave y archivo de consultas",
        "Arquitectura modular ampliable: añade tránsitos, calendario solar, módulos de negocio o bienestar",
        "Recordatorios de ritmos personales diarios y mensuales",
        "Acceso cómodo desde móvil u ordenador con actualizaciones progresivas"
      ],
      ideal: "Quienes desean que la astrología funcione como un asistente personal estructurado todo el año."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Negocios y Líderes", title: "Momento estratégico para fundadores y directivos", text: "Detecta periodos favorables para lanzamientos, contratos e inversiones, evitando fricciones innecesarias." },
      { id: "tech", icon: "⌘", tab: "Especialistas e IT", title: "Enfoque, crecimiento profesional y prevención del desgaste", text: "Alinea el trabajo profundo, negociaciones y ascensos con tus ciclos personales de energía." },
      { id: "creative", icon: "✦", tab: "Creativos y Medios", title: "Olas de inspiración y visibilidad pública", text: "Reconoce cuándo crear en calma, cuándo publicar con mayor impacto y cómo potenciar tu sello propio." },
      { id: "family", icon: "♡", tab: "Familia y Vida Diaria", title: "Armonía, crianza y decisiones conscientes", text: "Comprende los estilos de comunicación con tu pareja e hijos y planifica cambios con serenidad." },
      { id: "growth", icon: "↗", tab: "Cambios de Vida", title: "Claridad en cada encrucijada", text: "Al elegir estudios, mudarte de país o reinventarte, la astrología convierte la duda en opciones claras." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Carta Natal Completa", teaser: "Tu mapa personal de talentos, psicología y dirección vital.", desc: "Interpretación profunda y clara de tu carta de nacimiento: fortalezas, recursos internos, vínculos y vocación.", includes: ["Mapa completo de personalidad y talentos", "Potencial financiero y profesional", "Recomendaciones prácticas para el equilibrio diario"], ideal: "Primera consulta y autoconocimiento profundo." },
      { id: "forecast", icon: "⟳", title: "Pronóstico y Revolución Solar", teaser: "Tu hoja de ruta personal de 12 meses y ciclos clave.", desc: "Pronóstico integral combinando tránsitos, progresiones, direcciones y tu carta de Revolución Solar.", includes: ["Tendencias mes a mes y fechas clave", "Periodos sensibles y cómo gestionarlos", "Enfoque principal de tu año personal"], ideal: "Planificación anual y cumpleaños." },
      { id: "synastry", icon: "∞", title: "Sinastría y Compatibilidad", teaser: "Comprensión profunda de relaciones de pareja, familia o socios.", desc: "Comparación de dos cartas para revelar afinidad, puentes de comunicación, retos y proyección común.", includes: ["Compatibilidad emocional, mental y de valores", "Claves prácticas para resolver tensiones", "Dinámica a largo plazo de pareja o socios"], ideal: "Parejas, familias y socios comerciales." },
      { id: "business", icon: "◈", title: "Astrología de Negocios y Carrera", teaser: "Vocación, finanzas, expansión y estrategia profesional.", desc: "Análisis práctico de tu realización laboral, fuentes de ingresos, carta de empresa y sinergia de equipos.", includes: ["Sectores y modelos con mayor potencial", "Ventanas de crecimiento financiero y cautela", "Evaluación astrológica de proyectos o empresas"], ideal: "Emprendedores, freelancers y profesionales en transición." },
      { id: "electional", icon: "◷", title: "Astrología Electiva", teaser: "Selección de la mejor fecha y hora para eventos clave.", desc: "Elección precisa del momento óptimo para inaugurar un negocio, firmar contratos, casarse o iniciar proyectos.", includes: ["Selección de 2 a 3 ventanas óptimas", "Alineación con tu carta natal", "Guía clara para el día elegido"], ideal: "Bodas, lanzamientos, firmas y compras importantes." },
      { id: "horary", icon: "?", title: "Astrología Horaria", teaser: "Respuestas directas a preguntas concretas y urgentes.", desc: "Carta levantada en el instante exacto de tu pregunta para aportar claridad precisa sobre resultados y decisiones.", includes: ["Análisis enfocado en una pregunta concreta", "Factores ocultos y estimación de tiempos", "Conclusión práctica y directa"], ideal: "Decisiones urgentes, negociaciones o dilemas puntuales." },
      { id: "relocation", icon: "◎", title: "Astrocartografía y Relocalización", teaser: "Descubre qué ciudades y países potencian tus metas.", desc: "Mapa mundial de tus líneas planetarias para ver cómo cada lugar influye en carrera, amor, finanzas y bienestar.", includes: ["Comparativa de 3 a 5 ciudades o países", "Cambios de áreas vitales por ubicación", "Recomendaciones para vivir o viajar"], ideal: "Mudanzas internacionales, trabajo remoto o estudios." },
      { id: "rectification", icon: "⌖", title: "Rectificación de Hora Natal", teaser: "Cálculo preciso de tu hora de nacimiento al minuto.", desc: "Reconstrucción técnica de la hora exacta de nacimiento mediante eventos reales de tu biografía.", includes: ["Análisis de hitos pasados documentados", "Verificación del Ascendente y casas", "Datos exactos listos para pronósticos"], ideal: "Quienes tienen una hora aproximada o desconocida." },
      { id: "family", icon: "❀", title: "Astrología Infantil y Familiar", teaser: "Talentos, estilo de aprendizaje y necesidades del niño.", desc: "Lectura respetuosa para acompañar el temperamento natural, la creatividad y la confianza de tus hijos.", includes: ["Estilo de aprendizaje y vocaciones tempranas", "Necesidades emocionales y claves de apoyo", "Dinámica entre padres e hijos"], ideal: "Padres que desean respetar la individualidad de sus hijos." },
      { id: "karmic", icon: "☊", title: "Astrología Kármica y Evolutiva", teaser: "Nodos Lunares, ciclos profundos y propósito personal.", desc: "Exploración de patrones repetitivos, aprendizajes evolutivos y puntos de inflexión para una madurez consciente.", includes: ["Eje de Nodos Lunares y dirección vital", "Ciclos de transformación de Saturno y Plutón", "Pasos para superar inercias repetitivas"], ideal: "Momentos de cambio profundo y búsqueda de sentido." },
      { id: "wellness", icon: "∿", title: "Astrología de Bienestar y Ritmos", teaser: "Ciclos de energía, descanso y prevención consciente.", desc: "Orientación complementaria sobre tendencias energéticas, periodos de carga y hábitos equilibrados (no sustituye atención médica).", includes: ["Ventanas personales de vitalidad y reposo", "Gestión del estrés y rutinas armónicas", "Calendario estacional de autocuidado"], ideal: "Quienes buscan equilibrar su ritmo diario y vitalidad." }
    ]
  },

  pt: {
    code: "PT",
    navCabinet: "Gabinete Pessoal",
    navEveryday: "Para Todos",
    navServices: "Serviços",
    navPricing: "Valores",
    navContact: "Contatos",
    heroBadge: "Astrologia Moderna e Prática",
    heroTitle: "Navegação cósmica clara para a vida real e qualquer profissão",
    heroSubtitle: "Astrologia sem misticismo ou ruído — uma assistente diária intuitiva e o seu próprio Gabinete Astrológico Pessoal expansível.",
    heroCtaCabinet: "Conhecer Gabinete Pessoal",
    heroCtaServices: "Todos os Serviços",
    heroNote: "Consultas pessoais e ferramentas digitais · A partir de 20 € · Online",
    heroCardLabel: "Ecossistema Principal",
    heroCardTitle: "Gabinete Astrológico Pessoal",
    tagNatal: "Mapa Natal",
    tagTransits: "Trânsitos",
    tagCalendar: "Agenda",
    cabinetKicker: "Serviço Principal",
    cabinetTitle: "Seu Gabinete Astrológico Pessoal",
    cabinetLead: "Um espaço privado criado em torno do seu mapa natal — pronto para crescer com novos módulos e ferramentas conforme seus objetivos evoluem.",
    btnDetails: "Detalhes",
    btnOrder: "Pedir",
    mod1: "Arquivo e Mapa Natal",
    mod2: "Radar Pessoal de Trânsitos",
    mod3: "Agenda Lunar e de Prazos",
    mod4: "Laboratório de Sinastria",
    mod5: "Ferramentas Expansíveis",
    everydayKicker: "Assistente Universal",
    everydayTitle: "A astrologia ajuda qualquer pessoa, independentemente da profissão",
    everydayLead: "Escolha uma área para ver como o ritmo astrológico apoia decisões concretas.",
    servicesKicker: "Catálogo Completo",
    servicesTitle: "Serviços Astrológicos",
    servicesLead: "Veja todos os detalhes de cada serviço ou clique em Pedir para enviar sua solicitação.",
    pricingKicker: "Abordagem Transparente",
    pricingTitle: "Valor Calculado Individualmente para o Seu Pedido",
    pricingText: "Cada mapa e objetivo é único, por isso o investimento é definido individualmente. Ele varia conforme a profundidade da análise, a complexidade da questão, o número de mapas ou ferramentas do gabinete e o formato escolhido. O orçamento exato é sempre informado antes do início.",
    pricingFactors: ["Profundidade e complexidade", "Número de mapas ou módulos", "Formato escrito, online ou gabinete"],
    pricingFromLabel: "Serviços astrológicos",
    pricingMinValue: "a partir de 20 €",
    pricingNote: "O valor final é confirmado individualmente após análise do seu pedido.",
    pricingCta: "Solicitar orçamento",
    contactKicker: "Contato Direto",
    contactTitle: "Inicie sua consulta ou Gabinete Pessoal",
    contactLead: "Entre em contato por e-mail ou telefone em qualquer um dos 7 idiomas.",
    contactEmailLabel: "E-mail",
    contactPhoneIE: "Irlanda / Internacional",
    contactPhoneUA: "Ucrânia / Mensageiros",
    footerTagline: "Leveza. Precisão. Navegação Pessoal.",
    modalIncludesTitle: "O que inclui",
    modalIdealLabel: "Ideal para:",
    modalCallLink: "Contatos",
    orderKicker: "Pedido de Serviço",
    orderTitle: "Solicitar Serviço Astrológico",
    orderSubtitle: "Informe seus dados e o canal de retorno preferido. Você receberá uma resposta pessoal com prazos e valor individual (a partir de 20 €).",
    fieldService: "Serviço escolhido",
    fieldName: "Seu nome",
    fieldNamePh: "Ex.: Lucas Silva",
    fieldMethod: "Forma de retorno preferida",
    fieldContact: "Seu contato",
    fieldBirth: "Data, hora e cidade de nascimento (opcional)",
    fieldBirthPh: "Ex.: 14.11.1990, 08:30, Lisboa",
    fieldMessage: "Sua solicitação ou dúvidas (opcional)",
    fieldMessagePh: "Conte brevemente o que gostaria de explorar...",
    orderSubmit: "Enviar pedido",
    orderSending: "Enviando...",
    orderSuccessTitle: "Pedido enviado",
    orderSuccessText: "Obrigado! Seu pedido foi enviado para Astro Yurga. Entrarei em contato em breve pelo canal escolhido para confirmar detalhes e valor.",
    orderClose: "Fechar",
    orderValidationError: "Por favor, informe seu nome, escolha um canal de retorno e preencha seu contato.",
    orderNetworkError: "Não foi possível enviar diretamente agora. Você pode enviar seu pedido em um clique pelo seu app de e-mail.",
    orderFallbackMail: "Enviar pelo app de e-mail",
    serviceGeneral: "Consulta individual / Orçamento",
    methods: [
      { id: "Email", label: "✉ E-mail", placeholder: "voce@exemplo.com" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@usuario ou +351..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+351 / +55..." },
      { id: "Phone / Viber", label: "☏ Telefone / Viber", placeholder: "+351 / +55..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Serviço Principal",
      title: "Gabinete Astrológico Pessoal",
      desc: "Seu próprio ambiente digital estruturado a partir do seu mapa natal verificado. Tudo reunido em um gabinete leve que pode receber novas ferramentas analíticas continuamente.",
      includes: [
        "Perfil pessoal com mapa natal retificado, pontos fortes e arquivo de consultas",
        "Arquitetura modular expansível: adicione trânsitos, agenda solar, módulos de carreira ou bem-estar",
        "Lembretes personalizados de ritmos diários e mensais",
        "Acesso prático por celular ou computador com evolução contínua"
      ],
      ideal: "Quem deseja usar a astrologia como uma assistente pessoal organizada ao longo do ano."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Negócios e Líderes", title: "Timing estratégico para empreendedores e gestores", text: "Identifique janelas favoráveis para lançamentos, contratos e investimentos, antecipando períodos de cautela." },
      { id: "tech", icon: "⌘", tab: "Especialistas e TI", title: "Foco, crescimento de carreira e prevenção de esgotamento", text: "Alinhe trabalho profundo, negociações e promoções aos seus ciclos pessoais de energia." },
      { id: "creative", icon: "✦", tab: "Criativos e Mídia", title: "Ondas de inspiração e visibilidade", text: "Saiba quando criar em foco, quando publicar com maior alcance e como destacar sua assinatura autêntica." },
      { id: "family", icon: "♡", tab: "Família e Rotina", title: "Harmonia, parentalidade e escolhas conscientes", text: "Compreenda estilos de comunicação com parceiros e filhos e planeje mudanças com tranquilidade." },
      { id: "growth", icon: "↗", tab: "Transições de Vida", title: "Clareza em cada encruzilhada", text: "Ao escolher estudos, mudar de país ou reinventar sua trajetória, a astrologia transforma incerteza em clareza." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Leitura do Mapa Natal", teaser: "Seu guia pessoal de talentos, psicologia e propósito.", desc: "Interpretação profunda e clara do seu mapa de nascimento: potenciais, recursos internos, relações e vocação.", includes: ["Mapa completo de personalidade e talentos", "Potencial financeiro e profissional", "Orientações práticas para o dia a dia"], ideal: "Primeira consulta e autoconhecimento profundo." },
      { id: "forecast", icon: "⟳", title: "Previsões e Revolução Solar", teaser: "Seu roteiro pessoal de 12 meses e ciclos importantes.", desc: "Previsão integrada unindo trânsitos, progressões, direções e sua Revolução Solar anual.", includes: ["Tendências mês a mês e datas estratégicas", "Períodos desafiadores e como conduzi-los", "Tema central e prioridades do ano"], ideal: "Planejamento anual e aniversários." },
      { id: "synastry", icon: "∞", title: "Sinastria e Compatibilidade", teaser: "Visão profunda de relacionamentos amorosos, familiares ou societários.", desc: "Comparação de dois mapas para revelar afinidades, comunicação, pontos de crescimento e potencial conjunto.", includes: ["Compatibilidade emocional, mental e de valores", "Chaves práticas para lidar com tensões", "Dinâmica de longo prazo para casais ou sócios"], ideal: "Casais, famílias e parceiros de negócios." },
      { id: "business", icon: "◈", title: "Astrologia de Negócios e Carreira", teaser: "Vocação, finanças, expansão e estratégia executiva.", desc: "Análise prática da realização profissional, canais de renda, mapa de empresas e sinergia de equipes.", includes: ["Nichos e formatos de maior retorno", "Janelas de expansão financeira e cautela", "Avaliação astrológica de projetos e empresas"], ideal: "Empreendedores, autônomos e profissionais em transição." },
      { id: "electional", icon: "◷", title: "Astrologia Eletiva", teaser: "Escolha da melhor data e hora para eventos marcantes.", desc: "Seleção precisa do momento mais favorável para abrir empresas, assinar contratos, casar ou lançar projetos.", includes: ["Indicação de 2 a 3 melhores janelas de data/hora", "Alinhamento com o seu mapa natal", "Orientações práticas para o momento do início"], ideal: "Casamentos, inaugurações, compras e lançamentos." },
      { id: "horary", icon: "?", title: "Astrologia Horária", teaser: "Respostas objetivas para perguntas urgentes e específicas.", desc: "Mapa levantado no instante exato da pergunta para oferecer clareza rápida sobre desfechos e escolhas.", includes: ["Análise focada em uma questão concreta", "Fatores ocultos e previsão de tempo", "Resumo prático e direto ao ponto"], ideal: "Dúvidas urgentes, negociações e decisões rápidas." },
      { id: "relocation", icon: "◎", title: "Astrocartografia e Relocalização", teaser: "Descubra quais cidades e países potencializam seus objetivos.", desc: "Mapeamento global das suas linhas planetárias para entender o impacto de cada local em carreira, amor e bem-estar.", includes: ["Comparação de 3 a 5 cidades ou países", "Mudanças nas áreas de vida por localidade", "Sugestões para moradia ou viagens"], ideal: "Mudanças de país, trabalho remoto ou estudos no exterior." },
      { id: "rectification", icon: "⌖", title: "Retificação da Hora Natal", teaser: "Recuperação precisa do horário exato de nascimento.", desc: "Reconstrução técnica da hora de nascimento a partir de eventos marcantes já vividos.", includes: ["Análise de marcos biográficos reais", "Confirmação do Ascendente e casas", "Dados precisos prontos para previsões"], ideal: "Quem tem horário aproximado ou desconhecido." },
      { id: "family", icon: "❀", title: "Astrologia Infantil e Familiar", teaser: "Talentos, estilo de aprendizagem e necessidades da criança.", desc: "Leitura acolhedora para apoiar o temperamento natural, a criatividade e a autoconfiança dos filhos.", includes: ["Estilo de aprendizado e dons naturais", "Necessidades emocionais e apoio parental", "Dinâmica entre pais e filhos"], ideal: "Pais que desejam respeitar a singularidade dos filhos." },
      { id: "karmic", icon: "☊", title: "Astrologia Kármica e Evolutiva", teaser: "Nodos Lunares, padrões repetitivos e evolução pessoal.", desc: "Exploração dos temas de amadurecimento, hábitos herdados e ciclos que impulsionam transformação.", includes: ["Vetor evolutivo dos Nodos Lunares", "Ciclos profundos de Saturno e Plutão", "Caminhos para superar padrões repetitivos"], ideal: "Fases de virada profunda e busca de propósito." },
      { id: "wellness", icon: "∿", title: "Astrologia de Bem-Estar e Ritmos", teaser: "Ciclos de energia, descanso e autocuidado consciente.", desc: "Visão complementar sobre tendências de vitalidade, períodos de estresse e rotina equilibrada (não substitui acompanhamento médico).", includes: ["Janelas pessoais de vigor e recuperação", "Gestão de estresse e hábitos saudáveis", "Calendário sazonal de bem-estar"], ideal: "Quem busca sustentar energia e equilíbrio no cotidiano." }
    ]
  },

  fr: {
    code: "FR",
    navCabinet: "Cabinet Personnel",
    navEveryday: "Pour Tous",
    navServices: "Services",
    navPricing: "Tarifs",
    navContact: "Contacts",
    heroBadge: "Astrologie Moderne & Pratique",
    heroTitle: "Une navigation cosmique claire pour la vie réelle et chaque métier",
    heroSubtitle: "L’astrologie sans mysticisme ni bruit — un assistant quotidien intuitif et votre propre Cabinet Astrologique Personnel évolutif.",
    heroCtaCabinet: "Découvrir le Cabinet",
    heroCtaServices: "Tous les Services",
    heroNote: "Consultations privées & outils numériques · À partir de 20 € · En ligne",
    heroCardLabel: "Écosystème Phare",
    heroCardTitle: "Cabinet Astrologique Personnel",
    tagNatal: "Thème Natal",
    tagTransits: "Transits",
    tagCalendar: "Agenda",
    cabinetKicker: "Service Phare",
    cabinetTitle: "Votre Cabinet Astrologique Personnel",
    cabinetLead: "Un espace privé conçu autour de votre thème natal — pensé pour s’enrichir de nouveaux outils modulaires au fil de vos projets.",
    btnDetails: "Détails",
    btnOrder: "Commander",
    mod1: "Archives & Thème Natal",
    mod2: "Radar Personnel de Transits",
    mod3: "Agenda Lunaire & Rythmes",
    mod4: "Atelier Compatibilité",
    mod5: "Outils Modulaires Évolutifs",
    everydayKicker: "Assistant Universel",
    everydayTitle: "L’astrologie accompagne chacun, quel que soit son domaine",
    everydayLead: "Sélectionnez un univers pour voir comment le timing astrologique éclaire vos choix concrets.",
    servicesKicker: "Gamme Complète",
    servicesTitle: "Services Astrologiques",
    servicesLead: "Consultez les détails d’un service ou cliquez sur Commander pour envoyer votre demande.",
    pricingKicker: "Approche Transparente",
    pricingTitle: "Tarification Individuelle Adaptée à Votre Demande",
    pricingText: "Chaque thème et chaque question étant uniques, le tarif est établi sur mesure. Il dépend de la profondeur de l’analyse, de la complexité du besoin, du nombre de thèmes ou de modules du cabinet ainsi que du format souhaité. Le montant exact est toujours confirmé avant le début du travail.",
    pricingFactors: ["Profondeur & complexité", "Nombre de thèmes ou d’outils", "Format écrit, visio ou cabinet"],
    pricingFromLabel: "Services astrologiques",
    pricingMinValue: "à partir de 20 €",
    pricingNote: "Le tarif précis est confirmé individuellement après étude de votre demande.",
    pricingCta: "Demander un devis",
    contactKicker: "Contact Direct",
    contactTitle: "Démarrer une consultation ou votre Cabinet Personnel",
    contactLead: "Contactez-moi par e-mail ou téléphone dans l’une des 7 langues.",
    contactEmailLabel: "E-mail",
    contactPhoneIE: "Irlande / International",
    contactPhoneUA: "Ukraine / Messageries",
    footerTagline: "Légèreté. Précision. Navigation Personnelle.",
    modalIncludesTitle: "Ce qui est inclus",
    modalIdealLabel: "Idéal pour :",
    modalCallLink: "Contacts",
    orderKicker: "Demande de Service",
    orderTitle: "Commander un Service Astrologique",
    orderSubtitle: "Indiquez vos coordonnées et votre canal de réponse préféré. Vous recevrez une réponse personnalisée avec les délais et un tarif sur mesure (à partir de 20 €).",
    fieldService: "Service choisi",
    fieldName: "Votre nom",
    fieldNamePh: "Ex. : Camille Laurent",
    fieldMethod: "Canal de réponse souhaité",
    fieldContact: "Vos coordonnées",
    fieldBirth: "Date, heure et ville de naissance (facultatif)",
    fieldBirthPh: "Ex. : 14.11.1990, 08:30, Paris",
    fieldMessage: "Votre demande ou questions (facultatif)",
    fieldMessagePh: "Décrivez brièvement ce que vous souhaitez explorer...",
    orderSubmit: "Envoyer la demande",
    orderSending: "Envoi en cours...",
    orderSuccessTitle: "Demande envoyée",
    orderSuccessText: "Merci ! Votre demande a bien été transmise à Astro Yurga. Je vous répondrai rapidement via le canal choisi pour convenir des détails et du tarif.",
    orderClose: "Fermer",
    orderValidationError: "Veuillez saisir votre nom, choisir un moyen de contact et renseigner vos coordonnées.",
    orderNetworkError: "L’envoi direct n’a pas abouti pour le moment. Vous pouvez envoyer votre demande en un clic via votre messagerie.",
    orderFallbackMail: "Envoyer via mon e-mail",
    serviceGeneral: "Consultation individuelle / Devis",
    methods: [
      { id: "Email", label: "✉ E-mail", placeholder: "nom@exemple.com" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@pseudo ou +33..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+33 / +353..." },
      { id: "Phone / Viber", label: "☏ Téléphone / Viber", placeholder: "+33 / +353..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Service Phare",
      title: "Cabinet Astrologique Personnel",
      desc: "Votre espace numérique privé bâti autour de votre thème natal vérifié. Finis les documents éparpillés : tout est réuni dans un cabinet clair, prêt à accueillir de nouveaux outils au fil du temps.",
      includes: [
        "Profil personnel avec thème natal rectifié, atouts majeurs et archives de consultations",
        "Architecture modulaire évolutive : ajoutez transits, agenda solaire, modules business ou bien-être",
        "Repères personnalisés selon vos cycles quotidiens et mensuels",
        "Accès fluide sur smartphone et ordinateur avec enrichissement continu"
      ],
      ideal: "Toute personne souhaitant faire de l’astrologie un assistant personnel structuré toute l’année."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Dirigeants & Business", title: "Timing stratégique pour fondateurs et décideurs", text: "Repérez les fenêtres porteuses pour lancer, signer ou investir, tout en anticipant les phases de vigilance." },
      { id: "tech", icon: "⌘", tab: "Experts & Tech", title: "Clarté, évolution professionnelle et prévention du surmenage", text: "Synchronisez projets exigeants, négociations et montées en compétences avec vos cycles d’énergie." },
      { id: "creative", icon: "✦", tab: "Créatifs & Médias", title: "Vagues d’inspiration et visibilité", text: "Sachez quand créer dans le calme, quand publier pour un impact maximal et comment affirmer votre signature." },
      { id: "family", icon: "♡", tab: "Famille & Quotidien", title: "Harmonie, parentalité et choix sereins", text: "Comprenez les modes de communication avec vos proches et planifiez vos grandes étapes en douceur." },
      { id: "growth", icon: "↗", tab: "Transitions de Vie", title: "Clarté à chaque carrefour", text: "Études, expatriation ou reconversion : l’astrologie transforme le flou en pistes concrètes." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Lecture du Thème Natal", teaser: "Votre carte personnelle des talents, de la psychologie et du cap de vie.", desc: "Interprétation approfondie et limpide de votre thème de naissance : forces, ressources, relations et vocation.", includes: ["Cartographie complète des talents", "Potentiel professionnel et financier", "Clés pratiques d’équilibre quotidien"], ideal: "Première consultation et connaissance de soi." },
      { id: "forecast", icon: "⟳", title: "Prévisions & Révolution Solaire", teaser: "Votre feuille de route personnelle sur 12 mois.", desc: "Analyse prévisionnelle croisant transits, progressions, directions et votre Révolution Solaire annuelle.", includes: ["Tendances mois par mois et dates clés", "Périodes sensibles et conseils d’ajustement", "Thème majeur et priorités de l’année"], ideal: "Anniversaires et planification annuelle." },
      { id: "synastry", icon: "∞", title: "Synastrie & Compatibilité", teaser: "Éclairage précis sur les liens amoureux, familiaux ou professionnels.", desc: "Comparaison de deux thèmes pour comprendre l’entente, la communication, les défis et l’élan commun.", includes: ["Affinités émotionnelles, mentales et valeurs", "Points de friction et clés de dialogue", "Dynamique durable en couple ou entre associés"], ideal: "Couples, familles et partenaires d’affaires." },
      { id: "business", icon: "◈", title: "Astrologie Business & Carrière", teaser: "Vocation, finances, développement et stratégie.", desc: "Étude pratique de votre positionnement pro, de vos leviers financiers, du thème d’entreprise et des équipes.", includes: ["Secteurs et formats les plus porteurs", "Fenêtres d’expansion financière et prudence", "Analyse du thème d’un projet ou d’une société"], ideal: "Entrepreneurs, indépendants et cadres en évolution." },
      { id: "electional", icon: "◷", title: "Astrologie Élective", teaser: "Choisir la date et l’heure idéales pour un événement majeur.", desc: "Sélection rigoureuse du meilleur créneau pour un mariage, une création d’entreprise, une signature ou un lancement.", includes: ["Proposition de 2 à 3 créneaux optimaux", "Mise en résonance avec votre thème natal", "Conseils pratiques pour le jour choisi"], ideal: "Mariages, lancements, contrats et achats majeurs." },
      { id: "horary", icon: "?", title: "Astrologie Horaire", teaser: "Réponses rapides et précises à une question urgente.", desc: "Thème monté à l’instant exact de votre question pour apporter un éclairage direct sur une décision.", includes: ["Analyse ciblée d’une question précise", "Éléments cachés et repères temporels", "Synthèse claire et directement exploitable"], ideal: "Décisions urgentes, négociations ou dilemmes ponctuels." },
      { id: "relocation", icon: "◎", title: "Astrocartographie & Relocalisation", teaser: "Découvrez les villes et pays qui soutiennent vos objectifs.", desc: "Lecture de vos lignes planétaires dans le monde pour évaluer l’impact d’un lieu sur la carrière, l’amour ou le bien-être.", includes: ["Comparaison de 3 à 5 villes ou pays", "Évolution des domaines de vie selon le lieu", "Conseils pour l’expatriation ou les voyages"], ideal: "Expatriation, travail international ou études." },
      { id: "rectification", icon: "⌖", title: "Rectification d’Heure Natale", teaser: "Retrouver votre heure exacte de naissance à la minute près.", desc: "Reconstitution méthodique de l’heure de naissance à partir d’événements marquants de votre parcours.", includes: ["Étude des dates clés de votre vie", "Validation de l’Ascendant et des maisons", "Données fiables pour des prévisions précises"], ideal: "Personnes ayant une heure approximative ou inconnue." },
      { id: "family", icon: "❀", title: "Astrologie Enfant & Famille", teaser: "Comprendre les dons, l’apprentissage et les besoins d’un enfant.", desc: "Lecture bienveillante pour accompagner le tempérament naturel, la créativité et la confiance de votre enfant.", includes: ["Style d’apprentissage et talents naturels", "Besoins affectifs et clés éducatives", "Dynamique parent–enfant"], ideal: "Parents souhaitant respecter la singularité de leur enfant." },
      { id: "karmic", icon: "☊", title: "Astrologie Karmique & Évolutive", teaser: "Nœuds Lunaires, schémas récurrents et sens de vie.", desc: "Exploration des grands axes d’évolution, des habitudes héritées et des cycles de transformation personnelle.", includes: ["Axe des Nœuds Lunaires et cap évolutif", "Cycles majeurs de Saturne et Pluton", "Pistes pour dépasser les schémas répétitifs"], ideal: "Tournants profonds et quête de sens." },
      { id: "wellness", icon: "∿", title: "Astrologie Bien-Être & Rythmes", teaser: "Cycles d’énergie, récupération et prévention douce.", desc: "Approche complémentaire de vos rythmes de vitalité, périodes de stress et habitudes équilibrées (ne remplace pas un avis médical).", includes: ["Fenêtres personnelles de tonus et repos", "Gestion du stress et hygiène de vie", "Calendrier saisonnier de bien-être"], ideal: "Celles et ceux qui veulent préserver leur énergie durablement." }
    ]
  },

  de: {
    code: "DE",
    navCabinet: "Persönliches Kabinett",
    navEveryday: "Für Alle",
    navServices: "Leistungen",
    navPricing: "Preise",
    navContact: "Kontakt",
    heroBadge: "Moderne Praktische Astrologie",
    heroTitle: "Klare kosmische Navigation für das echte Leben und jeden Beruf",
    heroSubtitle: "Astrologie ohne Mystizismus oder Ballast — ein intuitiver Alltagsbegleiter und Ihr eigenes, erweiterbares Persönliches Astrologisches Kabinett.",
    heroCtaCabinet: "Kabinett entdecken",
    heroCtaServices: "Alle Leistungen",
    heroNote: "Persönliche Beratungen & digitale Tools · Ab 20 € · Weltweit online",
    heroCardLabel: "Flaggschiff-Ökosystem",
    heroCardTitle: "Persönliches Astrologisches Kabinett",
    tagNatal: "Geburtshoroskop",
    tagTransits: "Transite",
    tagCalendar: "Planer",
    cabinetKicker: "Hauptleistung",
    cabinetTitle: "Ihr Persönliches Astrologisches Kabinett",
    cabinetLead: "Ein privater digitaler Raum rund um Ihr Geburtshoroskop — modular aufgebaut, damit er jederzeit um neue Tools erweitert werden kann.",
    btnDetails: "Details",
    btnOrder: "Bestellen",
    mod1: "Natal-Archiv & Profil",
    mod2: "Persönlicher Transit-Radar",
    mod3: "Mond- & Timing-Planer",
    mod4: "Beziehungs- & Team-Labor",
    mod5: "Erweiterbare Spezial-Tools",
    everydayKicker: "Universeller Begleiter",
    everydayTitle: "Astrologie unterstützt jeden Menschen — unabhängig vom Beruf",
    everydayLead: "Wählen Sie einen Bereich, um zu sehen, wie astrologisches Timing konkrete Entscheidungen stärkt.",
    servicesKicker: "Gesamtes Spektrum",
    servicesTitle: "Astrologische Leistungen",
    servicesLead: "Öffnen Sie Details zu jeder Leistung oder klicken Sie auf Bestellen, um direkt anzufragen.",
    pricingKicker: "Transparenter Ansatz",
    pricingTitle: "Individuelle Preisgestaltung nach Ihrem Bedarf",
    pricingText: "Jedes Horoskop und jedes Anliegen ist einzigartig, daher wird der genaue Preis individuell berechnet. Er richtet sich nach Analysetiefe, Komplexität, Anzahl der Horoskope oder Kabinett-Module sowie dem gewünschten Format. Vor Beginn erhalten Sie stets eine klare Preisauskunft.",
    pricingFactors: ["Tiefe & Komplexität", "Anzahl der Horoskope / Tools", "Schriftlich, Online oder Kabinett"],
    pricingFromLabel: "Astrologische Leistungen",
    pricingMinValue: "ab 20 €",
    pricingNote: "Der genaue Preis wird nach Prüfung Ihrer Anfrage individuell bestätigt.",
    pricingCta: "Preis anfragen",
    contactKicker: "Direkter Kontakt",
    contactTitle: "Starten Sie Ihre Beratung oder Ihr Persönliches Kabinett",
    contactLead: "Kontaktieren Sie mich per E-Mail oder Telefon in einer der 7 Sprachen.",
    contactEmailLabel: "E-Mail",
    contactPhoneIE: "Irland / International",
    contactPhoneUA: "Ukraine / Messenger",
    footerTagline: "Leichtigkeit. Präzision. Persönliche Navigation.",
    modalIncludesTitle: "Leistungsumfang",
    modalIdealLabel: "Ideal für:",
    modalCallLink: "Kontakt",
    orderKicker: "Service-Anfrage",
    orderTitle: "Astrologische Leistung bestellen",
    orderSubtitle: "Hinterlassen Sie Ihre Daten und Ihren bevorzugten Rückmeldeweg. Sie erhalten eine persönliche Antwort mit Zeitrahmen und individuellem Angebot (ab 20 €).",
    fieldService: "Gewählte Leistung",
    fieldName: "Ihr Name",
    fieldNamePh: "z. B. Anna Weber",
    fieldMethod: "Bevorzugter Kontaktweg",
    fieldContact: "Ihre Kontaktdaten",
    fieldBirth: "Geburtsdatum, -zeit & -ort (optional)",
    fieldBirthPh: "z. B. 14.11.1990, 08:30, Berlin",
    fieldMessage: "Ihr Anliegen oder Fragen (optional)",
    fieldMessagePh: "Beschreiben Sie kurz, was Sie klären möchten...",
    orderSubmit: "Anfrage senden",
    orderSending: "Wird gesendet...",
    orderSuccessTitle: "Anfrage gesendet",
    orderSuccessText: "Vielen Dank! Ihre Anfrage wurde an Astro Yurga übermittelt. Ich melde mich zeitnah über Ihren gewählten Kanal zu Details und Preis.",
    orderClose: "Schließen",
    orderValidationError: "Bitte geben Sie Ihren Namen ein, wählen Sie einen Kontaktweg und tragen Sie Ihre Kontaktdaten ein.",
    orderNetworkError: "Der Direktversand hat gerade nicht geklappt. Sie können Ihre Anfrage mit einem Klick über Ihre E-Mail-App senden.",
    orderFallbackMail: "Über E-Mail-App senden",
    serviceGeneral: "Individuelle Beratung / Preisanfrage",
    methods: [
      { id: "Email", label: "✉ E-Mail", placeholder: "name@beispiel.de" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@benutzername oder +49..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+49 / +353..." },
      { id: "Phone / Viber", label: "☏ Telefon / Viber", placeholder: "+49 / +353..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Hauptleistung",
      title: "Persönliches Astrologisches Kabinett",
      desc: "Ihr eigener strukturierter Online-Bereich auf Basis Ihres präzisen Geburtshoroskops. Statt verstreuter Notizen wächst Ihr Kabinett schrittweise mit zusätzlichen Analyse-Tools mit Ihnen mit.",
      includes: [
        "Persönliches Profil mit rektifiziertem Geburtshoroskop, Stärken und Beratungsarchiv",
        "Modulare Erweiterbarkeit: Transit-Tracker, Solarkalender, Business- oder Wellness-Module",
        "Individuelle Rhythmus-Impulse für Tage, Wochen und Monate",
        "Komfortabler Zugriff per Smartphone und Desktop"
      ],
      ideal: "Alle, die Astrologie das ganze Jahr über als klaren, mitwachsenden persönlichen Assistenten nutzen möchten."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Business & Führung", title: "Strategisches Timing für Gründer und Führungskräfte", text: "Erkennen Sie starke Phasen für Launches, Verträge und Investitionen und vermeiden Sie unnötige Reibung." },
      { id: "tech", icon: "⌘", tab: "Fachkräfte & IT", title: "Fokus, Karriereentwicklung und Burnout-Prävention", text: "Stimmen Sie anspruchsvolle Projekte, Gehaltsgespräche und Weiterbildung auf Ihre Energiezyklen ab." },
      { id: "creative", icon: "✦", tab: "Kreative & Medien", title: "Inspirationswellen und öffentliche Sichtbarkeit", text: "Wissen, wann ruhige Schaffensphasen wirken, wann Veröffentlichungen strahlen und was Ihre Handschrift stärkt." },
      { id: "family", icon: "♡", tab: "Familie & Alltag", title: "Harmonie, Erziehung und bewusste Entscheidungen", text: "Verstehen Sie Kommunikationsstile in Partnerschaft und Familie und planen Sie Veränderungen gelassen." },
      { id: "growth", icon: "↗", tab: "Lebensumbrüche", title: "Orientierung an jedem Wendepunkt", text: "Ob Studium, Umzug ins Ausland oder Neuorientierung: Astrologie macht aus Unsicherheit klare Optionen." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Geburtshoroskop-Analyse", teaser: "Ihr persönlicher Bauplan für Talente, Psychologie und Lebensweg.", desc: "Klare, tiefgehende Deutung Ihres Geburtshoroskops zu Kernstärken, Ressourcen, Beziehungen und Berufung.", includes: ["Vollständige Talent- und Charakteranalyse", "Berufliches und finanzielles Potenzial", "Praktische Impulse für den Alltag"], ideal: "Ersteinstieg und fundierte Selbsterkenntnis." },
      { id: "forecast", icon: "⟳", title: "Prognose & Solarhoroskop", teaser: "Ihr persönlicher 12-Monats-Kompass für Chancen und Zyklen.", desc: "Ganzheitliche Jahresprognose aus Transiten, Progressionen, Direktionen und Ihrem Solarhoroskop.", includes: ["Monatliche Trends und Schlüsseldaten", "Sensible Phasen und kluger Umgang damit", "Jahresthema und Prioritäten"], ideal: "Geburtstagsplanung und Jahresstrategie." },
      { id: "synastry", icon: "∞", title: "Synastrie & Partnerschaft", teaser: "Tiefe Einblicke in Liebes-, Familien- oder Geschäftsbeziehungen.", desc: "Horoskopvergleich für Anziehung, Kommunikationsbrücken, Entwicklungsthemen und gemeinsames Potenzial.", includes: ["Emotionale, mentale und Werte-Passung", "Konfliktauslöser und praktische Lösungen", "Langfristige Dynamik für Paare oder Partner"], ideal: "Paare, Familien und Geschäftspartner." },
      { id: "business", icon: "◈", title: "Business- & Karriere-Astrologie", teaser: "Berufung, Finanzen, Wachstum und Unternehmensstrategie.", desc: "Praxisnahe Analyse von Berufung, Einkommenswegen, Firmenhoroskopen und Team-Synergie.", includes: ["Stärkste Nischen und Einkommensmodelle", "Finanzielle Wachstums- und Vorsichtsphasen", "Auswertung von Firmen- oder Projekthoroskopen"], ideal: "Unternehmer, Selbstständige und Berufswechsler." },
      { id: "electional", icon: "◷", title: "Elektionsastrologie", teaser: "Wahl des optimalen Datums und Zeitpunkts für wichtige Starts.", desc: "Präzise Terminwahl für Firmengründungen, Vertragsabschlüsse, Hochzeiten, Reisen oder große Projekte.", includes: ["Auswahl von 2–3 optimalen Zeitfenstern", "Abstimmung auf Ihr Geburtshoroskop", "Konkrete Hinweise für den Starttag"], ideal: "Hochzeiten, Gründungen, Immobilienkäufe und Launches." },
      { id: "horary", icon: "?", title: "Stundenastrologie (Horar)", teaser: "Schnelle, klare Antworten auf konkrete akute Fragen.", desc: "Klassische Deutung des exakten Fragemoments für eine direkte Einschätzung von Chancen und Ausgang.", includes: ["Fokussierte Antwort auf eine konkrete Frage", "Sichtbarmachen verdeckter Faktoren und Zeitrahmen", "Klare Entscheidungshilfe ohne Umwege"], ideal: "Dringende Entscheidungen, Verhandlungen und konkrete Fragen." },
      { id: "relocation", icon: "◎", title: "Astrokartografie & Ortswahl", teaser: "Finden Sie Städte und Länder, die Ihre Ziele stärken.", desc: "Weltkarte Ihrer Planetenlinien zur Einschätzung, wie Orte auf Karriere, Liebe, Finanzen und Wohlbefinden wirken.", includes: ["Vergleich von 3–5 Wunschstädten oder Ländern", "Veränderung der Lebensbereiche am neuen Ort", "Empfehlungen für Umzug oder Reisen"], ideal: "Auswanderung, internationale Karriere oder Studium." },
      { id: "rectification", icon: "⌖", title: "Geburtszeit-Rektifikation", teaser: "Minutengenaue Ermittlung Ihrer exakten Geburtszeit.", desc: "Präzise rechnerische Rekonstruktion Ihrer Geburtszeit anhand realer Schlüsselereignisse Ihrer Biografie.", includes: ["Auswertung dokumentierter Lebensereignisse", "Verifizierung von Aszendent und Häusern", "Exakte Basis für präzise Prognosen"], ideal: "Bei ungenauer oder unbekannter Geburtszeit." },
      { id: "family", icon: "❀", title: "Kinder- & Familienastrologie", teaser: "Begabungen, Lernstil und Bedürfnisse Ihres Kindes verstehen.", desc: "Einfühlsame Deutung, um Temperament, Talente und Selbstvertrauen eines Kindes gezielt zu fördern.", includes: ["Lernstil, Hobbys und natürliche Stärken", "Emotionale Bedürfnisse und Erziehungsimpulse", "Eltern-Kind-Dynamik im Überblick"], ideal: "Eltern, die die Individualität ihres Kindes stärken möchten." },
      { id: "karmic", icon: "☊", title: "Karmische & Evolutionsastrologie", teaser: "Mondknoten, wiederkehrende Muster und persönliche Reifung.", desc: "Blick auf langfristige Entwicklungsthemen, gewohnte Muster und Wendepunkte für mehr Sinn und Freiheit.", includes: ["Achse der Mondknoten als Entwicklungsrichtung", "Wesentliche Saturn- und Pluto-Zyklen", "Wege aus wiederkehrenden Mustern"], ideal: "Tiefe Lebensübergänge und Sinnsuche." },
      { id: "wellness", icon: "∿", title: "Wellness- & Rhythmus-Astrologie", teaser: "Energiezyklen, Regeneration und achtsame Balance.", desc: "Begleitende Orientierung zu Konstitution, Belastungsphasen und gesunden Alltagsrhythmen (ersetzt keine medizinische Beratung).", includes: ["Persönliche Vitalitäts- und Ruhephasen", "Stressbalance und Gewohnheits-Timing", "Saisonaler Rhythmus-Kalender"], ideal: "Alle, die ihre Energie nachhaltig schützen möchten." }
    ]
  },

  uk: {
    code: "UA",
    navCabinet: "Особистий кабінет",
    navEveryday: "Для кожного",
    navServices: "Послуги",
    navPricing: "Вартість",
    navContact: "Контакти",
    heroBadge: "Сучасна практична астрологія",
    heroTitle: "Ясна космічна навігація для реального життя та будь-якої професії",
    heroSubtitle: "Астрологія без зайвої містики та шуму — легкий щоденний помічник і ваш власний Особистий астрологічний кабінет із можливістю розширення.",
    heroCtaCabinet: "Про Особистий кабінет",
    heroCtaServices: "Усі послуги",
    heroNote: "Персональні консультації та цифрові інструменти · Від 20 € · Онлайн по всьому світу",
    heroCardLabel: "Флагманська екосистема",
    heroCardTitle: "Особистий астрологічний кабінет",
    tagNatal: "Натальна основа",
    tagTransits: "Транзити",
    tagCalendar: "Планер",
    cabinetKicker: "Головна послуга",
    cabinetTitle: "Ваш Особистий астрологічний кабінет",
    cabinetLead: "Приватний простір, створений навколо вашої натальної карти, який можна поступово наповнювати новими астрологічними інструментами.",
    btnDetails: "Детальніше",
    btnOrder: "Замовити",
    mod1: "Натальний архів і профіль",
    mod2: "Персональний радар транзитів",
    mod3: "Місячний і подієвий планер",
    mod4: "Модуль сумісності та команди",
    mod5: "Масштабовані інструменти",
    everydayKicker: "Універсальний помічник",
    everydayTitle: "Астрологія корисна кожному — незалежно від сфери діяльності",
    everydayLead: "Оберіть напрямок, щоб побачити, як астрологічні ритми допомагають приймати точні рішення.",
    servicesKicker: "Повний спектр",
    servicesTitle: "Астрологічні послуги",
    servicesLead: "Відкрийте докладний опис будь-якої послуги або натисніть «Замовити», щоб надіслати заявку.",
    pricingKicker: "Прозорий підхід",
    pricingTitle: "Індивідуальний розрахунок вартості під ваш запит",
    pricingText: "Кожна карта та життєва ситуація унікальні, тому точна вартість розраховується індивідуально. Вона залежить від глибини розбору, складності завдання, кількості карт або інструментів особистого кабінету та зручного для вас формату. Остаточну суму завжди узгоджуємо до початку роботи.",
    pricingFactors: ["Глибина та складність запиту", "Кількість карт або інструментів", "Письмовий, онлайн чи кабінетний формат"],
    pricingFromLabel: "Мінімальна вартість послуг",
    pricingMinValue: "від 20 €",
    pricingNote: "Точна вартість підтверджується індивідуально після ознайомлення із заявкою.",
    pricingCta: "Дізнатися вартість",
    contactKicker: "Прямий зв’язок",
    contactTitle: "Почніть із консультації або створення Особистого кабінету",
    contactLead: "Напишіть на пошту або зателефонуйте — спілкування доступне будь-якою із 7 мов.",
    contactEmailLabel: "Електронна пошта",
    contactPhoneIE: "Ірландія / Міжнародний",
    contactPhoneUA: "Україна / Месенджери",
    footerTagline: "Легкість. Точність. Особиста навігація.",
    modalIncludesTitle: "Що входить",
    modalIdealLabel: "Кому підходить:",
    modalCallLink: "Контакти",
    orderKicker: "Оформлення заявки",
    orderTitle: "Замовити астрологічну послугу",
    orderSubtitle: "Залиште ваші дані та зручний спосіб зворотного зв’язку. Я зв’яжуся з вами, щоб уточнити деталі, терміни та індивідуальну вартість (послуги від 20 €).",
    fieldService: "Обрана послуга",
    fieldName: "Ваше ім’я",
    fieldNamePh: "Наприклад, Олена",
    fieldMethod: "Зручний спосіб зворотного зв’язку",
    fieldContact: "Ваш контакт для зв’язку",
    fieldBirth: "Дата, час і місто народження (необов’язково)",
    fieldBirthPh: "Наприклад: 14.11.1990, 08:30, Київ",
    fieldMessage: "Ваш запит або коментар (необов’язково)",
    fieldMessagePh: "Коротко опишіть, що вас цікавить...",
    orderSubmit: "Надіслати заявку",
    orderSending: "Надсилання...",
    orderSuccessTitle: "Заявку надіслано",
    orderSuccessText: "Дякую! Ваша заявка успішно надіслана до Astro Yurga. Я зв’яжуся з вами найближчим часом обраним способом, щоб узгодити деталі й вартість.",
    orderClose: "Закрити",
    orderValidationError: "Будь ласка, вкажіть ваше ім’я, оберіть спосіб зворотного зв’язку та введіть контакт.",
    orderNetworkError: "Пряме надсилання зараз недоступне. Ви можете надіслати заповнену заявку в один клік через ваш поштовий застосунок.",
    orderFallbackMail: "Надіслати через поштовий застосунок",
    serviceGeneral: "Індивідуальна консультація / Розрахунок вартості",
    methods: [
      { id: "Email", label: "✉ Email", placeholder: "name@example.com" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@username або +380..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+380 / +353..." },
      { id: "Phone / Viber", label: "☏ Телефон / Viber", placeholder: "+380 / +353..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Головна послуга",
      title: "Особистий астрологічний кабінет",
      desc: "Ваш власний структурований цифровий простір на основі точної натальної карти. Замість розрізнених файлів усе зберігається в одному зручному кабінеті, який постійно доповнюється новими інструментами під ваші завдання.",
      includes: [
        "Персональний профіль із ректифікованою картою, ключовими талантами та архівом консультацій",
        "Модульна архітектура: підключення трекера транзитів, солярного календаря, бізнес- та wellness-інструментів",
        "Індивідуальні підказки щодо щоденних і місячних ритмів активності",
        "Зручний доступ зі смартфона та ПК із регулярним розвитком функціоналу"
      ],
      ideal: "Тим, хто хоче мати астрологію під рукою як системного, зрозумілого щоденного помічника."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Бізнес і керівники", title: "Стратегічний таймінг для власників і лідерів", text: "Визначайте сильні вікна для запусків, угод та інвестицій і завчасно обходьте напружені періоди." },
      { id: "tech", icon: "⌘", tab: "Спеціалісти та IT", title: "Фокус, кар’єрне зростання та захист від вигорання", text: "Узгоджуйте складні проєкти, переговори, зміну роботи й навчання зі своїми циклами продуктивності." },
      { id: "creative", icon: "✦", tab: "Творчість і медіа", title: "Хвилі натхнення та публічна помітність", text: "Розумійте, коли найкраще творити в тиші, коли виходити в публічність і в чому ваш унікальний стиль." },
      { id: "family", icon: "♡", tab: "Сім’я та побут", title: "Гармонія, батьківство й усвідомлені кроки", text: "Краще відчувайте стиль спілкування партнера і дітей, спокійно плануйте переїзди та важливі події." },
      { id: "growth", icon: "↗", tab: "Життєві зміни", title: "Ясність на будь-якому роздоріжжі", text: "Вибір освіти, переїзд в іншу країну чи зміна професії — астрологія перетворює сумніви на чіткі орієнтири." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Розбір натальної карти", teaser: "Ваша індивідуальна карта талантів, психології та життєвого вектора.", desc: "Глибока й зрозуміла інтерпретація карти народження: сильні сторони, внутрішні ресурси, стосунки та покликання.", includes: ["Повна карта особистості й талантів", "Фінансовий і професійний потенціал", "Практичні рекомендації для щоденного балансу"], ideal: "Для першого знайомства з астрологією та глибокого самопізнання." },
      { id: "forecast", icon: "⟳", title: "Прогностика та Соляр", teaser: "Ваш персональний маршрут на 12 місяців і ключові цикли.", desc: "Комплексний прогноз на основі транзитів, прогресій, дирекцій та вашого річного Соляру.", includes: ["Головні тенденції по місяцях і сильні дати", "Напружені періоди та способи м’яко їх пройти", "Ключова тема і пріоритети особистого року"], ideal: "До дня народження та для стратегічного планування року." },
      { id: "synastry", icon: "∞", title: "Синастрія та сумісність", teaser: "Точне розуміння романтичних, сімейних чи ділових союзів.", desc: "Порівняння двох карт розкриває точки тяжіння, мову спілкування, зони росту та довгострокову перспективу.", includes: ["Емоційна, інтелектуальна та ціннісна сумісність", "Тригери конфліктів і ключі до порозуміння", "Перспектива для пари або бізнес-партнерів"], ideal: "Для пар, сімей і співзасновників бізнесу." },
      { id: "business", icon: "◈", title: "Бізнес- та кар’єрна астрологія", teaser: "Професійна реалізація, фінанси, масштабування й команда.", desc: "Практичний аналіз джерел доходу, оптимальних ніш, карти компанії та взаємодії у команді.", includes: ["Найсильніші сфери та моделі монетизації", "Фінансові вікна росту та обережності", "Оцінка карти бізнесу або нового проєкту"], ideal: "Підприємцям, фрилансерам, менеджерам і при зміні кар’єри." },
      { id: "electional", icon: "◷", title: "Елективна астрологія", teaser: "Підбір найкращої дати й часу для важливих подій.", desc: "Точний розрахунок сприятливого моменту для відкриття бізнесу, підписання угод, весілля, переїзду чи запуску.", includes: ["Підбір 2–3 оптимальних вікон дати і часу", "Узгодження з вашою натальною картою", "Чіткі рекомендації на день старту"], ideal: "Весілля, реєстрація компанії, угоди з нерухомістю, запуски." },
      { id: "horary", icon: "?", title: "Хорарна астрологія", teaser: "Швидка і точна відповідь на конкретне термінове запитання.", desc: "Класична карта моменту запитання, що дає ясність щодо розвитку ситуації та правильного вибору.", includes: ["Фокусний розбір одного конкретного питання", "Оцінка прихованих чинників і термінів", "Чіткий практичний висновок без зайвої теорії"], ideal: "Термінові рішення, переговори, пошук речей, дилеми." },
      { id: "relocation", icon: "◎", title: "Астрокартографія та релокація", teaser: "Які міста й країни найкраще розкривають ваші цілі.", desc: "Карта ваших планетних ліній по світу показує, як різні локації впливають на кар’єру, фінанси, любов і комфорт.", includes: ["Порівняння 3–5 обраних міст або країн", "Зміни акцентів сфер життя при переїзді", "Поради для постійного проживання чи подорожей"], ideal: "При переїзді, виборі країни для роботи чи навчання." },
      { id: "rectification", icon: "⌖", title: "Ректифікація часу народження", teaser: "Відновлення точного часу народження з точністю до хвилини.", desc: "Аналітичне відновлення точного часу народження за ключовими подіями вашого минулого.", includes: ["Аналіз підтверджених подій біографії", "Уточнення Асцендента і меж домів", "Точні дані, готові для надійної прогностики"], ideal: "Тим, хто знає час народження приблизно або не знає зовсім." },
      { id: "family", icon: "❀", title: "Дитяча та сімейна астрологія", teaser: "Таланти, стиль навчання та емоційні потреби дитини.", desc: "Дбайливий розбір карти дитини допомагає батькам підтримати її природні здібності та впевненість у собі.", includes: ["Стиль навчання, гуртки й сильні сторони", "Емоційні потреби та ключі підтримки", "Особливості взаємодії батьків і дитини"], ideal: "Батькам, які хочуть гармонійно розкрити потенціал дитини." },
      { id: "karmic", icon: "☊", title: "Кармічна та еволюційна астрологія", teaser: "Місячні вузли, повторювані сценарії та особистий розвиток.", desc: "Дослідження глибинних завдань зростання, звичних сценаріїв і поворотних циклів зрілості.", includes: ["Вектор Північного та Південного Місячних вузлів", "Трансформаційні цикли Сатурна й Плутона", "Практичні кроки для виходу зі старих сценаріїв"], ideal: "У періоди внутрішнього переосмислення та пошуку сенсу." },
      { id: "wellness", icon: "∿", title: "Астрологія здоров’я і ритмів", teaser: "Цикли енергії, відновлення та дбайлива профілактика.", desc: "Допоміжний погляд на конституційні особливості, періоди навантаження та гармонійний ритм життя (не замінює консультацію лікаря).", includes: ["Особисті вікна життєвої енергії й відпочинку", "Управління стресом і формування звичок", "Сезонний календар турботи про себе"], ideal: "Усім, хто хоче жити у злагоді зі своїми природними ритмами." }
    ]
  },

  ru: {
    code: "RU",
    navCabinet: "Личный кабинет",
    navEveryday: "Для каждого",
    navServices: "Услуги",
    navPricing: "Стоимость",
    navContact: "Контакты",
    heroBadge: "Современная практическая астрология",
    heroTitle: "Ясная космическая навигация для реальной жизни и любой профессии",
    heroSubtitle: "Астрология без лишней мистики и шума — легкий повседневный помощник и ваш собственный Личный астрологический кабинет с возможностью расширения.",
    heroCtaCabinet: "О Личном кабинете",
    heroCtaServices: "Все услуги",
    heroNote: "Персональные консультации и цифровые инструменты · От 20 € · Онлайн по всему миру",
    heroCardLabel: "Флагманская экосистема",
    heroCardTitle: "Личный астрологический кабинет",
    tagNatal: "Натальная основа",
    tagTransits: "Транзиты",
    tagCalendar: "Планер",
    cabinetKicker: "Главная услуга",
    cabinetTitle: "Ваш Личный астрологический кабинет",
    cabinetLead: "Приватное пространство, созданное вокруг вашей натальной карты — с возможностью постепенно наполнять его множеством полезных инструментов.",
    btnDetails: "Подробнее",
    btnOrder: "Заказать",
    mod1: "Натальный архив и профиль",
    mod2: "Личный радар транзитов",
    mod3: "Лунный и событийный планер",
    mod4: "Модуль совместимости и команды",
    mod5: "Масштабируемые инструменты",
    everydayKicker: "Универсальный помощник",
    everydayTitle: "Астрология — надежный помощник для каждого, независимо от сферы деятельности",
    everydayLead: "Выберите направление, чтобы увидеть, как астрологические ритмы помогают в реальных задачах.",
    servicesKicker: "Полный спектр",
    servicesTitle: "Астрологические услуги",
    servicesLead: "Откройте подробное описание любой услуги или нажмите «Заказать», чтобы отправить заявку.",
    pricingKicker: "Прозрачный подход",
    pricingTitle: "Индивидуальный расчет стоимости под вашу задачу",
    pricingText: "Каждая карта и жизненная задача уникальны, поэтому точная стоимость рассчитывается индивидуально. Она зависит от глубины анализа, сложности запроса, количества рассматриваемых карт или модулей личного кабинета, а также выбранного формата работы. Итоговая сумма всегда согласовывается до начала работы.",
    pricingFactors: ["Глубина и сложность запроса", "Количество карт или инструментов", "Письменный, онлайн или кабинетный формат"],
    pricingFromLabel: "Минимальная стоимость услуг",
    pricingMinValue: "от 20 €",
    pricingNote: "Точная стоимость подтверждается индивидуально после знакомства с вашим запросом.",
    pricingCta: "Узнать стоимость",
    contactKicker: "Прямая связь",
    contactTitle: "Начните с консультации или создания Личного кабинета",
    contactLead: "Свяжитесь по почте или телефону — общение доступно на любом из 7 языков.",
    contactEmailLabel: "Электронная почта",
    contactPhoneIE: "Ирландия / Международный",
    contactPhoneUA: "Украина / Мессенджеры",
    footerTagline: "Легкость. Точность. Личная навигация.",
    modalIncludesTitle: "Что входит",
    modalIdealLabel: "Кому подходит:",
    modalCallLink: "Контакты",
    orderKicker: "Оформление заявки",
    orderTitle: "Заказать астрологическую услугу",
    orderSubtitle: "Оставьте ваши данные и удобный способ обратной связи. Я свяжусь с вами лично, чтобы уточнить детали, сроки и индивидуальную стоимость (услуги от 20 €).",
    fieldService: "Выбранная услуга",
    fieldName: "Ваше имя",
    fieldNamePh: "Например, Анна",
    fieldMethod: "Способ обратной связи",
    fieldContact: "Ваш контакт для связи",
    fieldBirth: "Дата, время и город рождения (необязательно)",
    fieldBirthPh: "Например: 14.11.1990, 08:30, Киев",
    fieldMessage: "Ваш запрос или комментарий (необязательно)",
    fieldMessagePh: "Кратко опишите, что бы вы хотели разобрать...",
    orderSubmit: "Отправить заявку",
    orderSending: "Отправка...",
    orderSuccessTitle: "Заявка отправлена",
    orderSuccessText: "Спасибо! Ваша заявка отправлена в Astro Yurga. Я свяжусь с вами в ближайшее время выбранным способом, чтобы обсудить детали и стоимость.",
    orderClose: "Закрыть",
    orderValidationError: "Пожалуйста, укажите ваше имя, выберите способ обратной связи и заполните контакт.",
    orderNetworkError: "Прямая отправка сейчас не сработала. Вы можете отправить заполненную заявку в один клик через почтовое приложение ниже.",
    orderFallbackMail: "Отправить через почтовое приложение",
    serviceGeneral: "Индивидуальная консультация / Расчет стоимости",
    methods: [
      { id: "Email", label: "✉ Email", placeholder: "name@example.com" },
      { id: "Telegram", label: "✈ Telegram", placeholder: "@username или +380..." },
      { id: "WhatsApp", label: "💬 WhatsApp", placeholder: "+380 / +353..." },
      { id: "Phone / Viber", label: "☏ Телефон / Viber", placeholder: "+380 / +353..." }
    ],
    cabinetModal: {
      id: "cabinet",
      kicker: "Главная услуга",
      title: "Личный астрологический кабинет",
      desc: "Ваше собственное структурированное цифровое пространство на основе точной натальной карты. Вместо разрозненных файлов все собрано в одном легком кабинете, который можно постоянно наполнять новыми инструментами под ваши цели.",
      includes: [
        "Личный профиль с ректифицированной картой, ключевыми талантами и архивом консультаций",
        "Модульная архитектура: подключение трекера транзитов, солярного календаря, бизнес- и wellness-инструментов",
        "Индивидуальные ориентиры по ежедневным и месячным циклам активности",
        "Удобный доступ со смартфона и ПК с постепенным расширением возможностей"
      ],
      ideal: "Всем, кто хочет использовать астрологию как системного, удобного личного помощника каждый день."
    },
    spheres: [
      { id: "business", icon: "◈", tab: "Бизнес и руководители", title: "Стратегический тайминг для владельцев и лидеров", text: "Выбирайте сильные периоды для запусков, сделок и инвестиций и заранее обходите напряженные фазы." },
      { id: "tech", icon: "⌘", tab: "Специалисты и IT", title: "Фокус, карьерный рост и защита от выгорания", text: "Синхронизируйте сложные проекты, переговоры, смену работы и обучение со своими циклами энергии." },
      { id: "creative", icon: "✦", tab: "Творчество и медиа", title: "Волны вдохновения и заметность", text: "Понимайте, когда лучше создавать в тишине, когда выходить на публику и в чем ваш уникальный почерк." },
      { id: "family", icon: "♡", tab: "Семья и быт", title: "Гармония, родительство и осознанные решения", text: "Лучше чувствуйте стиль общения партнера и детей, спокойно планируйте переезды и важные события." },
      { id: "growth", icon: "↗", tab: "Жизненные перемены", title: "Ясность на любом перекрестке", text: "Выбор образования, переезд за границу или смена профессии — астрология превращает неопределенность в понятный план." }
    ],
    services: [
      { id: "natal", icon: "☉", title: "Разбор натальной карты", teaser: "Ваша личная карта талантов, психологии и жизненного вектора.", desc: "Глубокая и понятная интерпретация карты рождения: сильные стороны, скрытые ресурсы, сценарии отношений и призвание.", includes: ["Полная карта личности и талантов", "Анализ финансового и карьерного потенциала", "Практические рекомендации для повседневного баланса"], ideal: "Для первого знакомства с астрологией и глубокого самопознания." },
      { id: "forecast", icon: "⟳", title: "Прогностика и Соляр", teaser: "Ваш персональный маршрут на 12 месяцев и ключевые циклы.", desc: "Комплексный прогноз с объединением транзитов, прогрессий, дирекций и годового Соляра.", includes: ["Главные тренды по месяцам и сильные даты", "Напряженные периоды и способы мягко их пройти", "Ключевая тема и приоритеты личного года"], ideal: "Ко дню рождения и для стратегического планирования года." },
      { id: "synastry", icon: "∞", title: "Синастрия и совместимость", teaser: "Точное понимание любовных, семейных и деловых союзов.", desc: "Сравнение двух карт раскрывает точки притяжения, язык общения, зоны роста и перспективы союза.", includes: ["Эмоциональная, ментальная и ценностная совместимость", "Точки напряжения и практические ключи диалога", "Долгосрочная динамика для пары или бизнес-партнеров"], ideal: "Для пар, семей и деловых партнеров." },
      { id: "business", icon: "◈", title: "Бизнес- и карьерная астрология", teaser: "Призвание, финансы, масштабирование и команда.", desc: "Практический разбор профессиональной реализации, каналов дохода, карты компании и командной синергии.", includes: ["Самые перспективные ниши и форматы дохода", "Окна финансового роста и периоды осторожности", "Оценка карты компании или нового проекта"], ideal: "Предпринимателям, фрилансерам, руководителям и при смене сферы." },
      { id: "electional", icon: "◷", title: "Элективная астрология", teaser: "Подбор лучшей даты и времени для важных начинаний.", desc: "Точный выбор благоприятного момента для открытия бизнеса, подписания контрактов, свадьбы, переезда или запуска.", includes: ["Подбор 2–3 оптимальных окон даты и времени", "Согласование с вашей натальной картой", "Понятные рекомендации на день старта"], ideal: "Свадьбы, регистрация бизнеса, сделки с недвижимостью, запуски." },
      { id: "horary", icon: "?", title: "Хорарная астрология", teaser: "Быстрый и точный ответ на конкретный срочный вопрос.", desc: "Классическая карта момента вопроса, дающая ясность по исходу ситуации и оптимальному решению.", includes: ["Фокусный разбор одного конкретного вопроса", "Оценка скрытых факторов и сроков развития", "Четкий практический вывод без лишней теории"], ideal: "Срочные решения, переговоры, поиск вещей, дилеммы." },
      { id: "relocation", icon: "◎", title: "Астрокартография и релокация", teaser: "Какие города и страны лучше всего раскрывают ваши цели.", desc: "Карта ваших планетных линий по миру показывает, как разные локации влияют на карьеру, финансы, любовь и комфорт.", includes: ["Сравнение 3–5 выбранных городов или стран", "Смещение акцентов сфер жизни при переезде", "Рекомендации для ПМЖ, работы или путешествий"], ideal: "При переезде, выборе страны для работы или учебы." },
      { id: "rectification", icon: "⌖", title: "Ректификация времени рождения", teaser: "Восстановление точного времени рождения до минуты.", desc: "Аналитическое восстановление точного времени рождения по реальным ключевым событиям вашего прошлого.", includes: ["Анализ подтвержденных событий биографии", "Уточнение Асцендента и куспидов домов", "Точные данные для максимально достоверных прогнозов"], ideal: "Тем, кто знает время рождения примерно или не знает совсем." },
      { id: "family", icon: "❀", title: "Детская и семейная астрология", teaser: "Таланты, стиль обучения и эмоциональные потребности ребенка.", desc: "Бережный разбор карты ребенка помогает родителям поддержать его природный темперамент, дары и уверенность.", includes: ["Стиль обучения, кружки и сильные стороны", "Эмоциональные потребности и ключи поддержки", "Особенности взаимодействия родителей и ребенка"], ideal: "Родителям, желающим гармонично раскрыть потенциал ребенка." },
      { id: "karmic", icon: "☊", title: "Кармическая и эволюционная астрология", teaser: "Лунные узлы, повторяющиеся сценарии и личное развитие.", desc: "Исследование глубинных задач роста, привычных сценариев и поворотных циклов зрелости.", includes: ["Вектор Северного и Южного Лунных узлов", "Трансформационные циклы Сатурна и Плутона", "Практические шаги для выхода из повторений"], ideal: "В периоды глубоких перемен и поиска смысла." },
      { id: "wellness", icon: "∿", title: "Астрология здоровья и ритмов", teaser: "Циклы энергии, восстановления и бережная профилактика.", desc: "Дополнительный взгляд на конституциональные особенности, периоды нагрузки и гармоничный режим (не заменяет врача).", includes: ["Личные окна жизненной энергии и отдыха", "Управление стрессом и подбор ритма привычек", "Сезонный календарь заботы о себе"], ideal: "Всем, кто хочет беречь энергию и жить в ладу со своими ритмами." }
    ]
  }
};

// State
let currentLang = localStorage.getItem("astro_yurga_lang") || "en";
if (!TRANSLATIONS[currentLang]) currentLang = "en";
let activeSphereId = "business";
let activeDetailServiceId = "cabinet";
let selectedMethodId = "Email";

// DOM Elements
const langToggle = document.getElementById("langToggle");
const langMenu = document.getElementById("langMenu");
const currentLangCode = document.getElementById("currentLangCode");
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileNav = document.getElementById("mobileNav");
const sphereTabsEl = document.getElementById("sphereTabs");
const spherePanelEl = document.getElementById("spherePanel");
const servicesGridEl = document.getElementById("servicesGrid");
const pricingFactorsEl = document.getElementById("pricingFactors");
const detailModal = document.getElementById("detailModal");
const modalClose = document.getElementById("modalClose");
const modalOrderBtn = document.getElementById("modalOrderBtn");
const orderModal = document.getElementById("orderModal");
const orderClose = document.getElementById("orderClose");
const orderForm = document.getElementById("orderForm");
const orderServiceSelect = document.getElementById("orderService");
const orderNameInput = document.getElementById("orderName");
const methodGridEl = document.getElementById("methodGrid");
const orderContactInput = document.getElementById("orderContact");
const orderBirthInput = document.getElementById("orderBirth");
const orderMessageInput = document.getElementById("orderMessage");
const orderSubmitBtn = document.getElementById("orderSubmitBtn");
const formErrorEl = document.getElementById("formError");
const fallbackBoxEl = document.getElementById("fallbackBox");
const fallbackMailLink = document.getElementById("fallbackMailLink");
const orderFormContainer = document.getElementById("orderFormContainer");
const orderSuccessContainer = document.getElementById("orderSuccessContainer");
const orderSuccessClose = document.getElementById("orderSuccessClose");
const yearEl = document.getElementById("year");

// Apply Language
function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "en";
  localStorage.setItem("astro_yurga_lang", currentLang);

  const t = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  currentLangCode.textContent = t.code;

  langMenu.querySelectorAll("button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key]) el.textContent = t[key];
  });

  orderNameInput.placeholder = t.fieldNamePh;
  orderBirthInput.placeholder = t.fieldBirthPh;
  orderMessageInput.placeholder = t.fieldMessagePh;

  renderSpheres();
  renderServices();
  renderPricingFactors();
  populateOrderServiceOptions(orderServiceSelect.value || "cabinet");
  renderContactMethods();
}

// Render Spheres
function renderSpheres() {
  const t = TRANSLATIONS[currentLang];
  sphereTabsEl.innerHTML = "";

  t.spheres.forEach((sphere) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sphere-tab" + (sphere.id === activeSphereId ? " active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", sphere.id === activeSphereId ? "true" : "false");
    btn.textContent = `${sphere.icon}  ${sphere.tab}`;
    btn.addEventListener("click", () => {
      activeSphereId = sphere.id;
      renderSpheres();
    });
    sphereTabsEl.appendChild(btn);
  });

  const active = t.spheres.find((s) => s.id === activeSphereId) || t.spheres[0];
  spherePanelEl.innerHTML = `
    <div class="sphere-badge" aria-hidden="true">${active.icon}</div>
    <div>
      <h3>${active.title}</h3>
      <p>${active.text}</p>
    </div>
  `;
}

// Render Services Grid with Order + Details buttons
function renderServices() {
  const t = TRANSLATIONS[currentLang];
  servicesGridEl.innerHTML = "";

  t.services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = `
      <div>
        <div class="service-icon" aria-hidden="true">${service.icon}</div>
        <h3>${service.title}</h3>
        <p class="service-teaser">${service.teaser}</p>
      </div>
      <div class="service-card-actions">
        <button type="button" class="service-btn service-btn-order">${t.btnOrder}</button>
        <button type="button" class="service-btn service-btn-details">${t.btnDetails}</button>
      </div>
    `;

    const openDetails = () => openDetailModal({
      id: service.id,
      kicker: t.servicesKicker,
      title: service.title,
      desc: service.desc,
      includes: service.includes,
      ideal: service.ideal
    });

    card.addEventListener("click", openDetails);

    card.querySelector(".service-btn-details").addEventListener("click", (e) => {
      e.stopPropagation();
      openDetails();
    });

    card.querySelector(".service-btn-order").addEventListener("click", (e) => {
      e.stopPropagation();
      openOrderModal(service.id);
    });

    servicesGridEl.appendChild(card);
  });
}

// Render Pricing Factors
function renderPricingFactors() {
  const t = TRANSLATIONS[currentLang];
  pricingFactorsEl.innerHTML = t.pricingFactors
    .map((factor) => `<span class="pricing-factor-chip"><span>✦</span>${factor}</span>`)
    .join("");
}

// Populate Order Form Service Dropdown
function populateOrderServiceOptions(selectedId) {
  const t = TRANSLATIONS[currentLang];
  const options = [
    { id: "cabinet", label: t.cabinetModal.title },
    ...t.services.map((s) => ({ id: s.id, label: s.title })),
    { id: "general", label: t.serviceGeneral }
  ];

  orderServiceSelect.innerHTML = options
    .map((opt) => `<option value="${opt.id}">${opt.label}</option>`)
    .join("");

  if (options.some((o) => o.id === selectedId)) {
    orderServiceSelect.value = selectedId;
  }
}

// Render Contact Method Pills
function renderContactMethods() {
  const t = TRANSLATIONS[currentLang];
  methodGridEl.innerHTML = "";

  t.methods.forEach((method) => {
    const label = document.createElement("label");
    label.className = "method-option";
    const checked = method.id === selectedMethodId ? "checked" : "";
    label.innerHTML = `
      <input type="radio" name="contactMethod" value="${method.id}" ${checked} required />
      <span>${method.label}</span>
    `;
    const radio = label.querySelector("input");
    radio.addEventListener("change", () => {
      selectedMethodId = method.id;
      orderContactInput.placeholder = method.placeholder;
      orderContactInput.type = method.id === "Email" ? "email" : "text";
    });
    methodGridEl.appendChild(label);
  });

  const activeMethod = t.methods.find((m) => m.id === selectedMethodId) || t.methods[0];
  orderContactInput.placeholder = activeMethod.placeholder;
  orderContactInput.type = activeMethod.id === "Email" ? "email" : "text";
}

// Detail Modal Logic
function openDetailModal(data) {
  const t = TRANSLATIONS[currentLang];
  activeDetailServiceId = data.id || "cabinet";

  document.getElementById("modalKicker").textContent = data.kicker;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalDesc").textContent = data.desc;
  document.getElementById("modalIncludesTitle").textContent = t.modalIncludesTitle;
  document.getElementById("modalList").innerHTML = data.includes.map((item) => `<li>${item}</li>`).join("");
  document.getElementById("modalIdealLabel").textContent = t.modalIdealLabel;
  document.getElementById("modalIdealText").textContent = data.ideal;

  modalOrderBtn.textContent = t.btnOrder;
  document.getElementById("modalCallLink").textContent = t.modalCallLink;

  detailModal.hidden = false;
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeDetailModal() {
  detailModal.hidden = true;
  if (orderModal.hidden) document.body.style.overflow = "";
}

// Order Modal Logic
function openOrderModal(serviceId = "cabinet") {
  closeDetailModal();
  populateOrderServiceOptions(serviceId);
  renderContactMethods();

  formErrorEl.hidden = true;
  fallbackBoxEl.hidden = true;
  orderFormContainer.hidden = false;
  orderSuccessContainer.hidden = true;
  orderSubmitBtn.disabled = false;
  orderSubmitBtn.textContent = TRANSLATIONS[currentLang].orderSubmit;

  orderModal.hidden = false;
  document.body.style.overflow = "hidden";
  orderNameInput.focus();
}

function closeOrderModal() {
  orderModal.hidden = true;
  if (detailModal.hidden) document.body.style.overflow = "";
}

// Build Fallback mailto Link
function buildFallbackMailto(serviceLabel, name, method, contact, birth, message) {
  const subject = `Astro Yurga Order: ${serviceLabel}`;
  const bodyLines = [
    `Service: ${serviceLabel}`,
    `Name: ${name}`,
    `Preferred contact method: ${method}`,
    `Contact details: ${contact}`,
    birth ? `Birth info: ${birth}` : null,
    message ? `Message: ${message}` : null,
    `Site language: ${currentLang.toUpperCase()}`
  ].filter(Boolean);

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}

// Handle Order Form Submit via Web3Forms
orderForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const t = TRANSLATIONS[currentLang];

  // Honeypot spam check
  if (orderForm.elements["_honey"].value.trim() !== "") return;

  const serviceLabel = orderServiceSelect.options[orderServiceSelect.selectedIndex]?.text || "Consultation";
  const name = orderNameInput.value.trim();
  const methodInput = orderForm.querySelector('input[name="contactMethod"]:checked');
  const method = methodInput ? methodInput.value : "";
  const contact = orderContactInput.value.trim();
  const birth = orderBirthInput.value.trim();
  const message = orderMessageInput.value.trim();

  if (!name || !method || !contact) {
    formErrorEl.textContent = t.orderValidationError;
    formErrorEl.hidden = false;
    return;
  }

  formErrorEl.hidden = true;
  fallbackBoxEl.hidden = true;
  orderSubmitBtn.disabled = true;
  orderSubmitBtn.textContent = t.orderSending;

  const payload = {
    access_key: WEB3FORMS_KEY,
    subject: `New Order — ${serviceLabel} (${name})`,
    from_name: "Astro Yurga Website",
    Service: serviceLabel,
    Name: name,
    "Preferred Contact Method": method,
    "Contact Details": contact,
    "Birth Data": birth || "Not specified",
    Message: message || "Not specified",
    "Site Language": currentLang.toUpperCase()
  };

  if (method === "Email" && contact.includes("@")) {
    payload.replyto = contact;
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || "Submit failed");
    }

    orderForm.reset();
    orderFormContainer.hidden = true;
    orderSuccessContainer.hidden = false;
  } catch (err) {
    formErrorEl.textContent = t.orderNetworkError;
    formErrorEl.hidden = false;
    fallbackMailLink.href = buildFallbackMailto(serviceLabel, name, method, contact, birth, message);
    fallbackBoxEl.hidden = false;
  } finally {
    orderSubmitBtn.disabled = false;
    orderSubmitBtn.textContent = t.orderSubmit;
  }
});

// Event Listeners
document.getElementById("openCabinetModalHero").addEventListener("click", () => {
  openDetailModal(TRANSLATIONS[currentLang].cabinetModal);
});

document.getElementById("openCabinetModalBtn").addEventListener("click", () => {
  openDetailModal(TRANSLATIONS[currentLang].cabinetModal);
});

document.getElementById("orderCabinetBtn").addEventListener("click", () => {
  openOrderModal("cabinet");
});

document.getElementById("pricingOrderBtn").addEventListener("click", () => {
  openOrderModal("general");
});

modalOrderBtn.addEventListener("click", () => {
  openOrderModal(activeDetailServiceId);
});

modalClose.addEventListener("click", closeDetailModal);
orderClose.addEventListener("click", closeOrderModal);
orderSuccessClose.addEventListener("click", closeOrderModal);

document.getElementById("modalCallLink").addEventListener("click", closeDetailModal);

detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeDetailModal();
});

orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!orderModal.hidden) closeOrderModal();
    else if (!detailModal.hidden) closeDetailModal();
  }
});

// Language Dropdown
langToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = langMenu.classList.toggle("open");
  langToggle.setAttribute("aria-expanded", String(isOpen));
});

langMenu.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.dataset.lang);
    langMenu.classList.remove("open");
    langToggle.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("click", () => {
  langMenu.classList.remove("open");
  langToggle.setAttribute("aria-expanded", "false");
});

// Mobile Nav
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

// Init
yearEl.textContent = new Date().getFullYear();
applyLanguage(currentLang);