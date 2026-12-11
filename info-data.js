// =========================================================================
// INFORMACION DEL AÑO LITURGICO, PRIVACIDAD Y DERECHOS DE AUTOR
// Redacción propia, fiel al Catecismo de la Iglesia Católica (se citan los números).
// Se carga antes de app.js.
// =========================================================================

// Nombres de los colores litúrgicos
const COLOR_NAMES = {
  es: { purple: "morado", white: "blanco", green: "verde", red: "rojo" },
  en: { purple: "purple", white: "white", green: "green", red: "red" }
};

// Qué es el año litúrgico (se muestra al final de la ventana)
const LITURGICAL_YEAR_INFO = {
  title: { es: "¿Qué es el año litúrgico?", en: "What is the liturgical year?" },
  text: {
    es: "A lo largo de un año, la Iglesia celebra todo el misterio de Cristo: desde su Encarnación y Nacimiento hasta su Ascensión, el día de Pentecostés y la espera de su venida gloriosa. El centro de todo el año es la Pascua, y cada domingo es una pequeña Pascua.",
    en: "Over the course of a year, the Church celebrates the whole mystery of Christ: from His Incarnation and Birth to His Ascension, the day of Pentecost, and the expectation of His glorious return. The center of the whole year is Easter, and every Sunday is a little Easter."
  },
  refs: "1163-1173"
};

