// =========================================================================
// DATOS COMPLETOS BILINGUES (ES / EN) — SIN EMOJIS Y SIN TEXTO CON COPYRIGHT
// =========================================================================
const UI_STRINGS = {
  es: {
    heroAuthor: "Por Ezequiel A. Soto Montañez",
    helloTitle: "¿Qué quieres hacer hoy?",
    saintEyebrow: "Santo del día",
    saintPrayerLabel: "Oración del día",
    menuFullTitle: "Rosario Completo",
    menuShortTitle: "Rosario Corto",
    menuShortSub: "Un misterio · 10 Avemarías",
    menuConfTitle: "Confesión",
    menuConfSub: "Prepárate paso a paso",
    menuTutTitle: "Cómo usarla",
    menuTutSub: "Guía rápida",
    todayLabel: "hoy",
    backHome: "Inicio",
    settings: "Ajustes",
    textSize: "Tamaño de letra",
    colorLabel: "Color litúrgico",
    optAutoMystery: "Misterios del día",
    optJoyful: "Gozosos (lun / sáb)",
    optSorrowful: "Dolorosos (mar / vie)",
    optGlorious: "Gloriosos (mié / dom)",
    optLuminous: "Luminosos (jue)",
    m1Label: "1.er misterio",
    m2Label: "2.º misterio",
    m3Label: "3.er misterio",
    m4Label: "4.º misterio",
    m5Label: "5.º misterio",
    viewMystery: "Ver misterio",
    hideMystery: "Ocultar",
    prevBead: "Anterior",
    nextBead: "Siguiente",
    restartRosary: "Reiniciar",
    prevShort: "← Atrás",
    resetShort: "Reiniciar",
    themeAuto: "Automático (calendario)",
    themeWhite: "Blanco y dorado",
    themePurple: "Morado",
    themeGreen: "Verde",
    themeRed: "Rojo",
    speak: "Escuchar",
    stopSpeak: "Detener",
    fontSmaller: "Reducir texto",
    fontLarger: "Aumentar texto",
    tutMainTitle: "Cómo usar Catholic EASM",
    tutMainSubtitle: "Todo lo que necesitas saber en un minuto.",
    footerNote: "Santo Rosario y Guía de Confesión Católica",
    fruitPrefix: "Fruto: ",
    stepOf: "{0} de {1}",
    mysteryOf5: "Misterio {0} de 5",
    singleMysteryBadge: "Rosario corto",
    introStage: "Inicio",
    closingStage: "Oraciones finales",
    decadeStage: "Avemaría {0} de 10",
    decadeIntro: "Padrenuestro",
    decadeClose: "Gloria",
    // Confesión
    stepsLabel: "Pasos de la confesión",
    stepPrepare: "Prepárate",
    stepExam: "Examen",
    stepRite: "Confesarme",
    stepAfter: "Después",
    prepTitle: "Jesús te espera con los brazos abiertos",
    prepIntro: "En la Confesión, Jesús te perdona por medio del sacerdote y te devuelve la paz. No tengas miedo: el sacerdote nunca puede contar lo que le digas (Catecismo 1467).",
    fiveStepsLabel: "Una buena confesión tiene 5 pasos:",
    whoTitle: "¿Para quién es este examen?",
    genderTitle: "Adaptar las preguntas (opcional)",
    genderHint: "Así las preguntas hablan de ti en masculino o femenino.",
    genderM: "Hombre",
    genderF: "Mujer",
    genderN: "Prefiero no decir",
    startExam: "Comenzar examen →",
    changeProfile: "Cambiar",
    examHow: "Responde «Sí» solo si cometiste esa falta. Tus respuestas se guardan solo en este dispositivo. Si algo es grave, intenta recordar cuántas veces.",
    examProgress: "{0} de {1} respondidas · {2} para confesar",
    examContinue: "Continuar con {0} →",
    examContinueNone: "Continuar →",
    yesLabel: "Sí",
    noLabel: "No",
    clearExam: "Borrar respuestas",
    riteHint: "Sigue estos pasos dentro del confesionario. Puedes llevar el teléfono en silencio o memorizar tu lista.",
    roleMe: "Yo",
    rolePriest: "Sacerdote",
    roleInfo: "Indicación",
    noMarkedItems: "No marcaste nada en el examen. Puedes volver al paso 2, o decir con tus palabras lo que recuerdes.",
    forgottenSins: "Si olvidas algo, di: «Y de todos los pecados que no recuerdo».",
    chooseContrition: "Elige una oración:",
    goAfter: "Ya me confesé →",
    afterTitle: "¡Dios te ha perdonado!",
    afterText: "Cumple tu penitencia lo antes posible y dale gracias a Dios por su misericordia. Puedes rezar este salmo de arrepentimiento y confianza.",
    psalm51Title: "Salmo 51 (50)",
    finishConfessionNote: "Tus respuestas del examen se guardan solo en este dispositivo. Cuando termines tu confesión, puedes borrarlas.",
    finishConfession: "Borrar mis respuestas",
    finishConfessionDone: "Listo. Tus respuestas fueron borradas de este dispositivo.",
    // Apariencia y accesibilidad
    appearanceLabel: "Apariencia",
    appearanceSystem: "Dispositivo",
    appearanceLight: "Claro",
    appearanceDark: "Oscuro",
    motionLabel: "Animaciones",
    reduceMotion: "Reducir animaciones",
    close: "Cerrar",
    // Inicio y pie de página
    menuBoothTitle: "En el confesionario",
    menuBoothSub: "Pantalla privada y ayuda",
    privacyLink: "Privacidad",
    legalLink: "Derechos de autor",
    legalNav: "Información legal",
    copyrightLine: "© 2026 Ezequiel A. Soto Montañez · Código bajo licencia MIT",
    seasonEyebrow: "Año litúrgico",
    seasonColorLabel: "Color litúrgico: {0}",
    seasonCatechism: "Catecismo: {0}",
    seasonOthers: "Los demás tiempos del año",
    seasonTodayTag: "Ahora",
    // Examen
    sectionTapOpen: "Toca aquí para ver las preguntas",
    sectionTapClose: "Toca aquí para ocultarlas",
    // Aviso de la Confesión
    disclaimerTitle: "Esta app no sustituye la Confesión",
    disclaimerText: "Solo te ayuda a prepararte. El perdón de los pecados se recibe en el sacramento, confesándote en persona con un sacerdote, que te da la absolución (Catecismo 1456 y 1484). La app no envía nada a nadie: no es posible confesarse por teléfono ni por internet.",
    // Última confesión
    lastConfPick: "¿Cuándo fue tu última confesión? Gira las ruedas:",
    lastConfNumber: "Cantidad",
    lastConfUnit: "Unidad de tiempo",
    lastConfFirst: "Es mi primera vez",
    lastConfUnknown: "No lo recuerdo",
    lastConfUnset: "Mi última confesión fue hace … (elige el tiempo abajo).",
    lastConfAgo: "Mi última confesión fue hace {0}.",
    lastConfFirstPhrase: "Esta es mi primera confesión.",
    lastConfUnknownPhrase: "Hace mucho tiempo que no me confieso y no recuerdo cuánto.",
    unitDay: ["un día", "días"],
    unitWeek: ["una semana", "semanas"],
    unitMonth: ["un mes", "meses"],
    unitYear: ["un año", "años"],
    unitDayLabel: "días",
    unitWeekLabel: "semanas",
    unitMonthLabel: "meses",
    unitYearLabel: "años",
    // En el confesionario
    boothBannerTitle: "Modo confesionario",
    boothBannerSub: "Tu lista en pantalla privada, tarjetas para el sacerdote y respuestas a tus dudas.",
    backConfession: "Confesión",
    boothTitle: "En el confesionario",
    boothIntro: "Herramientas para usar en persona, junto al sacerdote. Nada se envía ni se graba: todo se queda en este dispositivo.",
    boothTabList: "Mi lista",
    boothTabCards: "Tarjetas",
    boothTabFaq: "Dudas",
    boothListHint: "Abre tu lista en una pantalla oscura, con letra grande y sin distracciones. Toca «Ocultar» si alguien se acerca.",
    boothOpenPrivate: "Abrir pantalla privada",
    boothCardsHint: "¿Te cuesta empezar? Elige una tarjeta y muéstrasela al sacerdote. Aparece en grande, en español y en inglés.",
    boothFaqHint: "Respuestas cortas a las dudas más comunes, sobre todo si es tu primera vez o hace mucho que no te confiesas.",
    boothCount: "Tienes {0} cosas anotadas para confesar.",
    boothCountOne: "Tienes 1 cosa anotada para confesar.",
    boothCountNone: "Todavía no marcaste nada en el examen.",
    boothGoExam: "Hacer el examen",
    privateTitle: "Mis pecados",
    privateHide: "Ocultar",
    privateClose: "Salir",
    privateReveal: "Toca para mostrar"
  },
  en: {
    heroAuthor: "By Ezequiel A. Soto Montañez",
    helloTitle: "What would you like to do today?",
    saintEyebrow: "Saint of the day",
    saintPrayerLabel: "Prayer of the day",
    menuFullTitle: "Complete Rosary",
    menuShortTitle: "Short Rosary",
    menuShortSub: "One mystery · 10 Hail Marys",
    menuConfTitle: "Confession",
    menuConfSub: "Get ready step by step",
    menuTutTitle: "How to use it",
    menuTutSub: "Quick guide",
    todayLabel: "today",
    backHome: "Home",
    settings: "Settings",
    textSize: "Text size",
    colorLabel: "Liturgical color",
    optAutoMystery: "Today's mysteries",
    optJoyful: "Joyful (Mon / Sat)",
    optSorrowful: "Sorrowful (Tue / Fri)",
    optGlorious: "Glorious (Wed / Sun)",
    optLuminous: "Luminous (Thu)",
    m1Label: "1st mystery",
    m2Label: "2nd mystery",
    m3Label: "3rd mystery",
    m4Label: "4th mystery",
    m5Label: "5th mystery",
    viewMystery: "View mystery",
    hideMystery: "Hide",
    prevBead: "Previous",
    nextBead: "Next",
    restartRosary: "Restart",
    prevShort: "← Back",
    resetShort: "Restart",
    themeAuto: "Automatic (calendar)",
    themeWhite: "White and gold",
    themePurple: "Purple",
    themeGreen: "Green",
    themeRed: "Red",
    speak: "Listen",
    stopSpeak: "Stop",
    fontSmaller: "Smaller text",
    fontLarger: "Larger text",
    tutMainTitle: "How to use Catholic EASM",
    tutMainSubtitle: "Everything you need to know in a minute.",
    footerNote: "Holy Rosary & Catholic Confession Guide",
    fruitPrefix: "Fruit: ",
    stepOf: "{0} of {1}",
    mysteryOf5: "Mystery {0} of 5",
    singleMysteryBadge: "Short Rosary",
    introStage: "Opening",
    closingStage: "Closing prayers",
    decadeStage: "Hail Mary {0} of 10",
    decadeIntro: "Our Father",
    decadeClose: "Glory Be",
    // Confession
    stepsLabel: "Confession steps",
    stepPrepare: "Get ready",
    stepExam: "Examine",
    stepRite: "Confess",
    stepAfter: "After",
    prepTitle: "Jesus is waiting for you with open arms",
    prepIntro: "In Confession, Jesus forgives you through the priest and gives you back your peace. Don't be afraid: the priest can never reveal what you tell him (Catechism 1467).",
    fiveStepsLabel: "A good confession has 5 steps:",
    whoTitle: "Who is this examination for?",
    genderTitle: "Adapt the questions (optional)",
    genderHint: "This lets the questions speak to you as a man or a woman.",
    genderM: "Man",
    genderF: "Woman",
    genderN: "Prefer not to say",
    startExam: "Start examination →",
    changeProfile: "Change",
    examHow: "Answer \"Yes\" only if you committed that fault. Your answers are stored only on this device. If something is serious, try to remember how many times.",
    examProgress: "{0} of {1} answered · {2} to confess",
    examContinue: "Continue with {0} →",
    examContinueNone: "Continue →",
    yesLabel: "Yes",
    noLabel: "No",
    clearExam: "Clear answers",
    riteHint: "Follow these steps in the confessional. You can bring your phone on silent or memorize your list.",
    roleMe: "Me",
    rolePriest: "Priest",
    roleInfo: "Tip",
    noMarkedItems: "You did not mark anything in the examination. You can go back to step 2, or say in your own words what you remember.",
    forgottenSins: "If you forget something, say: \"And for all the sins I cannot remember.\"",
    chooseContrition: "Choose a prayer:",
    goAfter: "I've been to confession →",
    afterTitle: "God has forgiven you!",
    afterText: "Do your penance as soon as you can and thank God for His mercy. You can pray this psalm of sorrow and trust.",
    psalm51Title: "Psalm 51 (50)",
    finishConfessionNote: "Your examination answers are stored only on this device. When you finish your confession, you can delete them.",
    finishConfession: "Delete my answers",
    finishConfessionDone: "Done. Your answers were deleted from this device.",
    // Appearance and accessibility
    appearanceLabel: "Appearance",
    appearanceSystem: "Device",
    appearanceLight: "Light",
    appearanceDark: "Dark",
    motionLabel: "Animations",
    reduceMotion: "Reduce animations",
    close: "Close",
    // Home and footer
    menuBoothTitle: "In the confessional",
    menuBoothSub: "Private screen and help",
    privacyLink: "Privacy",
    legalLink: "Copyright",
    legalNav: "Legal information",
    copyrightLine: "© 2026 Ezequiel A. Soto Montañez · Code under the MIT License",
    seasonEyebrow: "Liturgical year",
    seasonColorLabel: "Liturgical color: {0}",
    seasonCatechism: "Catechism: {0}",
    seasonOthers: "The other seasons of the year",
    seasonTodayTag: "Now",
    // Examination
    sectionTapOpen: "Tap here to see the questions",
    sectionTapClose: "Tap here to hide them",
    // Confession notice
    disclaimerTitle: "This app does not replace Confession",
    disclaimerText: "It only helps you prepare. Sins are forgiven in the sacrament, by confessing in person to a priest, who gives you absolution (Catechism 1456 and 1484). The app sends nothing to anyone: you cannot go to confession by phone or over the internet.",
    // Last confession
    lastConfPick: "When was your last confession? Turn the wheels:",
    lastConfNumber: "Amount",
    lastConfUnit: "Unit of time",
    lastConfFirst: "This is my first time",
    lastConfUnknown: "I don't remember",
    lastConfUnset: "My last confession was … ago (choose the time below).",
    lastConfAgo: "My last confession was {0} ago.",
    lastConfFirstPhrase: "This is my first confession.",
    lastConfUnknownPhrase: "It has been a long time since my last confession, and I don't remember how long.",
    unitDay: ["one day", "days"],
    unitWeek: ["one week", "weeks"],
    unitMonth: ["one month", "months"],
    unitYear: ["one year", "years"],
    unitDayLabel: "days",
    unitWeekLabel: "weeks",
    unitMonthLabel: "months",
    unitYearLabel: "years",
    // In the confessional
    boothBannerTitle: "Confessional mode",
    boothBannerSub: "Your list on a private screen, cards for the priest, and answers to your questions.",
    backConfession: "Confession",
    boothTitle: "In the confessional",
    boothIntro: "Tools to use in person, with the priest. Nothing is sent or recorded: everything stays on this device.",
    boothTabList: "My list",
    boothTabCards: "Cards",
    boothTabFaq: "Questions",
    boothListHint: "Open your list on a dark, distraction-free screen with large text. Tap \"Hide\" if someone comes near.",
    boothOpenPrivate: "Open private screen",
    boothCardsHint: "Finding it hard to begin? Choose a card and show it to the priest. It appears in large text, in English and Spanish.",
    boothFaqHint: "Short answers to the most common questions, especially if it is your first time or it has been a long while.",
    boothCount: "You have {0} things noted to confess.",
    boothCountOne: "You have 1 thing noted to confess.",
    boothCountNone: "You have not marked anything in the examination yet.",
    boothGoExam: "Do the examination",
    privateTitle: "My sins",
    privateHide: "Hide",
    privateClose: "Exit",
    privateReveal: "Tap to show"
  }
};

const DAYS_DATA = {
  es: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
};

const MONTHS_DATA = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
};

// Dia de la semana -> Conjunto de Misterios tradicional (0=Dom, 1=Lun, 2=Mar, 3=Mie, 4=Jue, 5=Vie, 6=Sab)
const DAY_TO_MYSTERY_KEY = [
  "glorious",  // 0: Domingo
  "joyful",    // 1: Lunes
  "sorrowful", // 2: Martes
  "glorious",  // 3: Miércoles
  "luminous",  // 4: Jueves
  "sorrowful", // 5: Viernes
  "joyful"     // 6: Sábado
];

