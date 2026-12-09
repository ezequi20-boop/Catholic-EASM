// ==================== ORACIONES COMPLETAS DEL SANTO ROSARIO ====================
const ORACIONES_ROSARIO = {
  credo: {
    titulo: {
      ES: "Señal de la Cruz y Credo de los Apóstoles",
      EN: "Sign of the Cross & Apostles' Creed"
    },
    texto: {
      ES: `Por la señal de la Santa Cruz, de nuestros enemigos líbranos, Señor, Dios nuestro. En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.

Creo en Dios, Padre Todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre Todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos.

Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.`,
      EN: `In the name of the Father, and of the Son, and of the Holy Spirit. Amen.

I believe in God, the Father Almighty, Creator of heaven and earth, and in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father Almighty; from there He will come to judge the living and the dead.

I believe in the Holy Spirit, the Holy Catholic Church, the communion of Saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.`
    }
  },
  padreNuestro: {
    titulo: {
      ES: "Padre Nuestro",
      EN: "Our Father"
    },
    texto: {
      ES: `Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo.

Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.`,
      EN: `Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.

Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.`
    }
  },
  aveMaria: {
    titulo: {
      ES: "Avemaría",
      EN: "Hail Mary"
    },
    texto: {
      ES: `Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita Tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús.

Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.`,
      EN: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.

Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`
    }
  },
  gloria: {
    titulo: {
      ES: "Gloria al Padre y Oración de Fátima",
      EN: "Glory Be & Fatima Prayer"
    },
    texto: {
      ES: `Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.

Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia. Amén.`,
      EN: `Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.

O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those in most need of Thy mercy. Amen.`
    }
  },
  gloriaIntro: {
    titulo: {
      ES: "Gloria al Padre",
      EN: "Glory Be"
    },
    texto: {
      ES: `Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.`,
      EN: `Glory be to the Father, and to the Son, and to the Holy Spirit.
As it was in the beginning, is now, and ever shall be, world without end. Amen.`
    }
  },
  salve: {
    titulo: {
      ES: "La Salve (Oración Final)",
      EN: "Hail, Holy Queen (Closing Prayer)"
    },
    texto: {
      ES: `Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A Ti llamamos los desterrados hijos de Eva; a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas.

Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce siempre Virgen María!

Ruega por nosotros, Santa Madre de Dios, para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén.`,
      EN: `Hail, Holy Queen, Mother of Mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears.

Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.

Pray for us, O Holy Mother of God, that we may be made worthy of the promises of Christ. Amen.`
    }
  }
};

// ==================== DÍAS Y MISTERIOS CON LECTURAS ====================
const DIAS_ORDEN = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"];

const DIAS_DATA = {
  lunes:     { ES: "Lunes",     EN: "Monday",    misterio: "gozosos" },
  martes:    { ES: "Martes",    EN: "Tuesday",   misterio: "dolorosos" },
  miercoles: { ES: "Miércoles", EN: "Wednesday", misterio: "gloriosos" },
  jueves:    { ES: "Jueves",    EN: "Thursday",  misterio: "luminosos" },
  viernes:   { ES: "Viernes",   EN: "Friday",    misterio: "dolorosos" },
  sabado:    { ES: "Sábado",    EN: "Saturday",  misterio: "gozosos" },
  domingo:   { ES: "Domingo",   EN: "Sunday",    misterio: "gloriosos" }
};

const MISTERIOS_DATA = {
  gozosos: {
    titulo: { ES: "Misterios Gozosos", EN: "Joyful Mysteries" },
    misterios: [
      {
        titulo: { ES: "1. La Encarnación del Hijo de Dios", EN: "1. The Annunciation of the Lord" },
        cita: { ES: "San Lucas 1, 26-38", EN: "Luke 1:26-38" },
        lectura: {
          ES: "El ángel Gabriel fue enviado por Dios a una virgen llamada María. Al entrar, le dijo: «Alégrate, llena de gracia, el Señor está contigo... Concebirás y darás a luz un hijo, y le pondrás por nombre Jesús». María respondió: «He aquí la esclava del Señor; hágase en mí según tu palabra».",
          EN: "The angel Gabriel was sent from God to a virgin named Mary. He said to her: “Hail, full of grace, the Lord is with you... You will conceive and bear a son, and you shall call his name Jesus.” Mary said: “Behold, I am the handmaid of the Lord; let it be to me according to your word.”"
        }
      },
      {
        titulo: { ES: "2. La Visitación de Nuestra Señora a Santa Isabel", EN: "2. The Visitation of Mary to Elizabeth" },
        cita: { ES: "San Lucas 1, 39-45", EN: "Luke 1:39-45" },
        lectura: {
          ES: "María se puso en camino y fue deprisa a la montaña, a casa de Zacarías, y saludó a Isabel. Apenas oyó Isabel el saludo de María, saltó el niño en su seno y exclamó llena del Espíritu Santo: «¡Bendita tú entre las mujeres y bendito el fruto de tu vientre!».",
          EN: "Mary arose and went with haste into the hill country to the house of Zechariah, and greeted Elizabeth. When Elizabeth heard the greeting of Mary, the babe leaped in her womb, and she exclaimed: “Blessed are you among women, and blessed is the fruit of your womb!”"
        }
      },
      {
        titulo: { ES: "3. El Nacimiento del Hijo de Dios en Belén", EN: "3. The Nativity of Our Lord" },
        cita: { ES: "San Lucas 2, 1-14", EN: "Luke 2:1-14" },
        lectura: {
          ES: "Mientras estaban en Belén, se cumplieron los días de su alumbramiento, y dio a luz a su hijo primogénito, lo envolvió en pañales y lo acostó en un pesebre, porque no tenían sitio en la posada. Un ángel anunció a los pastores: «Os ha nacido hoy un Salvador, que es el Cristo Señor».",
          EN: "While they were in Bethlehem, the time came for her to be delivered. And she gave birth to her first-born son and wrapped him in swaddling cloths, and laid him in a manger, because there was no place for them in the inn."
        }
      },
      {
        titulo: { ES: "4. La Presentación de Jesús en el Templo", EN: "4. The Presentation of Jesus in the Temple" },
        cita: { ES: "San Lucas 2, 22-35", EN: "Luke 2:22-35" },
        lectura: {
          ES: "Llevaron a Jesús a Jerusalén para presentarlo al Señor. El anciano Simeón lo tomó en sus brazos y bendijo a Dios diciendo: «Ahora, Señor, puedes dejar que tu siervo muera en paz, porque mis ojos han visto a tu Salvador, luz para alumbrar a las naciones».",
          EN: "They brought Jesus up to Jerusalem to present him to the Lord. Simeon took him up in his arms and blessed God, saying: “Lord, now let your servant depart in peace, for my eyes have seen your salvation, a light for revelation to the Gentiles.”"
        }
      },
      {
        titulo: { ES: "5. El Niño Jesús perdido y hallado en el Templo", EN: "5. The Finding of Jesus in the Temple" },
        cita: { ES: "San Lucas 2, 41-52", EN: "Luke 2:41-52" },
        lectura: {
          ES: "Al cabo de tres días lo encontraron en el Templo, sentado en medio de los maestros, escuchándolos y haciéndoles preguntas. Jesús les dijo: «¿Por qué me buscabais? ¿No sabíais que yo debía estar en las cosas de mi Padre?».",
          EN: "After three days they found him in the temple, sitting among the teachers, listening to them and asking them questions. Jesus said to them: “How is it that you sought me? Did you not know that I must be in my Father's house?”"
        }
      }
    ]
  },
  dolorosos: {
    titulo: { ES: "Misterios Dolorosos", EN: "Sorrowful Mysteries" },
    misterios: [
      {
        titulo: { ES: "1. La Oración de Jesús en el Huerto", EN: "1. The Agony in the Garden" },
        cita: { ES: "San Mateo 26, 36-46", EN: "Matthew 26:36-46" },
        lectura: {
          ES: "Jesús fue con sus discípulos a Getsemaní y comenzó a sentir tristeza y angustia. Postrado rostro en tierra, oraba diciendo: «Padre mío, si es posible, que pase de mí este cáliz; pero no se haga lo que yo quiero, sino lo que quieres tú».",
          EN: "Jesus went with them to Gethsemane and began to be sorrowful and troubled. Falling on his face he prayed: “My Father, if it be possible, let this cup pass from me; nevertheless, not as I will, but as you will.”"
        }
      },
      {
        titulo: { ES: "2. La Flagelación del Señor", EN: "2. The Scourging at the Pillar" },
        cita: { ES: "San Juan 19, 1", EN: "John 19:1" },
        lectura: {
          ES: "Entonces Pilato tomó a Jesús y mandó azotarlo. El Señor soportó en silencio los golpes y el dolor por amor a nosotros, cumpliendo la profecía: «Él soportó nuestros sufrimientos y aguantó nuestros dolores; sus heridas nos han curado».",
          EN: "Then Pilate took Jesus and scourged him. Our Lord endured the blows in silence out of love for us, fulfilling the scripture: “Upon him was the chastisement that made us whole, and with his stripes we are healed.”"
        }
      },
      {
        titulo: { ES: "3. La Coronación de espinas", EN: "3. The Crowning with Thorns" },
        cita: { ES: "San Mateo 27, 27-31", EN: "Matthew 27:27-31" },
        lectura: {
          ES: "Los soldados trenzaron una corona de espinas, se la pusieron en la cabeza y le colocaron una caña en su mano derecha; doblando la rodilla delante de él, se burlaban diciendo: «¡Salve, Rey de los judíos!».",
          EN: "The soldiers plaited a crown of thorns and put it on his head, and put a reed in his right hand. Kneeling before him they mocked him, saying: “Hail, King of the Jews!”"
        }
      },
      {
        titulo: { ES: "4. Jesús con la Cruz a cuestas", EN: "4. The Carrying of the Cross" },
        cita: { ES: "San Lucas 23, 26-32", EN: "Luke 23:26-32" },
        lectura: {
          ES: "Cargando con su cruz, Jesús salió hacia el lugar llamado Calvario. En el camino obligaron a Simón de Cirene a llevar la cruz detrás de Jesús, mientras una gran multitud y mujeres lloraban por Él.",
          EN: "Bearing his own cross, Jesus went out to the place called Calvary. As they led him away, they seized Simon of Cyrene and laid on him the cross, to carry it behind Jesus."
        }
      },
      {
        titulo: { ES: "5. La Crucifixión y Muerte de Nuestro Señor", EN: "5. The Crucifixion and Death of Our Lord" },
        cita: { ES: "San Juan 19, 25-30", EN: "John 19:25-30" },
        lectura: {
          ES: "Junto a la cruz de Jesús estaba su Madre. Jesús dijo a su Madre: «Mujer, ahí tienes a tu hijo», y al discípulo: «Ahí tienes a tu madre». Después, clamando con fuerte voz, dijo: «Padre, en tus manos encomiendo mi espíritu», y expiró.",
          EN: "Standing by the cross of Jesus was his mother. Jesus said to his mother: “Woman, behold your son!” and to the disciple: “Behold your mother!” Then crying with a loud voice he said: “Father, into thy hands I commit my spirit!” and breathed his last."
        }
      }
    ]
  },
  gloriosos: {
    titulo: { ES: "Misterios Gloriosos", EN: "Glorious Mysteries" },
    misterios: [
      {
        titulo: { ES: "1. La Resurrección del Señor", EN: "1. The Resurrection of the Lord" },
        cita: { ES: "San Marcos 16, 1-8", EN: "Mark 16:1-8" },
        lectura: {
          ES: "Muy de madrugada, el primer día de la semana, fueron al sepulcro. Un joven vestido de blanco les dijo: «No os asustéis. Buscáis a Jesús Nazareno, el crucificado; ha resucitado, no está aquí. Ved el lugar donde lo pusieron».",
          EN: "Very early on the first day of the week they went to the tomb. A young man dressed in a white robe said to them: “Do not be amazed; you seek Jesus of Nazareth, who was crucified. He has risen, he is not here.”"
        }
      },
      {
        titulo: { ES: "2. La Ascensión del Señor", EN: "2. The Ascension of the Lord" },
        cita: { ES: "Hechos 1, 6-11", EN: "Acts 1:6-11" },
        lectura: {
          ES: "Jesús los sacó hasta cerca de Betania y, levantando sus manos, los bendijo. Mientras los bendecía, se separó de ellos y fue llevado al cielo, sentándose a la derecha de Dios Padre.",
          EN: "He led them out as far as Bethany, and lifting up his hands he blessed them. While he blessed them, he parted from them and was carried up into heaven."
        }
      },
      {
        titulo: { ES: "3. La Venida del Espíritu Santo", EN: "3. The Descent of the Holy Spirit" },
        cita: { ES: "Hechos 2, 1-4", EN: "Acts 2:1-4" },
        lectura: {
          ES: "Al llegar el día de Pentecostés, estaban todos reunidos en el mismo lugar junto con María, la Madre de Jesús. Aparecieron lenguas como de fuego que se posaron sobre cada uno de ellos, y quedaron todos llenos del Espíritu Santo.",
          EN: "When the day of Pentecost had come, they were all together in one place with Mary the mother of Jesus. Tongues as of fire appeared and rested on each one of them, and they were all filled with the Holy Spirit."
        }
      },
      {
        titulo: { ES: "4. La Asunción de Nuestra Señora a los Cielos", EN: "4. The Assumption of Mary into Heaven" },
        cita: { ES: "San Lucas 1, 46-50", EN: "Luke 1:46-50" },
        lectura: {
          ES: "Terminado el curso de su vida terrena, la Inmaculada Madre de Dios fue asunta en cuerpo y alma a la gloria celestial. «Proclama mi alma la grandeza del Señor, porque el Poderoso ha hecho obras grandes por mí».",
          EN: "Having completed the course of her earthly life, the Immaculate Mother of God was assumed body and soul into heavenly glory. “My soul magnifies the Lord, for he who is mighty has done great things for me.”"
        }
      },
      {
        titulo: { ES: "5. La Coronación de la Santísima Virgen", EN: "5. The Coronation of the Blessed Virgin Mary" },
        cita: { ES: "Apocalipsis 12, 1", EN: "Revelation 12:1" },
        lectura: {
          ES: "Apareció en el cielo una gran señal: una Mujer vestida del sol, con la luna bajo sus pies, y una corona de doce estrellas sobre su cabeza. María reina junto a Cristo como Madre e intercesora nuestra.",
          EN: "A great portent appeared in heaven, a woman clothed with the sun, with the moon under her feet, and on her head a crown of twelve stars. Mary reigns beside Christ as our Mother and intercessor."
        }
      }
    ]
  },
  luminosos: {
    titulo: { ES: "Misterios Luminosos", EN: "Luminous Mysteries" },
    misterios: [
      {
        titulo: { ES: "1. El Bautismo de Jesús en el Jordán", EN: "1. The Baptism of Jesus in the Jordan" },
        cita: { ES: "San Mateo 3, 13-17", EN: "Matthew 3:13-17" },
        lectura: {
          ES: "Apenas se bautizó Jesús, salió del agua; se abrieron los cielos y vio que el Espíritu de Dios bajaba como una paloma y venía sobre Él. Y una voz del cielo decía: «Este es mi Hijo amado, en quien me complazco».",
          EN: "When Jesus was baptized, he went up immediately from the water, and behold, the heavens were opened and the Spirit of God descended like a dove upon him; and a voice from heaven said: “This is my beloved Son, with whom I am well pleased.”"
        }
      },
      {
        titulo: { ES: "2. La Autorrevelación en las bodas de Caná", EN: "2. The Wedding Feast at Cana" },
        cita: { ES: "San Juan 2, 1-11", EN: "John 2:1-11" },
        lectura: {
          ES: "Faltó el vino en la boda y la Madre de Jesús le dijo: «No tienen vino». Luego dijo a los sirvientes: «Haced lo que Él os diga». Jesús convirtió el agua en el mejor vino, manifestando su gloria.",
          EN: "When the wine gave out, the mother of Jesus said to him: “They have no wine.” His mother said to the servants: “Do whatever he tells you.” Jesus turned the water into the finest wine, manifesting his glory."
        }
      },
      {
        titulo: { ES: "3. El Anuncio del Reino de Dios", EN: "3. The Proclamation of the Kingdom of God" },
        cita: { ES: "San Marcos 1, 14-15", EN: "Mark 1:14-15" },
        lectura: {
          ES: "Jesús marchó a Galilea a proclamar el Evangelio de Dios, diciendo: «Se ha cumplido el tiempo y está cerca el Reino de Dios. Convertíos y creed en el Evangelio».",
          EN: "Jesus came into Galilee, preaching the gospel of God, and saying: “The time is fulfilled, and the kingdom of God is at hand; repent, and believe in the gospel.”"
        }
      },
      {
        titulo: { ES: "4. La Transfiguración del Señor", EN: "4. The Transfiguration of the Lord" },
        cita: { ES: "San Lucas 9, 28-36", EN: "Luke 9:28-36" },
        lectura: {
          ES: "Mientras Jesús oraba, el aspecto de su rostro cambió y sus vestidos brillaban de blancos. Desde la nube se oyó una voz que decía: «Este es mi Hijo, el Elegido; escuchadlo».",
          EN: "As Jesus was praying, the appearance of his countenance was altered, and his raiment became dazzling white. A voice came out of the cloud, saying: “This is my Son, my Chosen; listen to him!”"
        }
      },
      {
        titulo: { ES: "5. La Institución de la Eucaristía", EN: "5. The Institution of the Eucharist" },
        cita: { ES: "San Lucas 22, 14-20", EN: "Luke 22:14-20" },
        lectura: {
          ES: "Tomó pan, dio gracias, lo partió y se lo dio diciendo: «Esto es mi cuerpo, que se entrega por vosotros; haced esto en memoria mía». De igual modo tomó el cáliz diciendo: «Este cáliz es la nueva alianza en mi sangre».",
          EN: "He took bread, and when he had given thanks he broke it and gave it to them, saying: “This is my body which is given for you. Do this in remembrance of me.” Likewise he took the cup saying: “This cup is the new covenant in my blood.”"
        }
      }
    ]
  }
};

// ==================== DATOS DE CONFESIÓN ====================
const CONFESSION_DATA = {
  profiles: [
    {
      id: "anyone",
      label: { ES: "Para Todos", EN: "For Anyone" },
      sections: [
        {
          title: { ES: "En mi relación con Dios", EN: "In my relationship with God" },
          items: [
            { q: { ES: "¿He asistido fielmente a Misa los domingos y días de precepto?", EN: "Have I faithfully attended Mass on Sundays and Holy Days of Obligation?" }, s: { ES: "No he asistido fielmente a Misa los domingos y días de precepto.", EN: "I have not faithfully attended Mass on Sundays and Holy Days of Obligation." } },
            { q: { ES: "¿He usado el nombre del Señor con respeto y reverencia?", EN: "Have I used the Lord's name respectfully and reverently?" }, s: { ES: "No he usado el nombre del Señor con respeto y reverencia.", EN: "I have not used the Lord's name respectfully and reverently." } },
            { q: { ES: "¿Me he esforzado por orar cada día, agradeciendo a Dios sus bendiciones?", EN: "Have I made a decent effort to pray every day, thanking God for his blessings?" }, s: { ES: "No me he esforzado por orar cada día y agradecer a Dios.", EN: "I have not made a decent effort to pray every day and thank God." } },
            { q: { ES: "¿He guardado resentimiento o falta de confianza hacia Dios en las pruebas?", EN: "Have I held resentment or lack of trust toward God during trials?" }, s: { ES: "He guardado resentimiento o falta de confianza hacia Dios.", EN: "I have held resentment or lack of trust toward God." } }
          ]
        },
        {
          title: { ES: "En mi relación con los demás", EN: "In my relationship with others" },
          items: [
            { q: { ES: "¿He evitado las mentiras, los chismes, la calumnia y la difamación?", EN: "Have I avoided lies, gossip, calumny, and slander?" }, s: { ES: "He mentido, chismeado o hablado mal de otros.", EN: "I have lied, gossiped, or spoken ill of others." } },
            { q: { ES: "¿He evitado juzgar con dureza o guardar rencor contra alguien?", EN: "Have I avoided judging harshly or holding grudges against anyone?" }, s: { ES: "He juzgado con dureza y he guardado rencor.", EN: "I have judged harshly and held grudges." } },
            { q: { ES: "¿He perdonado de corazón a quienes me han ofendido o herido?", EN: "Have I forgiven those who have offended or hurt me?" }, s: { ES: "No he perdonado a quienes me han ofendido o herido.", EN: "I have not forgiven those who have offended or hurt me." } },
            { q: { ES: "¿He sido paciente, amable y respetuoso con mi familia y quienes me cuidan o rodean?", EN: "Have I been patient, kind, and respectful toward my family and those around me?" }, s: { ES: "He sido impaciente, áspero o poco respetuoso con mi familia y quienes me rodean.", EN: "I have been impatient, harsh, or disrespectful toward my family and those around me." } },
            { q: { ES: "¿Me he esforzado por ayudar a los necesitados y consolar a los tristes?", EN: "Have I made an effort to help those in need and comfort the sorrowful?" }, s: { ES: "No me he esforzado por ayudar a los necesitados.", EN: "I have not made an effort to help those in need." } }
          ]
        },
        {
          title: { ES: "En cómo me trato a mí mismo", EN: "In how I treat myself" },
          items: [
            { q: { ES: "¿He cuidado con gratitud mi salud física, emocional y espiritual?", EN: "Have I cared with gratitude for my physical, emotional, and spiritual health?" }, s: { ES: "No he cuidado adecuadamente mi salud física, emocional o espiritual.", EN: "I have not properly cared for my physical, emotional, or spiritual health." } },
            { q: { ES: "¿He evitado la envidia, la queja constante o el egoísmo?", EN: "Have I avoided envy, constant complaining, or selfishness?" }, s: { ES: "He caído en la envidia, la queja constante o el egoísmo.", EN: "I have given in to envy, constant complaining, or selfishness." } },
            { q: { ES: "¿He custodiado mis pensamientos y mi vista evitando contenidos impuros?", EN: "Have I guarded my thoughts and eyes from impure content?" }, s: { ES: "No he custodiado mis pensamientos ni mi vista.", EN: "I have not guarded my thoughts or my eyes." } }
          ]
        }
      ]
    },
    {
      id: "married",
      label: { ES: "Casados / Familia", EN: "Married / Family" },
      sections: [
        {
          title: { ES: "Con mi cónyuge y familia", EN: "With my spouse and family" },
          items: [
            { q: { ES: "¿He sido afectuoso, paciente y atento con mi cónyuge?", EN: "Have I been affectionate, patient, and attentive to my spouse?" }, s: { ES: "No he sido suficientemente afectuoso, paciente ni atento con mi cónyuge.", EN: "I have not been sufficiently affectionate, patient, or attentive to my spouse." } },
            { q: { ES: "¿He perdonado las faltas de mi cónyuge y evitado discusiones por orgullo?", EN: "Have I forgiven my spouse's faults and avoided arguments out of pride?" }, s: { ES: "He guardado resentimiento o discutido por orgullo con mi cónyuge.", EN: "I have held resentment or argued out of pride with my spouse." } },
            { q: { ES: "¿He rezado con mi familia y dado buen ejemplo cristiano a mis hijos y nietos?", EN: "Have I prayed with my family and given a good Christian example to my children and grandchildren?" }, s: { ES: "No he rezado con mi familia ni dado suficiente ejemplo cristiano.", EN: "I have not prayed with my family or given enough Christian example." } }
          ]
        }
      ]
    },
    {
      id: "singles",
      label: { ES: "Solteros", EN: "Singles" },
      sections: [
        {
          title: { ES: "Vida cristiana y servicio", EN: "Christian life and service" },
          items: [
            { q: { ES: "¿He vivido la castidad en pensamientos, palabras y obras?", EN: "Have I lived chastity in thoughts, words, and deeds?" }, s: { ES: "No he vivido la castidad en pensamientos, palabras u obras.", EN: "I have not lived chastity in thoughts, words, or deeds." } },
            { q: { ES: "¿He sido honesto y responsable en mi trabajo y deberes?", EN: "Have I been honest and responsible in my work and duties?" }, s: { ES: "No he sido honesto ni responsable en mis deberes.", EN: "I have not been honest or responsible in my duties." } }
          ]
        }
      ]
    },
    {
      id: "young",
      label: { ES: "Jóvenes", EN: "Young Adults" },
      sections: [
        {
          title: { ES: "Fe, familia y pureza", EN: "Faith, family, and purity" },
          items: [
            { q: { ES: "¿He respetado y obedecido a mis padres y mayores?", EN: "Have I respected and obeyed my parents and elders?" }, s: { ES: "He sido irrespetuoso o desobediente con mis padres y mayores.", EN: "I have been disrespectful or disobedient to my parents and elders." } },
            { q: { ES: "¿He evitado el abuso de alcohol, drogas o entretenimientos dañinos?", EN: "Have I avoided abusing alcohol, drugs, or harmful entertainment?" }, s: { ES: "He abusado del alcohol o entretenimientos dañinos.", EN: "I have abused alcohol or harmful entertainment." } }
          ]
        }
      ]
    },
    {
      id: "children",
      label: { ES: "Niños", EN: "Children" },
      sections: [
        {
          title: { ES: "Con Dios, padres y amigos", EN: "With God, parents, and friends" },
          items: [
            { q: { ES: "¿He rezado mis oraciones y obedecido con alegría a mis padres?", EN: "Have I said my prayers and obeyed my parents cheerfully?" }, s: { ES: "No he rezado mis oraciones ni obedecido con alegría a mis padres.", EN: "I have not said my prayers or obeyed my parents cheerfully." } },
            { q: { ES: "¿He evitado decir mentiras, pelear o burlarme de otros niños?", EN: "Have I avoided telling lies, fighting, or making fun of other children?" }, s: { ES: "He dicho mentiras, peleado o me he burlado de otros.", EN: "I have told lies, fought, or made fun of others." } }
          ]
        }
      ]
    }
  ],
  prayersOfSorrow: [
    {
      id: "contrition",
      name: { ES: "Acto de Contrición", EN: "Act of Contrition" },
      text: {
        ES: "Oh Dios mío, me arrepiento de todo corazón de haberte ofendido.\nDetesto todos mis pecados porque temo perder el cielo y sufrir las penas del infierno,\npero sobre todo porque te ofenden a Ti, Dios mío,\nque eres todo bondad y digno de todo mi amor.\nPropongo firmemente, con la ayuda de tu gracia,\nno pecar más y evitar las ocasiones próximas de pecado.\nAmén.",
        EN: "Oh my God, I am heartily sorry for having offended You.\nI detest all my sins because I dread the loss of heaven and the pains of hell,\nbut most of all because they offend You, my God,\nWho are all good and deserving my love.\nI firmly resolve, with the help of Your grace,\nto sin no more and to avoid the near occasions of sin.\nAmen."
      }
    },
    {
      id: "sorrow",
      name: { ES: "Oración Sencilla de Arrepentimiento", EN: "Simple Prayer of Sorrow" },
      text: {
        ES: "Señor Dios, confío en tu bondad y misericordia.\nMe arrepiento de todas las cosas malas que he hecho\ny de todo el bien que he dejado de hacer.\nQuiero amarte con todo mi corazón.\nAmén.",
        EN: "Lord God, I trust in your goodness and mercy.\nI am sorry for all the wrong things that I have done\nand for all the good things that I have failed to do.\nI want to love you with all my heart.\nAmen."
      }
    }
  ],
  psalm51: {
    title: { ES: "Salmo 51 (Miserere)", EN: "Psalm 51 (Miserere)" },
    subtitle: { ES: "Oración de arrepentimiento y súplica de perdón", EN: "Prayer of repentance and plea for mercy" },
    verses: {
      ES: [
        "1. Misericordia, Dios mío, por tu bondad; por tu inmensa compasión borra mi culpa.",
        "2. Lava del todo mi delito, limpia mi pecado.",
        "3. Pues yo reconozco mi culpa, tengo siempre presente mi pecado.",
        "4. Contra ti, contra ti solo pequé, cometí la maldad que aborreces.",
        "7. Rocíame con el hisopo: quedaré limpio; lávame: quedaré más blanco que la nieve.",
        "10. Oh Dios, crea en mí un corazón puro, renuévame por dentro con espíritu firme.",
        "11. No me arrojes lejos de tu rostro, no me quites tu santo espíritu.",
        "12. Devuélveme la alegría de tu salvación, afiánzame con espíritu generoso.",
        "15. Señor, me abrirás los labios, y mi boca proclamará tu alabanza.",
        "17. Mi sacrificio es un espíritu quebrantado; un corazón quebrantado y humillado tú no lo desprecias."
      ],
      EN: [
        "1. Have mercy on me, O God, according to thy steadfast love; according to thy abundant mercy blot out my transgressions.",
        "2. Wash me thoroughly from my iniquity, and cleanse me from my sin!",
        "3. For I know my transgressions, and my sin is ever before me.",
        "4. Against thee, thee only, have I sinned, and done that which is evil in thy sight.",
        "7. Purge me with hyssop, and I shall be clean; wash me, and I shall be whiter than snow.",
        "10. Create in me a clean heart, O God, and put a new and right spirit within me.",
        "11. Cast me not away from thy presence, and take not thy holy Spirit from me.",
        "12. Restore to me the joy of thy salvation, and uphold me with a willing spirit.",
        "15. O Lord, open thou my lips, and my mouth shall show forth thy praise.",
        "17. The sacrifice acceptable to God is a broken spirit; a broken and contrite heart, O God, thou wilt not despise."
      ]
    }
  }
};

// ==================== TEMAS LITÚRGICOS + MODO CLARO ALTO CONTRASTE ====================
const TEMAS_LITURGICOS = [
  { id: "azul",   ES: "Azul Mariano (Oscuro)",      EN: "Marian Blue (Dark)",      p: [19, 42, 82],  a: [232, 185, 68], light: false },
  { id: "claro",  ES: "Papel Marfil (Fondo Claro)", EN: "Ivory Paper (Light Mode)", p: [138, 100, 24], a: [217, 165, 48], light: true },
  { id: "purp",   ES: "Púrpura Cuaresma",           EN: "Lenten Purple",           p: [76, 29, 92],  a: [232, 185, 68], light: false },
  { id: "rojo",   ES: "Rojo Pasión",                EN: "Passion Red",             p: [120, 24, 30], a: [236, 196, 92], light: false },
  { id: "verde",  ES: "Verde Ordinario",            EN: "Ordinary Green",          p: [26, 82, 52],  a: [232, 185, 68], light: false }
];

function getTodayKey() {
  const day = new Date().getDay();
  const map = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
  return map[day] || "lunes";
}

const diaHoy = getTodayKey();
let lastFocusedElement = null;

// Niveles de escala de texto para personas mayores
const FONT_SCALES = [0.95, 1.0, 1.15, 1.3];

const state = {
  idioma: "ES",
  temaIndex: 0,
  fontScaleIndex: 1,
  esCorto: false,
  diaSeleccionado: diaHoy,
  enIntroduccion: true,
  pasoIntroduccion: 0,
  misterioActual: 0,
  cuentaActual: 0,
  confessionProfile: "anyone",
  confessionTab: "exam",
  checkedSins: {},
  lastConfessionTime: "",
  sorrowIndex: 0
};

// ==================== ACCESIBILIDAD: TAMAÑO DE LETRA Y VOZ ====================
function changeFontScale(delta) {
  const next = Math.max(0, Math.min(FONT_SCALES.length - 1, state.fontScaleIndex + delta));
  state.fontScaleIndex = next;
  document.documentElement.style.setProperty("--font-scale", FONT_SCALES[next]);
}

function stopSpeaking() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  const btn = document.getElementById("btnSpeakPrayer");
  const txt = document.getElementById("speakBtnText");
  if (btn) btn.classList.remove("speaking");
  if (txt) txt.textContent = state.idioma === "ES" ? "Escuchar" : "Listen";
}

function toggleSpeakPrayer() {
  if (!("speechSynthesis" in window)) return;
  const btn = document.getElementById("btnSpeakPrayer");
  const txt = document.getElementById("speakBtnText");

  if (window.speechSynthesis.speaking) {
    stopSpeaking();
    return;
  }

  const mysteryTitle = document.getElementById("cardMainTitle").textContent;
  const mysteryText = document.getElementById("cardMysteryMeditation").textContent;
  const prayerTitle = document.getElementById("cardPrayerLabel").textContent;
  const prayerText = document.getElementById("cardPrayerFullText").textContent;

  const fullSpeech = `${mysteryTitle}. ${mysteryText}. ${prayerTitle}. ${prayerText}`;
  const utterance = new SpeechSynthesisUtterance(fullSpeech);
  utterance.lang = state.idioma === "ES" ? "es-ES" : "en-US";
  utterance.rate = 0.92; // Ritmo pausado y claro para personas mayores

  utterance.onend = () => stopSpeaking();
  utterance.onerror = () => stopSpeaking();

  btn.classList.add("speaking");
  txt.textContent = state.idioma === "ES" ? "Detener" : "Stop";
  window.speechSynthesis.speak(utterance);
}

// ==================== APLICAR TEMA E IDIOMA ====================
function applyTheme() {
  const tema = TEMAS_LITURGICOS[state.temaIndex];
  const root = document.documentElement;
  root.style.setProperty("--primary-r", tema.p[0]);
  root.style.setProperty("--primary-g", tema.p[1]);
  root.style.setProperty("--primary-b", tema.p[2]);
  root.style.setProperty("--accent-r", tema.a[0]);
  root.style.setProperty("--accent-g", tema.a[1]);
  root.style.setProperty("--accent-b", tema.a[2]);
  document.body.classList.toggle("theme-light", !!tema.light);
}

function setLanguage(lang) {
  stopSpeaking();
  state.idioma = lang;
  document.documentElement.lang = lang.toLowerCase();

  const btnES = document.getElementById("btnLangES");
  const btnEN = document.getElementById("btnLangEN");
  btnES.classList.toggle("active", lang === "ES");
  btnEN.classList.toggle("active", lang === "EN");
  btnES.setAttribute("aria-pressed", lang === "ES" ? "true" : "false");
  btnEN.setAttribute("aria-pressed", lang === "EN" ? "true" : "false");

  renderHome();
  renderRosaryUI();
  renderConfession();
  renderTutorial();
}

// ==================== PANTALLA DE INICIO ====================
function renderHome() {
  const L = state.idioma;
  const diaObj = DIAS_DATA[diaHoy];
  const misterioTitulo = MISTERIOS_DATA[diaObj.misterio].titulo[L];

  document.getElementById("homeTodayBadge").textContent =
    L === "ES" ? `Hoy: ${diaObj.ES}` : `Today: ${diaObj.EN}`;

  document.getElementById("homeTitle").textContent =
    L === "ES" ? "Santo Rosario Digital" : "Digital Holy Rosary";

  document.getElementById("homeTodayMystery").textContent =
    L === "ES" ? `Hoy corresponden: ${misterioTitulo}` : `Today's Mysteries: ${misterioTitulo}`;

  document.getElementById("homeSubtitle").textContent =
    L === "ES"
      ? "Letra grande, lecturas bíblicas de cada misterio y todas las oraciones completas paso a paso."
      : "Large print, scripture readings for every mystery, and complete step-by-step prayers.";

  document.getElementById("cardStandardTitle").textContent =
    L === "ES" ? "Rosario Completo (5 Misterios)" : "Full Rosary (5 Mysteries)";
  document.getElementById("cardStandardDesc").textContent =
    L === "ES"
      ? "Incluye oraciones iniciales, lectura de cada misterio, Padre Nuestro, Avemaría y Gloria"
      : "Includes opening prayers, mystery readings, Our Father, Hail Mary, and Glory Be";

  document.getElementById("cardShortTitle").textContent =
    L === "ES" ? "Rosario Corto (1 Misterio)" : "Short Rosary (1 Mystery)";
  document.getElementById("cardShortDesc").textContent =
    L === "ES"
      ? "Un misterio (10 Avemarías) con su lectura y oraciones completas"
      : "One decade (10 Hail Marys) with its scripture reading and full prayers";

  document.getElementById("cardConfessionTitle").textContent =
    L === "ES" ? "Guía de Confesión" : "Confession Guide";
  document.getElementById("cardConfessionDesc").textContent =
    L === "ES"
      ? "Examen de conciencia, Salmo 51 y guía paso a paso"
      : "Examination of conscience, Psalm 51, and step-by-step rite";

  document.getElementById("cardTutorialTitle").textContent =
    L === "ES" ? "Ayuda y Tutorial" : "Help & Tutorial";
  document.getElementById("cardTutorialDesc").textContent =
    L === "ES"
      ? "Cómo cambiar el tamaño de letra, escuchar oraciones y avanzar cuentas"
      : "How to adjust text size, listen to prayers, and move through beads";
}

function showScreen(screenId) {
  stopSpeaking();
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const targetScreen = document.getElementById(screenId);
  targetScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  const heading = targetScreen.querySelector("h1");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

function goHome() {
  showScreen("screenHome");
}

function openRosary(isShort) {
  state.esCorto = isShort;
  state.diaSeleccionado = diaHoy;
  state.enIntroduccion = true;
  state.pasoIntroduccion = 0;
  state.misterioActual = 0;
  state.cuentaActual = 0;
  renderRosaryUI();
  showScreen("screenRosary");
}

function openConfession() {
  renderConfession();
  showScreen("screenConfession");
}

function openTutorial() {
  renderTutorial();
  showScreen("screenTutorial");
}

function onDayChange(newDay) {
  state.diaSeleccionado = newDay;
  reiniciarRosario();
}

function onShortMysteryChange(newIdx) {
  state.misterioActual = parseInt(newIdx, 10);
  renderRosaryUI();
}

function triggerHaptic(ms) {
  if (navigator.vibrate) {
    navigator.vibrate(ms);
  }
}

// ==================== NAVEGACIÓN POR LAS CUENTAS DEL ROSARIO ====================
function avanzarCuenta() {
  stopSpeaking();
  triggerHaptic(22);

  if (state.enIntroduccion) {
    if (state.pasoIntroduccion < 5) {
      state.pasoIntroduccion += 1;
    } else {
      state.enIntroduccion = false;
      state.cuentaActual = 0;
      if (!state.esCorto) {
        state.misterioActual = 0;
      }
    }
  } else {
    // Cada misterio tiene:
    // cuentaActual = 0 -> Padre Nuestro + Lectura del Misterio
    // cuentaActual = 1..10 -> 10 Avemarías
    // cuentaActual = 11 -> Gloria al Padre y Oración de Fátima
    if (state.cuentaActual < 11) {
      state.cuentaActual += 1;
    } else {
      if (state.esCorto) {
        openCompletedModal();
        return;
      } else if (state.misterioActual < 4) {
        state.cuentaActual = 0;
        state.misterioActual += 1;
      } else {
        openCompletedModal();
        return;
      }
    }
  }
  renderRosaryUI();
}

function retrocederCuenta() {
  stopSpeaking();
  if (state.enIntroduccion && state.pasoIntroduccion === 0) return;
  triggerHaptic(12);

  if (!state.enIntroduccion) {
    if (state.cuentaActual > 0) {
      state.cuentaActual -= 1;
    } else if (!state.esCorto && state.misterioActual > 0) {
      state.misterioActual -= 1;
      state.cuentaActual = 11;
    } else {
      state.enIntroduccion = true;
      state.pasoIntroduccion = 5;
    }
  } else if (state.pasoIntroduccion > 0) {
    state.pasoIntroduccion -= 1;
  }
  renderRosaryUI();
}

function reiniciarRosario() {
  stopSpeaking();
  state.enIntroduccion = true;
  state.pasoIntroduccion = 0;
  state.cuentaActual = 0;
  if (!state.esCorto) {
    state.misterioActual = 0;
  }
  renderRosaryUI();
}

// ==================== RENDERIZADO DE MISTERIOS Y ORACIONES EN CADA CUENTA ====================
function renderRosaryUI() {
  const L = state.idioma;
  const diaInfo = DIAS_DATA[state.diaSeleccionado];
  const tipoMisterio = MISTERIOS_DATA[diaInfo.misterio];

  document.getElementById("rosaryBackLabel").textContent = L === "ES" ? "Inicio" : "Home";
  document.getElementById("rosaryNavTitle").textContent = state.esCorto
    ? (L === "ES" ? "Rosario Corto" : "Short Rosary")
    : (L === "ES" ? "Rosario Completo" : "Full Rosary");

  document.getElementById("daySelectLabel").textContent =
    L === "ES" ? "Día y Misterios:" : "Day & Mysteries:";
  document.getElementById("shortMysteryLabel").textContent =
    L === "ES" ? "Elegir Misterio:" : "Select Mystery:";

  const daySelect = document.getElementById("daySelect");
  daySelect.innerHTML = DIAS_ORDEN.map(key => {
    const d = DIAS_DATA[key];
    const mTitle = MISTERIOS_DATA[d.misterio].titulo[L];
    const selected = key === state.diaSeleccionado ? "selected" : "";
    return `<option value="${key}" ${selected}>${d[L]} — ${mTitle}</option>`;
  }).join("");

  const shortWrapper = document.getElementById("shortMysteryWrapper");
  const shortSelect = document.getElementById("shortMysterySelect");
  if (state.esCorto) {
    shortWrapper.style.display = "flex";
    shortSelect.innerHTML = tipoMisterio.misterios.map((mObj, idx) => {
      const selected = idx === state.misterioActual ? "selected" : "";
      return `<option value="${idx}" ${selected}>${mObj.titulo[L]}</option>`;
    }).join("");
  } else {
    shortWrapper.style.display = "none";
  }

  // Elementos de la tarjeta de Misterio y de Oración
  const topCategory = document.getElementById("cardTopCategory");
  const progressChip = document.getElementById("progressChip");
  const mainTitle = document.getElementById("cardMainTitle");
  const mysteryScripture = document.getElementById("cardMysteryScripture");
  const mysteryMeditation = document.getElementById("cardMysteryMeditation");

  const prayerBadge = document.getElementById("cardPrayerBadge");
  const prayerLabel = document.getElementById("cardPrayerLabel");
  const prayerFullText = document.getElementById("cardPrayerFullText");

  document.getElementById("speakBtnText").textContent = L === "ES" ? "Escuchar" : "Listen";

  if (state.enIntroduccion) {
    const primerMisterioObj = tipoMisterio.misterios[state.misterioActual];
    topCategory.textContent = L === "ES" ? "ORACIONES INICIALES" : "OPENING PRAYERS";
    progressChip.textContent = L === "ES"
      ? `Inicio (${state.pasoIntroduccion + 1} de 6)`
      : `Opening (${state.pasoIntroduccion + 1} of 6)`;

    const introSteps = [
      {
        subtitulo: L === "ES" ? "En la Cruz del Rosario" : "On the Crucifix",
        oracionTitulo: ORACIONES_ROSARIO.credo.titulo[L],
        oracionTexto: ORACIONES_ROSARIO.credo.texto[L]
      },
      {
        subtitulo: L === "ES" ? "1.ª Cuenta Grande (Por las intenciones del Papa)" : "1st Large Bead (For the Pope's Intentions)",
        oracionTitulo: ORACIONES_ROSARIO.padreNuestro.titulo[L],
        oracionTexto: ORACIONES_ROSARIO.padreNuestro.texto[L]
      },
      {
        subtitulo: L === "ES" ? "1.ª Cuenta Pequeña (Por el aumento de la Fe)" : "1st Small Bead (For Faith)",
        oracionTitulo: `${ORACIONES_ROSARIO.aveMaria.titulo[L]} (1/3)`,
        oracionTexto: ORACIONES_ROSARIO.aveMaria.texto[L]
      },
      {
        subtitulo: L === "ES" ? "2.ª Cuenta Pequeña (Por el aumento de la Esperanza)" : "2nd Small Bead (For Hope)",
        oracionTitulo: `${ORACIONES_ROSARIO.aveMaria.titulo[L]} (2/3)`,
        oracionTexto: ORACIONES_ROSARIO.aveMaria.texto[L]
      },
      {
        subtitulo: L === "ES" ? "3.ª Cuenta Pequeña (Por el aumento de la Caridad)" : "3rd Small Bead (For Charity)",
        oracionTitulo: `${ORACIONES_ROSARIO.aveMaria.titulo[L]} (3/3)`,
        oracionTexto: ORACIONES_ROSARIO.aveMaria.texto[L]
      },
      {
        subtitulo: L === "ES" ? "Cuenta de Unión (Preparación al Misterio)" : "Connecting Bead (Preparing for the Mystery)",
        oracionTitulo: ORACIONES_ROSARIO.gloriaIntro.titulo[L],
        oracionTexto: ORACIONES_ROSARIO.gloriaIntro.texto[L]
      }
    ];

    const stepData = introSteps[state.pasoIntroduccion];
    mainTitle.textContent = stepData.subtitulo;
    mysteryScripture.textContent = L === "ES"
      ? `A continuación meditaremos: ${tipoMisterio.titulo[L]}`
      : `Up next: ${tipoMisterio.titulo[L]}`;
    mysteryMeditation.textContent = L === "ES"
      ? `Primer misterio a contemplar: ${primerMisterioObj.titulo[L]}.`
      : `First mystery to contemplate: ${primerMisterioObj.titulo[L]}.`;

    prayerBadge.textContent = L === "ES" ? "ORACIÓN EN ESTA CUENTA" : "PRAYER ON THIS BEAD";
    prayerLabel.textContent = stepData.oracionTitulo;
    prayerFullText.textContent = stepData.oracionTexto;

  } else {
    // Estamos dentro de uno de los Misterios (Cuentas 0..11)
    const mObj = tipoMisterio.misterios[state.misterioActual];
    topCategory.textContent = tipoMisterio.titulo[L].toUpperCase();
    progressChip.textContent = state.esCorto
      ? (L === "ES" ? "Misterio Único" : "Single Mystery")
      : (L === "ES" ? `Misterio ${state.misterioActual + 1} de 5` : `Mystery ${state.misterioActual + 1} of 5`);

    mainTitle.textContent = mObj.titulo[L];
    mysteryScripture.textContent = `📖 ${mObj.cita[L]}`;
    mysteryMeditation.textContent = mObj.lectura[L];

    if (state.cuentaActual === 0) {
      // Cuenta Grande del Misterio -> Padre Nuestro
      prayerBadge.textContent = L === "ES" ? "CUENTA GRANDE DEL MISTERIO" : "LARGE MYSTERY BEAD";
      prayerLabel.textContent = ORACIONES_ROSARIO.padreNuestro.titulo[L];
      prayerFullText.textContent = ORACIONES_ROSARIO.padreNuestro.texto[L];
    } else if (state.cuentaActual <= 10) {
      // Cuentas Pequeñas 1 a 10 -> Avemaría
      prayerBadge.textContent = L === "ES"
        ? `CUENTA ${state.cuentaActual} DE 10`
        : `BEAD ${state.cuentaActual} OF 10`;
      prayerLabel.textContent = L === "ES"
        ? `${ORACIONES_ROSARIO.aveMaria.titulo[L]} (${state.cuentaActual} de 10)`
        : `${ORACIONES_ROSARIO.aveMaria.titulo[L]} (${state.cuentaActual} of 10)`;
      prayerFullText.textContent = ORACIONES_ROSARIO.aveMaria.texto[L];
    } else {
      // Cuenta 11 (Cierre de la decena) -> Gloria al Padre y Oración de Fátima
      prayerBadge.textContent = L === "ES" ? "CIERRE DEL MISTERIO" : "CLOSING OF THE DECADE";
      prayerLabel.textContent = ORACIONES_ROSARIO.gloria.titulo[L];
      prayerFullText.textContent = ORACIONES_ROSARIO.gloria.texto[L];
    }
  }

  // Actualizar Medalla Central y Botón Principal Grande
  const medalIcon = document.getElementById("medalIcon");
  const medalMainText = document.getElementById("medalMainText");
  const medalSubText = document.getElementById("medalSubText");
  const bigAdvanceText = document.getElementById("bigAdvanceText");
  const medalBtn = document.getElementById("centerMedalBtn");

  if (state.enIntroduccion && state.pasoIntroduccion === 0) {
    medalIcon.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 2h3v6h5.5v3h-5.5v11h-3V11H5V8h5.5V2z"/></svg>`;
  } else if (!state.enIntroduccion && state.cuentaActual === 11) {
    medalIcon.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/></svg>`;
  } else {
    medalIcon.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-.6 0-1 .4-1 1v7.2l-2.3-2.3c-.4-.4-1-.4-1.4 0-.4.4-.4 1 0 1.4l4.7 4.7V20h2v-5l4.7-4.7c.4-.4.4-1 0-1.4-.4-.4-1-.4-1.4 0L13 11.2V4c0-.6-.4-1-1-1z"/></svg>`;
  }

  if (state.enIntroduccion) {
    medalMainText.textContent = state.pasoIntroduccion === 5
      ? (L === "ES" ? "Ir al 1.º" : "Start 1st")
      : (L === "ES" ? "Siguiente" : "Next");
    medalSubText.textContent = `${state.pasoIntroduccion + 1}/6`;
    bigAdvanceText.textContent = state.pasoIntroduccion === 5
      ? (L === "ES" ? "Comenzar 1.er Misterio" : "Begin 1st Mystery")
      : (L === "ES" ? "Siguiente Oración" : "Next Prayer");
  } else {
    if (state.cuentaActual === 11) {
      const esUltimo = state.esCorto || state.misterioActual === 4;
      medalMainText.textContent = esUltimo
        ? (L === "ES" ? "Concluir" : "Finish")
        : (L === "ES" ? "Siguiente" : "Next");
      bigAdvanceText.textContent = esUltimo
        ? (L === "ES" ? "Concluir con La Salve" : "Conclude with Hail Holy Queen")
        : (L === "ES" ? `Pasar al Misterio ${state.misterioActual + 2}` : `Go to Mystery ${state.misterioActual + 2}`);
    } else if (state.cuentaActual === 10) {
      medalMainText.textContent = L === "ES" ? "Gloria" : "Glory Be";
      bigAdvanceText.textContent = L === "ES" ? "Pasar al Gloria al Padre" : "Next: Glory Be";
    } else {
      medalMainText.textContent = L === "ES" ? "Siguiente" : "Next";
      bigAdvanceText.textContent = L === "ES"
        ? `Siguiente Avemaría (${state.cuentaActual + 1}/10)`
        : `Next Hail Mary (${state.cuentaActual + 1}/10)`;
    }
    medalSubText.textContent = state.esCorto
      ? (L === "ES" ? "1 Misterio" : "1 Mystery")
      : `${state.misterioActual + 1}/5`;
  }

  medalBtn.setAttribute("aria-label", `${bigAdvanceText.textContent} — ${prayerLabel.textContent}`);

  const puedeDeshacer = !(state.enIntroduccion && state.pasoIntroduccion === 0);
  document.getElementById("btnUndo").disabled = !puedeDeshacer;
  document.getElementById("undoText").textContent = L === "ES" ? "Cuenta Anterior" : "Previous Bead";
  document.getElementById("resetText").textContent = L === "ES" ? "Reiniciar" : "Reset";

  drawRosarySVG();
}

// ==================== DIBUJO DEL ROSARIO EN SVG ====================
function calcularAngulo(seccion, cuenta) {
  if (state.esCorto) {
    const inicio = 90.0 + 18.0;
    const anchoUtil = 360.0 - 36.0;
    const progreso = cuenta === 0 ? 0.0 : (0.12 + ((cuenta - 1) / 9.0) * 0.88);
    const grados = inicio + (progreso * anchoUtil);
    return (grados * Math.PI) / 180.0;
  } else {
    const inicioSeccion = 90.0 + seccion * 72.0;
    const margen = 6.5;
    const anchoUtil = 72.0 - (margen * 2.0);
    const progresoEnSeccion = cuenta === 0 ? 0.0 : (0.14 + ((cuenta - 1) / 9.0) * 0.86);
    const grados = inicioSeccion + margen + (progresoEnSeccion * anchoUtil);
    return (grados * Math.PI) / 180.0;
  }
}

function drawRosarySVG() {
  const svg = document.getElementById("rosarySvg");
  const tema = TEMAS_LITURGICOS[state.temaIndex];
  const accentHex = `rgb(${tema.a[0]}, ${tema.a[1]}, ${tema.a[2]})`;
  const accentGlow = `rgba(${tema.a[0]}, ${tema.a[1]}, ${tema.a[2]}, 0.55)`;
  const trackStroke = tema.light ? "rgba(17, 24, 39, 0.22)" : "rgba(255, 255, 255, 0.22)";
  const inactiveBead = tema.light ? "rgba(17, 24, 39, 0.28)" : "rgba(255, 255, 255, 0.28)";
  const activeBeadFill = tema.light ? "#111827" : "#ffffff";

  const cx = 180;
  const cy = 152;
  const radio = 135;
  const yBase = cy + radio;
  const yCruz = 408;
  const largoCola = yCruz - yBase;

  const yPadreIntro = yCruz - largoCola * 0.24;
  const yAve1 = yCruz - largoCola * 0.43;
  const yAve2 = yCruz - largoCola * 0.58;
  const yAve3 = yCruz - largoCola * 0.73;

  let html = `
    <defs>
      <filter id="glowFilter" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
  `;

  html += `<circle cx="${cx}" cy="${cy}" r="${radio}" fill="none" stroke="${trackStroke}" stroke-width="2.5" />`;

  if (!state.enIntroduccion) {
    const inicioArco = state.esCorto ? 4 : (state.misterioActual * 20 + 1);
    const finArco = state.esCorto ? 96 : ((state.misterioActual + 1) * 20 - 1);
    const longitud = finArco - inicioArco;
    html += `
      <circle cx="${cx}" cy="${cy}" r="${radio}"
        fill="none"
        stroke="${accentHex}"
        stroke-opacity="0.7"
        stroke-width="7"
        stroke-linecap="round"
        pathLength="100"
        stroke-dasharray="${longitud} 100"
        stroke-dashoffset="${-inicioArco}"
        transform="rotate(90 ${cx} ${cy})"
      />
    `;
  }

  html += `
    <line x1="${cx}" y1="${yBase}" x2="${cx}" y2="${yCruz}"
      stroke="${accentHex}"
      stroke-opacity="${state.enIntroduccion ? 0.85 : 0.5}"
      stroke-width="${state.enIntroduccion ? 3.5 : 2.5}"
    />
  `;

  // Crucifijo (Paso 0)
  const crossActive = state.enIntroduccion && state.pasoIntroduccion === 0;
  const crossColor = crossActive ? activeBeadFill : accentHex;
  const crossScale = crossActive ? 1.25 : 1.05;
  if (crossActive) {
    html += `<circle cx="${cx}" cy="${yCruz}" r="22" fill="${accentGlow}" filter="url(#glowFilter)" />`;
  }
  html += `
    <g transform="translate(${cx}, ${yCruz}) scale(${crossScale})">
      <rect x="-2.6" y="-14" width="5.2" height="28" rx="1.2" fill="${crossColor}" />
      <rect x="-9.5" y="-7" width="19" height="4.8" rx="1.2" fill="${crossColor}" />
    </g>
  `;

  function renderIntroBead(yPos, isLarge, stepIdx) {
    const isActual = state.enIntroduccion && state.pasoIntroduccion === stepIdx;
    const isDone = !state.enIntroduccion || state.pasoIntroduccion > stepIdx;
    const baseR = isLarge ? 8.2 : 6.0;
    const r = isActual ? baseR * 1.45 : baseR;
    const fill = isActual ? activeBeadFill : (isDone ? accentHex : inactiveBead);
    const stroke = isLarge ? accentHex : "none";
    const strokeW = isLarge ? 2 : 0;

    if (isActual) {
      html += `<circle cx="${cx}" cy="${yPos}" r="${r * 1.9}" fill="${accentGlow}" filter="url(#glowFilter)" />`;
    }
    html += `
      <circle class="bead-transition" cx="${cx}" cy="${yPos}" r="${r}"
        fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"
      />
    `;
  }

  renderIntroBead(yPadreIntro, true, 1);
  renderIntroBead(yAve1, false, 2);
  renderIntroBead(yAve2, false, 3);
  renderIntroBead(yAve3, false, 4);

  // Gloria Intro (Paso 5)
  const gloriaIntroActive = state.enIntroduccion && state.pasoIntroduccion === 5;
  const gloriaR = gloriaIntroActive ? 8.5 : 5.2;
  const gloriaFill = gloriaIntroActive ? activeBeadFill : (!state.enIntroduccion ? accentHex : inactiveBead);
  if (gloriaIntroActive) {
    html += `<circle cx="${cx}" cy="${yBase}" r="16" fill="${accentGlow}" filter="url(#glowFilter)" />`;
  }
  html += `<circle class="bead-transition" cx="${cx}" cy="${yBase}" r="${gloriaR}" fill="${gloriaFill}" />`;

  // Cuentas de los Misterios (Cuentas 0..10 + Indicador de Gloria en cuenta 11)
  const totalSecciones = state.esCorto ? 1 : 5;
  for (let seccion = 0; seccion < totalSecciones; seccion++) {
    const seccionActiva = state.esCorto ? 0 : state.misterioActual;

    for (let cuenta = 0; cuenta < 11; cuenta++) {
      const angulo = calcularAngulo(seccion, cuenta);
      const posX = cx + radio * Math.cos(angulo);
      const posY = cy + radio * Math.sin(angulo);

      const esPadreNuestro = (cuenta === 0);
      const esActual = !state.enIntroduccion && (seccion === seccionActiva && cuenta === state.cuentaActual);
      const estaCompletada = !state.enIntroduccion && ((seccion < seccionActiva) || (seccion === seccionActiva && cuenta < state.cuentaActual));

      const baseR = esPadreNuestro ? 8.5 : 5.8;
      const finalR = esActual ? baseR * 1.48 : baseR;
      const fill = esActual ? activeBeadFill : (estaCompletada ? accentHex : inactiveBead);
      const stroke = esPadreNuestro ? accentHex : "none";
      const strokeW = esPadreNuestro ? 2 : 0;

      if (esActual) {
        html += `<circle cx="${posX}" cy="${posY}" r="${finalR * 1.9}" fill="${accentGlow}" filter="url(#glowFilter)" />`;
      }

      html += `
        <circle class="bead-transition" cx="${posX}" cy="${posY}" r="${finalR}"
          fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"
        />
      `;
    }

    // Indicador visual del Gloria (cuentaActual === 11) justo después de la 10.ª Avemaría
    if (!state.enIntroduccion && seccion === seccionActiva && state.cuentaActual === 11) {
      const ang10 = calcularAngulo(seccion, 10);
      const angGloria = ang10 + 0.09;
      const gx = cx + radio * Math.cos(angGloria);
      const gy = cy + radio * Math.sin(angGloria);
      html += `<circle cx="${gx}" cy="${gy}" r="14" fill="${accentGlow}" filter="url(#glowFilter)" />`;
      html += `<circle cx="${gx}" cy="${gy}" r="6.5" fill="${activeBeadFill}" stroke="${accentHex}" stroke-width="2" />`;
    }
  }

  svg.innerHTML = html;
}

// ==================== GUÍA DE CONFESIÓN ====================
function setConfessionProfile(profileId) {
  state.confessionProfile = profileId;
  renderConfession();
}

function setConfessionTab(tabId) {
  state.confessionTab = tabId;
  const container = document.getElementById("confessionContent");
  if (container) container.scrollTop = 0;
  renderConfession();
}

function toggleSinCheck(sinKey) {
  triggerHaptic(14);
  if (state.checkedSins[sinKey]) {
    delete state.checkedSins[sinKey];
  } else {
    state.checkedSins[sinKey] = true;
  }
  renderConfession();
}

function clearCheckedSinsForProfile() {
  const prefix = state.confessionProfile + ":";
  Object.keys(state.checkedSins).forEach(k => {
    if (k.startsWith(prefix)) delete state.checkedSins[k];
  });
  renderConfession();
}

function updateLastConfessionTime(val) {
  state.lastConfessionTime = val;
  const span = document.getElementById("lastConfessionPreview");
  if (span) {
    const L = state.idioma;
    span.textContent = val.trim()
      ? val.trim()
      : (L === "ES" ? "(indica cuánto tiempo)" : "(how long ago?)");
  }
}

function setSorrowPrayer(idx) {
  state.sorrowIndex = idx;
  renderConfession();
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderConfession() {
  const L = state.idioma;
  document.getElementById("confessionBackLabel").textContent = L === "ES" ? "Inicio" : "Home";
  document.getElementById("confessionNavTitle").textContent =
    L === "ES" ? "Guía de Confesión" : "Confession Guide";

  const pillsRow = document.getElementById("confessionProfilePills");
  pillsRow.innerHTML = CONFESSION_DATA.profiles.map(p => {
    const isSelected = p.id === state.confessionProfile;
    return `<button type="button" class="profile-pill ${isSelected ? "active" : ""}" aria-pressed="${isSelected}" onclick="setConfessionProfile('${p.id}')">${p.label[L]}</button>`;
  }).join("");

  const tabExam = document.getElementById("subtabExam");
  const tabRite = document.getElementById("subtabRite");
  const tabPsalm = document.getElementById("subtabPsalm");

  tabExam.textContent = L === "ES" ? "1. Examen" : "1. Examination";
  tabRite.textContent = L === "ES" ? "2. Rito y Guía" : "2. Rite & Script";
  tabPsalm.textContent = L === "ES" ? "3. Salmo 51" : "3. Psalm 51";

  tabExam.classList.toggle("active", state.confessionTab === "exam");
  tabRite.classList.toggle("active", state.confessionTab === "rite");
  tabPsalm.classList.toggle("active", state.confessionTab === "psalm");

  tabExam.setAttribute("aria-selected", state.confessionTab === "exam" ? "true" : "false");
  tabRite.setAttribute("aria-selected", state.confessionTab === "rite" ? "true" : "false");
  tabPsalm.setAttribute("aria-selected", state.confessionTab === "psalm" ? "true" : "false");

  const profileObj = CONFESSION_DATA.profiles.find(p => p.id === state.confessionProfile) || CONFESSION_DATA.profiles[0];
  const contentEl = document.getElementById("confessionContent");

  const selectedStatements = [];
  profileObj.sections.forEach((sec, sIdx) => {
    sec.items.forEach((item, iIdx) => {
      const key = `${profileObj.id}:${sIdx}:${iIdx}`;
      if (state.checkedSins[key]) selectedStatements.push(item.s[L]);
    });
  });

  if (state.confessionTab === "exam") {
    const privacyMsg = L === "ES"
      ? "Marca los puntos que desees confesar. Todo queda guardado de forma privada solo en este dispositivo."
      : "Check the points you wish to confess. Everything stays private on this device.";
    const countText = L === "ES" ? `Marcados: ${selectedStatements.length}` : `Checked: ${selectedStatements.length}`;
    const clearText = L === "ES" ? "Limpiar" : "Clear";
    const nextBtnText = L === "ES" ? "Continuar a la Guía de Confesión →" : "Continue to Confession Guide →";

    let html = `
      <div class="exam-status-bar">
        <div class="exam-status-text">${privacyMsg}</div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="exam-status-badge" aria-live="polite">${countText}</span>
          ${selectedStatements.length > 0 ? `<button type="button" class="clear-checks-btn" onclick="clearCheckedSinsForProfile()">${clearText}</button>` : ""}
        </div>
      </div>
    `;

    profileObj.sections.forEach((sec, sIdx) => {
      html += `<div class="exam-section-block">`;
      html += `<h2 class="exam-section-title">${sec.title[L]}</h2>`;
      sec.items.forEach((item, iIdx) => {
        const key = `${profileObj.id}:${sIdx}:${iIdx}`;
        const isChecked = !!state.checkedSins[key];
        html += `
          <button type="button" role="checkbox" aria-checked="${isChecked}" class="exam-item ${isChecked ? "checked" : ""}" onclick="toggleSinCheck('${key}')">
            <span class="exam-checkbox" aria-hidden="true">
              ${isChecked ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>` : ""}
            </span>
            <span class="exam-item-text">${item.q[L]}</span>
          </button>
        `;
      });
      html += `</div>`;
    });

    html += `<button type="button" class="primary-cta-btn" onclick="setConfessionTab('rite')">${nextBtnText}</button>`;
    contentEl.innerHTML = html;

  } else if (state.confessionTab === "rite") {
    const timeDisplay = state.lastConfessionTime.trim()
      ? escapeHtml(state.lastConfessionTime.trim())
      : (L === "ES" ? "(indica cuánto tiempo)" : "(how long ago?)");

    const sinsHtml = selectedStatements.length > 0
      ? `<ul class="sins-bullet-list">${selectedStatements.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
      : `<p style="margin: 10px 0; font-style: italic; opacity: 0.85;">${L === "ES"
          ? "(Aquí aparecerán los puntos que marques en la pestaña Examen, o puedes decirlos directamente al sacerdote)."
          : "(Items checked in the Examination tab will appear here, or you may state them directly to the priest)."}</p>`;

    const sorrowPrayer = CONFESSION_DATA.prayersOfSorrow[state.sorrowIndex] || CONFESSION_DATA.prayersOfSorrow[0];

    contentEl.innerHTML = `
      <article class="rite-step-card">
        <div class="rite-step-header">
          <span class="rite-step-num" aria-hidden="true">1</span>
          <h2 class="rite-step-title serif">${L === "ES" ? "Saludo y Señal de la Cruz" : "Greeting & Sign of the Cross"}</h2>
        </div>
        <p>${L === "ES"
          ? "Al comenzar la confesión, haz la Señal de la Cruz: «En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.»"
          : "As you begin Confession, make the Sign of the Cross: “In the name of the Father, and of the Son, and of the Holy Spirit. Amen.”"}</p>
      </article>

      <article class="rite-step-card">
        <div class="rite-step-header">
          <span class="rite-step-num" aria-hidden="true">2</span>
          <h2 class="rite-step-title serif">${L === "ES" ? "Confesión de los Pecados" : "Confession of Sins"}</h2>
        </div>
        <div class="last-confession-row">
          <label for="lastConfessionInput"><strong>${L === "ES" ? "Última confesión:" : "Last confession:"}</strong></label>
          <input id="lastConfessionInput" type="text" class="last-confession-input"
            placeholder="${L === "ES" ? "Ej. 3 meses, 1 año..." : "e.g. 3 months, 1 year..."}"
            value="${escapeHtml(state.lastConfessionTime)}"
            oninput="updateLastConfessionTime(this.value)"
          />
        </div>
        <div class="rite-script-box">
          <p>${L === "ES"
            ? `«Bendígame Padre porque he pecado. Mi última confesión fue hace <strong id="lastConfessionPreview">${timeDisplay}</strong>. Pido perdón a Dios de todo corazón por mis pecados:`
            : `“Bless me Father for I have sinned. My last confession was <strong id="lastConfessionPreview">${timeDisplay}</strong>. I ask God's forgiveness with all my heart for my sins:`}</p>
          ${sinsHtml}
          <p>${L === "ES"
            ? "Por estos y por todos los pecados de mi vida pido perdón a Dios, y a ti, Padre, penitencia y absolución.»"
            : "For these and all the sins of my life I ask God's forgiveness, and from you, Father, penance and absolution.”"}</p>
        </div>
      </article>

      <article class="rite-step-card">
        <div class="rite-step-header">
          <span class="rite-step-num" aria-hidden="true">3</span>
          <h2 class="rite-step-title serif">${L === "ES" ? "Acto de Contrición y Absolución" : "Act of Contrition & Absolution"}</h2>
        </div>
        <div class="sorrow-pills">
          ${CONFESSION_DATA.prayersOfSorrow.map((pr, idx) => `
            <button type="button" class="sorrow-pill ${idx === state.sorrowIndex ? "active" : ""}" aria-pressed="${idx === state.sorrowIndex}" onclick="setSorrowPrayer(${idx})">
              ${pr.name[L]}
            </button>
          `).join("")}
        </div>
        <div class="rite-script-box" style="white-space: pre-line;">${escapeHtml(sorrowPrayer.text[L])}</div>
        <p>${L === "ES"
          ? "Al terminar la oración de absolución del sacerdote, responde: <strong>«Amén»</strong>."
          : "When the priest finishes the prayer of absolution, respond: <strong>“Amen”</strong>."}</p>
      </article>
    `;
  } else {
    const psalm = CONFESSION_DATA.psalm51;
    contentEl.innerHTML = `
      <article class="psalm-card">
        <h2 class="rite-step-title serif" style="font-size: 1.3rem;">${psalm.title[L]}</h2>
        <p style="opacity: 0.85;">${psalm.subtitle[L]}</p>
        ${psalm.verses[L].map(v => `<p class="psalm-verse serif">${escapeHtml(v)}</p>`).join("")}
      </article>
    `;
  }
}

// ==================== TUTORIAL ====================
function renderTutorial() {
  const L = state.idioma;
  document.getElementById("tutorialBackLabel").textContent = L === "ES" ? "Inicio" : "Home";
  document.getElementById("tutorialNavTitle").textContent = L === "ES" ? "Ayuda y Tutorial" : "Help & Tutorial";

  const pasos = [
    {
      num: "1",
      titulo: L === "ES" ? "Ajusta el tamaño de letra y el color" : "Adjust Text Size & Theme",
      desc: L === "ES"
        ? "En la esquina superior derecha tienes los botones A− y A+ para agrandar el texto. También puedes elegir el tema «Papel Marfil» si prefieres fondo claro."
        : "At the top right, use the A− and A+ buttons to enlarge text. You can also choose the “Ivory Paper” light theme if you prefer a bright background."
    },
    {
      num: "2",
      titulo: L === "ES" ? "Lee cada Misterio y su Oración completa" : "Read Every Mystery & Full Prayer",
      desc: L === "ES"
        ? "En cada cuenta verás la cita bíblica y reflexión del misterio arriba, y justo debajo el texto completo del Credo, Padre Nuestro, Avemaría o Gloria."
        : "On every bead you will see the mystery scripture reading above, and right below it the complete text of the Creed, Our Father, Hail Mary, or Glory Be."
    },
    {
      num: "3",
      titulo: L === "ES" ? "Escucha las oraciones en voz alta" : "Listen to Prayers Aloud",
      desc: L === "ES"
        ? "Si se te cansa la vista, toca el botón «Escuchar» junto al título de la oración para oírla con voz pausada."
        : "If your eyes get tired, tap the “Listen” button next to the prayer title to hear it read aloud."
    },
    {
      num: "4",
      titulo: L === "ES" ? "Avanza o retrocede con botones grandes" : "Move Forward or Back Easily",
      desc: L === "ES"
        ? "Toca el botón dorado grande «Siguiente Oración» (o la medalla del rosario) para avanzar de cuenta. Si tocas por error, usa «Cuenta Anterior»."
        : "Tap the large gold “Next Prayer” button (or the center medal) to advance. If you tap by mistake, use “Previous Bead”."
    }
  ];

  document.getElementById("tutorialContent").innerHTML = pasos.map(p => `
    <article class="tutorial-card">
      <div class="tutorial-badge" aria-hidden="true">${p.num}</div>
      <div>
        <h2 class="tutorial-card-title serif">${p.titulo}</h2>
        <p class="tutorial-card-desc">${p.desc}</p>
      </div>
    </article>
  `).join("");
}

// ==================== MODALES ====================
function openColorModal() {
  lastFocusedElement = document.activeElement;
  const L = state.idioma;
  document.getElementById("colorSheetTitle").textContent =
    L === "ES" ? "Color Litúrgico y Contraste" : "Liturgical Color & Contrast";
  document.getElementById("closeColorBtn").textContent = L === "ES" ? "Cerrar" : "Close";

  const listEl = document.getElementById("themeOptionsList");
  listEl.innerHTML = TEMAS_LITURGICOS.map((t, idx) => {
    const pColor = t.light ? "#f7f3eb" : `rgb(${t.p[0]}, ${t.p[1]}, ${t.p[2]})`;
    const aColor = `rgb(${t.a[0]}, ${t.a[1]}, ${t.a[2]})`;
    const isSelected = idx === state.temaIndex;
    return `
      <button type="button" class="theme-option" aria-pressed="${isSelected}" onclick="selectTheme(${idx})">
        <span class="theme-swatch" aria-hidden="true" style="background: ${pColor}; border: 3px solid ${aColor};"></span>
        <span class="theme-name">${t[L]}</span>
        ${isSelected ? `<span style="color:${aColor}; font-size:1.3rem;">✓</span>` : ""}
      </button>
    `;
  }).join("");

  const modal = document.getElementById("colorModal");
  modal.classList.add("open");
  const firstBtn = listEl.querySelector("button");
  if (firstBtn) firstBtn.focus();
}

function closeColorModal(e) {
  const modal = document.getElementById("colorModal");
  if (!e || e.target === modal) {
    modal.classList.remove("open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }
}

function selectTheme(idx) {
  state.temaIndex = idx;
  applyTheme();
  closeColorModal();
  drawRosarySVG();
}

function openCompletedModal() {
  stopSpeaking();
  lastFocusedElement = document.activeElement;
  const L = state.idioma;
  document.getElementById("alertTitle").textContent =
    L === "ES" ? "¡Rosario Completado!" : "Rosary Completed!";
  document.getElementById("alertMsg").textContent =
    L === "ES"
      ? "Has finalizado los misterios. Concluye rezando La Salve y la Señal de la Cruz:"
      : "You have completed the mysteries. Conclude with the Hail, Holy Queen and the Sign of the Cross:";
  document.getElementById("salveFinalBox").textContent = ORACIONES_ROSARIO.salve.texto[L];
  const alertBtn = document.getElementById("alertBtn");
  alertBtn.textContent = L === "ES" ? "Volver a empezar" : "Start Over";
  document.getElementById("completedModal").classList.add("open");
  alertBtn.focus();
}

function closeCompletedModal() {
  document.getElementById("completedModal").classList.remove("open");
  reiniciarRosario();
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

document.addEventListener("keydown", function (e) {
  const colorModal = document.getElementById("colorModal");
  if (e.key === "Escape" && colorModal.classList.contains("open")) {
    e.preventDefault();
    closeColorModal();
  }
});

// Inicializar aplicación
applyTheme();
renderHome();
renderRosaryUI();
renderConfession();
renderTutorial();