// Tiempos del año litúrgico, en su orden
const SEASON_INFO = {
  advent: {
    color: "purple",
    name: { es: "Tiempo de Adviento", en: "Season of Advent" },
    text: {
      es: [
        "El Adviento abre el año litúrgico. Son unas cuatro semanas en las que la Iglesia se prepara para celebrar la Navidad y, al mismo tiempo, espera con esperanza la venida gloriosa de Cristo al final de los tiempos.",
        "Es un tiempo de espera alegre, oración y conversión. Nos acompañan la Virgen María, que esperó a Jesús con amor, y san Juan Bautista, que preparó su camino. El tercer domingo, llamado Gaudete («Alegraos»), nos recuerda que el Señor está cerca."
      ],
      en: [
        "Advent opens the liturgical year. For about four weeks the Church prepares to celebrate Christmas and, at the same time, awaits in hope the glorious coming of Christ at the end of time.",
        "It is a time of joyful waiting, prayer and conversion. We are accompanied by the Virgin Mary, who awaited Jesus with love, and by Saint John the Baptist, who prepared His way. The third Sunday, called Gaudete (\"Rejoice\"), reminds us that the Lord is near."
      ]
    },
    refs: "524, 1095"
  },
  christmas: {
    color: "white",
    name: { es: "Tiempo de Navidad", en: "Christmas Season" },
    text: {
      es: [
        "Celebra que el Hijo de Dios se hizo hombre y nació de la Virgen María en Belén para salvarnos. Comienza la noche del 24 de diciembre y termina con la fiesta del Bautismo del Señor.",
        "Incluye la fiesta de la Sagrada Familia, la solemnidad de Santa María, Madre de Dios (1 de enero) y la Epifanía, cuando Jesús se manifiesta a todos los pueblos en los Magos de Oriente."
      ],
      en: [
        "It celebrates that the Son of God became man and was born of the Virgin Mary in Bethlehem to save us. It begins on the night of December 24 and ends with the feast of the Baptism of the Lord.",
        "It includes the feast of the Holy Family, the solemnity of Mary, Mother of God (January 1), and the Epiphany, when Jesus is revealed to all nations in the Magi from the East."
      ]
    },
    refs: "456-460, 525-528"
  },
  ordinary: {
    color: "green",
    name: { es: "Tiempo Ordinario", en: "Ordinary Time" },
    text: {
      es: [
        "Son 33 o 34 semanas repartidas en dos partes: desde el Bautismo del Señor hasta el Miércoles de Ceniza, y desde Pentecostés hasta el Adviento. Su nombre viene de que las semanas se cuentan en orden (primera, segunda, tercera…).",
        "No es un tiempo sin importancia: la Iglesia recorre la vida pública de Jesús, sus enseñanzas y sus milagros, y nos invita a crecer en la fe en la vida de cada día. El verde es el color de la esperanza. Termina con la solemnidad de Jesucristo, Rey del Universo."
      ],
      en: [
        "These are 33 or 34 weeks in two parts: from the Baptism of the Lord to Ash Wednesday, and from Pentecost to Advent. Its name comes from the weeks being counted in order (first, second, third…).",
        "It is not an unimportant time: the Church walks through the public life of Jesus, His teachings and His miracles, and invites us to grow in faith in everyday life. Green is the color of hope. It ends with the solemnity of Our Lord Jesus Christ, King of the Universe."
      ]
    },
    refs: "1163-1173"
  },
  lent: {
    color: "purple",
    name: { es: "Tiempo de Cuaresma", en: "Season of Lent" },
    text: {
      es: [
        "Cuarenta días de preparación para la Pascua que comienzan el Miércoles de Ceniza. Recuerdan los cuarenta días de Jesús en el desierto, donde oró, ayunó y venció la tentación.",
        "La Iglesia nos invita a la oración, el ayuno y la limosna, y a volver a Dios con todo el corazón. Es un momento especial para confesarse. El Miércoles de Ceniza y el Viernes Santo son días de ayuno y abstinencia, y los viernes de Cuaresma, de abstinencia de carne. El cuarto domingo, llamado Laetare («Alégrate»), anuncia que la Pascua está cerca."
      ],
      en: [
        "Forty days of preparation for Easter that begin on Ash Wednesday. They recall the forty days Jesus spent in the desert, where He prayed, fasted and overcame temptation.",
        "The Church invites us to prayer, fasting and almsgiving, and to return to God with all our heart. It is a special time to go to confession. Ash Wednesday and Good Friday are days of fasting and abstinence, and the Fridays of Lent are days of abstinence from meat. The fourth Sunday, called Laetare (\"Rejoice\"), announces that Easter is near."
      ]
    },
    refs: "538-540, 1434, 1438"
  },
  holyWeek: {
    color: "purple",
    name: { es: "Semana Santa", en: "Holy Week" },
    text: {
      es: [
        "Comienza el Domingo de Ramos, cuando Jesús entra en Jerusalén aclamado por el pueblo. Durante estos días la Iglesia acompaña al Señor en los últimos momentos antes de su Pasión.",
        "Es la semana más importante del año: culmina en el Triduo Pascual, donde celebramos la muerte y la resurrección de Cristo. El Domingo de Ramos se usa el color rojo."
      ],
      en: [
        "It begins on Palm Sunday, when Jesus enters Jerusalem acclaimed by the people. During these days the Church accompanies the Lord in the last moments before His Passion.",
        "It is the most important week of the year: it culminates in the Easter Triduum, when we celebrate the death and resurrection of Christ. Red is used on Palm Sunday."
      ]
    },
    refs: "559-560, 1169"
  },
  triduum: {
    color: "white",
    name: { es: "Triduo Pascual", en: "Easter Triduum" },
    text: {
      es: [
        "Son los tres días más santos del año. Comienzan el Jueves Santo con la Misa de la Cena del Señor, en la que Jesús instituyó la Eucaristía y el sacerdocio; siguen con la Pasión del Señor el Viernes Santo y el silencio del Sábado Santo junto al sepulcro.",
        "Llegan a su cumbre en la Vigilia Pascual y el Domingo de Resurrección. Forman un solo misterio: la Pascua de Cristo, su paso de la muerte a la vida. Se usa el blanco el Jueves Santo y en la Vigilia, y el rojo el Viernes Santo."
      ],
      en: [
        "These are the three holiest days of the year. They begin on Holy Thursday with the Mass of the Lord's Supper, when Jesus instituted the Eucharist and the priesthood; they continue with the Lord's Passion on Good Friday and the silence of Holy Saturday at the tomb.",
        "They reach their summit in the Easter Vigil and Easter Sunday. They form one single mystery: the Passover of Christ, His passing from death to life. White is used on Holy Thursday and at the Vigil, and red on Good Friday."
      ]
    },
    refs: "1168-1169, 1337-1340"
  },
  easter: {
    color: "white",
    name: { es: "Tiempo Pascual", en: "Easter Time" },
    text: {
      es: [
        "Cincuenta días de alegría, desde el Domingo de Resurrección hasta Pentecostés, que se viven como un solo gran día de fiesta: ¡Cristo ha vencido a la muerte! La Pascua es «la fiesta de las fiestas».",
        "Incluye la Octava de Pascua, la Ascensión del Señor al cielo y termina con Pentecostés, cuando el Espíritu Santo desciende sobre los Apóstoles reunidos con María. En Pentecostés se usa el color rojo."
      ],
      en: [
        "Fifty days of joy, from Easter Sunday to Pentecost, lived as one great day of celebration: Christ has conquered death! Easter is \"the feast of feasts.\"",
        "It includes the Octave of Easter and the Ascension of the Lord into heaven, and it ends with Pentecost, when the Holy Spirit descends upon the Apostles gathered with Mary. Red is used on Pentecost."
      ]
    },
    refs: "638-658, 731-732, 1169"
  }
};