const MYSTERIES = {
  joyful: {
    name: { es: "Misterios Gozosos", en: "Joyful Mysteries" },
    items: [
      {
        title: { es: "1. La Encarnación del Hijo de Dios", en: "1. The Annunciation of the Lord" },
        ref: { es: "Lucas 1, 26-38", en: "Luke 1:26-38" },
        summary: {
          es: "El arcángel Gabriel anuncia a la Virgen María que ha sido elegida para ser la Madre del Salvador, y ella responde con plena humildad y obediencia a la voluntad divina.",
          en: "The Archangel Gabriel announces to the Virgin Mary that she has been chosen to become the Mother of the Savior, and she responds with complete humility and obedience to God's will."
        },
        fruit: { es: "La humildad", en: "Humility" }
      },
      {
        title: { es: "2. La Visitación de Nuestra Señora a su prima Santa Isabel", en: "2. The Visitation of Mary to Elizabeth" },
        ref: { es: "Lucas 1, 39-56", en: "Luke 1:39-56" },
        summary: {
          es: "María acude con prontitud a servir a su prima Isabel en las montañas de Judea, llevando consigo la presencia gozosa de Cristo y proclamando el cántico del Magníficat.",
          en: "Mary hastens to serve her cousin Elizabeth in the hill country of Judea, bringing the joyful presence of Christ and proclaiming the canticle of the Magnificat."
        },
        fruit: { es: "El amor al prójimo", en: "Love of neighbor" }
      },
      {
        title: { es: "3. El Nacimiento del Hijo de Dios en Belén", en: "3. The Nativity of Our Lord in Bethlehem" },
        ref: { es: "Lucas 2, 1-20", en: "Luke 2:1-20" },
        summary: {
          es: "En la pobreza y sencillez de un pesebre en Belén nace el Redentor del mundo, adorado por María, José y los humildes pastores avisados por los ángeles.",
          en: "In the poverty and simplicity of a manger in Bethlehem, the Redeemer of the world is born, adored by Mary, Joseph, and the humble shepherds called by the angels."
        },
        fruit: { es: "El desprendimiento espiritual", en: "Poverty of spirit" }
      },
      {
        title: { es: "4. La Presentación del Niño Jesús en el Templo", en: "4. The Presentation of Jesus in the Temple" },
        ref: { es: "Lucas 2, 22-40", en: "Luke 2:22-40" },
        summary: {
          es: "María y José presentan al Niño Jesús en el Templo de Jerusalén conforme a la Ley, donde el anciano Simeón lo reconoce como luz para iluminar a las naciones.",
          en: "Mary and Joseph present the Child Jesus in the Temple of Jerusalem according to the Law, where the elder Simeon recognizes Him as a light to enlighten the nations."
        },
        fruit: { es: "La pureza y obediencia", en: "Obedience and purity" }
      },
      {
        title: { es: "5. El Niño Jesús perdido y hallado en el Templo", en: "5. The Finding of the Child Jesus in the Temple" },
        ref: { es: "Lucas 2, 41-52", en: "Luke 2:41-52" },
        summary: {
          es: "Tras tres días de intensa búsqueda en Jerusalén, María y José hallan a Jesús en el Templo dialogando con los maestros y ocupado en las cosas de su Padre.",
          en: "After three days of anxious searching in Jerusalem, Mary and Joseph find Jesus in the Temple conversing with the teachers and attending to His Father's affairs."
        },
        fruit: { es: "La búsqueda constante de Dios", en: "Joy in finding Jesus" }
      }
    ]
  },
  sorrowful: {
    name: { es: "Misterios Dolorosos", en: "Sorrowful Mysteries" },
    items: [
      {
        title: { es: "1. La Oración de Jesús en el Huerto de Getsemaní", en: "1. The Agony in the Garden" },
        ref: { es: "Mateo 26, 36-46", en: "Matthew 26:36-46" },
        summary: {
          es: "En la noche previa a su Pasión, Jesús ora con profunda angustia en Getsemaní y acepta libremente el cáliz del Padre por la salvación de toda la humanidad.",
          en: "On the night before His Passion, Jesus prays in deep anguish in Gethsemane and freely accepts the Father's chalice for the salvation of all humanity."
        },
        fruit: { es: "El dolor de los pecados", en: "Sorrow for sin" }
      },
      {
        title: { es: "2. La Flagelación del Señor atado a la columna", en: "2. The Scourging at the Pillar" },
        ref: { es: "Juan 19, 1", en: "John 19:1" },
        summary: {
          es: "Jesús soporta en silencio los crueles azotes ordenados por Pilato, ofreciendo su cuerpo herido para reparar nuestras faltas contra la pureza y la dignidad.",
          en: "Jesus endures in silence the cruel scourging ordered by Pilate, offering His wounded body in reparation for our offenses against purity and human dignity."
        },
        fruit: { es: "La mortificación de los sentidos", en: "Purity and mortification" }
      },
      {
        title: { es: "3. La Coronación de espinas", en: "3. The Crowning with Thorns" },
        ref: { es: "Mateo 27, 27-31", en: "Matthew 27:27-31" },
        summary: {
          es: "Los soldados tejen una corona de espinas y se burlan de Cristo como Rey; Él responde con mansedumbre infinita frente a la soberbia humana.",
          en: "The soldiers weave a crown of thorns and mock Christ as King; He responds with infinite meekness in the face of human pride."
        },
        fruit: { es: "El reinado de Cristo en el corazón", en: "Moral courage" }
      },
      {
        title: { es: "4. Jesús con la Cruz a cuestas camino del Calvario", en: "4. The Carrying of the Cross" },
        ref: { es: "Lucas 23, 26-32", en: "Luke 23:26-32" },
        summary: {
          es: "Agotado por el sufrimiento, Jesús carga el madero de la Cruz hacia el Gólgota, encontrando a su Madre Santísima y recibiendo la ayuda de Simón de Cirene.",
          en: "Exhausted from suffering, Jesus carries the heavy Cross toward Golgotha, meeting His Blessed Mother and receiving the help of Simon of Cyrene."
        },
        fruit: { es: "La paciencia en las pruebas", en: "Patience in trials" }
      },
      {
        title: { es: "5. La Crucifixión y Muerte de Nuestro Señor", en: "5. The Crucifixion and Death of Our Lord" },
        ref: { es: "Juan 19, 25-37", en: "John 19:25-37" },
        summary: {
          es: "Clavado en la Cruz entre dos ladrones, Jesús perdona a quienes lo crucifican, nos entrega a María como Madre y encomienda su espíritu al Padre.",
          en: "Nailed to the Cross between two thieves, Jesus forgives those who crucify Him, gives us Mary as our Mother, and commends His spirit to the Father."
        },
        fruit: { es: "La perseverancia final", en: "Perseverance and forgiveness" }
      }
    ]
  },
  glorious: {
    name: { es: "Misterios Gloriosos", en: "Glorious Mysteries" },
    items: [
      {
        title: { es: "1. La Resurrección del Hijo de Dios", en: "1. The Resurrection of Our Lord" },
        ref: { es: "Mateo 28, 1-10", en: "Matthew 28:1-10" },
        summary: {
          es: "Al tercer día, Cristo vence definitivamente al pecado y a la muerte saliendo glorioso del sepulcro, fundamento de nuestra fe y esperanza cristiana.",
          en: "On the third day, Christ conquers sin and death forever, rising gloriously from the tomb as the foundation of our Christian faith and hope."
        },
        fruit: { es: "La fe viva", en: "Faith" }
      },
      {
        title: { es: "2. La Ascensión del Señor a los Cielos", en: "2. The Ascension of Our Lord" },
        ref: { es: "Hechos 1, 6-11", en: "Acts 1:6-11" },
        summary: {
          es: "Cuarenta días después de resucitar, Jesús bendice a sus apóstoles en el Monte de los Olivos y asciende al Cielo para prepararnos un lugar junto al Padre.",
          en: "Forty days after His Resurrection, Jesus blesses His apostles on the Mount of Olives and ascends into Heaven to prepare a place for us with the Father."
        },
        fruit: { es: "La esperanza y el deseo del Cielo", en: "Hope" }
      },
      {
        title: { es: "3. La Venida del Espíritu Santo sobre los Apóstoles", en: "3. The Descent of the Holy Spirit" },
        ref: { es: "Hechos 2, 1-4", en: "Acts 2:1-4" },
        summary: {
          es: "Reunidos en oración junto a la Virgen María en el Cenáculo, los apóstoles reciben el fuego del Espíritu Santo que los impulsa a anunciar el Evangelio.",
          en: "Gathered in prayer with the Virgin Mary in the Upper Room, the apostles receive the fire of the Holy Spirit empowering them to proclaim the Gospel."
        },
        fruit: { es: "La caridad y el celo apostólico", en: "Love of God and apostolic zeal" }
      },
      {
        title: { es: "4. La Asunción de la Santísima Virgen María al Cielo", en: "4. The Assumption of the Blessed Virgin Mary" },
        ref: { es: "Apocalipsis 12, 1", en: "Revelation 12:1" },
        summary: {
          es: "Cumplido el curso de su vida terrena, la Virgen María es elevada en cuerpo y alma a la gloria celestial por el poder de su Hijo.",
          en: "Having completed the course of her earthly life, the Virgin Mary is taken up body and soul into heavenly glory by the power of her Son."
        },
        fruit: { es: "La gracia de una buena muerte", en: "Grace of a happy death" }
      },
      {
        title: { es: "5. La Coronación de María Santísima como Reina y Señora", en: "5. The Coronation of Mary as Queen of Heaven and Earth" },
        ref: { es: "Apocalipsis 12, 1-5", en: "Revelation 12:1-5" },
        summary: {
          es: "En el Cielo, la Santísima Trinidad corona a María como Reina de todo lo creado e intercesora maternal de todos los fieles.",
          en: "In Heaven, the Most Holy Trinity crowns Mary as Queen of all creation and maternal intercessor for all the faithful."
        },
        fruit: { es: "La confianza en la intercesión de María", en: "Trust in Mary's intercession" }
      }
    ]
  },
  luminous: {
    name: { es: "Misterios Luminosos", en: "Luminous Mysteries" },
    items: [
      {
        title: { es: "1. El Bautismo de Jesús en el río Jordán", en: "1. The Baptism of Jesus in the Jordan" },
        ref: { es: "Mateo 3, 13-17", en: "Matthew 3:13-17" },
        summary: {
          es: "Al sumergirse Jesús en el Jordán, se abren los cielos, desciende el Espíritu Santo como paloma y la voz del Padre lo proclama su Hijo amado.",
          en: "As Jesus enters the waters of the Jordan, the heavens open, the Holy Spirit descends like a dove, and the Father's voice proclaims Him His beloved Son."
        },
        fruit: { es: "La fidelidad a las promesas bautismales", en: "Openness to the Holy Spirit" }
      },
      {
        title: { es: "2. La Autorrevelación de Jesús en las bodas de Caná", en: "2. The Wedding Feast at Cana" },
        ref: { es: "Juan 2, 1-11", en: "John 2:1-11" },
        summary: {
          es: "Por intercesión de María, Jesús realiza su primer signo transformando el agua en vino nuevo y manifestando su gloria ante sus discípulos.",
          en: "At Mary's intercession, Jesus performs His first sign by turning water into new wine and revealing His glory to His disciples."
        },
        fruit: { es: "La confianza en María que lleva a Jesús", en: "To Jesus through Mary" }
      },
      {
        title: { es: "3. El Anuncio del Reino de Dios invitando a la conversión", en: "3. The Proclamation of the Kingdom of God" },
        ref: { es: "Marcos 1, 14-15", en: "Mark 1:14-15" },
        summary: {
          es: "Jesús recorre Galilea anunciando la cercanía del Reino de Dios, llamando a la conversión del corazón y perdonando a quienes acuden con fe.",
          en: "Jesus travels throughout Galilee proclaiming the nearness of the Kingdom of God, calling hearts to conversion and forgiving those who approach in faith."
        },
        fruit: { es: "La conversión sincera del corazón", en: "Repentance and trust in God" }
      },
      {
        title: { es: "4. La Transfiguración del Señor en el monte Tabor", en: "4. The Transfiguration of Our Lord" },
        ref: { es: "Lucas 9, 28-36", en: "Luke 9:28-36" },
        summary: {
          es: "Ante Pedro, Santiago y Juan, el rostro de Cristo resplandece como el sol en el monte Tabor, fortaleciendo su fe antes de afrontar la Cruz.",
          en: "Before Peter, James, and John, the face of Christ shines like the sun on Mount Tabor, strengthening their faith before facing the Cross."
        },
        fruit: { es: "El deseo de santidad interior", en: "Desire for holiness" }
      },
      {
        title: { es: "5. La Institución de la Sagrada Eucaristía", en: "5. The Institution of the Eucharist" },
        ref: { es: "Lucas 22, 14-20", en: "Luke 22:14-20" },
        summary: {
          es: "En la Última Cena, Jesús entrega su Cuerpo y su Sangre bajo las especies del pan y del vino como memorial eterno de su amor redentor.",
          en: "At the Last Supper, Jesus offers His Body and Blood under the appearances of bread and wine as an eternal memorial of His redeeming love."
        },
        fruit: { es: "La adoración y amor a la Eucaristía", en: "Adoration of the Eucharist" }
      }
    ]
  }
};

// ORACIONES TRADICIONALES CATOLICAS (DOMINIO PUBLICO)
const PRAYERS = {
  signCross: {
    title: { es: "Señal de la Cruz", en: "Sign of the Cross" },
    text: {
      es: "Por la señal de la Santa Cruz, de nuestros enemigos líbranos Señor, Dios nuestro.\nEn el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.",
      en: "By the sign of the Holy Cross, deliver us from our enemies, O Lord our God.\nIn the name of the Father, and of the Son, and of the Holy Spirit. Amen."
    }
  },
  creed: {
    title: { es: "Símbolo de los Apóstoles (Credo)", en: "The Apostles' Creed" },
    text: {
      es: "Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, Nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre Todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.\n\nCreo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.",
      en: "I believe in God, the Father Almighty, Creator of heaven and earth, and in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father Almighty; from there He will come to judge the living and the dead.\n\nI believe in the Holy Spirit, the Holy Catholic Church, the communion of Saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen."
    }
  },
  ourFather: {
    title: { es: "Padrenuestro", en: "Our Father" },
    text: {
      es: "Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.\n\nDanos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.",
      en: "Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.\n\nGive us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."
    }
  },
  hailMary: {
    title: { es: "Avemaría", en: "Hail Mary" },
    text: {
      es: "Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita Tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.\n\nSanta María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.",
      en: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus.\n\nHoly Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."
    }
  },
  gloryFatima: {
    title: { es: "Gloria y Oración de Fátima", en: "Glory Be & Fatima Prayer" },
    text: {
      es: "Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre, por los siglos de los siglos. Amén.\n\nOh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu divina misericordia. Amén.",
      en: "Glory be to the Father, and to the Son, and to the Holy Spirit.\nAs it was in the beginning, is now, and ever shall be, world without end. Amen.\n\nO my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to Heaven, especially those most in need of Thy mercy. Amen."
    }
  },
  salve: {
    title: { es: "La Salve (Salve Regina)", en: "Hail, Holy Queen (Salve Regina)" },
    text: {
      es: "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A Ti llamamos los desterrados hijos de Eva; a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María!\n\nV. Ruega por nosotros, Santa Madre de Dios.\nR. Para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén.",
      en: "Hail, Holy Queen, Mother of Mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us; and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.\n\nV. Pray for us, O Holy Mother of God.\nR. That we may be made worthy of the promises of Christ. Amen."
    }
  },
  litany: {
    title: { es: "Letanías de la Santísima Virgen y Oración Final", en: "Litany of Loreto & Closing Prayer" },
    text: {
      es: "Señor, ten piedad. — Señor, ten piedad.\nCristo, ten piedad. — Cristo, ten piedad.\nSeñor, ten piedad. — Señor, ten piedad.\nSanta María, ruega por nosotros.\nSanta Madre de Dios, ruega por nosotros.\nSanta Virgen de las Vírgenes, ruega por nosotros.\nMadre de Cristo, ruega por nosotros.\nMadre de la Iglesia, ruega por nosotros.\nReina de los Ángeles, ruega por nosotros.\nReina de todos los Santos, ruega por nosotros.\nReina del Santísimo Rosario, ruega por nosotros.\nReina de la Paz, ruega por nosotros.\n\nCordero de Dios, que quitas el pecado del mundo, perdónanos, Señor.\nCordero de Dios, que quitas el pecado del mundo, escúchanos, Señor.\nCordero de Dios, que quitas el pecado del mundo, ten misericordia de nosotros.\n\nOración Final: Te rogamos nos concedas, Señor Dios nuestro, gozar de continua salud de alma y cuerpo, y por la gloriosa intercesión de la bienaventurada siempre Virgen María, vernos libres de las tristezas de la vida presente y disfrutar de las alegrías eternas. Por Cristo nuestro Señor. Amén.",
      en: "Lord, have mercy. — Lord, have mercy.\nChrist, have mercy. — Christ, have mercy.\nLord, have mercy. — Lord, have mercy.\nHoly Mary, pray for us.\nHoly Mother of God, pray for us.\nHoly Virgin of virgins, pray for us.\nMother of Christ, pray for us.\nMother of the Church, pray for us.\nQueen of Angels, pray for us.\nQueen of all Saints, pray for us.\nQueen of the Most Holy Rosary, pray for us.\nQueen of Peace, pray for us.\n\nLamb of God, who takes away the sins of the world, spare us, O Lord.\nLamb of God, who takes away the sins of the world, graciously hear us, O Lord.\nLamb of God, who takes away the sins of the world, have mercy on us.\n\nClosing Prayer: Grant, we beseech Thee, O Lord God, that we Thy servants may enjoy perpetual health of mind and body; and by the glorious intercession of the Blessed Mary, ever Virgin, be delivered from present sorrow and enjoy eternal gladness. Through Christ our Lord. Amen."
    }
  }
};

// =========================================================================
// CALENDARIO ROMANO DEL SANTO DEL DIA Y ORACION PROPIA (365 DIAS)
// =========================================================================
const SPECIFIC_SAINTS = {
  "1-1": {
    color: "white",
    name: { es: "Solemnidad de Santa María, Madre de Dios", en: "Solemnity of Mary, the Holy Mother of God" },
    bio: {
      es: "Octava de Navidad en la que la Iglesia venera la maternidad divina de la Virgen María y ora por la paz en el mundo entero.",
      en: "Octave Day of Christmas on which the Church honors the divine motherhood of the Virgin Mary and prays for peace throughout the world."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, que por la maternidad virginal de María entregaste al mundo el tesoro de la salvación, concédenos experimentar siempre su maternal intercesión en este nuevo día. Por Cristo nuestro Señor. Amén.",
      en: "Almighty and eternal God, who through the virginal motherhood of Mary bestowed upon the world the treasure of salvation, grant that we may ever experience her maternal intercession. Through Christ our Lord. Amen."
    }
  },
  "1-6": {
    color: "white",
    name: { es: "La Epifanía del Señor", en: "The Epiphany of the Lord" },
    bio: {
      es: "Manifestación de Jesucristo como Salvador de todas las naciones, adorado por los Magos guiados por la estrella.",
      en: "Manifestation of Jesus Christ as Savior of all nations, adored by the Magi guided by the star."
    },
    prayer: {
      es: "Señor Dios, que revelaste a tu Hijo unigénito a los pueblos mediante el resplandor de una estrella, guía nuestros pasos con la luz de la fe hasta contemplar tu gloria eterna. Por Cristo nuestro Señor. Amén.",
      en: "Lord God, who revealed Your only-begotten Son to the nations by the guiding light of a star, lead our steps by the light of faith until we behold Your eternal glory. Through Christ our Lord. Amen."
    }
  },
  "1-25": {
    color: "white",
    name: { es: "Conversión de San Pablo, Apóstol", en: "The Conversion of Saint Paul the Apostle" },
    bio: {
      es: "Celebración del encuentro transformador de Saulo de Tarso con Cristo resucitado camino a Damasco, convirtiéndose en el Apóstol de las gentes.",
      en: "Celebration of Saul of Tarsus's transformative encounter with the risen Christ on the road to Damascus, becoming the Apostle to the Gentiles."
    },
    prayer: {
      es: "Dios nuestro, que iluminaste al mundo entero con la predicación del apóstol San Pablo, concédenos caminar hacia Ti siguiendo el ejemplo de su conversión sincera. Por Cristo nuestro Señor. Amén.",
      en: "O God, who enlightened the whole world through the preaching of the Apostle Saint Paul, grant that we may walk toward You following the example of his sincere conversion. Through Christ our Lord. Amen."
    }
  },
  "1-28": {
    color: "white",
    name: { es: "Santo Tomás de Aquino, Presbítero y Doctor de la Iglesia", en: "Saint Thomas Aquinas, Priest and Doctor of the Church" },
    bio: {
      es: "Teólogo dominico del siglo XIII, patrono de las escuelas y universidades católicas, célebre por su armonía entre fe y razón.",
      en: "Thirteenth-century Dominican theologian, patron of Catholic schools and universities, renowned for harmonizing faith and reason."
    },
    prayer: {
      es: "Señor, que hiciste brillar a Santo Tomás de Aquino por su amor a la verdad y su sabiduría sagrada, concédenos comprender con claridad lo que enseñó e imitar su humildad de corazón. Por Cristo nuestro Señor. Amén.",
      en: "Lord, who made Saint Thomas Aquinas shine with love for truth and sacred wisdom, grant us clarity to understand what he taught and grace to imitate his humility of heart. Through Christ our Lord. Amen."
    }
  },
  "1-31": {
    color: "white",
    name: { es: "San Juan Bosco, Presbítero", en: "Saint John Bosco, Priest" },
    bio: {
      es: "Fundador de la Familia Salesiana en Turín, dedicado con alegría y paciencia a la educación cristiana de los jóvenes.",
      en: "Founder of the Salesian Family in Turin, dedicated with joy and patience to the Christian education of youth."
    },
    prayer: {
      es: "Dios nuestro, que suscitaste en San Juan Bosco un padre y maestro para la juventud, enciende en nosotros el mismo amor generoso para servir a los demás y guiarlos hacia Ti. Por Cristo nuestro Señor. Amén.",
      en: "O God, who raised up Saint John Bosco as a father and teacher of youth, kindle in us the same generous love to serve others and guide them toward You. Through Christ our Lord. Amen."
    }
  },
  "2-2": {
    color: "white",
    name: { es: "La Presentación del Señor", en: "The Presentation of the Lord" },
    bio: {
      es: "Fiesta en la que Jesús es presentado en el Templo de Jerusalén y proclamado Luz para alumbrar a las naciones.",
      en: "Feast commemorating Jesus's presentation in the Temple of Jerusalem as the Light to enlighten the nations."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, te pedimos humildemente que así como tu Hijo fue presentado hoy en el Templo, podamos nosotros presentarnos ante Ti con un corazón renovado y puro. Por Cristo nuestro Señor. Amén.",
      en: "Almighty and eternal God, we humbly ask that just as Your Son was presented this day in the Temple, we too may be presented before You with purified and renewed hearts. Through Christ our Lord. Amen."
    }
  },
  "2-11": {
    color: "white",
    name: { es: "Nuestra Señora de Lourdes", en: "Our Lady of Lourdes" },
    bio: {
      es: "Conmemoración de las apariciones de la Inmaculada Concepción a Santa Bernadette Soubirous en 1858, jornada de oración por los enfermos.",
      en: "Commemoration of the apparitions of the Immaculate Conception to Saint Bernadette Soubirous in 1858, a day of prayer for the sick."
    },
    prayer: {
      es: "Dios misericordioso, que por la intercesión de la Inmaculada Virgen María de Lourdes concedes consuelo y salud a tus hijos, fortalece nuestra fe y alivia a quienes sufren. Por Cristo nuestro Señor. Amén.",
      en: "Merciful God, who through the intercession of the Immaculate Virgin Mary of Lourdes grants comfort and healing to Your children, strengthen our faith and relieve those who suffer. Through Christ our Lord. Amen."
    }
  },
  "3-19": {
    color: "white",
    name: { es: "Solemnidad de San José, Esposo de la Santísima Virgen María", en: "Solemnity of Saint Joseph, Spouse of the Blessed Virgin Mary" },
    bio: {
      es: "Custodio fiel de la Sagrada Familia y Patrono de la Iglesia Universal, modelo de silencio laborioso, justicia y obediencia.",
      en: "Faithful guardian of the Holy Family and Patron of the Universal Church, model of diligent silence, justice, and obedience."
    },
    prayer: {
      es: "Dios todopoderoso, que confiaste los inicios de nuestra redención a la custodia fiel de San José, concédenos que, por su intercesión, tu Iglesia colabore siempre en la obra de la salvación. Por Cristo nuestro Señor. Amén.",
      en: "Almighty God, who entrusted the beginnings of our redemption to the faithful care of Saint Joseph, grant that through his intercession Your Church may ever cooperate in the work of salvation. Through Christ our Lord. Amen."
    }
  },
  "3-25": {
    color: "white",
    name: { es: "Solemnidad de la Anunciación del Señor", en: "Solemnity of the Annunciation of the Lord" },
    bio: {
      es: "Celebración del momento en que el Verbo eterno se encarnó en el seno de la Virgen María tras su sí generoso al plan de Dios.",
      en: "Celebration of the moment the Eternal Word became flesh in the womb of the Virgin Mary upon her generous yes to God's plan."
    },
    prayer: {
      es: "Señor Dios, que quisiste que tu Verbo se encarnara en el seno de la Virgen María al anuncio del ángel, concédenos reconocer con fe el misterio de Cristo, verdadero Dios y verdadero hombre. Amén.",
      en: "Lord God, who willed that Your Word take flesh in the womb of the Virgin Mary at the message of the angel, grant us grace to confess with living faith Christ, true God and true man. Amen."
    }
  },
  "4-29": {
    color: "white",
    name: { es: "Santa Catalina de Siena, Virgen y Doctora de la Iglesia", en: "Saint Catherine of Siena, Virgin and Doctor of the Church" },
    bio: {
      es: "Mística dominica del siglo XIV, consejera de papas y promotora incansable de la unidad y reforma espiritual de la Iglesia.",
      en: "Fourteenth-century Dominican mystic, counselor to popes, and tireless promoter of Church unity and spiritual renewal."
    },
    prayer: {
      es: "Dios nuestro, que inflamaste a Santa Catalina de Siena en el amor divino al contemplar la Pasión de tu Hijo, haz que tu Iglesia participe siempre de la fuerza redentora de Cristo. Amén.",
      en: "O God, who set Saint Catherine of Siena ablaze with divine love as she contemplated Your Son's Passion, grant that Your Church may ever share in Christ's redeeming strength. Amen."
    }
  },
  "5-13": {
    color: "white",
    name: { es: "Nuestra Señora de Fátima", en: "Our Lady of Fatima" },
    bio: {
      es: "Memoria de las apariciones de la Virgen María en Cova da Iria en 1917, llamando a la oración diaria del Santo Rosario y a la conversión.",
      en: "Memorial of the apparitions of the Virgin Mary at Cova da Iria in 1917, calling the world to daily Rosary prayer and conversion."
    },
    prayer: {
      es: "Dios de bondad, que nos diste a la Madre de tu Hijo como madre nuestra, concédenos acoger su llamado a la oración del Rosario y a la conversión para alcanzar la paz verdadera. Por Cristo nuestro Señor. Amén.",
      en: "God of goodness, who gave us the Mother of Your Son to be our Mother also, grant that we may heed her call to Rosary prayer and conversion so as to attain true peace. Through Christ our Lord. Amen."
    }
  },
  "5-31": {
    color: "white",
    name: { es: "La Visitación de la Santísima Virgen María", en: "The Visitation of the Blessed Virgin Mary" },
    bio: {
      es: "Fiesta del encuentro de María con su prima Isabel en Ain Karim, donde brotó el himno de alabanza del Magníficat.",
      en: "Feast of Mary's visit to her cousin Elizabeth in Ain Karim, where the hymn of praise of the Magnificat resounded."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, que inspiraste a la Virgen María llevar a tu Hijo en su seno a casa de Isabel, haznos dóciles al Espíritu Santo para engrandecer siempre tu Nombre. Amén.",
      en: "Almighty and eternal God, who inspired the Virgin Mary while carrying Your Son in her womb to visit Elizabeth, make us docile to the Holy Spirit so we may ever magnify Your Name. Amen."
    }
  },
  "6-13": {
    color: "white",
    name: { es: "San Antonio de Padua, Presbítero y Doctor de la Iglesia", en: "Saint Anthony of Padua, Priest and Doctor of the Church" },
    bio: {
      es: "Predicador franciscano de profunda sabiduría bíblica y caridad hacia los pobres, venerado en toda la Iglesia.",
      en: "Franciscan preacher of deep scriptural wisdom and charity toward the poor, venerated throughout the Church."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, que diste a tu pueblo en San Antonio de Padua un predicador insigne y un intercesor en las necesidades, concédenos seguir las enseñanzas del Evangelio y sentir siempre tu auxilio. Amén.",
      en: "Almighty and eternal God, who gave Your people in Saint Anthony of Padua an outstanding preacher and intercessor in times of need, grant that we may follow the Gospel and always feel Your help. Amen."
    }
  },
  "6-24": {
    color: "white",
    name: { es: "Solemnidad de la Natividad de San Juan Bautista", en: "Solemnity of the Nativity of Saint John the Baptist" },
    bio: {
      es: "Nacimiento del Precursor del Señor, enviado para preparar los caminos del Mesías y dar testimonio de la Luz.",
      en: "Birth of the Precursor of the Lord, sent to prepare the ways of the Messiah and bear witness to the Light."
    },
    prayer: {
      es: "Señor Dios, que suscitaste a San Juan Bautista para preparar a un pueblo bien dispuesto a recibir a Cristo, concede a tu Iglesia el don de la alegría espiritual y guíanos por el camino de la paz. Amén.",
      en: "Lord God, who raised up Saint John the Baptist to prepare a people fit for Christ the Lord, grant Your Church the gift of spiritual joy and guide us in the way of peace. Amen."
    }
  },
  "6-29": {
    color: "red",
    name: { es: "Solemnidad de San Pedro y San Pablo, Apóstoles", en: "Solemnity of Saints Peter and Paul, Apostles" },
    bio: {
      es: "Celebración conjunta de las dos columnas de la Iglesia en Roma: Pedro, roca de la fe, y Pablo, maestro de las naciones.",
      en: "Joint celebration of the two pillars of the Church in Rome: Peter, rock of faith, and Paul, teacher of the nations."
    },
    prayer: {
      es: "Dios nuestro, que nos llenas de santo gozo en la solemnidad de los apóstoles San Pedro y San Pablo, concede a tu Iglesia permanecer fiel a la enseñanza de aquellos de quienes recibió los inicios de la fe. Amén.",
      en: "O God, who fill us with holy joy on the solemnity of the Apostles Saints Peter and Paul, grant that Your Church may remain ever faithful to the teaching of those through whom she first received the faith. Amen."
    }
  },
  "7-16": {
    color: "white",
    name: { es: "Nuestra Señora del Carmen", en: "Our Lady of Mount Carmel" },
    bio: {
      es: "Memoria de la protección maternal de la Virgen María sobre la familia carmelita y sobre todos los que llevan con devoción su Escapulario.",
      en: "Memorial of the maternal protection of the Virgin Mary over the Carmelite family and all who wear her Scapular with devotion."
    },
    prayer: {
      es: "Señor, que la poderosa intercesión de la Santísima Virgen María del Monte Carmelo nos acompañe en nuestro caminar diario y nos conduzca con seguridad hasta el monte santo que es Cristo. Amén.",
      en: "Lord, may the powerful intercession of the Blessed Virgin Mary of Mount Carmel accompany us on our daily journey and bring us safely to the holy mountain who is Christ. Amen."
    }
  },
  "7-25": {
    color: "red",
    name: { es: "Santiago Apóstol, Patrono de España y América", en: "Saint James the Apostle" },
    bio: {
      es: "Hijo de Zebedeo y hermano de San Juan, testigo de la Transfiguración y primer apóstol en dar testimonio de Cristo con el martirio.",
      en: "Son of Zebedee and brother of Saint John, witness of the Transfiguration and first of the apostles to bear witness to Christ through martyrdom."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, que consagraste las primicias de la predicación apostólica con la sangre de Santiago, fortalece a tu Iglesia con su testimonio y protégela siempre con su intercesión. Amén.",
      en: "Almighty and eternal God, who consecrated the firstfruits of apostolic preaching with the blood of Saint James, strengthen Your Church by his witness and protect her ever by his intercession. Amen."
    }
  },
  "8-15": {
    color: "white",
    name: { es: "Solemnidad de la Asunción de la Santísima Virgen María", en: "Solemnity of the Assumption of the Blessed Virgin Mary" },
    bio: {
      es: "Dogma de fe que celebra la elevación de la Virgen María en cuerpo y alma a la gloria del Cielo al concluir su vida terrena.",
      en: "Dogma of faith celebrating the taking up of the Virgin Mary body and soul into heavenly glory at the completion of her earthly life."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, que elevaste en cuerpo y alma a la gloria celestial a la Inmaculada Virgen María, concédenos vivir atentos a las cosas del cielo para compartir su misma gloria. Amén.",
      en: "Almighty and eternal God, who assumed the Immaculate Virgin Mary body and soul into heavenly glory, grant that, always attentive to the things that are above, we may merit to be sharers of her glory. Amen."
    }
  },
  "8-28": {
    color: "white",
    name: { es: "San Agustín de Hipona, Obispo y Doctor de la Iglesia", en: "Saint Augustine of Hippo, Bishop and Doctor of the Church" },
    bio: {
      es: "Obispo del norte de África y gran Padre de la Iglesia, ejemplo de búsqueda apasionada de la Verdad y conversión por la gracia de Dios.",
      en: "Bishop of North Africa and great Father of the Church, an enduring model of passionate search for Truth and conversion by God's grace."
    },
    prayer: {
      es: "Renueva en tu Iglesia, Señor, el espíritu que infundiste en el obispo San Agustín, para que, sedientos de Ti, fuente de sabiduría eterna, te busquemos como único bien verdadero. Por Cristo nuestro Señor. Amén.",
      en: "Renew in Your Church, O Lord, the spirit with which You endowed Bishop Saint Augustine, that, filled with the same spirit, we may thirst for You, the sole fount of true wisdom. Through Christ our Lord. Amen."
    }
  },
  "9-29": {
    color: "white",
    name: { es: "Santos Arcángeles Miguel, Gabriel y Rafael", en: "Saints Michael, Gabriel, and Raphael, Archangels" },
    bio: {
      es: "Fiesta de los tres grandes mensajeros y defensores celestiales mencionados en la Sagrada Escritura al servicio del plan salvífico de Dios.",
      en: "Feast of the three great heavenly messengers and defenders named in Sacred Scripture serving God's saving plan."
    },
    prayer: {
      es: "Dios nuestro, que con admirable sabiduría distribuyes los ministerios de los ángeles y de los hombres, concédenos que nuestra vida en la tierra sea protegida por quienes te sirven en el cielo. Amén.",
      en: "O God, who dispose in marvelous order ministries both angelic and human, graciously grant that our life on earth may be defended by those who watch over us as they minister perpetually to You in heaven. Amen."
    }
  },
  "10-4": {
    color: "white",
    name: { es: "San Francisco de Asís", en: "Saint Francis of Assisi" },
    bio: {
      es: "Fundador de la Orden Franciscana, testigo radical de la pobreza evangélica, la fraternidad universal y la alabanza a Dios por toda la creación.",
      en: "Founder of the Franciscan Order, radical witness of Gospel poverty, universal fraternity, and praise of God through all creation."
    },
    prayer: {
      es: "Dios nuestro, que concediste a San Francisco de Asís asemejarse a Cristo por la humildad y la pobreza, concédenos caminar tras sus huellas y seguir a tu Hijo con alegría y caridad. Amén.",
      en: "O God, by whose gift Saint Francis was conformed to Christ in poverty and humility, grant that, by walking in Francis's footsteps, we may follow Your Son with joyful charity. Amen."
    }
  },
  "10-7": {
    color: "white",
    name: { es: "Nuestra Señora del Rosario", en: "Our Lady of the Rosary" },
    bio: {
      es: "Memoria instituida para agradecer la protección maternal de María obtenida mediante la oración perseverante del Santo Rosario.",
      en: "Memorial instituted in thanksgiving for Mary's maternal protection obtained through persevering prayer of the Holy Rosary."
    },
    prayer: {
      es: "Derrama, Señor, tu gracia sobre nuestras almas, para que quienes hemos conocido por el anuncio del ángel la encarnación de tu Hijo, lleguemos por su Pasión y Cruz a la gloria de la resurrección. Amén.",
      en: "Pour forth, we beseech Thee, O Lord, Thy grace into our hearts, that we to whom the Incarnation of Christ Thy Son was made known by the message of an angel may by His Passion and Cross be brought to the glory of His Resurrection. Amen."
    }
  },
  "10-15": {
    color: "white",
    name: { es: "Santa Teresa de Jesús (de Ávila), Virgen y Doctora de la Iglesia", en: "Saint Teresa of Jesus (of Avila), Virgin and Doctor of the Church" },
    bio: {
      es: "Reformadora del Carmelo y maestra universal de oración contemplativa, primera mujer proclamada Doctora de la Iglesia.",
      en: "Reformer of Carmel and universal teacher of contemplative prayer, first woman proclaimed a Doctor of the Church."
    },
    prayer: {
      es: "Dios nuestro, que por tu Espíritu suscitaste a Santa Teresa de Jesús para mostrar a la Iglesia un camino de perfección, aliméntanos siempre con su doctrina y enciende en nosotros el deseo de la verdadera santidad. Amén.",
      en: "O God, who through Your Spirit raised up Saint Teresa of Jesus to show Your Church the way to seek perfection, grant that we may always be nourished by the food of her heavenly teaching and fired with longing for true holiness. Amen."
    }
  },
  "11-1": {
    color: "white",
    name: { es: "Solemnidad de Todos los Santos", en: "Solemnity of All Saints" },
    bio: {
      es: "Celebración triunfal de todos los hombres y mujeres de cada nación y época que ya contemplan el rostro de Dios en el Cielo.",
      en: "Triumphant celebration of all men and women from every nation and age who now behold the face of God in Heaven."
    },
    prayer: {
      es: "Dios todopoderoso y eterno, que nos concedes venerar en una sola solemnidad los méritos de todos tus santos, concédenos por tan numerosos intercesores la abundancia de tu misericordia. Amén.",
      en: "Almighty ever-living God, by whose gift we venerate in one celebration the merits of all the Saints, bestow on us, we pray, through the prayers of so many intercessors, an abundance of the reconciliation with You for which we earnestly long. Amen."
    }
  },
  "11-2": {
    color: "purple",
    name: { es: "Conmemoración de Todos los Fieles Difuntos", en: "The Commemoration of All the Faithful Departed" },
    bio: {
      es: "Día en que la Iglesia eleva sus oraciones y sufragios por las almas del Purgatorio confiando en la resurrección prometida por Cristo.",
      en: "Day on which the Church offers prayers and suffrages for the souls in Purgatory, trusting in the resurrection promised by Christ."
    },
    prayer: {
      es: "Escucha benignamente, Señor, nuestras súplicas, para que al aumentar nuestra fe en tu Hijo resucitado, se afiance también nuestra esperanza en la resurrección de todos nuestros hermanos difuntos. Amén.",
      en: "Listen kindly to our prayers, O Lord, and, as our faith in Your Son, raised from the dead, is deepened, so may our hope of resurrection for Your departed servants also find new strength. Amen."
    }
  },
  "12-3": {
    color: "white",
    name: { es: "San Francisco Javier, Presbítero", en: "Saint Francis Xavier, Priest" },
    bio: {
      es: "Misionero jesuita que llevó el Evangelio hasta la India y Japón, Patrono de las misiones católicas.",
      en: "Jesuit missionary who brought the Gospel to India and Japan, Patron of Catholic missions."
    },
    prayer: {
      es: "Dios nuestro, que mediante la predicación de San Francisco Javier atrajiste hacia Ti a numerosos pueblos, concede a todos los fieles el mismo ardor por anunciar tu Evangelio. Por Cristo nuestro Señor. Amén.",
      en: "O God, who through the preaching of Saint Francis Xavier won many peoples to Yourself, grant that the hearts of the faithful may burn with the same zeal for the faith. Through Christ our Lord. Amen."
    }
  },
  "12-6": {
    color: "white",
    name: { es: "San Nicolás de Bari, Obispo", en: "Saint Nicholas of Myra, Bishop" },
    bio: {
      es: "Obispo de Mira en el siglo IV, célebre por su generosidad silenciosa hacia los pobres, los niños y las familias necesitadas.",
      en: "Fourth-century Bishop of Myra, renowned for his quiet generosity toward the poor, children, and families in need."
    },
    prayer: {
      es: "Te pedimos, Señor, suplicantes, que por la intercesión del obispo San Nicolás nos libres de todo peligro y nos concedas un corazón generoso para socorrer a nuestros hermanos. Por Cristo nuestro Señor. Amén.",
      en: "We humbly implore Your mercy, Lord: protect us in all dangers through the prayers of the Bishop Saint Nicholas, and grant us generous hearts to aid our brothers and sisters. Through Christ our Lord. Amen."
    }
  },
  "12-7": {
    color: "white",
    name: { es: "San Ambrosio de Milán, Obispo y Doctor de la Iglesia", en: "Saint Ambrose of Milan, Bishop and Doctor of the Church" },
    bio: {
      es: "Obispo de Milán, defensor de la fe nicena y maestro cuya predicación condujo a San Agustín al bautismo.",
      en: "Bishop of Milan, defender of the Nicene faith, and teacher whose preaching led Saint Augustine to baptism."
    },
    prayer: {
      es: "Dios nuestro, que hiciste del obispo San Ambrosio un doctor de la fe católica y un modelo de fortaleza apostólica, suscita en tu Iglesia pastores según tu corazón que la guíen con sabiduría. Amén.",
      en: "O God, who made the Bishop Saint Ambrose a teacher of the Catholic faith and a model of apostolic courage, raise up in Your Church men after Your own heart to govern her with courage and wisdom. Amen."
    }
  },
  "12-8": {
    color: "white",
    name: { es: "Solemnidad de la Inmaculada Concepción de la Santísima Virgen María", en: "Solemnity of the Immaculate Conception of the Blessed Virgin Mary" },
    bio: {
      es: "Dogma de fe que celebra que la Virgen María fue preservada inmune de toda mancha de pecado original desde el primer instante de su concepción.",
      en: "Dogma of faith celebrating that the Virgin Mary was preserved free from all stain of original sin from the first instant of her conception."
    },
    prayer: {
      es: "Oh Dios, que por la Inmaculada Concepción de la Virgen preparaste una digna morada para tu Hijo, concédenos que, por su intercesión, lleguemos limpios de corazón hasta Ti. Por Cristo nuestro Señor. Amén.",
      en: "O God, who by the Immaculate Conception of the Blessed Virgin prepared a worthy dwelling for Your Son, grant, we pray, that as You preserved her from every stain by virtue of the Death of Your Son, so through her intercession we too may be cleansed and admitted to Your presence. Amen."
    }
  },
  "12-9": {
    color: "white",
    name: { es: "San Juan Diego Cuauhtlatoatzin", en: "Saint Juan Diego Cuauhtlatoatzin" },
    bio: {
      es: "Laico indígena mexicano a quien la Virgen de Guadalupe confió su mensaje de ternura y esperanza en el cerro del Tepeyac en diciembre de 1531.",
      en: "Indigenous Mexican layman to whom Our Lady of Guadalupe entrusted her message of tenderness and hope on Tepeyac Hill in December 1531."
    },
    prayer: {
      es: "Dios nuestro, que por medio de San Juan Diego manifestaste el amor maternal de la Virgen María hacia los humildes y sencillos, concédenos caminar siempre con fe confiada y caridad fraterna. Por Cristo nuestro Señor. Amén.",
      en: "O God, who by means of Saint Juan Diego showed the maternal love of the Virgin Mary for the humble and lowly, grant that we may always walk in trusting faith and fraternal charity. Through Christ our Lord. Amen."
    }
  },
  "12-10": {
    color: "white",
    name: { es: "Nuestra Señora de Loreto", en: "Our Lady of Loreto" },
    bio: {
      es: "Memoria dedicada a la Santa Casa de Nazaret, lugar donde el Verbo se hizo carne y creció junto a María y José.",
      en: "Memorial honoring the Holy House of Nazareth, where the Word became flesh and grew in wisdom alongside Mary and Joseph."
    },
    prayer: {
      es: "Señor Dios, que santificaste el hogar de Nazaret con la presencia de tu Hijo, haz que nuestras familias sean verdaderas escuelas de oración, amor y fidelidad cristiana. Por Cristo nuestro Señor. Amén.",
      en: "Lord God, who sanctified the home of Nazareth with the presence of Your Son, make our families true schools of prayer, love, and Christian fidelity. Through Christ our Lord. Amen."
    }
  },
  "12-11": {
    color: "white",
    name: { es: "San Dámaso I, Papa", en: "Saint Damasus I, Pope" },
    bio: {
      es: "Sumo Pontífice del siglo IV que promovió el culto a los mártires de Roma y encargó a San Jerónimo la traducción latina de la Biblia (Vulgata).",
      en: "Fourth-century Supreme Pontiff who promoted devotion to the Roman martyrs and commissioned Saint Jerome to translate the Bible into Latin (the Vulgate)."
    },
    prayer: {
      es: "Concédenos, Señor, que a ejemplo del papa San Dámaso veneremos con fidelidad la memoria de tus mártires y amemos con devoción tu Palabra sagrada. Por Cristo nuestro Señor. Amén.",
      en: "Grant us, O Lord, following the example of Pope Saint Damasus, to honor faithfully the memory of Your martyrs and cherish Your sacred Word with devotion. Through Christ our Lord. Amen."
    }
  },
  "12-12": {
    color: "white",
    name: { es: "Fiesta de Nuestra Señora de Guadalupe, Emperatriz de América", en: "Feast of Our Lady of Guadalupe, Patroness of the Americas" },
    bio: {
      es: "Celebración de las apariciones de Santa María de Guadalupe en el Tepeyac en 1531, Madre y Evangelizadora de todos los pueblos de América.",
      en: "Celebration of the apparitions of Holy Mary of Guadalupe at Tepeyac in 1531, Mother and Evangelizer of all the peoples of the Americas."
    },
    prayer: {
      es: "Dios de misericordia, que pusiste a nuestros pueblos bajo la especial protección de Santa María de Guadalupe, concédenos que por su intercesión crezca en nosotros la fe, la justicia y la paz. Por Cristo nuestro Señor. Amén.",
      en: "God of mercy, who placed our peoples under the special protection of Holy Mary of Guadalupe, grant through her intercession that faith, justice, and peace may flourish among us. Through Christ our Lord. Amen."
    }
  },
  "12-13": {
    color: "red",
    name: { es: "Santa Lucía, Virgen y Mártir", en: "Saint Lucy, Virgin and Martyr" },
    bio: {
      es: "Mártir de Siracusa en el siglo IV, cuyo nombre evoca la luz de Cristo que resplandece sobre las tinieblas.",
      en: "Fourth-century martyr of Syracuse, whose name evokes the light of Christ shining over darkness."
    },
    prayer: {
      es: "Que la intercesión gloriosa de Santa Lucía, virgen y mártir, reavive en nosotros, Señor, la luz de la fe para que caminemos siempre como hijos de la luz. Por Cristo nuestro Señor. Amén.",
      en: "May the glorious intercession of Saint Lucy, Virgin and Martyr, rekindle within us, O Lord, the light of faith so that we may ever walk as children of light. Through Christ our Lord. Amen."
    }
  },
  "12-14": {
    color: "white",
    name: { es: "San Juan de la Cruz, Presbítero y Doctor de la Iglesia", en: "Saint John of the Cross, Priest and Doctor of the Church" },
    bio: {
      es: "Místico carmelita español y Doctor de la Iglesia, maestro de la unión del alma con Dios a través de la noche oscura de la fe.",
      en: "Spanish Carmelite mystic and Doctor of the Church, master of the soul's union with God through the dark night of faith."
    },
    prayer: {
      es: "Dios nuestro, que diste a San Juan de la Cruz una perfecta abnegación de sí mismo y un amor encendido a la Cruz, concédenos imitarlo siempre para contemplar eternamente tu gloria. Amén.",
      en: "O God, who endowed Saint John of the Cross with a spirit of self-denial and an ardent love of the Cross, grant that, imitating him closely at all times, we may come to contemplate eternally Your glory. Amen."
    }
  },
  "12-25": {
    color: "white",
    name: { es: "Solemnidad de la Natividad de Nuestro Señor Jesucristo", en: "Solemnity of the Nativity of the Lord (Christmas)" },
    bio: {
      es: "Celebración del nacimiento temporal del Hijo eterno de Dios en Belén para nuestra salvación.",
      en: "Celebration of the birth in time of the eternal Son of God in Bethlehem for our salvation."
    },
    prayer: {
      es: "Dios nuestro, que de modo admirable creaste la dignidad humana y más admirablemente la restauraste, haznos compartir la divinidad de aquel que se dignó asumir nuestra humanidad. Amén.",
      en: "O God, who wonderfully created the dignity of human nature and still more wonderfully restored it, grant, we pray, that we may share in the divinity of Christ, who humbled Himself to share in our humanity. Amen."
    }
  },
  "12-26": {
    color: "red",
    name: { es: "San Esteban, Protomártir", en: "Saint Stephen, the First Martyr" },
    bio: {
      es: "Uno de los siete primeros diáconos de Jerusalén y primer mártir cristiano, que murió perdonando a quienes lo apedreaban.",
      en: "One of the first seven deacons of Jerusalem and the first Christian martyr, who died forgiving those who stoned him."
    },
    prayer: {
      es: "Concédenos, Señor, imitar lo que celebramos en San Esteban, aprendiendo a amar y perdonar incluso a quienes nos ofenden, a ejemplo de tu Hijo Jesucristo. Amén.",
      en: "Grant, Lord, we pray, that we may imitate what we worship, and so learn to love even our enemies, for we celebrate the heavenly birthday of a man who knew how to pray even for his persecutors. Amen."
    }
  },
  "12-27": {
    color: "white",
    name: { es: "San Juan, Apóstol y Evangelista", en: "Saint John, Apostle and Evangelist" },
    bio: {
      es: "El discípulo amado que reclinó su cabeza en el pecho del Señor en la Última Cena y permaneció junto a María al pie de la Cruz.",
      en: "The beloved disciple who rested his head on the Lord's breast at the Last Supper and stood with Mary at the foot of the Cross."
    },
    prayer: {
      es: "Dios nuestro, que por medio del apóstol San Juan nos revelaste los misterios profundos de tu Verbo, ilumina nuestra inteligencia para comprender y amar lo que él escribió. Amén.",
      en: "O God, who through the blessed Apostle John have unlocked for us the secrets of Your Word, grant, we pray, that we may grasp with proper understanding what he has so marvelously brought to our ears. Amen."
    }
  },
  "12-28": {
    color: "red",
    name: { es: "Santos Inocentes, Mártires", en: "The Holy Innocents, Martyrs" },
    bio: {
      es: "Conmemoración de los niños de Belén sacrificados por orden de Herodes, que dieron testimonio de Cristo antes de poder hablar.",
      en: "Commemoration of the children of Bethlehem slain by order of Herod, who bore witness to Christ before they could speak."
    },
    prayer: {
      es: "Dios nuestro, a quien los Santos Inocentes proclamaron en este día no hablando sino muriendo, fortalece en nosotros la fe que confesamos con nuestros labios mediante la coherencia de nuestra vida. Amén.",
      en: "O God, whom the Holy Innocents confessed and proclaimed on this day not by speaking but by dying, grant, we pray, that the faith in You which we confess with our lips may also speak through our manner of life. Amen."
    }
  }
};