// Clave de getLiturgicalSeason() -> entrada de SEASON_INFO
const SEASON_INFO_KEY = {
  advent: "advent", christmas: "christmas", ordinary: "ordinary", lent: "lent",
  holyWeek: "holyWeek", triduum: "triduum", easterOctave: "easter", easter: "easter"
};

// =========================================================================
// PRIVACIDAD Y DERECHOS DE AUTOR (cada sección: título y párrafos)
// =========================================================================
const PRIVACY_DOC = {
  es: {
    title: "Política de privacidad",
    updated: "Última actualización: diciembre de 2026",
    sections: [
      ["En resumen", [
        "Catholic EASM no recoge, no vende y no comparte datos personales. No tiene cuentas de usuario, anuncios, cookies de seguimiento ni herramientas de analítica."
      ]],
      ["Qué se guarda y dónde", [
        "Solo en tu dispositivo, en el almacenamiento local del navegador: el idioma, el tamaño de letra, la apariencia, el color litúrgico y la preferencia de animaciones; el perfil y el género elegidos para el examen; tus respuestas del examen y el tiempo de tu última confesión.",
        "Nada de esto se envía a internet, ni al autor, ni a terceros."
      ]],
      ["Cómo borrar tus datos", [
        "Usa «Borrar respuestas» en el paso 2 de la Confesión o «Borrar mis respuestas» en el paso 4. También puedes borrar los datos del sitio desde los ajustes de tu navegador o eliminar la app de tu pantalla de inicio."
      ]],
      ["Lectura en voz alta", [
        "El botón «Escuchar» usa las voces de tu propio dispositivo. Según tu sistema o navegador, el proveedor de la voz podría procesar el texto. La app solo lee oraciones y textos generales; nunca lee en voz alta tu lista de pecados."
      ]],
      ["Funcionamiento sin conexión", [
        "La app guarda sus propios archivos (páginas, estilos, fuentes e íconos) para funcionar sin internet. Esa copia no contiene tus respuestas."
      ]],
      ["Alojamiento", [
        "La app se publica con GitHub Pages. Al descargar sus archivos, GitHub puede registrar datos técnicos, como tu dirección IP, según su propia política de privacidad. La app no añade ningún otro servicio externo."
      ]],
      ["Menores de edad", [
        "Como la app no pide ni guarda datos personales en ningún servidor, pueden usarla niños y jóvenes, idealmente con la guía de sus padres o catequistas."
      ]],
      ["Cambios", [
        "Si esta política cambia, se actualizará en esta misma página con una nueva fecha."
      ]]
    ]
  },
  en: {
    title: "Privacy policy",
    updated: "Last updated: December 2026",
    sections: [
      ["In short", [
        "Catholic EASM does not collect, sell or share personal data. It has no user accounts, ads, tracking cookies or analytics tools."
      ]],
      ["What is stored and where", [
        "Only on your device, in the browser's local storage: your language, text size, appearance, liturgical color and animation preference; the profile and gender chosen for the examination; your examination answers and the time since your last confession.",
        "None of this is sent over the internet, to the author or to third parties."
      ]],
      ["How to delete your data", [
        "Use \"Clear answers\" in step 2 of Confession or \"Delete my answers\" in step 4. You can also clear the site's data in your browser settings or remove the app from your home screen."
      ]],
      ["Reading aloud", [
        "The \"Listen\" button uses your own device's voices. Depending on your system or browser, the voice provider may process the text. The app only reads prayers and general texts; it never reads your list of sins aloud."
      ]],
      ["Offline use", [
        "The app stores its own files (pages, styles, fonts and icons) so it works without internet. That copy does not contain your answers."
      ]],
      ["Hosting", [
        "The app is published with GitHub Pages. When its files are downloaded, GitHub may log technical data, such as your IP address, under its own privacy policy. The app adds no other external service."
      ]],
      ["Children", [
        "Because the app does not ask for or store personal data on any server, children and young people can use it, ideally with the guidance of their parents or catechists."
      ]],
      ["Changes", [
        "If this policy changes, it will be updated on this same page with a new date."
      ]]
    ]
  }
};