// =========================================================================
// CALENDARIO LITURGICO MOVIL (Calendario Romano General)
// La Pascua se calcula cada año; de ella dependen Ceniza, Semana Santa,
// Pentecostés y demás fiestas móviles. El Adviento empieza el 4.º domingo
// antes de Navidad y la Navidad termina con el Bautismo del Señor.
// =========================================================================

// Grado de cada fecha fija: decide si su color sustituye al del tiempo litúrgico.
const SAINT_RANKS = {
  "1-1": "solemnity", "1-6": "solemnity", "3-19": "solemnity", "3-25": "solemnity",
  "6-24": "solemnity", "6-29": "solemnity", "8-15": "solemnity", "11-1": "solemnity",
  "11-2": "solemnity", "12-8": "solemnity", "12-25": "solemnity",
  "1-25": "feast", "2-2": "lordFeast", "5-31": "feast", "7-25": "feast", "9-29": "feast",
  "12-12": "feast", "12-26": "feast", "12-27": "feast", "12-28": "feast",
  "1-28": "memorial", "1-31": "memorial", "4-29": "memorial", "6-13": "memorial",
  "8-28": "memorial", "10-4": "memorial", "10-7": "memorial", "10-15": "memorial",
  "12-3": "memorial", "12-7": "memorial", "12-13": "memorial", "12-14": "memorial",
  "2-11": "optional", "5-13": "optional", "7-16": "optional", "12-6": "optional",
  "12-9": "optional", "12-10": "optional", "12-11": "optional"
};

const ORDINALS = {
  es: ["", "1.er", "2.º", "3.er", "4.º", "5.º", "6.º", "7.º"],
  en: ["", "First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh"]
};

// Numero de dia independiente de la hora y del horario de verano
function dayNumber(y, m, d) {
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}

// Domingo de Pascua (algoritmo gregoriano anónimo / Meeus)
function easterDayNumber(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const mm = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * mm + 114) / 31);
  const day = ((h + l - 7 * mm + 114) % 31) + 1;
  return dayNumber(y, month, day);
}

function weekdayOf(dn) {
  return (((dn + 4) % 7) + 7) % 7; // 1970-01-01 fue jueves
}

// Primer domingo de Adviento: 4.º domingo antes del 25 de diciembre
function adventStartDayNumber(y) {
  const christmas = dayNumber(y, 12, 25);
  const w = weekdayOf(christmas);
  return christmas - (w === 0 ? 7 : w) - 21;
}

// Bautismo del Señor: domingo después del 6 de enero
function baptismDayNumber(y) {
  const epiphany = dayNumber(y, 1, 6);
  return epiphany + (7 - weekdayOf(epiphany));
}

// Sagrada Familia: domingo dentro de la octava de Navidad, o 30 de diciembre si no lo hay
function holyFamilyDayNumber(y) {
  for (let d = 26; d <= 31; d++) {
    if (weekdayOf(dayNumber(y, 12, d)) === 0) return dayNumber(y, 12, d);
  }
  return dayNumber(y, 12, 30);
}

function celebration(color, es, en, bioEs, bioEn, prayerEs, prayerEn) {
  return { color, name: { es, en }, bio: { es: bioEs, en: bioEn }, prayer: { es: prayerEs, en: prayerEn } };
}

function getMovableCelebration(dn, y) {
  const easter = easterDayNumber(y);
  const advent = adventStartDayNumber(y);
  const map = {};
  map[easter - 46] = celebration("purple",
    "Miércoles de Ceniza", "Ash Wednesday",
    "Comienzo de la Cuaresma: cuarenta días de oración, ayuno y limosna para prepararnos a la Pascua. Día de ayuno y abstinencia.",
    "The beginning of Lent: forty days of prayer, fasting and almsgiving to prepare for Easter. A day of fasting and abstinence.",
    "Señor, al recibir la ceniza reconocemos que somos polvo y que necesitamos tu misericordia. Danos un corazón convertido para vivir esta Cuaresma con fe y caridad. Por Cristo nuestro Señor. Amén.",
    "Lord, as we receive the ashes we acknowledge that we are dust and in need of Your mercy. Give us a converted heart to live this Lent in faith and charity. Through Christ our Lord. Amen.");
  map[easter - 7] = celebration("red",
    "Domingo de Ramos en la Pasión del Señor", "Palm Sunday of the Passion of the Lord",
    "Jesús entra en Jerusalén aclamado con ramos; comienza la Semana Santa y la Iglesia proclama el relato de la Pasión.",
    "Jesus enters Jerusalem acclaimed with palms; Holy Week begins and the Church proclaims the account of the Passion.",
    "Señor Jesús, que entraste en Jerusalén para entregar tu vida por nosotros, concédenos acompañarte con fe en esta Semana Santa y resucitar contigo a una vida nueva. Amén.",
    "Lord Jesus, who entered Jerusalem to give Your life for us, grant that we may accompany You in faith this Holy Week and rise with You to new life. Amen.");
  map[easter - 3] = celebration("white",
    "Jueves Santo · Cena del Señor", "Holy Thursday · The Lord's Supper",
    "Con la Misa vespertina de la Cena del Señor comienza el Triduo Pascual: institución de la Eucaristía y del sacerdocio, y el mandamiento del amor.",
    "The evening Mass of the Lord's Supper opens the Easter Triduum: the institution of the Eucharist and the priesthood, and the commandment of love.",
    "Señor Jesús, que en la última Cena nos dejaste tu Cuerpo y tu Sangre y lavaste los pies de tus discípulos, enséñanos a amar y servir como Tú. Amén.",
    "Lord Jesus, who at the Last Supper gave us Your Body and Blood and washed the feet of Your disciples, teach us to love and serve as You did. Amen.");
  map[easter - 2] = celebration("red",
    "Viernes Santo de la Pasión del Señor", "Good Friday of the Lord's Passion",
    "La Iglesia contempla a Cristo crucificado y adora la Cruz. Día de ayuno y abstinencia.",
    "The Church contemplates Christ crucified and venerates the Cross. A day of fasting and abstinence.",
    "Te adoramos, oh Cristo, y te bendecimos, porque por tu santa Cruz redimiste al mundo. Amén.",
    "We adore You, O Christ, and we bless You, because by Your holy Cross You have redeemed the world. Amen.");
  map[easter - 1] = celebration("purple",
    "Sábado Santo", "Holy Saturday",
    "La Iglesia permanece junto al sepulcro del Señor en silencio y oración, esperando la Vigilia Pascual.",
    "The Church waits at the Lord's tomb in silence and prayer, awaiting the Easter Vigil.",
    "Santa María, Madre dolorosa, que esperaste con fe la resurrección de tu Hijo, acompáñanos en el silencio de este día y prepara nuestro corazón para la alegría de la Pascua. Amén.",
    "Holy Mary, sorrowful Mother, who awaited in faith the resurrection of your Son, stay with us in the silence of this day and prepare our hearts for the joy of Easter. Amen.");
  map[easter] = celebration("white",
    "Domingo de Pascua de la Resurrección del Señor", "Easter Sunday of the Resurrection of the Lord",
    "¡Cristo ha resucitado! La mayor solemnidad del año litúrgico, que se prolonga durante cincuenta días hasta Pentecostés.",
    "Christ is risen! The greatest solemnity of the liturgical year, extended for fifty days until Pentecost.",
    "Señor resucitado, que venciste la muerte y nos abriste las puertas de la vida eterna, llena nuestro corazón de la alegría de tu Pascua. Aleluya. Amén.",
    "Risen Lord, who conquered death and opened for us the gates of eternal life, fill our hearts with the joy of Your Easter. Alleluia. Amen.");
  map[easter + 49] = celebration("red",
    "Solemnidad de Pentecostés", "Solemnity of Pentecost",
    "El Espíritu Santo desciende sobre los Apóstoles reunidos con María; nace la misión de la Iglesia. Concluye el Tiempo Pascual.",
    "The Holy Spirit descends upon the Apostles gathered with Mary; the mission of the Church begins. Easter Time concludes.",
    "Ven, Espíritu Santo, llena los corazones de tus fieles y enciende en ellos el fuego de tu amor. Amén.",
    "Come, Holy Spirit, fill the hearts of Your faithful and kindle in them the fire of Your love. Amen.");
  map[easter + 56] = celebration("white",
    "Solemnidad de la Santísima Trinidad", "Solemnity of the Most Holy Trinity",
    "La Iglesia adora el misterio de un solo Dios en tres Personas: Padre, Hijo y Espíritu Santo.",
    "The Church adores the mystery of one God in three Persons: Father, Son and Holy Spirit.",
    "Gloria al Padre, y al Hijo, y al Espíritu Santo, como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.",
    "Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.");
  map[advent - 7] = celebration("white",
    "Solemnidad de Jesucristo, Rey del Universo", "Solemnity of Our Lord Jesus Christ, King of the Universe",
    "Último domingo del año litúrgico: la Iglesia proclama a Cristo como Rey de amor, de verdad y de paz.",
    "Last Sunday of the liturgical year: the Church proclaims Christ as King of love, truth and peace.",
    "Señor Jesucristo, Rey del Universo, reina en nuestros corazones, en nuestras familias y en el mundo entero. Venga a nosotros tu Reino. Amén.",
    "Lord Jesus Christ, King of the Universe, reign in our hearts, in our families and in the whole world. Thy Kingdom come. Amen.");
  map[holyFamilyDayNumber(y)] = celebration("white",
    "Fiesta de la Sagrada Familia de Jesús, María y José", "Feast of the Holy Family of Jesus, Mary and Joseph",
    "La Iglesia contempla el hogar de Nazaret como modelo de amor, oración y trabajo para todas las familias.",
    "The Church contemplates the home of Nazareth as a model of love, prayer and work for every family.",
    "Jesús, María y José, bendecid nuestra familia; que en nuestro hogar reinen la paz, el perdón y el amor. Amén.",
    "Jesus, Mary and Joseph, bless our family; may peace, forgiveness and love reign in our home. Amen.");
  map[baptismDayNumber(y)] = celebration("white",
    "Fiesta del Bautismo del Señor", "Feast of the Baptism of the Lord",
    "Jesús es bautizado en el Jordán y el Padre lo proclama su Hijo amado. Concluye el Tiempo de Navidad.",
    "Jesus is baptized in the Jordan and the Father proclaims Him His beloved Son. The Christmas season concludes.",
    "Padre eterno, que en el Jordán revelaste a Jesús como tu Hijo amado, concédenos vivir fielmente las promesas de nuestro Bautismo. Por Cristo nuestro Señor. Amén.",
    "Eternal Father, who at the Jordan revealed Jesus as Your beloved Son, grant that we may faithfully live the promises of our Baptism. Through Christ our Lord. Amen.");
  return map[dn] || null;
}

// Tiempo liturgico, color propio del tiempo y datos para nombrar el dia
function getLiturgicalSeason(dn, y) {
  const easter = easterDayNumber(y);
  const advent = adventStartDayNumber(y);
  const christmas = dayNumber(y, 12, 25);
  const ash = easter - 46;
  const isSunday = weekdayOf(dn) === 0;

  if (dn >= advent && dn < christmas) {
    return { key: "advent", color: "purple", es: "Tiempo de Adviento", en: "Season of Advent",
      sundayIndex: Math.floor((dn - advent) / 7) + 1, isSunday };
  }
  if (dn >= christmas || dn <= baptismDayNumber(y)) {
    return { key: "christmas", color: "white", es: "Tiempo de Navidad", en: "Christmas Season", isSunday };
  }
  if (dn >= ash && dn < easter - 7) {
    return { key: "lent", color: "purple", es: "Tiempo de Cuaresma", en: "Season of Lent",
      sundayIndex: Math.floor((dn - (ash + 4)) / 7) + 1, isSunday };
  }
  if (dn >= easter - 7 && dn < easter - 3) {
    return { key: "holyWeek", color: "purple", es: "Semana Santa", en: "Holy Week", isSunday };
  }
  if (dn >= easter - 3 && dn < easter) {
    return { key: "triduum", color: "purple", es: "Triduo Pascual", en: "Easter Triduum", isSunday };
  }
  if (dn >= easter && dn <= easter + 49) {
    return { key: dn <= easter + 7 ? "easterOctave" : "easter", color: "white",
      es: "Tiempo Pascual", en: "Easter Time", sundayIndex: Math.floor((dn - easter) / 7) + 1, isSunday };
  }
  return { key: "ordinary", color: "green", es: "Tiempo Ordinario", en: "Ordinary Time", isSunday };
}

// ¿Se celebra hoy la fecha fija y con qué color?
// Devuelve null si la impide el tiempo litúrgico (domingo, Semana Santa, Octava de Pascua).
function resolveFixedCelebration(entry, rank, season) {
  const privileged = ["holyWeek", "triduum", "easterOctave"].includes(season.key);
  const penitential = season.key === "advent" || season.key === "lent";
  if (rank === "solemnity") {
    if (privileged) return null;
    return { color: entry.color };
  }
  if (privileged) return null;
  if (season.isSunday && rank !== "lordFeast") return null;
  if (rank === "feast" || rank === "lordFeast") return { color: entry.color };
  // Memorias: en Cuaresma solo se conmemoran; en Adviento (y las libres) prevalece el color del tiempo
  if (season.key === "lent") return { color: season.color };
  if (rank === "optional" && penitential) return { color: season.color };
  return { color: entry.color };
}

// Santo del dia y color automatico segun el calendario litúrgico real
function getSaintAndLiturgyForDate(dateObj) {
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  const key = `${m}-${d}`;
  const dn = dayNumber(y, m, d);
  const liturgical = getLiturgicalSeason(dn, y);
  const season = { es: liturgical.es, en: liturgical.en };
  const autoColor = liturgical.color;

  const movable = getMovableCelebration(dn, y);
  if (movable) {
    return { season, autoColor: movable.color, name: movable.name, bio: movable.bio, prayer: movable.prayer };
  }

  if (SPECIFIC_SAINTS[key]) {
    const entry = SPECIFIC_SAINTS[key];
    const resolved = resolveFixedCelebration(entry, SAINT_RANKS[key] || "memorial", liturgical);
    if (resolved) {
      return { season, autoColor: resolved.color || autoColor, name: entry.name, bio: entry.bio, prayer: entry.prayer };
    }
  }

  // Domingo o feria del tiempo litúrgico
  let name;
  if (liturgical.isSunday) {
    const n = liturgical.sundayIndex;
    if (n && ORDINALS.es[n]) {
      const seasonEs = { advent: "de Adviento", lent: "de Cuaresma", easter: "de Pascua", easterOctave: "de Pascua" }[liturgical.key];
      const seasonEn = { advent: "of Advent", lent: "of Lent", easter: "of Easter", easterOctave: "of Easter" }[liturgical.key];
      name = { es: `${ORDINALS.es[n]} Domingo ${seasonEs}`, en: `${ORDINALS.en[n]} Sunday ${seasonEn}` };
    } else {
      name = { es: `Domingo · ${season.es}`, en: `Sunday · ${season.en}` };
    }
  } else {
    name = {
      es: `Feria · ${season.es} · Memoria de los Santos del Día (Calendario Romano)`,
      en: `Weekday · ${season.en} · Memorial of the Saints of the Day (Roman Calendar)`
    };
  }

  return {
    season,
    autoColor,
    name,
    bio: liturgical.isSunday ? {
      es: "El domingo es el Día del Señor, memoria semanal de la Resurrección de Cristo, en el que la Iglesia se reúne para celebrar la Eucaristía.",
      en: "Sunday is the Lord's Day, the weekly memorial of Christ's Resurrection, when the Church gathers to celebrate the Eucharist."
    } : {
      es: "La Iglesia Católica Romana celebra hoy la memoria de los santos testigos del Evangelio inscritos en el Martirologio Romano para esta jornada.",
      en: "The Roman Catholic Church celebrates today the memorial of the holy witnesses of the Gospel inscribed in the Roman Martyrology for this day."
    },
    prayer: {
      es: "Señor Dios, que coronas de gloria a todos tus santos y nos llamas a seguir sus huellas en la vida cotidiana, concédenos por su intercesión perseverar en la fe, la esperanza y la caridad. Por Cristo nuestro Señor. Amén.",
      en: "Lord God, who crown all Your saints with glory and call us to follow their footsteps in daily life, grant through their intercession that we may persevere in faith, hope, and charity. Through Christ our Lord. Amen."
    }
  };
}

// =========================================================================
// EXAMEN DE CONCIENCIA SIN CONTRADICCIONES (100% FORMULADO COMO FALTA CONCRETA)
// =========================================================================
const PSALM_51_TEXT = {
  es: "Misericordia, Dios mío, por tu bondad;\npor tu inmensa compasión borra mi culpa;\nlava del todo mi delito,\nlimpia mi pecado.\n\nPues yo reconozco mi culpa,\ntengo siempre presente mi pecado:\ncontra Ti, contra Ti solo pequé,\ncometí la maldad que aborreces.\n\nOh Dios, crea en mí un corazón puro,\nrenuévame por dentro con espíritu firme;\nno me arrojes lejos de tu rostro,\nno me quites tu santo espíritu.\n\nDevuélveme la alegría de tu salvación,\nafiánzame con espíritu generoso.\nSeñor, ábreme los labios,\ny mi boca proclamará tu alabanza.",
  en: "Have mercy on me, O God, in your goodness;\nin the greatness of your compassion wipe out my offense.\nThoroughly wash me from my guilt\nand of my sin cleanse me.\n\nFor I acknowledge my offense,\nand my sin is before me always:\nagainst you only have I sinned,\nand done what is evil in your sight.\n\nA clean heart create for me, O God,\nand a steadfast spirit renew within me.\nCast me not out from your presence,\nand your Holy Spirit take not from me.\n\nGive me back the joy of your salvation,\nand a willing spirit sustain in me.\nO Lord, open my lips,\nand my mouth shall proclaim your praise."
};

const TUTORIAL_CARDS = [
  {
    num: "1",
    title: { es: "Reza el Rosario cuenta por cuenta", en: "Pray the Rosary bead by bead" },
    body: {
      es: "Toca el botón redondo (o «Siguiente») para avanzar. También puedes tocar cualquier cuenta para saltar a ella. En el celular las cuentas quedan abajo; en tablet o computadora, a la izquierda.",
      en: "Tap the round button (or \"Next\") to move forward. You can also tap any bead to jump to it. On phones the beads sit at the bottom; on tablets and computers, on the left."
    }
  },
  {
    num: "2",
    title: { es: "Misterios del día automáticos", en: "Today's mysteries, automatically" },
    body: {
      es: "La app elige los misterios según el día: lunes y sábado Gozosos, martes y viernes Dolorosos, miércoles y domingo Gloriosos, jueves Luminosos. Puedes cambiarlos arriba del Rosario.",
      en: "The app picks the mysteries for each day: Monday and Saturday Joyful, Tuesday and Friday Sorrowful, Wednesday and Sunday Glorious, Thursday Luminous. You can change them above the Rosary."
    }
  },
  {
    num: "3",
    title: { es: "Confesión en 4 pasos", en: "Confession in 4 steps" },
    body: {
      es: "1) Elige para quién es el examen (niños, jóvenes, solteros, casados o cualquier persona). 2) Responde Sí o No. 3) En el confesionario, la app te muestra qué decir y tu lista. 4) Después, reza y borra tus respuestas.",
      en: "1) Choose who the examination is for (children, young people, singles, married, or anyone). 2) Answer Yes or No. 3) In the confessional, the app shows what to say and your list. 4) Afterwards, pray and delete your answers."
    }
  },
  {
    num: "4",
    title: { es: "Tu privacidad", en: "Your privacy" },
    body: {
      es: "Tus respuestas del examen nunca salen de tu teléfono. Puedes borrarlas cuando quieras desde el paso 2 o el paso 4.",
      en: "Your examination answers never leave your phone. You can delete them anytime from step 2 or step 4."
    }
  },
  {
    num: "5",
    title: { es: "Escucha las oraciones", en: "Listen to the prayers" },
    body: {
      es: "Toca «Escuchar» para que el teléfono lea la oración en voz alta. Vuelve a tocarlo para detenerla.",
      en: "Tap \"Listen\" and your phone reads the prayer aloud. Tap it again to stop."
    }
  },
  {
    num: "6",
    title: { es: "Idioma, letra y colores", en: "Language, text size, and colors" },
    body: {
      es: "Arriba a la derecha cambia entre Español e Inglés. El botón de ajustes permite agrandar la letra, elegir apariencia clara, oscura o la del dispositivo, el color litúrgico (o dejarlo automático según el calendario de la Iglesia) y reducir las animaciones.",
      en: "At the top right, switch between Spanish and English. The settings button lets you enlarge the text, choose a light, dark or device appearance, the liturgical color (or keep it automatic with the Church calendar), and reduce animations."
    }
  },
  {
    num: "7",
    title: { es: "En el confesionario", en: "In the confessional" },
    body: {
      es: "Abre tu lista en una pantalla privada y oscura, muestra al sacerdote una tarjeta si te cuesta empezar y lee respuestas a las dudas más comunes. Nada se envía: la Confesión siempre es en persona con un sacerdote.",
      en: "Open your list on a dark private screen, show the priest a card if it is hard to begin, and read answers to common questions. Nothing is sent: Confession is always in person with a priest."
    }
  },
  {
    num: "8",
    title: { es: "El tiempo litúrgico", en: "The liturgical season" },
    body: {
      es: "En el inicio, toca la etiqueta del tiempo (por ejemplo, «Tiempo de Adviento») para leer qué significa y conocer los demás tiempos del año.",
      en: "On the home screen, tap the season label (for example, \"Season of Advent\") to read what it means and learn about the other seasons of the year."
    }
  }
];

// =========================================================================
// ESTADO DE LA APLICACION
// =========================================================================
const state = {
  lang: localStorage.getItem("ceasm_lang") || "es",
  themeMode: localStorage.getItem("ceasm_theme") || "auto",
  appearance: localStorage.getItem("ceasm_appearance") || "system", // "system" | "light" | "dark"
  reduceMotion: localStorage.getItem("ceasm_reduce_motion") === null
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : localStorage.getItem("ceasm_reduce_motion") === "1",
  fontScale: parseFloat(localStorage.getItem("ceasm_font_scale") || "1"),
  view: "home",
  rosaryMode: "full", // "full" | "short"
  mysterySetOverride: "auto", // "auto" | "joyful" | "sorrowful" | "glorious" | "luminous"
  shortMysteryIndex: 0,
  mysteryPanelOpen: false,
  currentStepIndex: 0,
  steps: [],
  confStep: "prepare", // "prepare" | "exam" | "rite" | "after"
  confProfile: localStorage.getItem("ceasm_conf_profile") || "general",
  confGender: localStorage.getItem("ceasm_conf_gender") || "n", // "m" | "f" | "n"
  contritionId: null,
  lastConf: JSON.parse(localStorage.getItem("ceasm_last_conf") || "null"), // { type: "ago", n, unit } | { type: "first" } | { type: "unknown" }
  boothTab: "list",
  examAnswers: JSON.parse(localStorage.getItem("ceasm_exam_answers") || "{}")
};

function getTodayDate() {
  return new Date();
}

function getAutoMysteryKey() {
  const dow = getTodayDate().getDay();
  return DAY_TO_MYSTERY_KEY[dow];
}

function getActiveMysteryKey() {
  return state.mysterySetOverride === "auto" ? getAutoMysteryKey() : state.mysterySetOverride;
}

function resolveThemeColor() {
  if (state.themeMode !== "auto") return state.themeMode;
  const liturgy = getSaintAndLiturgyForDate(getTodayDate());
  return liturgy.autoColor || "white";
}

// Claro u oscuro según la elección del usuario o del dispositivo
const DARK_QUERY = window.matchMedia("(prefers-color-scheme: dark)");

function resolveMode() {
  if (state.appearance === "light" || state.appearance === "dark") return state.appearance;
  return DARK_QUERY.matches ? "dark" : "light";
}

// Fondo de cada combinación (barra de estado del teléfono)
const THEME_BG = {
  light: { white: "#FAF8F3", purple: "#F7F3FB", green: "#F2F7F3", red: "#FBF4F4" },
  dark: { white: "#16130E", purple: "#170E24", green: "#0D1E16", red: "#220B10" }
};

function applyTheme() {
  const resolved = resolveThemeColor();
  const mode = resolveMode();
  document.documentElement.setAttribute("data-theme", state.themeMode);
  document.documentElement.setAttribute("data-resolved-theme", resolved);
  document.documentElement.setAttribute("data-mode", mode);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", THEME_BG[mode][resolved] || THEME_BG.light.white);

  document.querySelectorAll("#appearance-group .seg-btn").forEach(btn => {
    const selected = btn.getAttribute("data-arg") === state.appearance;
    btn.classList.toggle("selected", selected);
    btn.setAttribute("aria-checked", String(selected));
  });

  document.querySelectorAll(".theme-option").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-theme-val") === state.themeMode);
  });

  const liturgy = getSaintAndLiturgyForDate(getTodayDate());
  const labelEl = document.getElementById("hero-liturgy-banner");
  if (labelEl) labelEl.textContent = liturgy.season[state.lang];
  const seasonColors = { white: "#E8D9A8", purple: "#8B5CC4", green: "#3F9D6B", red: "#C2414F" };
  document.documentElement.style.setProperty("--season-color", seasonColors[liturgy.autoColor] || seasonColors.white);
}

function setAppearance(mode) {
  state.appearance = mode;
  localStorage.setItem("ceasm_appearance", mode);
  applyTheme();
}

// Si el dispositivo cambia entre claro y oscuro, la app lo sigue
if (DARK_QUERY.addEventListener) DARK_QUERY.addEventListener("change", () => applyTheme());

// Animaciones: siguen al sistema hasta que el usuario elige
function applyMotion() {
  document.documentElement.setAttribute("data-motion", state.reduceMotion ? "reduce" : "full");
  const sw = document.getElementById("motion-switch");
  if (sw) sw.setAttribute("aria-checked", String(state.reduceMotion));
}

function toggleReduceMotion() {
  state.reduceMotion = !state.reduceMotion;
  localStorage.setItem("ceasm_reduce_motion", state.reduceMotion ? "1" : "0");
  applyMotion();
}