const LEGAL_DOC = {
  es: {
    title: "Derechos de autor y licencias",
    updated: "© 2026 Ezequiel A. Soto Montañez",
    sections: [
      ["Autor", [
        "Catholic EASM fue creada por Ezequiel A. Soto Montañez. Es una iniciativa personal para ayudar a rezar y a prepararse para la Confesión; no es una publicación oficial de la Iglesia Católica ni de ninguna diócesis."
      ]],
      ["Código de la app", [
        "El código se distribuye con la licencia MIT (archivo LICENSE del proyecto). Puedes usarlo, copiarlo y modificarlo conservando el aviso de derechos de autor. Se ofrece «tal cual», sin garantías de ningún tipo."
      ]],
      ["Oraciones y contenido", [
        "Las oraciones del Rosario son oraciones tradicionales de la Iglesia, de dominio público. Las descripciones, el examen de conciencia y las demás explicaciones son de redacción propia y citan el Catecismo de la Iglesia Católica por su número.",
        "Ante cualquier duda de fe o de moral, consulta a un sacerdote o el Catecismo."
      ]],
      ["Fuentes tipográficas", [
        "Plus Jakarta Sans: Copyright 2020 The Plus Jakarta Sans Project Authors. Fraunces: Copyright 2020 The Fraunces Project Authors. Ambas se usan bajo la licencia SIL Open Font License 1.1, incluida con la app."
      ]]
    ]
  },
  en: {
    title: "Copyright and licenses",
    updated: "© 2026 Ezequiel A. Soto Montañez",
    sections: [
      ["Author", [
        "Catholic EASM was created by Ezequiel A. Soto Montañez. It is a personal initiative to help people pray and prepare for Confession; it is not an official publication of the Catholic Church or of any diocese."
      ]],
      ["App code", [
        "The code is distributed under the MIT License (the project's LICENSE file). You may use, copy and modify it as long as you keep the copyright notice. It is provided \"as is\", without warranty of any kind."
      ]],
      ["Prayers and content", [
        "The prayers of the Rosary are traditional prayers of the Church, in the public domain. The descriptions, the examination of conscience and the other explanations are original writing and cite the Catechism of the Catholic Church by paragraph number.",
        "For any question of faith or morals, ask a priest or consult the Catechism."
      ]],
      ["Typefaces", [
        "Plus Jakarta Sans: Copyright 2020 The Plus Jakarta Sans Project Authors. Fraunces: Copyright 2020 The Fraunces Project Authors. Both are used under the SIL Open Font License 1.1, included with the app."
      ]]
    ]
  }
};