// Sube al inicio sin animación (los cambios de pantalla deben verse desde arriba)
function scrollToTopNow(y = 0) {
  const root = document.documentElement;
  root.style.scrollBehavior = "auto";
  try { window.scrollTo({ top: y, left: 0, behavior: "instant" }); }
  catch (_) { window.scrollTo(0, y); }
  requestAnimationFrame(() => { root.style.scrollBehavior = ""; });
}

function setTheme(mode) {
  state.themeMode = mode;
  localStorage.setItem("ceasm_theme", mode);
  applyTheme();
  document.getElementById("theme-popover").classList.remove("open");
  document.getElementById("theme-trigger-btn").setAttribute("aria-expanded", "false");
  document.querySelector(".topbar").classList.remove("popover-open");
}

function updateFontSizeLabel() {
  const el = document.getElementById("font-size-value");
  if (el) el.textContent = `${Math.round(state.fontScale * 100)}%`;
}

function toggleThemePopover() {
  const open = document.getElementById("theme-popover").classList.toggle("open");
  document.getElementById("theme-trigger-btn").setAttribute("aria-expanded", String(open));
  document.querySelector(".topbar").classList.toggle("popover-open", open);
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".theme-wrapper")) {
    const pop = document.getElementById("theme-popover");
    if (pop) pop.classList.remove("open");
    document.querySelector(".topbar").classList.remove("popover-open");
    const trigger = document.getElementById("theme-trigger-btn");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  }
});

// =========================================================================
// LECTURA EN VOZ ALTA (Web Speech API)
// =========================================================================
let activeSpeakBtn = null;

function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (activeSpeakBtn) {
    activeSpeakBtn.classList.remove("speaking");
    activeSpeakBtn.setAttribute("aria-pressed", "false");
    const label = activeSpeakBtn.querySelector(".speak-label");
    if (label) label.textContent = UI_STRINGS[state.lang].speak;
    activeSpeakBtn = null;
  }
}

function pickVoice(langCode) {
  const voices = window.speechSynthesis.getVoices();
  return voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langCode)) || null;
}

function toggleSpeak(btn) {
  if (!("speechSynthesis" in window)) return;
  const wasThisButton = activeSpeakBtn === btn;
  stopSpeaking();
  if (wasThisButton) return;

  const text = btn.getAttribute("data-speak").split(" ")
    .map(id => document.getElementById(id))
    .filter(Boolean)
    .map(el => el.textContent.trim())
    .filter(Boolean)
    .join(". \n");
  if (!text) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.lang === "es" ? "es-ES" : "en-US";
  const voice = pickVoice(state.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.9; // ritmo pausado y claro para personas mayores
  utterance.onend = () => { if (activeSpeakBtn === btn) stopSpeaking(); };
  utterance.onerror = () => { if (activeSpeakBtn === btn) stopSpeaking(); };

  activeSpeakBtn = btn;
  btn.classList.add("speaking");
  btn.setAttribute("aria-pressed", "true");
  const label = btn.querySelector(".speak-label");
  if (label) label.textContent = UI_STRINGS[state.lang].stopSpeak;
  window.speechSynthesis.speak(utterance);
}

function changeFontSize(delta) {
  state.fontScale = Math.min(1.6, Math.max(0.84, +(state.fontScale + delta).toFixed(2)));
  localStorage.setItem("ceasm_font_scale", String(state.fontScale));
  document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
  updateFontSizeLabel();
  fixPrayerCardHeight();
}

// =========================================================================
// CONSTRUCCION DE PASOS DEL ROSARIO (COMPLETO Y CORTO)
// =========================================================================
function buildRosarySteps() {
  const steps = [];
  if (state.rosaryMode === "full") {
    // Inicio tradicional (6 cuentas: Cruz, Padrenuestro, 3 Avemarias, Gloria)
    steps.push({ group: "intro", beadIdx: 0, isMajor: true, beadLabel: "+", prayerKey: "signCross", mysteryIdx: 0 });
    steps.push({ group: "intro", beadIdx: 1, isMajor: true, beadLabel: "P", prayerKey: "creed", mysteryIdx: 0 });
    steps.push({ group: "intro", beadIdx: 2, isMajor: false, beadLabel: "1", prayerKey: "hailMary", aveNum: 1, aveTotal: 3, mysteryIdx: 0 });
    steps.push({ group: "intro", beadIdx: 3, isMajor: false, beadLabel: "2", prayerKey: "hailMary", aveNum: 2, aveTotal: 3, mysteryIdx: 0 });
    steps.push({ group: "intro", beadIdx: 4, isMajor: false, beadLabel: "3", prayerKey: "hailMary", aveNum: 3, aveTotal: 3, mysteryIdx: 0 });
    steps.push({ group: "intro", beadIdx: 5, isMajor: true, beadLabel: "G", prayerKey: "gloryFatima", mysteryIdx: 0 });

    // 5 Decenas (cada una con 12 cuentas en la linea: Padrenuestro + 10 Avemarias + Gloria)
    for (let m = 0; m < 5; m++) {
      steps.push({ group: `decade-${m}`, beadIdx: 0, isMajor: true, beadLabel: "P", prayerKey: "ourFather", mysteryIdx: m });
      for (let a = 1; a <= 10; a++) {
        steps.push({ group: `decade-${m}`, beadIdx: a, isMajor: false, beadLabel: String(a), prayerKey: "hailMary", aveNum: a, aveTotal: 10, mysteryIdx: m });
      }
      steps.push({ group: `decade-${m}`, beadIdx: 11, isMajor: true, beadLabel: "G", prayerKey: "gloryFatima", mysteryIdx: m });
    }

    // Cierre (2 pasos: Salve + Letanias)
    steps.push({ group: "closing", beadIdx: 0, isMajor: true, beadLabel: "S", prayerKey: "salve", mysteryIdx: 4 });
    steps.push({ group: "closing", beadIdx: 1, isMajor: true, beadLabel: "L", prayerKey: "litany", mysteryIdx: 4 });
  } else {
    // Rosario Corto: Senal de la Cruz + Padrenuestro + 10 Avemarias + Gloria + Salve
    const m = state.shortMysteryIndex;
    steps.push({ group: "short", beadIdx: 0, isMajor: true, beadLabel: "+", prayerKey: "signCross", mysteryIdx: m });
    steps.push({ group: "short", beadIdx: 1, isMajor: true, beadLabel: "P", prayerKey: "ourFather", mysteryIdx: m });
    for (let a = 1; a <= 10; a++) {
      steps.push({ group: "short", beadIdx: a + 1, isMajor: false, beadLabel: String(a), prayerKey: "hailMary", aveNum: a, aveTotal: 10, mysteryIdx: m });
    }
    steps.push({ group: "short", beadIdx: 12, isMajor: true, beadLabel: "G", prayerKey: "gloryFatima", mysteryIdx: m });
    steps.push({ group: "short", beadIdx: 13, isMajor: true, beadLabel: "S", prayerKey: "salve", mysteryIdx: m });
  }
  state.steps = steps;
  if (state.currentStepIndex >= steps.length) state.currentStepIndex = 0;
}

function startRosary(mode) {
  state.rosaryMode = mode;
  state.currentStepIndex = 0;
  const shortSel = document.getElementById("short-mystery-number");
  shortSel.style.display = mode === "short" ? "inline-block" : "none";
  buildRosarySteps();
  navigateTo("rosary");
  renderRosary();
}

function changeMysterySet(val) {
  state.mysterySetOverride = val;
  renderRosary();
}

function changeShortMysteryNum(val) {
  state.shortMysteryIndex = parseInt(val, 10) || 0;
  buildRosarySteps();
  renderRosary();
}

function toggleMysteryPanel() {
  state.mysteryPanelOpen = !state.mysteryPanelOpen;
  updateMysteryPanelUI();
}

function updateMysteryPanelUI() {
  const t = UI_STRINGS[state.lang];
  const panel = document.getElementById("mystery-detail-panel");
  const label = document.getElementById("toggle-mystery-label");
  const chev = document.getElementById("toggle-mystery-chevron");
  panel.classList.toggle("open", state.mysteryPanelOpen);
  label.textContent = state.mysteryPanelOpen ? t.hideMystery : t.viewMystery;
  chev.style.transform = state.mysteryPanelOpen ? "rotate(180deg)" : "rotate(0deg)";
}

function nextBead() {
  stopSpeaking();
  if (state.currentStepIndex < state.steps.length - 1) {
    state.currentStepIndex++;
    renderRosary();
  } else {
    navigateTo("home");
  }
}

function prevBead() {
  stopSpeaking();
  if (state.currentStepIndex > 0) {
    state.currentStepIndex--;
    renderRosary();
  }
}

function resetRosary() {
  stopSpeaking();
  state.currentStepIndex = 0;
  renderRosary();
}

function jumpToGroupBead(group, beadIdx) {
  const targetIdx = state.steps.findIndex(s => s.group === group && s.beadIdx === beadIdx);
  if (targetIdx !== -1) {
    state.currentStepIndex = targetIdx;
    renderRosary();
  }
}

function renderRosary() {
  const t = UI_STRINGS[state.lang];
  const mKey = getActiveMysteryKey();
  const mSet = MYSTERIES[mKey];
  const step = state.steps[state.currentStepIndex];
  const mystery = mSet.items[step.mysteryIdx];

  // Encabezado del Misterio
  document.getElementById("rosary-set-title").textContent = mSet.name[state.lang].toUpperCase();
  document.getElementById("rosary-mystery-badge").textContent = state.rosaryMode === "short"
    ? t.singleMysteryBadge
    : t.mysteryOf5.replace("{0}", String(step.mysteryIdx + 1));

  document.getElementById("rosary-mystery-title").textContent = mystery.title[state.lang];
  document.getElementById("rosary-scripture-ref").textContent = mystery.ref[state.lang];
  document.getElementById("rosary-mystery-summary").textContent = mystery.summary[state.lang];
  document.getElementById("rosary-mystery-fruit").textContent = t.fruitPrefix + mystery.fruit[state.lang];
  updateMysteryPanelUI();

  // Etiqueta de etapa y oracion actual
  let stageLabel = "";
  if (step.group === "intro") stageLabel = t.introStage;
  else if (step.group === "closing") stageLabel = t.closingStage;
  else if (step.prayerKey === "hailMary") stageLabel = t.decadeStage.replace("{0}", String(step.aveNum));
  else if (step.prayerKey === "ourFather") stageLabel = t.decadeIntro;
  else stageLabel = t.decadeClose;

  document.getElementById("prayer-stage-badge").textContent = stageLabel;
  document.getElementById("prayer-total-progress").textContent = t.stepOf
    .replace("{0}", String(state.currentStepIndex + 1))
    .replace("{1}", String(state.steps.length));

  const prayerObj = PRAYERS[step.prayerKey];
  const prayerTitle = step.prayerKey === "hailMary"
    ? `${prayerObj.title[state.lang]} (${step.aveNum} / ${step.aveTotal})`
    : prayerObj.title[state.lang];

  document.getElementById("current-prayer-title").textContent = prayerTitle;
  document.getElementById("current-prayer-body").textContent = prayerObj.text[state.lang];

  // Botones Prev / Next
  document.getElementById("desktop-prev-btn").disabled = state.currentStepIndex === 0;
  document.getElementById("mobile-prev-btn").disabled = state.currentStepIndex === 0;

  // Contador del boton circular central (Boceto 2)
  const circleCounter = document.getElementById("mobile-circle-counter");
  if (step.prayerKey === "hailMary") {
    circleCounter.textContent = `${step.aveNum}/${step.aveTotal}`;
  } else {
    circleCounter.textContent = `${state.currentStepIndex + 1}/${state.steps.length}`;
  }

  // Renderizar cuentas del grupo actual en ambas lineas fijas (Desktop vertical + Movil curva)
  const groupSteps = state.steps.filter(s => s.group === step.group);
  const railLabel = document.getElementById("desktop-rail-label");
  if (step.group === "intro") railLabel.textContent = state.lang === "es" ? "Inicio" : "Opening";
  else if (step.group === "closing") railLabel.textContent = state.lang === "es" ? "Cierre" : "Closing";
  else railLabel.textContent = `${step.mysteryIdx + 1} / 5`;

  // 1. Desktop Vertical Line (Boceto 1)
  const desktopContainer = document.getElementById("desktop-beads-list");
  desktopContainer.innerHTML = '<div class="vertical-cord-line"></div>';
  groupSteps.forEach(gs => {
    const globalIdx = state.steps.indexOf(gs);
    const btn = document.createElement("button");
    btn.className = "v-bead" + (gs.isMajor ? " major" : "");
    if (globalIdx < state.currentStepIndex) btn.classList.add("done");
    if (globalIdx === state.currentStepIndex) btn.classList.add("active");
    btn.textContent = gs.beadLabel;
    btn.title = PRAYERS[gs.prayerKey].title[state.lang];
    btn.onclick = () => jumpToGroupBead(gs.group, gs.beadIdx);
    desktopContainer.appendChild(btn);
  });

  // 2. Linea curva del celular: cuentas repartidas por igual sobre el arco
  renderMobileArch(groupSteps);
  fixPrayerCardHeight();
}

// En tablet y computadora, el área de la oración mide lo mismo que la oración más larga,
// así los botones Anterior / Siguiente no cambian de altura entre una oración y otra.
let prayerHeightKey = "";
function fixPrayerCardHeight() {
  const content = document.getElementById("prayer-content");
  if (!content) return;
  if (state.view !== "rosary" || window.innerWidth < 860 || !content.offsetWidth) {
    if (window.innerWidth < 860) { content.style.minHeight = ""; prayerHeightKey = ""; }
    return;
  }
  const key = [state.lang, state.fontScale, state.rosaryMode, content.offsetWidth].join("|");
  if (key === prayerHeightKey) return;
  prayerHeightKey = key;

  const probe = content.cloneNode(true);
  probe.removeAttribute("id");
  probe.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
  probe.style.cssText = `position:absolute;visibility:hidden;left:-9999px;top:0;min-height:0;width:${content.offsetWidth}px`;
  content.parentNode.appendChild(probe);
  const titleEl = probe.querySelector(".prayer-title");
  const bodyEl = probe.querySelector(".prayer-body");
  let max = 0;
  const seen = new Set();
  state.steps.forEach(st => {
    if (seen.has(st.prayerKey)) return;
    seen.add(st.prayerKey);
    const p = PRAYERS[st.prayerKey];
    titleEl.textContent = st.prayerKey === "hailMary" ? `${p.title[state.lang]} (10 / 10)` : p.title[state.lang];
    bodyEl.textContent = p.text[state.lang];
    max = Math.max(max, probe.offsetHeight);
  });
  probe.remove();
  content.style.minHeight = `${Math.ceil(max)}px`;
}

// Curva del celular en unidades del viewBox (400 x 100) del SVG
const ARCH_P0 = { x: 16, y: 80 }, ARCH_P1 = { x: 200, y: -36 }, ARCH_P2 = { x: 384, y: 80 };

// Ajusta los extremos de la curva para que las cuentas grandes no se corten en los bordes
function setArchEnds(padUnits) {
  ARCH_P0.x = padUnits;
  ARCH_P2.x = 400 - padUnits;
  const path = document.querySelector(".arch-svg path");
  if (path) path.setAttribute("d", `M ${ARCH_P0.x} 80 Q 200 -36 ${ARCH_P2.x} 80`);
}

function archPoint(u) {
  const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
  return {
    x: a * ARCH_P0.x + b * ARCH_P1.x + c * ARCH_P2.x,
    y: a * ARCH_P0.y + b * ARCH_P1.y + c * ARCH_P2.y
  };
}

function renderMobileArch(groupSteps) {
  const layer = document.getElementById("mobile-beads-layer");
  const wrap = document.getElementById("mobile-arch-container");
  layer.innerHTML = "";
  const W = wrap.clientWidth || 360;
  const H = wrap.clientHeight || 80;
  const sx = W / 400, sy = H / 100;
  const count = groupSteps.length;

  // Primera estimación del tamaño para dejar margen en los extremos
  const roughPitch = (W * 0.95) / Math.max(1, count - 1);
  const roughMajor = Math.min(52, Math.max(22, Math.floor(roughPitch * 0.92)) + 6);
  setArchEnds(Math.max(16, (roughMajor / 2 + 6) / sx));

  // Longitud del arco en pixeles para repartir las cuentas a la misma distancia
  const samples = 200;
  const pts = [], lens = [0];
  for (let i = 0; i <= samples; i++) pts.push(archPoint(i / samples));
  for (let i = 1; i <= samples; i++) {
    const dx = (pts[i].x - pts[i - 1].x) * sx, dy = (pts[i].y - pts[i - 1].y) * sy;
    lens.push(lens[i - 1] + Math.hypot(dx, dy));
  }
  const total = lens[samples];
  const pitch = count > 1 ? total / (count - 1) : total;

  // Cuentas tan grandes como permita el espacio (máximo 46px)
  const size = Math.max(22, Math.min(46, Math.floor(pitch * 0.92)));
  const majorSize = Math.min(size + 6, Math.floor(pitch * 1.02), 52);
  wrap.style.setProperty("--m-bead-size", `${size}px`);
  wrap.style.setProperty("--m-bead-major", `${Math.max(size, majorSize)}px`);

  let j = 0;
  groupSteps.forEach((gs, i) => {
    const target = count === 1 ? total / 2 : (i / (count - 1)) * total;
    while (j < samples && lens[j + 1] < target) j++;
    const pt = pts[Math.min(j + 1, samples)];
    const globalIdx = state.steps.indexOf(gs);

    const btn = document.createElement("button");
    btn.className = "m-bead" + (gs.isMajor ? " major" : "");
    if (globalIdx < state.currentStepIndex) btn.classList.add("done");
    if (globalIdx === state.currentStepIndex) btn.classList.add("active");
    btn.style.left = `${(pt.x / 400) * 100}%`;
    btn.style.top = `${(pt.y / 100) * 100}%`;
    btn.textContent = gs.beadLabel;
    btn.setAttribute("aria-label", PRAYERS[gs.prayerKey].title[state.lang]);
    btn.onclick = () => jumpToGroupBead(gs.group, gs.beadIdx);
    layer.appendChild(btn);
  });
}

// Recalcula las cuentas al girar el teléfono o cambiar el tamaño de la ventana
window.addEventListener("resize", () => {
  if (state.view === "rosary" && state.steps.length) {
    const step = state.steps[state.currentStepIndex];
    renderMobileArch(state.steps.filter(s => s.group === step.group));
    fixPrayerCardHeight();
  }
});

// =========================================================================
// GUIA DE CONFESION EN 4 PASOS (datos en confession-data.js)
// =========================================================================
const CONF_QUESTION_MAP = {};
CONF_QUESTIONS.forEach(([id, es, en, opts]) => {
  CONF_QUESTION_MAP[id] = { id, es, en, opts: opts || {} };
});

// Aplica el género elegido a los textos con {masc|fem} o {masc|fem|neutro}
function genderText(str) {
  const g = state.confGender;
  return str.replace(/\{([^{}|]*)\|([^{}|]*)(?:\|([^{}|]*))?\}/g, (_, m, f, n) => {
    if (g === "m") return m;
    if (g === "f") return f;
    return n !== undefined ? n : `${m}/${f}`;
  });
}

// Convierte la pregunta en una frase para decir en la confesión
function confessPhrase(q) {
  let text = genderText(q[state.lang]).trim();
  if (state.lang === "es") {
    text = text.replace(/^¿/, "").replace(/\?$/, "");
  } else {
    text = text.replace(/^Have I /, "I have ").replace(/\?$/, "");
  }
  return text.charAt(0).toUpperCase() + text.slice(1) + ".";
}

function getConfProfile() {
  return CONF_PROFILES.find(p => p.id === state.confProfile) || CONF_PROFILES[0];
}

// Preguntas visibles del perfil actual (según el género elegido)
function getProfileSections() {
  const g = state.confGender || "n";
  return getConfProfile().sections.map(([key, ids]) => ({
    key,
    questions: ids.map(id => CONF_QUESTION_MAP[id])
      .filter(q => q && (!q.opts.only || q.opts.only === g))
  }));
}

function getMarkedQuestions() {
  const seen = new Set();
  const marked = [];
  getProfileSections().forEach(sec => sec.questions.forEach(q => {
    if (state.examAnswers[q.id] === "yes" && !seen.has(q.id)) {
      seen.add(q.id);
      marked.push(q);
    }
  }));
  return marked;
}

function saveExamAnswers() {
  localStorage.setItem("ceasm_exam_answers", JSON.stringify(state.examAnswers));
}

function confGoStep(step) {
  stopSpeaking();
  state.confStep = step;
  renderConfession();
  scrollToTopNow(0);
}

function confSetProfile(id) {
  state.confProfile = id;
  localStorage.setItem("ceasm_conf_profile", id);
  renderConfPrepare();
}

function confSetGender(g) {
  state.confGender = g;
  localStorage.setItem("ceasm_conf_gender", g);
  renderConfPrepare();
}

function confSetContrition(id) {
  state.contritionId = id;
  renderRiteDialogue();
}

function answerExamQuestion(qId, val) {
  // Tocar otra vez la misma respuesta la quita
  if (state.examAnswers[qId] === val) delete state.examAnswers[qId];
  else state.examAnswers[qId] = val;
  saveExamAnswers();
  updateExamQuestion(qId);
  updateExamProgress();
}

function clearExamAnswers() {
  state.examAnswers = {};
  localStorage.removeItem("ceasm_exam_answers");
  renderExamQuestions();
}

// Borra las respuestas del examen al terminar la confesión
function finishConfession() {
  clearExamAnswers();
  state.lastConf = null;
  localStorage.removeItem("ceasm_last_conf");
  const status = document.getElementById("finish-confession-status");
  if (status) status.textContent = UI_STRINGS[state.lang].finishConfessionDone;
}

function renderConfession() {
  const order = ["prepare", "exam", "rite", "after"];
  order.forEach((key, idx) => {
    const btn = document.getElementById(`conf-step-btn-${key}`);
    const current = key === state.confStep;
    btn.classList.toggle("active", current);
    btn.classList.toggle("done", idx < order.indexOf(state.confStep));
    if (current) btn.setAttribute("aria-current", "step");
    else btn.removeAttribute("aria-current");
    document.getElementById(`conf-panel-${key}`).hidden = !current;
  });
  if (state.confStep === "prepare") renderConfPrepare();
  if (state.confStep === "exam") renderExamQuestions();
  if (state.confStep === "rite") renderRiteDialogue();
  if (state.confStep === "after") renderConfAfter();
}

function renderConfPrepare() {
  const lang = state.lang;
  const steps = document.getElementById("conf-five-steps");
  steps.innerHTML = "";
  CONF_FIVE_STEPS.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s[lang];
    steps.appendChild(li);
  });

  const grid = document.getElementById("conf-profile-grid");
  grid.innerHTML = "";
  CONF_PROFILES.forEach(p => {
    const btn = document.createElement("button");
    const selected = p.id === getConfProfile().id;
    btn.className = "profile-card" + (selected ? " selected" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(selected));
    btn.setAttribute("data-action", "confSetProfile");
    btn.setAttribute("data-arg", p.id);
    const title = document.createElement("span");
    title.className = "profile-title";
    title.textContent = p.title[lang];
    const desc = document.createElement("span");
    desc.className = "profile-desc";
    desc.textContent = p.desc[lang];
    btn.append(title, desc);
    grid.appendChild(btn);
  });

  document.querySelectorAll("#conf-gender-group .seg-btn").forEach(btn => {
    const selected = btn.getAttribute("data-arg") === (state.confGender || "n");
    btn.classList.toggle("selected", selected);
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(selected));
  });
}

function renderExamQuestions() {
  const t = UI_STRINGS[state.lang];
  document.getElementById("exam-profile-chip").textContent = getConfProfile().title[state.lang];
  const container = document.getElementById("exam-questions-container");
  container.innerHTML = "";

  getProfileSections().forEach((sec, secIdx) => {
    const group = document.createElement("details");
    group.className = "exam-section";
    if (secIdx === 0) group.open = true;

    const summary = document.createElement("summary");
    const title = document.createElement("span");
    title.className = "exam-section-title";
    title.textContent = genderText(CONF_SECTIONS[sec.key][state.lang]);
    const count = document.createElement("span");
    count.className = "exam-section-count";
    count.setAttribute("data-section", sec.key);
    const titleWrap = document.createElement("span");
    titleWrap.className = "exam-section-head";
    const hintOpen = document.createElement("span");
    hintOpen.className = "exam-section-hint hint-closed";
    hintOpen.textContent = t.sectionTapOpen;
    const hintClose = document.createElement("span");
    hintClose.className = "exam-section-hint hint-open";
    hintClose.textContent = t.sectionTapClose;
    titleWrap.append(title, hintOpen, hintClose);
    const plus = document.createElement("span");
    plus.className = "exam-section-plus";
    plus.setAttribute("aria-hidden", "true");
    const side = document.createElement("span");
    side.className = "exam-section-side";
    side.append(count, plus);
    summary.append(titleWrap, side);
    group.appendChild(summary);

    sec.questions.forEach(q => {
      const item = document.createElement("div");
      item.className = "exam-item";
      item.id = `exam-item-${q.id}`;

      const qText = document.createElement("p");
      qText.className = "exam-q";
      qText.textContent = genderText(q[state.lang]);
      item.appendChild(qText);

      if (q.opts.note) {
        const note = document.createElement("p");
        note.className = "exam-note";
        note.textContent = genderText(q.opts.note[state.lang]);
        item.appendChild(note);
      }

      const row = document.createElement("div");
      row.className = "yn-row";
      [["yes", t.yesLabel], ["no", t.noLabel]].forEach(([val, label]) => {
        const b = document.createElement("button");
        b.className = `yn-btn yn-${val}`;
        const icon = document.createElement("span");
        icon.className = "yn-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = val === "yes" ? "✓" : "✕";
        b.append(icon, document.createTextNode(label));
        b.setAttribute("data-action", "answerExamQuestion");
        b.setAttribute("data-arg", `${q.id}:${val}`);
        row.appendChild(b);
      });
      item.appendChild(row);
      group.appendChild(item);
      updateExamQuestion(q.id, item);
    });

    container.appendChild(group);
  });
  updateExamProgress();
}

function updateExamQuestion(qId, itemEl) {
  const item = itemEl || document.getElementById(`exam-item-${qId}`);
  if (!item) return;
  const val = state.examAnswers[qId];
  item.classList.toggle("answered-yes", val === "yes");
  item.classList.toggle("answered-no", val === "no");
  item.querySelectorAll(".yn-btn").forEach(b => {
    const isYes = b.classList.contains("yn-yes");
    const pressed = (isYes && val === "yes") || (!isYes && val === "no");
    b.classList.toggle("selected", pressed);
    b.setAttribute("aria-pressed", String(pressed));
  });
}

function updateExamProgress() {
  const t = UI_STRINGS[state.lang];
  const sections = getProfileSections();
  let total = 0, answered = 0;
  sections.forEach(sec => {
    let secYes = 0;
    sec.questions.forEach(q => {
      total++;
      if (state.examAnswers[q.id]) answered++;
      if (state.examAnswers[q.id] === "yes") secYes++;
    });
    const badge = document.querySelector(`.exam-section-count[data-section="${sec.key}"]`);
    if (badge) {
      badge.textContent = secYes > 0 ? String(secYes) : `${sec.questions.length}`;
      badge.classList.toggle("has-yes", secYes > 0);
    }
  });
  const marked = getMarkedQuestions().length;
  document.getElementById("exam-progress-text").textContent = t.examProgress
    .replace("{0}", String(answered)).replace("{1}", String(total)).replace("{2}", String(marked));
  document.getElementById("exam-progress-bar").style.width = total ? `${Math.round(answered / total * 100)}%` : "0";
  document.getElementById("exam-continue-btn").textContent = marked
    ? t.examContinue.replace("{0}", String(marked))
    : t.examContinueNone;
}

function renderRiteDialogue() {
  const t = UI_STRINGS[state.lang];
  const container = document.getElementById("rite-dialogue-container");
  container.innerHTML = "";
  const roleLabel = { me: t.roleMe, priest: t.rolePriest, info: t.roleInfo };

  CONF_RITE.forEach(step => {
    const li = document.createElement("li");
    li.className = `rite-step rite-${step.role}`;

    const tag = document.createElement("span");
    tag.className = "rite-role";
    tag.textContent = roleLabel[step.role];
    li.appendChild(tag);

    const body = document.createElement("p");
    body.className = "rite-text";
    if (step.special === "lastConf") {
      body.id = "last-conf-text";
      body.setAttribute("aria-live", "polite");
      body.textContent = genderText(step.text[state.lang]).replace("{last}", lastConfPhrase());
      li.appendChild(body);
      li.appendChild(buildLastConfPicker(step));
    } else {
      body.textContent = genderText(step.text[state.lang]);
      li.appendChild(body);
    }

    if (step.special === "sins") {
      const marked = getMarkedQuestions();
      const box = document.createElement("div");
      box.className = "sins-box";
      if (marked.length === 0) {
        const p = document.createElement("p");
        p.className = "sins-empty";
        p.textContent = t.noMarkedItems;
        box.appendChild(p);
      } else {
        const ul = document.createElement("ul");
        marked.forEach(q => {
          const liSin = document.createElement("li");
          liSin.textContent = confessPhrase(q);
          ul.appendChild(liSin);
        });
        box.appendChild(ul);
      }
      const tip = document.createElement("p");
      tip.className = "sins-tip";
      tip.textContent = t.forgottenSins;
      box.appendChild(tip);
      li.appendChild(box);
    }

    if (step.special === "contrition") {
      const prayers = CONTRITION_PRAYERS[state.lang];
      const current = prayers.find(p => p.id === state.contritionId) || prayers[0];
      const label = document.createElement("p");
      label.className = "choose-label";
      label.textContent = t.chooseContrition;
      li.appendChild(label);
      const chips = document.createElement("div");
      chips.className = "chip-row";
      prayers.forEach(p => {
        const c = document.createElement("button");
        c.className = "chip-btn" + (p.id === current.id ? " selected" : "");
        c.textContent = p.title;
        c.setAttribute("aria-pressed", String(p.id === current.id));
        c.setAttribute("data-action", "confSetContrition");
        c.setAttribute("data-arg", p.id);
        chips.appendChild(c);
      });
      li.appendChild(chips);
      const prayer = document.createElement("p");
      prayer.className = "prayer-body contrition-text";
      prayer.id = "contrition-text";
      prayer.textContent = genderText(current.text);
      li.appendChild(prayer);
      const speakRow = document.createElement("div");
      speakRow.className = "speak-row";
      speakRow.appendChild(makeSpeakButton("contrition-text"));
      li.appendChild(speakRow);
    }

    if (step.after) {
      const after = document.createElement("p");
      after.className = "rite-text";
      after.textContent = genderText(step.after[state.lang]);
      li.appendChild(after);
    }

    container.appendChild(li);
  });
}

function renderConfAfter() {
  document.getElementById("psalm-51-text").textContent = PSALM_51_TEXT[state.lang];
}

// Crea un botón "Escuchar" igual al del HTML
function makeSpeakButton(targetIds) {
  const tpl = document.querySelector(".speak-btn");
  const btn = tpl.cloneNode(true);
  btn.classList.remove("speaking");
  btn.setAttribute("data-speak", targetIds);
  btn.setAttribute("aria-pressed", "false");
  btn.hidden = !("speechSynthesis" in window);
  btn.querySelector(".speak-label").textContent = UI_STRINGS[state.lang].speak;
  return btn;
}

// =========================================================================
// ÚLTIMA CONFESIÓN: RUEDAS PARA ELEGIR EL TIEMPO (días, semanas, meses o años)
// =========================================================================
const LAST_CONF_NUMBERS = Array.from({ length: 60 }, (_, i) => i + 1);
const LAST_CONF_UNITS = ["day", "week", "month", "year"];
const UNIT_KEYS = { day: "unitDay", week: "unitWeek", month: "unitMonth", year: "unitYear" };

function lastConfPhrase() {
  const t = UI_STRINGS[state.lang];
  const lc = state.lastConf;
  if (!lc) return t.lastConfUnset;
  if (lc.type === "first") return t.lastConfFirstPhrase;
  if (lc.type === "unknown") return t.lastConfUnknownPhrase;
  const [one, many] = t[UNIT_KEYS[lc.unit]] || t.unitMonth;
  return t.lastConfAgo.replace("{0}", lc.n === 1 ? one : `${lc.n} ${many}`);
}

function saveLastConf() {
  if (state.lastConf) localStorage.setItem("ceasm_last_conf", JSON.stringify(state.lastConf));
  else localStorage.removeItem("ceasm_last_conf");
}

// Actualiza la frase y los botones sin reconstruir las ruedas (para no cortar el giro)
function refreshLastConfUI() {
  const step = CONF_RITE.find(s => s.special === "lastConf");
  const text = document.getElementById("last-conf-text");
  if (step && text) text.textContent = genderText(step.text[state.lang]).replace("{last}", lastConfPhrase());
  const type = state.lastConf ? state.lastConf.type : null;
  document.querySelectorAll(".last-conf-chip").forEach(c => {
    const on = c.getAttribute("data-arg") === type;
    c.classList.toggle("selected", on);
    c.setAttribute("aria-pressed", String(on));
  });
  const picker = document.querySelector(".wheel-picker");
  if (picker) picker.classList.toggle("is-set", type === "ago");
}

function setLastConf(type) {
  state.lastConf = state.lastConf && state.lastConf.type === type ? null : { type };
  saveLastConf();
  refreshLastConfUI();
}

function buildLastConfPicker() {
  const t = UI_STRINGS[state.lang];
  const wrap = document.createElement("div");
  wrap.className = "last-conf";

  const label = document.createElement("p");
  label.className = "choose-label";
  label.textContent = t.lastConfPick;
  wrap.appendChild(label);

  const picker = document.createElement("div");
  picker.className = "wheel-picker";
  const lc = state.lastConf && state.lastConf.type === "ago" ? state.lastConf : null;
  const numIdx = lc ? Math.max(0, LAST_CONF_NUMBERS.indexOf(lc.n)) : 0;
  const unitIdx = lc ? Math.max(0, LAST_CONF_UNITS.indexOf(lc.unit)) : 2;

  const numCol = buildWheel(LAST_CONF_NUMBERS.map(String), numIdx, t.lastConfNumber);
  const unitCol = buildWheel(LAST_CONF_UNITS.map(u => t[`${UNIT_KEYS[u]}Label`]), unitIdx, t.lastConfUnit);
  const onWheel = () => {
    state.lastConf = {
      type: "ago",
      n: LAST_CONF_NUMBERS[numCol.getIndex()],
      unit: LAST_CONF_UNITS[unitCol.getIndex()]
    };
    saveLastConf();
    refreshLastConfUI();
  };
  numCol.onChange = onWheel;
  unitCol.onChange = onWheel;
  const band = document.createElement("div");
  band.className = "wheel-band";
  band.setAttribute("aria-hidden", "true");
  picker.append(band, numCol.el, unitCol.el);
  wrap.appendChild(picker);

  const chips = document.createElement("div");
  chips.className = "chip-row";
  [["first", t.lastConfFirst], ["unknown", t.lastConfUnknown]].forEach(([id, text]) => {
    const c = document.createElement("button");
    c.type = "button";
    c.className = "chip-btn last-conf-chip";
    c.textContent = text;
    c.setAttribute("data-action", "setLastConf");
    c.setAttribute("data-arg", id);
    chips.appendChild(c);
  });
  wrap.appendChild(chips);

  // Coloca las ruedas en su valor cuando ya están en pantalla
  requestAnimationFrame(() => { numCol.scrollToIndex(numIdx, false); unitCol.scrollToIndex(unitIdx, false); refreshLastConfUI(); });
  return wrap;
}

// Rueda giratoria accesible: se mueve con el dedo, tocando una opción o con las flechas del teclado
function buildWheel(values, startIdx, ariaLabel) {
  const col = document.createElement("div");
  col.className = "wheel-col";
  col.tabIndex = 0;
  col.setAttribute("role", "listbox");
  col.setAttribute("aria-label", ariaLabel);
  const items = values.map((v, i) => {
    const it = document.createElement("div");
    it.className = "wheel-item";
    it.id = `wheel-${Math.random().toString(36).slice(2, 9)}`;
    it.setAttribute("role", "option");
    it.textContent = v;
    it.addEventListener("click", () => api.scrollToIndex(i, true));
    col.appendChild(it);
    return it;
  });

  let current = startIdx, timer = null, ignoreScroll = true;
  const itemH = () => (items[0] ? items[0].offsetHeight : 44) || 44;
  const mark = (i) => {
    items.forEach((it, j) => {
      it.classList.toggle("selected", j === i);
      it.setAttribute("aria-selected", String(j === i));
    });
    col.setAttribute("aria-activedescendant", items[i].id);
  };

  const api = {
    el: col,
    onChange: null,
    getIndex: () => current,
    scrollToIndex(i, notify) {
      i = Math.max(0, Math.min(values.length - 1, i));
      const smooth = notify && !state.reduceMotion;
      ignoreScroll = !notify;
      col.scrollTo({ top: i * itemH(), behavior: smooth ? "smooth" : "auto" });
      current = i;
      mark(i);
      if (notify && api.onChange) api.onChange(i);
      if (!notify) setTimeout(() => { ignoreScroll = false; }, 150);
    }
  };

  col.addEventListener("scroll", () => {
    const i = Math.max(0, Math.min(values.length - 1, Math.round(col.scrollTop / itemH())));
    if (i !== current) mark(i);
    if (ignoreScroll) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (i !== current || !state.lastConf || state.lastConf.type !== "ago") {
        current = i;
        mark(i);
        if (api.onChange) api.onChange(i);
      }
    }, 140);
  }, { passive: true });
  col.addEventListener("pointerdown", () => { ignoreScroll = false; });
  col.addEventListener("touchstart", () => { ignoreScroll = false; }, { passive: true });
  col.addEventListener("wheel", () => { ignoreScroll = false; }, { passive: true });
  col.addEventListener("keydown", (e) => {
    const moves = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 };
    if (e.key in moves) { e.preventDefault(); api.scrollToIndex(current + moves[e.key], true); }
    if (e.key === "Home") { e.preventDefault(); api.scrollToIndex(0, true); }
    if (e.key === "End") { e.preventDefault(); api.scrollToIndex(values.length - 1, true); }
  });
  mark(startIdx);
  return api;
}

// =========================================================================
// TIEMPO LITÚRGICO: VENTANA CON LA EXPLICACIÓN
// =========================================================================
function currentSeasonKey() {
  const d = getTodayDate();
  const y = d.getFullYear();
  const lit = getLiturgicalSeason(dayNumber(y, d.getMonth() + 1, d.getDate()), y);
  return SEASON_INFO_KEY[lit.key] || "ordinary";
}

function appendParagraphs(parent, paragraphs, className) {
  paragraphs.forEach(text => {
    const p = document.createElement("p");
    if (className) p.className = className;
    p.textContent = text;
    parent.appendChild(p);
  });
}

function seasonBlock(info, lang, headingTag) {
  const t = UI_STRINGS[lang];
  const frag = document.createDocumentFragment();
  const h = document.createElement(headingTag);
  h.className = "serif-heading";
  h.textContent = info.name[lang];
  if (headingTag === "h2") h.id = "season-dialog-title";
  frag.appendChild(h);
  const color = document.createElement("p");
  color.className = "season-color-tag";
  const dot = document.createElement("span");
  dot.className = `season-swatch swatch-${info.color}`;
  dot.setAttribute("aria-hidden", "true");
  color.append(dot, document.createTextNode(t.seasonColorLabel.replace("{0}", COLOR_NAMES[lang][info.color])));
  frag.appendChild(color);
  const box = document.createElement("div");
  appendParagraphs(box, info.text[lang]);
  frag.appendChild(box);
  const refs = document.createElement("p");
  refs.className = "season-refs";
  refs.textContent = t.seasonCatechism.replace("{0}", info.refs);
  frag.appendChild(refs);
  return frag;
}

function renderSeasonInfo() {
  const lang = state.lang;
  const t = UI_STRINGS[lang];
  const body = document.getElementById("season-dialog-body");
  body.innerHTML = "";
  const key = currentSeasonKey();
  body.appendChild(seasonBlock(SEASON_INFO[key], lang, "h2"));

  const others = document.createElement("h3");
  others.className = "season-others-title";
  others.textContent = t.seasonOthers;
  body.appendChild(others);

  const all = [["year", LITURGICAL_YEAR_INFO]].concat(Object.keys(SEASON_INFO).map(k => [k, SEASON_INFO[k]]));
  all.forEach(([k, info]) => {
    const det = document.createElement("details");
    det.className = "season-item";
    const sum = document.createElement("summary");
    const name = document.createElement("span");
    name.textContent = k === "year" ? info.title[lang] : info.name[lang];
    sum.appendChild(name);
    if (k === key) {
      const tag = document.createElement("span");
      tag.className = "season-now";
      tag.textContent = t.seasonTodayTag;
      sum.appendChild(tag);
    }
    det.appendChild(sum);
    const inner = document.createElement("div");
    inner.className = "season-item-body";
    if (k === "year") {
      appendParagraphs(inner, [info.text[lang]]);
      const refs = document.createElement("p");
      refs.className = "season-refs";
      refs.textContent = t.seasonCatechism.replace("{0}", info.refs);
      inner.appendChild(refs);
    } else {
      inner.appendChild(seasonBlock(info, lang, "h4"));
    }
    det.appendChild(inner);
    body.appendChild(det);
  });
}

function openSeasonInfo() {
  const dlg = document.getElementById("season-dialog");
  renderSeasonInfo();
  if (typeof dlg.showModal === "function") dlg.showModal();
  else dlg.setAttribute("open", "");
  document.body.classList.add("no-scroll");
}

function closeDialog(id) {
  const dlg = document.getElementById(id);
  if (!dlg) return;
  if (typeof dlg.close === "function") dlg.close();
  else dlg.removeAttribute("open");
}

(function setupSeasonDialog() {
  const dlg = document.getElementById("season-dialog");
  if (!dlg) return;
  dlg.addEventListener("close", () => document.body.classList.remove("no-scroll"));
  // Tocar fuera de la ventana la cierra
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDialog("season-dialog"); });
})();

// =========================================================================
// EN EL CONFESIONARIO: LISTA PRIVADA, TARJETAS PARA EL SACERDOTE Y DUDAS
// Todo ocurre en la pantalla; nada se envía ni se graba.
// =========================================================================
function setBoothTab(tab) {
  state.boothTab = tab;
  renderBooth();
}

function priestCardText(card, lang) {
  return genderText((card.byLang ? card.byLang[state.lang] : card)[lang]);
}

function renderBooth() {
  const t = UI_STRINGS[state.lang];
  ["list", "cards", "faq"].forEach(tab => {
    const btn = document.getElementById(`booth-tab-${tab}`);
    const panel = document.getElementById(`booth-panel-${tab}`);
    if (!btn || !panel) return;
    const on = tab === state.boothTab;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", String(on));
    btn.tabIndex = on ? 0 : -1;
    panel.hidden = !on;
  });

  // Resumen de la lista
  const summary = document.getElementById("booth-summary");
  if (summary) {
    summary.innerHTML = "";
    const n = getMarkedQuestions().length;
    const p = document.createElement("p");
    p.className = "booth-count";
    p.textContent = n === 0 ? t.boothCountNone : n === 1 ? t.boothCountOne : t.boothCount.replace("{0}", String(n));
    summary.appendChild(p);
    const last = document.createElement("p");
    last.className = "booth-last";
    last.textContent = lastConfPhrase();
    if (state.lastConf) summary.appendChild(last);
    if (n === 0) {
      const go = document.createElement("button");
      go.className = "btn-secondary";
      go.type = "button";
      go.textContent = t.boothGoExam;
      go.setAttribute("data-action", "boothGoExam");
      summary.appendChild(go);
    }
  }

  // Tarjetas
  const grid = document.getElementById("priest-card-grid");
  if (grid) {
    grid.innerHTML = "";
    PRIEST_CARDS.forEach(card => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "priest-card-btn";
      b.setAttribute("data-action", "openPriestCard");
      b.setAttribute("data-arg", card.id);
      b.textContent = priestCardText(card, state.lang);
      grid.appendChild(b);
    });
  }

  // Dudas frecuentes
  const faq = document.getElementById("booth-faq-list");
  if (faq) {
    faq.innerHTML = "";
    BOOTH_FAQ.forEach(item => {
      const det = document.createElement("details");
      det.className = "faq-item";
      const sum = document.createElement("summary");
      const q = document.createElement("span");
      q.textContent = genderText(item.q[state.lang]);
      const plus = document.createElement("span");
      plus.className = "exam-section-plus";
      plus.setAttribute("aria-hidden", "true");
      sum.append(q, plus);
      const a = document.createElement("p");
      a.textContent = genderText(item.a[state.lang]);
      det.append(sum, a);
      faq.appendChild(det);
    });
  }
}

// Mantiene la pantalla encendida mientras se lee la lista (si el navegador lo permite)
let wakeLock = null;
async function keepScreenOn(on) {
  try {
    if (on && "wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen");
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (_) { wakeLock = null; }
}

let lastFocusBeforeOverlay = null;
function showOverlay(el, focusEl) {
  lastFocusBeforeOverlay = document.activeElement;
  el.hidden = false;
  document.body.classList.add("no-scroll");
  (focusEl || el).focus();
}

function hideOverlay(el) {
  el.hidden = true;
  if (document.getElementById("private-screen").hidden && document.getElementById("priest-card-screen").hidden) {
    document.body.classList.remove("no-scroll");
  }
  if (lastFocusBeforeOverlay && lastFocusBeforeOverlay.focus) lastFocusBeforeOverlay.focus();
}

function openPrivateScreen() {
  const t = UI_STRINGS[state.lang];
  const list = document.getElementById("private-list");
  list.innerHTML = "";
  const marked = getMarkedQuestions();
  marked.forEach(q => {
    const li = document.createElement("li");
    li.textContent = confessPhrase(q);
    list.appendChild(li);
  });
  const tip = document.getElementById("private-tip");
  tip.textContent = marked.length ? t.forgottenSins : t.noMarkedItems;
  document.getElementById("private-cover").hidden = true;
  document.getElementById("private-content").hidden = false;
  document.getElementById("private-hide-btn").textContent = t.privateHide;
  showOverlay(document.getElementById("private-screen"), document.getElementById("private-hide-btn"));
  keepScreenOn(true);
}

function closePrivateScreen() {
  keepScreenOn(false);
  hideOverlay(document.getElementById("private-screen"));
}

function togglePrivateHide() {
  const cover = document.getElementById("private-cover");
  const content = document.getElementById("private-content");
  const hide = cover.hidden;
  cover.hidden = !hide;
  content.hidden = hide;
  const t = UI_STRINGS[state.lang];
  document.getElementById("private-hide-btn").textContent = hide ? t.privateReveal : t.privateHide;
  if (hide) cover.focus();
}

function openPriestCard(id) {
  const card = PRIEST_CARDS.find(c => c.id === id);
  if (!card) return;
  const other = state.lang === "es" ? "en" : "es";
  const main = document.getElementById("priest-card-main");
  const alt = document.getElementById("priest-card-alt");
  main.textContent = priestCardText(card, state.lang);
  main.setAttribute("lang", state.lang);
  alt.textContent = priestCardText(card, other);
  alt.setAttribute("lang", other);
  const screen = document.getElementById("priest-card-screen");
  showOverlay(screen, screen.querySelector(".priest-card-close"));
  keepScreenOn(true);
}

function closePriestCard() {
  keepScreenOn(false);
  hideOverlay(document.getElementById("priest-card-screen"));
}

// Escape cierra la pantalla privada o la tarjeta
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!document.getElementById("priest-card-screen").hidden) closePriestCard();
  else if (!document.getElementById("private-screen").hidden) closePrivateScreen();
});

// Al salir de la app, la lista privada se oculta sola
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !document.getElementById("private-screen").hidden &&
      document.getElementById("private-cover").hidden) togglePrivateHide();
});

// =========================================================================
// PRIVACIDAD Y DERECHOS DE AUTOR
// =========================================================================
function renderDoc(containerId, doc) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = "";
  const head = document.createElement("div");
  head.className = "card";
  const h = document.createElement("h2");
  h.className = "serif-heading";
  h.textContent = doc.title;
  const up = document.createElement("p");
  up.className = "legal-updated";
  up.textContent = doc.updated;
  head.append(h, up);
  el.appendChild(head);
  doc.sections.forEach(([title, paragraphs]) => {
    const sec = document.createElement("section");
    sec.className = "card legal-section";
    const h3 = document.createElement("h3");
    h3.className = "card-title";
    h3.textContent = title;
    sec.appendChild(h3);
    appendParagraphs(sec, paragraphs);
    el.appendChild(sec);
  });
}

function renderLegalDocs() {
  renderDoc("privacy-content", PRIVACY_DOC[state.lang]);
  renderDoc("legal-content", LEGAL_DOC[state.lang]);
}

// =========================================================================
// TUTORIAL DE USO
// =========================================================================
function renderTutorial() {
  const container = document.getElementById("tutorial-cards-container");
  container.innerHTML = "";
  TUTORIAL_CARDS.forEach(card => {
    const el = document.createElement("div");
    el.className = "tutorial-card";
    el.innerHTML = `
      <div class="tutorial-step-num">${card.num}</div>
      <h3 class="serif-heading">${card.title[state.lang]}</h3>
      <p>${card.body[state.lang]}</p>
    `;
    container.appendChild(el);
  });
}

// =========================================================================
// ACTUALIZACION GLOBAL DE IDIOMA, DIA DE LA SEMANA Y SANTO DEL DIA
// =========================================================================
function setLanguage(lang) {
  stopSpeaking();
  state.lang = lang;
  localStorage.setItem("ceasm_lang", lang);
  document.documentElement.setAttribute("lang", lang);
  document.documentElement.setAttribute("data-lang", lang);

  document.getElementById("btn-lang-es").classList.toggle("active", lang === "es");
  document.getElementById("btn-lang-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-lang-es").setAttribute("aria-pressed", String(lang === "es"));
  document.getElementById("btn-lang-en").setAttribute("aria-pressed", String(lang === "en"));
  const status = document.getElementById("finish-confession-status");
  if (status) status.textContent = "";

  updateAllTexts();
}

function updateAllTexts() {
  const t = UI_STRINGS[state.lang];
  const now = getTodayDate();
  const dow = now.getDay();
  const dayName = DAYS_DATA[state.lang][dow];
  const monthName = MONTHS_DATA[state.lang][now.getMonth()];
  const dayNum = now.getDate();

  // Dia de la semana y Misterios del dia
  document.getElementById("header-day-text").textContent = state.lang === "es"
    ? `${dayName}, ${dayNum} de ${monthName.toLowerCase()}`
    : `${dayName}, ${monthName} ${dayNum}`;

  const autoMKey = getAutoMysteryKey();
  const autoMName = MYSTERIES[autoMKey].name[state.lang];
  document.getElementById("hero-mystery-banner").textContent = autoMName;
  document.getElementById("menu-full-cta").textContent = `${autoMName} · ${t.todayLabel}`;

  // Santo del dia y su oracion
  const saintInfo = getSaintAndLiturgyForDate(now);
  document.getElementById("saint-date-label").textContent = state.lang === "es"
    ? `${dayNum} de ${monthName}`
    : `${monthName} ${dayNum}`;
  document.getElementById("saint-name-text").textContent = saintInfo.name[state.lang];
  document.getElementById("saint-bio-text").textContent = saintInfo.bio[state.lang];
  document.getElementById("saint-prayer-text").textContent = saintInfo.prayer[state.lang];

  // Todos los elementos con data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria");
    if (t[key]) {
      el.setAttribute("aria-label", t[key]);
      el.setAttribute("title", t[key]);
    }
  });

  applyTheme();
  applyMotion();
  renderRosary();
  renderConfession();
  renderTutorial();
  renderLegalDocs();
  renderBooth();
  const dlg = document.getElementById("season-dialog");
  if (dlg && dlg.open) renderSeasonInfo();
}

function navigateTo(viewName) {
  stopSpeaking();
  state.view = viewName;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");
  if (viewName === "confessional") renderBooth();
  if (viewName === "rosary") requestAnimationFrame(fixPrayerCardHeight);
  scrollToTopNow(0);
}

// Inicializacion
(function init() {
  document.documentElement.style.setProperty("--font-scale", String(state.fontScale));
  updateFontSizeLabel();
  applyMotion();

  // Quita respuestas guardadas de versiones anteriores del examen
  Object.keys(state.examAnswers).forEach(id => {
    if (!CONF_QUESTION_MAP[id]) delete state.examAnswers[id];
  });
  saveExamAnswers();

  buildRosarySteps();
  setLanguage(state.lang);

  // Oculta los botones de audio si el navegador no puede leer en voz alta
  if (!("speechSynthesis" in window)) {
    document.querySelectorAll(".speak-btn").forEach(b => { b.hidden = true; });
  }
})();

// =========================================================================
// EVENTOS DE LA INTERFAZ (sin onclick en el HTML)
// Cada botón indica su acción con data-action y, si hace falta, data-arg.
// =========================================================================
const UI_ACTIONS = {
  navigateTo: (arg) => navigateTo(arg),
  startRosary: (arg) => startRosary(arg),
  setLanguage: (arg) => setLanguage(arg),
  setTheme: (arg) => setTheme(arg),
  changeFontSize: (arg) => changeFontSize(parseFloat(arg)),
  toggleThemePopover: () => toggleThemePopover(),
  toggleMysteryPanel: () => toggleMysteryPanel(),
  toggleSpeak: (_arg, el) => toggleSpeak(el),
  nextBead: () => nextBead(),
  prevBead: () => prevBead(),
  resetRosary: () => resetRosary(),
  confGoStep: (arg) => confGoStep(arg),
  confSetProfile: (arg) => confSetProfile(arg),
  confSetGender: (arg) => confSetGender(arg),
  confSetContrition: (arg) => confSetContrition(arg),
  answerExamQuestion: (arg) => {
    const [id, val] = arg.split(":");
    answerExamQuestion(id, val);
  },
  clearExamAnswers: () => clearExamAnswers(),
  finishConfession: () => finishConfession(),
  setAppearance: (arg) => setAppearance(arg),
  toggleReduceMotion: () => toggleReduceMotion(),
  openSeasonInfo: () => openSeasonInfo(),
  closeDialog: (arg) => closeDialog(arg),
  setLastConf: (arg) => setLastConf(arg),
  boothTab: (arg) => setBoothTab(arg),
  openPrivateScreen: () => openPrivateScreen(),
  closePrivateScreen: () => closePrivateScreen(),
  togglePrivateHide: () => togglePrivateHide(),
  openPriestCard: (arg) => openPriestCard(arg),
  closePriestCard: () => closePriestCard(),
  boothGoExam: () => { navigateTo("confession"); confGoStep("exam"); }
};

const UI_CHANGE_ACTIONS = {
  changeMysterySet: (value) => changeMysterySet(value),
  changeShortMysteryNum: (value) => changeShortMysteryNum(value)
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = UI_ACTIONS[el.getAttribute("data-action")];
  if (action) action(el.getAttribute("data-arg"), el);
});

// iPhone / iPad: evita el zoom por doble toque en cualquier parte de la pantalla.
// El zoom con dos dedos sigue disponible (accesibilidad). Un segundo toque rápido
// sobre un botón cuenta como clic normal (por ejemplo, avanzar dos cuentas seguidas).
let lastTapEnd = 0, lastMultiTouch = 0, tapStart = null;
document.addEventListener("touchstart", (e) => {
  if (e.touches.length > 1) lastMultiTouch = Date.now();
  const t0 = e.touches[0];
  tapStart = e.touches.length === 1 ? { x: t0.clientX, y: t0.clientY } : null;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  const now = Date.now();
  if (e.touches.length > 0 || now - lastMultiTouch < 500) { lastMultiTouch = now; return; }
  const t1 = e.changedTouches[0];
  const moved = !tapStart || !t1 || Math.hypot(t1.clientX - tapStart.x, t1.clientY - tapStart.y) > 10;
  if (moved) return;
  if (now - lastTapEnd <= 350 && !e.target.closest("input, textarea, select, .wheel-col")) {
    e.preventDefault();
    const target = e.target.closest("button, summary, a, label");
    if (target) target.click();
    lastTapEnd = 0;
    return;
  }
  lastTapEnd = now;
}, { passive: false });

document.addEventListener("change", (e) => {
  const el = e.target.closest("[data-change]");
  if (!el) return;
  const action = UI_CHANGE_ACTIONS[el.getAttribute("data-change")];
  if (action) action(el.value, el);
});

// Funcionamiento sin conexión (solo cuando se sirve por http/https)
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
