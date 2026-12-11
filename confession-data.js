// =========================================================================
// GUIA DE CONFESION · CONTENIDO
// Basado en la guía "Confession App" del autor, reescrito para que cada
// pregunta pregunte directamente por una falta (Sí = la cometí).
//
// Formato de género en los textos:
//   {o|a}            -> hombre "o", mujer "a", sin especificar "o/a"
//   {x|y|z}          -> hombre "x", mujer "y", sin especificar "z"
// La frase para confesar se genera quitando los signos de interrogación
// (ES) o convirtiendo "Have I ..." en "I have ..." (EN).
// =========================================================================

// Cónyuge según quien se confiesa: un hombre habla de su esposa y una mujer de su esposo.
const SP_ES = "{esposa|esposo|cónyuge}";
const SP_EN = "{wife|husband|spouse}";

// [id, español, inglés, opciones]
// opciones: { only: "m" | "f" | "n", note: { es, en } }
const CONF_QUESTIONS = [
  // ---------- CON DIOS ----------
  ["g_mass", "¿He faltado a Misa un domingo o día de precepto sin una causa grave?", "Have I missed Mass on a Sunday or Holy Day of Obligation without a serious reason?"],
  ["g_sunday", "¿He descuidado vivir el domingo como Día del Señor, con descanso y alegría, evitando trabajos innecesarios?", "Have I neglected to keep Sunday as the Lord's Day, with rest and joy, avoiding unnecessary work?"],
  ["g_name", "¿He usado el nombre de Dios, de Jesús, de la Virgen o de los santos sin respeto, con enojo o en broma?", "Have I used the name of God, Jesus, Mary, or the saints disrespectfully, in anger, or as a joke?"],
  ["g_pray", "¿He dejado de rezar cada día, sin dar gracias a Dios ni abrirle mi corazón?", "Have I failed to pray each day, without thanking God or opening my heart to Him?"],
  ["g_presence", "¿He vivido distraíd{o|a} de Dios, sin buscar su amor en la naturaleza, en lo que me pasa y en mi interior?", "Have I lived distracted from God, without looking for His love in nature, in my circumstances, and in my own heart?"],
  ["g_grace", "¿He dejado de pedirle a Dios la gracia para vivir como Él quiere?", "Have I stopped asking God for the grace to live as He wants me to?"],
  ["g_occult", "¿He participado en algo del ocultismo: ouija, adivinos, tarot, horóscopos o espiritismo?", "Have I taken part in anything occult: Ouija boards, fortune tellers, tarot, horoscopes, or séances?"],

  // Niños
  ["c_pray", "¿He dejado de rezar algún día?", "Have I skipped praying on some days?"],
  ["c_morning", "¿He olvidado mis oraciones de la mañana o de la noche?", "Have I forgotten my morning or night prayers?"],
  ["c_family_pray", "¿He evitado rezar con mis papás y mi familia?", "Have I avoided praying with my parents and family?"],
  ["c_mass", "¿Me he quejado o he hecho berrinche por rezar o por ir a Misa el domingo?", "Have I complained or thrown a fit about praying or going to Mass on Sunday?"],
  ["c_spirit", "¿He olvidado pedirle ayuda al Espíritu Santo para portarme bien cuando quería hacer algo malo?", "Have I forgotten to ask the Holy Spirit to help me do what is right when I wanted to do something wrong?"],

  // Jóvenes
  ["y_mass", "¿He faltado a Misa el domingo, o me he rebelado y he ido de mala gana?", "Have I missed Sunday Mass, or rebelled and been stubborn about going?"],
  ["y_attention", "¿He estado distraíd{o|a} en Misa, con el celular o soñando despiert{o|a}, sin participar?", "Have I been distracted at Mass, on my phone or daydreaming, instead of taking part?"],
  ["y_bible", "¿He descuidado leer la Biblia?", "Have I neglected reading the Bible?"],
  ["y_rebel_god", "¿Me he rebelado contra Dios y sus mandamientos?", "Have I rebelled against God and His commandments?"],
  ["y_swear", "¿He usado el nombre de Dios para maldecir o al decir groserías?", "Have I misused God's name by swearing or cursing?"],
  ["y_love_father", "¿He olvidado decirle al Padre que lo amo por crearme y hacerme su {hijo|hija|hijo o hija}?", "Have I forgotten to tell the Father that I love Him for creating me and making me His {son|daughter|child}?"],
  ["y_thank_jesus", "¿He olvidado darle gracias a Jesús por hacerse hombre, morir por mis pecados y resucitar para darme la vida eterna?", "Have I forgotten to thank Jesus for becoming man, dying for my sins, and rising to give me eternal life?"],
  ["y_spirit", "¿He dejado de pedir al Espíritu Santo fuerza para vencer el pecado y la tentación?", "Have I failed to ask the Holy Spirit for strength to overcome sin and temptation?"],

  // Adultos
  ["s_participate", "¿He estado en Misa sin participar de corazón, distraíd{o|a} o con la mente en blanco?", "Have I been at Mass without taking part from the heart, distracted or with a blank mind?"],
  ["s_pray", "¿He descuidado dedicar cada día un tiempo a la oración (por ejemplo, 15 o 20 minutos)?", "Have I neglected to set aside time for prayer each day (for example, 15 or 20 minutes)?"],
  ["s_study", "¿He descuidado conocer las verdades de la fe y dejar que formen mi manera de pensar y actuar?", "Have I neglected to learn the truths of the faith and let them shape the way I think and act?"],
  ["s_reading", "¿He descuidado la lectura espiritual o religiosa?", "Have I neglected spiritual or religious reading?"],
  ["s_love_god", "¿He dejado de decirle a Dios que quiero amarlo con todo mi corazón, mi mente y mis fuerzas?", "Have I failed to tell God that I want to love Him with my whole heart, mind, and strength?"],
  ["s_resent_god", "¿He guardado resentimiento hacia Dios?", "Have I held resentment toward God?"],
  ["s_need_jesus", "¿He vivido como si no necesitara a Jesús y su salvación?", "Have I lived as if I did not need Jesus and His salvation?"],
  ["s_spirit", "¿He dejado de pedir al Espíritu Santo fuerza para vivir la vida cristiana?", "Have I failed to ask the Holy Spirit to empower me to live the Christian life?"],
  ["m_spirit", "¿He dejado de pedir al Espíritu Santo fuerza para vivir como cristian{o|a}, como {esposo|esposa|esposo o esposa} y como {padre|madre|padre o madre}?", "Have I failed to ask the Holy Spirit to empower me to live as a Christian, as a {husband|wife|spouse}, and as a parent?"],
  ["s_generous", "¿He sido poco generos{o|a} con las necesidades de la Iglesia?", "Have I been ungenerous toward the needs of the Church?"],
  ["s_parish", "¿Me he desentendido de la vida de mi parroquia y de las actividades de la Iglesia?", "Have I stayed away from the life of my parish and Church activities?"],
  ["s_resent_church", "¿He guardado resentimiento hacia la Iglesia o sus pastores, o me he negado a perdonarlos?", "Have I held resentment toward the Church or its pastors, or refused to forgive them?"],

  // ---------- CON LOS DEMÁS ----------
  ["gen_tongue", "¿He mentido, chismeado, calumniado o difamado a alguien?", "Have I lied, gossiped, slandered, or spread calumny about anyone?"],
  ["gen_judge", "¿He juzgado a otros o he pensado mal de ellos a propósito?", "Have I judged others or deliberately thought evil of them?"],
  ["gen_harm", "¿He hecho cosas que molestan, ofenden o dañan a otros, sobre todo a los más cercanos?", "Have I done things that bother, insult, or harm others, especially those closest to me?"],
  ["gen_scandal", "¿He dado un mal ejemplo que pudo llevar a otros a pecar?", "Have I given a bad example that could lead others into sin?"],
  ["gen_respect", "¿He faltado al respeto a mis padres, a los mayores o a quienes tienen autoridad legítima sobre mí?", "Have I failed to respect my parents, my elders, or those with legitimate authority over me?"],
  ["gen_help", "¿He dejado de ayudar a quien lo necesitaba, de animar al desanimado o de sacar lo mejor de los demás?", "Have I failed to help those in need, to encourage the downhearted, or to bring out the best in others?"],
  ["gen_justice", "¿He sido injust{o|a} en mis relaciones, en mi comunidad o en la sociedad?", "Have I been unfair in my relationships, in my community, or in society?"],
  ["gen_close", "¿He descuidado ayudar, apoyar y respetar a las personas más cercanas a mí (familia, amigos, compañeros)?", "Have I neglected to help, support, and respect the people closest to me (family, friends, colleagues)?"],
  ["gen_chastity", "¿He vivido mi sexualidad sin dignidad: con intimidad sexual fuera del matrimonio o con falta de pudor al vestir o al hablar?", "Have I lived my sexuality without dignity: with sexual intimacy outside of marriage, or immodesty in dress or language?"],
  ["gen_other_sex", "¿He tratado {a las mujeres|a los hombres|a las personas del otro sexo} sin el respeto y la dignidad que merecen como hijos de Dios?", "Have I treated {women|men|people of the opposite sex} without the respect and dignity all children of God deserve?"],
  ["gen_witness", "¿Me he avergonzado de mi fe católica o he callado cuando Dios me pedía defenderla y compartirla?", "Have I been ashamed of my Catholic faith or stayed silent when God was asking me to defend and share it?"],

  // Niños
  ["c_obey", "¿He desobedecido o faltado al respeto a mis papás?", "Have I disobeyed or been disrespectful to my parents?"],
  ["c_lie", "¿He dicho mentiras o engañado a mis papás o a otras personas?", "Have I told lies or tricked my parents or other people?"],
  ["c_stubborn", "¿He sido orgullos{o|a}, terc{o|a} o rebelde?", "Have I been proud, stubborn, or rebellious?"],
  ["c_talkback", "¿He contestado mal a mis papás, maestros u otros adultos?", "Have I talked back to my parents, teachers, or other adults?"],
  ["c_moody", "¿He hecho pucheros o he estado de mal humor para salirme con la mía?", "Have I pouted or been moody to get my way?"],
  ["c_selfish", "¿He sido egoísta con mis papás, hermanos, maestros, amigos o compañeros?", "Have I been selfish with my parents, brothers and sisters, teachers, friends, or classmates?"],
  ["c_angry", "¿Me he enojado mucho con otros?", "Have I gotten very angry at others?"],
  ["c_hit", "¿He pegado o lastimado a alguien?", "Have I hit or hurt anyone?"],
  ["c_grudge", "¿He guardado rencor o no he querido perdonar a alguien?", "Have I held a grudge or refused to forgive someone?"],
  ["c_mock", "¿Me he burlado de otros niños, les he puesto apodos o los he dejado fuera?", "Have I made fun of other kids, called them names, or left them out?"],
  ["c_badwords", "¿He dicho malas palabras?", "Have I used bad words?"],
  ["c_steal", "¿He tomado algo que no era mío?", "Have I taken something that was not mine?"],
  ["c_return", "¿He dejado de devolver algo que tomé?", "Have I failed to give back something I took?"],
  ["c_chores", "¿He dejado de hacer mis tareas de la escuela o mis quehaceres en casa?", "Have I skipped my homework or my chores at home?"],
  ["c_screens", "¿He pasado demasiado tiempo con el celular, la tablet o los videojuegos en vez de cumplir mis deberes?", "Have I spent too much time on the phone, tablet, or video games instead of doing my duties?"],
  ["c_kind", "¿He dejado de ser cariños{o|a} y servicial con mi familia?", "Have I failed to be loving and helpful with my family?"],
  ["c_friends", "¿He sido poco amable o poco generos{o|a} con mis amigos?", "Have I been unkind or stingy with my friends?"],

  // Jóvenes y adultos
  ["y_disrespect", "¿He sido rebelde, desobediente o irrespetuos{o|a} con mis padres, maestros o quienes tienen autoridad sobre mí?", "Have I been rebellious, disobedient, or disrespectful to my parents, teachers, or those in authority over me?"],
  ["y_lie", "¿He mentido o engañado a mis padres o a otras personas?", "Have I lied to or deceived my parents or others?"],
  ["y_talkback", "¿He contestado de mala manera a mis padres o a quienes tienen autoridad?", "Have I talked back to my parents or those in authority?"],
  ["a_arrogant", "¿He sido arrogante o terc{o|a}?", "Have I been arrogant or stubborn?"],
  ["a_anger", "¿Me he dejado llevar por la ira, o he alimentado rencores y resentimientos?", "Have I given in to anger, or nursed grudges and resentments?"],
  ["a_forgive", "¿Me he negado a perdonar a alguien?", "Have I refused to forgive someone?"],
  ["a_hatred", "¿He cultivado odio hacia alguien?", "Have I cultivated hatred toward anyone?"],
  ["a_lust_look", "¿He mirado a otras personas con lujuria?", "Have I looked at others lustfully?"],
  ["a_fantasy", "¿He consentido fantasías sexuales?", "Have I indulged in sexual fantasies?"],
  ["a_porn", "¿He visto pornografía (imágenes, videos, páginas, series o películas)?", "Have I looked at pornography (pictures, videos, websites, shows, or movies)?"],
  ["y_sexting", "¿He enviado, pedido o guardado fotos o mensajes de contenido sexual?", "Have I sent, asked for, or kept sexual photos or messages?"],
  ["a_masturb", "¿Me he masturbado?", "Have I masturbated?"],
  ["a_touch", "¿He besado o tocado a alguien con lujuria?", "Have I lustfully kissed or touched someone?"],
  ["a_sex", "¿He tenido relaciones sexuales fuera del matrimonio?", "Have I had sexual relations outside of marriage?"],
  ["a_abortion_m", "¿He participado en un aborto, o he presionado o animado a alguien a abortar?", "Have I taken part in an abortion, or pressured or encouraged someone to have one?", {
    only: "m",
    note: { es: "La misericordia de Dios es más grande que cualquier pecado: el sacerdote puede absolverte y acompañarte.", en: "God's mercy is greater than any sin: the priest can absolve you and walk with you." }
  }],
  ["a_abortion_f", "¿He tenido un aborto o he animado a otra persona a tenerlo?", "Have I had an abortion or encouraged someone else to have one?", {
    only: "f",
    note: { es: "La misericordia de Dios es más grande que cualquier pecado: el sacerdote puede absolverte y acompañarte.", en: "God's mercy is greater than any sin: the priest can absolve you and walk with you." }
  }],
  ["a_abortion_n", "¿He tenido, causado o animado a alguien a tener un aborto?", "Have I had, caused, or encouraged someone to have an abortion?", {
    only: "n",
    note: { es: "La misericordia de Dios es más grande que cualquier pecado: el sacerdote puede absolverte y acompañarte.", en: "God's mercy is greater than any sin: the priest can absolve you and walk with you." }
  }],
  ["a_gossip", "¿He hablado mal de otros a sus espaldas?", "Have I gossiped about others?"],
  ["a_slander", "¿He calumniado a alguien o dañado su reputación?", "Have I slandered anyone or damaged their reputation?"],
  ["a_lie_about", "¿He dicho mentiras sobre otras personas?", "Have I told lies about others?"],
  ["a_mock", "¿Me he burlado de otros o los he hecho sentir mal, en persona o en redes sociales?", "Have I mocked others or made them feel bad, in person or on social media?"],
  ["y_cheat", "¿He mentido o hecho trampa en exámenes, juegos o trabajos?", "Have I lied or cheated in tests, games, or work?"],
  ["a_steal", "¿He robado algo?", "Have I stolen anything?"],
  ["a_restitute", "¿He dejado de devolver o pagar lo que robé?", "Have I failed to return or pay back what I stole?"],
  ["y_selfish", "¿He sido egoísta o he actuado con mala intención hacia otros?", "Have I been selfish or spiteful toward others?"],
  ["a_jealous", "¿He tenido envidia o celos de otros?", "Have I been envious or jealous of others?"],
  ["a_drunk", "¿Me he emborrachado o he consumido drogas?", "Have I gotten drunk or taken drugs?"],
  ["y_patience", "¿He dejado de ser paciente, amable y dueñ{o|a} de mí mism{o|a}?", "Have I failed to be patient, kind, gentle, and self-controlled?"],
  ["y_conscience", "¿He dejado de hacer el bien cuando mi conciencia me lo pedía?", "Have I failed to do good when my conscience told me to?"],
  ["s_authority", "¿He sido rebelde, desobediente o irrespetuos{o|a} con quien tiene autoridad?", "Have I been rebellious, disobedient, or disrespectful to anyone in authority?"],
  ["s_lie", "¿He mentido o engañado a otros: amigos, jefes o compañeros de trabajo?", "Have I lied to or deceived others: friends, bosses, or coworkers?"],
  ["s_forgive", "¿Me he negado a perdonar a otros: padres, familiares, jefes, antiguos amigos o una expareja?", "Have I refused to forgive others: parents, relatives, employers, former friends, or a former spouse or partner?"],
  ["s_selfpity", "¿Me he encerrado en la autocompasión, sintiendo lástima de mí mism{o|a}?", "Have I wallowed in self-pity?"],
  ["s_witness", "¿He dejado de dar testimonio cristiano en mi trabajo y con quienes trato?", "Have I failed to be a Christian witness to those with whom I work or associate?"],

  // ---------- CONMIGO MISMO ----------
  ["gen_duty", "¿He sido irresponsable con mis deberes por pereza o por dejar las cosas para después?", "Have I been irresponsible in my duties out of laziness or procrastination?"],
  ["gen_motive", "¿He actuado por egoísmo, sin hacer las cosas por amor a Dios y a los demás?", "Have I acted out of self-centered motives, instead of doing things out of love for God and others?"],
  ["gen_selfcare", "¿He descuidado mi vida y mi persona: mi salud física, emocional o espiritual?", "Have I neglected my own life and person: my physical, emotional, or spiritual health?", {
    note: { es: "Si tienes pensamientos de hacerte daño, busca ayuda hoy mismo: habla con alguien de confianza o con un profesional. No estás sol{o|a}.", en: "If you have thoughts of harming yourself, reach out for help today: talk to someone you trust or a professional. You are not alone." }
  }],
  ["gen_substances", "¿He abusado del alcohol u otras sustancias que alteran la mente?", "Have I abused alcohol or other mind-altering substances?"],
  ["gen_talents", "¿He desperdiciado mis talentos en vez de ponerlos al servicio de Dios y de los demás?", "Have I wasted my talents instead of putting them at the service of God and others?"],
  ["gen_thoughts", "¿He aceptado pensamientos malos en lugar de rechazarlos?", "Have I entertained evil thoughts instead of rejecting them?"],
  ["gen_feelings", "¿Me he dejado dominar por mis sentimientos o mi imaginación?", "Have I let my feelings or imagination govern me?"],
  ["gen_time", "¿He malgastado mi tiempo o mi dinero de forma irresponsable?", "Have I wasted my time or money irresponsibly?"],
  ["gen_sexuality", "¿He faltado a la castidad con pornografía, masturbación o fantasías impuras consentidas?", "Have I sinned against chastity through pornography, masturbation, or indulging lustful fantasies?"],
  ["gen_media", "¿He usado mal los medios, las redes sociales o el entretenimiento?", "Have I misused media, social networks, or entertainment?"],
  ["gen_informed", "¿Me he desentendido de los asuntos importantes que afectan a mi familia, mi comunidad y la sociedad?", "Have I ignored important issues affecting my family, community, and society?"],

  // ---------- CON MI CÓNYUGE ----------
  ["m_care", `¿He descuidado a mi ${SP_ES}?`, `Have I neglected my ${SP_EN}?`],
  ["m_time", `¿He sido tacañ{o|a} con el tiempo que paso con mi ${SP_ES}?`, `Have I been stingy with the time I spend with my ${SP_EN}?`],
  ["m_affection", `¿He dejado de ser cariños{o|a} con mi ${SP_ES} o de decirle que {la|lo|le} amo?`, `Have I failed to be affectionate with my ${SP_EN} or to say "I love you"?`],
  ["m_spiritual", `¿Me he despreocupado del bien espiritual de mi ${SP_ES}?`, `Have I been unconcerned about the spiritual well-being of my ${SP_EN}?`],
  ["m_listen", `¿He dejado de escuchar a mi ${SP_ES} y de interesarme por sus preocupaciones y problemas?`, `Have I failed to listen to my ${SP_EN} and to care about their worries and problems?`],
  ["m_resent", `¿He dejado que el resentimiento y la amargura hacia mi ${SP_ES} echen raíz en mí?`, `Have I let resentment and bitterness toward my ${SP_EN} take root in me?`],
  ["m_forgive", `¿Me he negado a perdonar a mi ${SP_ES} por las ofensas que me ha hecho?`, `Have I refused to forgive my ${SP_EN} for the wrongs done to me?`],
  ["m_mistrust", "¿He provocado malentendidos o descuidos que causaron enojo y desconfianza?", "Have I caused misunderstandings or carelessness that led to anger and mistrust?"],
  ["m_negative", `¿He alimentado pensamientos críticos y negativos sobre mi ${SP_ES}?`, `Have I nurtured critical and negative thoughts about my ${SP_EN}?`],
  ["m_manipulate", `¿He manipulado a mi ${SP_ES} para salirme con la mía?`, `Have I manipulated my ${SP_EN} to get my own way?`],
  ["m_bully", `¿He intimidado o dominado a mi ${SP_ES}?`, `Have I bullied or overpowered my ${SP_EN}?`],
  ["m_speech", `¿Le he hablado a mi ${SP_ES} con dureza, sarcasmo, desprecio o burlas hirientes?`, `Have I spoken to my ${SP_EN} harshly, sarcastically, demeaningly, or with hurtful teasing?`],
  ["m_names", `¿He insultado a mi ${SP_ES} o le he hablado sin respeto?`, `Have I called my ${SP_EN} names or used disrespectful language?`],
  ["m_abuse", `¿He maltratado físicamente a mi ${SP_ES}?`, `Have I physically abused my ${SP_EN}?`, {
    note: { es: "Si eres tú quien sufre maltrato, eso no es un pecado tuyo: busca ayuda y protección.", en: "If you are the one being abused, that is not your sin: seek help and protection." }
  }],
  ["m_gossip", `¿He hablado mal de mi ${SP_ES} con otras personas?`, `Have I gossiped about my ${SP_EN}?`],
  ["m_dignity", `¿He menospreciado la dignidad de mi ${SP_ES} con faltas de respeto?`, `Have I undermined the dignity of my ${SP_EN} through disrespect?`],
  ["m_moody", "¿He estado de mal humor o distante sin motivo?", "Have I been moody and sullen?"],
  ["m_bicker", `¿He discutido con mi ${SP_ES} por terquedad o egoísmo?`, `Have I bickered with my ${SP_EN} out of stubbornness or selfishness?`],
  ["m_lie", `¿He mentido o engañado a mi ${SP_ES}?`, `Have I lied to or deceived my ${SP_EN}?`],

  // ---------- SEXUALIDAD EN EL MATRIMONIO ----------
  ["m_selfish_sex", "¿He buscado la intimidad conyugal solo para mi propio placer, o he sido demasiado exigente?", "Have I sought marital intimacy solely for my own pleasure, or been too demanding?"],
  ["m_tender", "¿He sido poco cariños{o|a} y delicad{o|a} en la intimidad conyugal?", "Have I been unloving or lacking in tenderness in marital intimacy?"],
  ["m_demean_sex", `¿He vivido la intimidad de un modo que humilla o falta al respeto a mi ${SP_ES}?`, `Have I engaged in intimacy in a way that is demeaning or disrespectful to my ${SP_EN}?`],
  ["m_refuse_sex", "¿He negado la intimidad conyugal por pereza, venganza o manipulación?", "Have I refused marital intimacy out of laziness, revenge, or manipulation?"],
  ["m_open_life", "¿Me he cerrado a tener hijos por egoísmo o por ambición material?", "Have I refused to be open to children out of selfishness or material greed?"],
  ["m_contraception", "¿He usado métodos anticonceptivos artificiales?", "Have I used artificial means of contraception?"],
  ["m_flirt", "¿He coqueteado o alimentado una relación indebida con otra persona, en pensamiento, palabras o acciones?", "Have I flirted or fostered an improper relationship with someone else, in my mind or through words and actions?"],
  ["m_adultery", "¿He cometido adulterio?", "Have I committed adultery?"],
  ["m_money", "¿He sido irresponsable con el dinero de la familia?", "Have I been financially irresponsible?"],

  // ---------- CON MIS HIJOS ----------
  ["k_spiritual", "¿He descuidado las necesidades espirituales de mis hijos?", "Have I neglected the spiritual needs of my children?"],
  ["k_shepherd", "¿He dejado de guiar y proteger a mis hijos como Dios me lo pide?", "Have I failed to be a shepherd and guardian to my children as God asks of me?"],
  ["k_home", "¿He descuidado formar una familia cristiana donde Jesús sea el Señor?", "Have I neglected to foster a Christian family where Jesus is Lord?"],
  ["k_teach", "¿He dejado de enseñar a mis hijos el Evangelio y los mandamientos?", "Have I failed to teach my children the Gospel and the commandments of God?"],
  ["k_pray", "¿He dejado de rezar con mis hijos?", "Have I failed to pray with my children?"],
  ["k_discipline", "¿He dejado de corregir a mis hijos con amor y constancia cuando era necesario?", "Have I failed to correct my children with love and perseverance when necessary?"],
  ["k_lazy", "¿He sido perezos{o|a} o apátic{o|a} en mi papel de {padre|madre|padre o madre}?", "Have I been lazy or apathetic in my role as a parent?"],
  ["k_talk", "¿He dejado de hablar con mis hijos para conocer sus problemas, preocupaciones y miedos?", "Have I failed to talk with my children to learn about their problems, concerns, and fears?"],
  ["k_affection", "¿He dejado de abrazar a mis hijos y de decirles que los amo?", "Have I failed to hug my children and tell them that I love them?"],
  ["k_play", "¿He dejado de jugar y compartir tiempo libre con mis hijos?", "Have I failed to play and spend free time with my children?"],
  ["k_impatient", "¿He sido impaciente o me he desesperado con mis hijos?", "Have I been impatient and frustrated with my children?"],
  ["k_respect", "¿He tratado a mis hijos sin respeto, con sarcasmo o desprecio?", "Have I treated my children without respect, sarcastically, or demeaningly?"],
  ["k_resent", "¿He guardado resentimiento contra mis hijos o me he negado a perdonarlos?", "Have I held resentments against my children or refused to forgive them?"],
  ["k_unity", `¿He permitido que los desacuerdos con mi ${SP_ES} perjudiquen la educación de nuestros hijos?`, `Have I allowed disagreements with my ${SP_EN} to disrupt the upbringing of our children?`],
  ["k_undermine", `¿He debilitado ante mis hijos la autoridad de Dios, de la Iglesia, de mi ${SP_ES} o de otros, hablando mal de ellos?`, `Have I undermined, in my children's eyes, the authority of God, the Church, my ${SP_EN}, or others, by speaking negatively about them?`],
  ["k_example", "¿He dado mal ejemplo a mis hijos con lo que digo y hago?", "Have I failed to be a good Christian witness to my children in what I say and do?"],
  ["k_double", "¿He exigido a mis hijos algo que yo mism{o|a} no cumplo?", "Have I demanded one standard for my children and another for myself?"],
  ["k_money", "¿He sido tacañ{o|a} con lo que mis hijos necesitan, o los he consentido con excesos?", "Have I been miserly with what my children need, or spoiled them with excess?"],

  // ---------- EN LA SOCIEDAD ----------
  ["soc_gospel", "¿He dejado de hablar a otros del Evangelio y de lo importante que es creer en Jesús?", "Have I failed to speak to others about the Gospel and how important it is to believe in Jesus?"],
  ["soc_opinions", "¿He formado mis opiniones políticas y sociales sin dejar que el Evangelio las ilumine?", "Have I formed my political and social opinions without letting the Gospel influence them?"],
  ["soc_poor", "¿He sido indiferente ante los pobres y necesitados?", "Have I been indifferent to the poor and needy?"],
  ["soc_taxes", "¿He dejado de pagar mis impuestos o he hecho trampa en ellos?", "Have I failed to pay my taxes or cheated on them?"],
  ["soc_hatred", "¿He alimentado odio hacia mis adversarios políticos, locales, nacionales o internacionales?", "Have I fostered hatred toward my political opponents, whether local, national, or international?"],
  ["soc_prejudice", "¿He tenido prejuicios o tratado mal a otros por su raza, color, religión o condición social?", "Have I been prejudiced toward others because of race, color, religion, or social status?"],
  ["soc_work_resent", "¿He guardado resentimiento o enojo contra compañeros de trabajo, familiares o amigos?", "Have I held resentment and anger against coworkers, relatives, or friends?"],
  ["soc_business", "¿He sido deshonest{o|a} en mis negocios o en mi trabajo?", "Have I been unethical in my business dealings or at work?"],
  ["soc_theft_lies", "¿He robado o mentido?", "Have I stolen or lied?"]
];

const CONF_SECTIONS = {
  god: { es: "Con Dios", en: "With God" },
  others: { es: "Con los demás", en: "With others" },
  self: { es: "Conmigo mism{o|a}", en: "With myself" },
  othersSelf: { es: "Con los demás y conmigo mism{o|a}", en: "With others and myself" },
  society: { es: "En la sociedad", en: "In society" },
  spouse: { es: `Con mi ${SP_ES}`, en: `With my ${SP_EN}` },
  intimacy: { es: "Sexualidad y vida conyugal", en: "Sexuality and married life" },
  children: { es: "Con mis hijos", en: "With my children" }
};

const ABORTION = ["a_abortion_m", "a_abortion_f", "a_abortion_n"];

const CONF_PROFILES = [
  {
    id: "general",
    title: { es: "Cualquier persona", en: "Anyone" },
    desc: { es: "Un examen completo y sencillo para todos.", en: "A complete, simple examination for everyone." },
    sections: [
      ["god", ["g_mass", "g_sunday", "g_name", "g_pray", "g_presence", "g_grace"]],
      ["others", ["gen_tongue", "gen_judge", "gen_harm", "gen_scandal", "a_steal", "gen_respect", "gen_help", "a_forgive", "gen_justice", "gen_close", "gen_chastity", "gen_other_sex", "gen_witness"]],
      ["self", ["gen_duty", "gen_motive", "gen_selfcare", "gen_substances", "gen_talents", "gen_thoughts", "gen_feelings", "gen_time", "gen_sexuality", "gen_media", "gen_informed"]]
    ]
  },
  {
    id: "kids",
    title: { es: "Niños", en: "Children" },
    desc: { es: "Preguntas fáciles para niños y primera confesión.", en: "Easy questions for children and first confession." },
    sections: [
      ["god", ["c_pray", "c_morning", "c_family_pray", "c_mass", "c_spirit"]],
      ["others", ["c_obey", "c_lie", "c_stubborn", "c_talkback", "c_moody", "c_selfish", "c_angry", "c_hit", "c_grudge", "c_mock", "c_badwords", "c_steal", "c_return", "c_chores", "c_screens", "c_kind", "c_friends"]]
    ]
  },
  {
    id: "youth",
    title: { es: "Jóvenes", en: "Young people" },
    desc: { es: "Para adolescentes y jóvenes: fe, amigos, redes y pureza.", en: "For teens and young adults: faith, friends, social media, and purity." },
    sections: [
      ["god", ["y_mass", "y_attention", "g_pray", "y_bible", "y_rebel_god", "y_swear", "g_occult", "y_love_father", "y_thank_jesus", "y_spirit"]],
      ["othersSelf", ["y_disrespect", "y_lie", "a_arrogant", "y_talkback", "a_anger", "a_forgive", "a_hatred", "a_lust_look", "a_fantasy", "a_porn", "y_sexting", "a_masturb", "a_touch", "a_sex", ...ABORTION, "a_gossip", "a_slander", "a_lie_about", "a_mock", "y_cheat", "a_steal", "a_restitute", "y_selfish", "a_jealous", "a_drunk", "y_patience", "y_conscience"]]
    ]
  },
  {
    id: "singles",
    title: { es: "Solteros", en: "Singles" },
    desc: { es: "Para adultos solteros: oración, trabajo, Iglesia y sociedad.", en: "For single adults: prayer, work, Church, and society." },
    sections: [
      ["god", ["g_mass", "s_participate", "s_pray", "y_bible", "s_study", "s_reading", "s_love_god", "s_resent_god", "s_need_jesus", "s_spirit", "s_generous", "s_parish", "s_resent_church"]],
      ["othersSelf", ["s_authority", "s_lie", "a_arrogant", "a_anger", "s_forgive", "a_hatred", "s_selfpity", "a_fantasy", "a_lust_look", "a_porn", "a_masturb", "a_touch", "a_sex", ...ABORTION, "a_gossip", "a_slander", "a_lie_about", "a_mock", "s_witness"]],
      ["society", ["soc_gospel", "soc_opinions", "soc_poor", "soc_taxes", "soc_hatred", "soc_prejudice"]]
    ]
  },
  {
    id: "married",
    title: { es: "Casados", en: "Married" },
    desc: { es: "Para esposos y padres de familia.", en: "For spouses and parents." },
    sections: [
      ["god", ["g_mass", "s_participate", "s_pray", "y_bible", "s_study", "s_reading", "s_love_god", "s_resent_god", "s_need_jesus", "m_spirit", "s_generous", "s_parish", "s_resent_church"]],
      ["spouse", ["m_care", "m_time", "m_affection", "m_spiritual", "m_listen", "m_resent", "m_forgive", "m_mistrust", "m_negative", "m_manipulate", "m_bully", "m_speech", "m_names", "m_abuse", "m_gossip", "m_dignity", "m_moody", "m_bicker", "m_lie"]],
      ["intimacy", ["m_selfish_sex", "m_tender", "m_demean_sex", "m_refuse_sex", "m_open_life", "m_contraception", ...ABORTION, "a_masturb", "m_flirt", "a_porn", "m_adultery", "a_drunk", "m_money"]],
      ["children", ["k_spiritual", "k_shepherd", "k_home", "k_teach", "k_pray", "k_discipline", "k_lazy", "k_talk", "k_affection", "k_play", "k_impatient", "k_respect", "k_resent", "k_unity", "k_undermine", "k_example", "k_double", "k_money"]],
      ["society", ["s_witness", "soc_gospel", "soc_work_resent", "a_forgive", "soc_business", "soc_theft_lies", "soc_opinions", "soc_poor", "soc_taxes", "soc_hatred", "soc_prejudice"]]
    ]
  }
];

// Los 5 pasos de una buena confesión (Catecismo 1450-1460)
const CONF_FIVE_STEPS = [
  { es: "Examinar mi conciencia", en: "Examine my conscience" },
  { es: "Arrepentirme de corazón", en: "Be truly sorry" },
  { es: "Proponerme no volver a pecar", en: "Resolve not to sin again" },
  { es: "Decir mis pecados al sacerdote", en: "Tell my sins to the priest" },
  { es: "Cumplir la penitencia", en: "Do the penance" }
];

// Oraciones de arrepentimiento (elige una)
const CONTRITION_PRAYERS = {
  es: [
    {
      id: "simple",
      title: "Oración de arrepentimiento",
      text: "Señor Dios, confío en tu bondad y en tu misericordia.\nMe arrepiento de todo el mal que he hecho\ny de todo el bien que he dejado de hacer.\nQuiero amarte con todo mi corazón. Amén."
    },
    {
      id: "traditional",
      title: "Señor mío Jesucristo",
      text: "Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Vos quien sois, Bondad infinita, y porque os amo sobre todas las cosas, me pesa de todo corazón de haberos ofendido; también me pesa porque podéis castigarme con las penas del infierno. Ayudado de vuestra divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuere impuesta. Amén."
    },
    {
      id: "pesame",
      title: "Pésame",
      text: "Pésame, Dios mío, y me arrepiento de todo corazón de haberte ofendido. Pésame por el infierno que merecí y por el cielo que perdí; pero mucho más me pesa porque pecando ofendí a un Dios tan bueno y tan grande como Tú. Antes querría haber muerto que haberte ofendido, y propongo firmemente no pecar más y evitar todas las ocasiones próximas de pecado. Amén."
    }
  ],
  en: [
    {
      id: "simple",
      title: "Prayer of Sorrow",
      text: "Lord God,\nI trust in your goodness and mercy.\nI am sorry for all the wrong things that I have done\nand for all the good things that I have not done.\nI want to love you with all my heart. Amen."
    },
    {
      id: "traditional",
      title: "Act of Contrition",
      text: "O my God, I am heartily sorry for having offended You. I detest all my sins because I dread the loss of heaven and the pains of hell, but most of all because they offend You, my God, who are all good and deserving of all my love. I firmly resolve, with the help of Your grace, to sin no more and to avoid the near occasions of sin. Amen."
    },
    {
      id: "jesus",
      title: "Jesus Prayer",
      text: "Lord Jesus, Son of God,\nhave mercy on me, a sinner. Amen."
    }
  ]
};

// Rito guiado. role: "me" (yo), "priest" (sacerdote), "info" (indicación)
// special: "sins" inserta la lista marcada; "contrition" inserta la oración elegida.
const CONF_RITE = [
  {
    role: "info",
    text: {
      es: "Al llegar, haz la Señal de la Cruz. El sacerdote te recibe con amabilidad y puede leer un breve texto de la Biblia.",
      en: "When you arrive, make the Sign of the Cross. The priest welcomes you and may read a short passage from the Bible."
    }
  },
  {
    role: "me",
    special: "lastConf",
    text: {
      es: "«Ave María Purísima.» (El sacerdote responde: «Sin pecado concebida».)\n«Bendígame, Padre, porque he pecado. {last}»",
      en: "\"Bless me, Father, for I have sinned. {last}\""
    }
  },
  {
    role: "me",
    special: "sins",
    text: {
      es: "«Quiero decirle a Dios que me arrepiento de lo que he hecho y pedirle perdón. Mis pecados son:»",
      en: "\"I want to tell God that I am sorry for the things that I have done and ask God to forgive me. My sins are:\""
    },
    after: {
      es: "«Por estos y todos mis pecados, me arrepiento de verdad. Intentaré no volver a hacer lo que está mal.»",
      en: "\"I will try not to do these things that are wrong anymore. For these and all of my sins, I am truly sorry.\""
    }
  },
  {
    role: "priest",
    text: {
      es: "Escucha el consejo del sacerdote y la penitencia que te da (una oración o una buena obra). Si no entiendes algo, puedes preguntarle.",
      en: "Listen to the priest's advice and the penance he gives you (a prayer or a good deed). If something is unclear, you may ask him."
    }
  },
  {
    role: "me",
    special: "contrition",
    text: {
      es: "Reza en voz alta tu oración de arrepentimiento:",
      en: "Say your prayer of sorrow aloud:"
    }
  },
  {
    role: "priest",
    text: {
      es: "«Dios, Padre misericordioso, que reconcilió consigo al mundo por la muerte y la resurrección de su Hijo y derramó el Espíritu Santo para la remisión de los pecados, te conceda, por el ministerio de la Iglesia, el perdón y la paz. Y yo te absuelvo de tus pecados en el nombre del Padre, y del Hijo, y del Espíritu Santo.»",
      en: "\"God, the Father of mercies, through the death and resurrection of His Son has reconciled the world to Himself and sent the Holy Spirit among us for the forgiveness of sins; through the ministry of the Church may God give you pardon and peace, and I absolve you from your sins in the name of the Father, and of the Son, and of the Holy Spirit.\""
    }
  },
  {
    role: "me",
    text: {
      es: "Responde: «Amén.»",
      en: "Answer: \"Amen.\""
    }
  },
  {
    role: "info",
    text: {
      es: "Vuelve a tu lugar, cumple tu penitencia lo antes posible y da gracias a Dios: ¡estás perdonad{o|a}!",
      en: "Return to your pew, do your penance as soon as you can, and thank God: you are forgiven!"
    }
  }
];

// =========================================================================
// EN EL CONFESIONARIO · TARJETAS PARA EL SACERDOTE Y DUDAS FRECUENTES
// Todo se muestra solo en la pantalla del dispositivo: nada se envía.
// =========================================================================

// Tarjetas que el penitente puede mostrar al sacerdote (se ven en ES y EN)
const PRIEST_CARDS = [
  {
    id: "first",
    es: "Es mi primera confesión o hace mucho que no me confieso. ¿Me puede guiar, por favor?",
    en: "This is my first confession, or it has been a long time. Could you please guide me?"
  },
  {
    id: "nervous",
    es: "Estoy nervios{o|a|o/a}. ¿Me ayuda a empezar?",
    en: "I am nervous. Could you help me begin?"
  },
  {
    id: "read",
    es: "Me cuesta hablar. ¿Puedo leer mis pecados desde esta pantalla?",
    en: "It is hard for me to speak. May I read my sins from this screen?"
  },
  {
    id: "hearing",
    es: "Tengo dificultad para oír. ¿Puede hablar más despacio o mostrarme la penitencia por escrito?",
    en: "I have difficulty hearing. Could you speak more slowly or show me the penance in writing?"
  },
  {
    // Pide confesarse en el idioma que usa la app
    id: "language",
    byLang: {
      es: { es: "Prefiero confesarme en español. ¿Es posible?", en: "I would prefer to confess in Spanish. Is that possible?" },
      en: { es: "Prefiero confesarme en inglés. ¿Es posible?", en: "I would prefer to confess in English. Is that possible?" }
    }
  },
  {
    id: "repeat",
    es: "No entendí la penitencia. ¿Me la puede repetir, por favor?",
    en: "I did not understand the penance. Could you repeat it, please?"
  },
  {
    id: "contrition",
    es: "No me sé el Acto de Contrición. ¿Puedo leerlo?",
    en: "I do not know the Act of Contrition by heart. May I read it?"
  }
];

// Dudas frecuentes, sobre todo para jóvenes y para quien vuelve después de mucho tiempo
const BOOTH_FAQ = [
  {
    q: { es: "¿El sacerdote le contará a alguien lo que yo diga?", en: "Will the priest tell anyone what I say?" },
    a: {
      es: "Nunca. El sacerdote está obligado al secreto de confesión (sigilo sacramental) sin ninguna excepción, ni siquiera para salvar su propia vida (Catecismo 1467).",
      en: "Never. The priest is bound by the seal of confession without any exception, not even to save his own life (Catechism 1467)."
    }
  },
  {
    q: { es: "Me da vergüenza. ¿Qué hago?", en: "I feel ashamed. What should I do?" },
    a: {
      es: "Es normal. El sacerdote ha escuchado de todo y está ahí en nombre de Jesús, que te espera con misericordia. Puedes empezar diciendo: «Me cuesta, ¿me ayuda?». También puedes leer tu lista.",
      en: "That is normal. The priest has heard it all and is there in the name of Jesus, who waits for you with mercy. You can begin by saying: \"This is hard for me, can you help?\" You can also read your list."
    }
  },
  {
    q: { es: "¿Puedo leer mis pecados desde el teléfono?", en: "Can I read my sins from my phone?" },
    a: {
      es: "Sí, si lo tienes en silencio y lo usas solo como ayuda para la memoria. Usa la «Pantalla privada» y bórrala al terminar. Si prefieres, escribe tu lista en papel y luego rómpela.",
      en: "Yes, if it is on silent and you only use it as a memory aid. Use the \"Private screen\" and delete it when you finish. If you prefer, write your list on paper and tear it up afterwards."
    }
  },
  {
    q: { es: "¿Qué pecados tengo que confesar?", en: "Which sins do I have to confess?" },
    a: {
      es: "Debes confesar todos los pecados graves (mortales) que recuerdes desde tu última confesión bien hecha, con su número aproximado. Confesar también los pecados veniales es muy recomendable (Catecismo 1456-1458).",
      en: "You must confess all serious (mortal) sins you remember since your last good confession, with their approximate number. Confessing venial sins too is strongly recommended (Catechism 1456-1458)."
    }
  },
  {
    q: { es: "¿Y si se me olvida un pecado?", en: "What if I forget a sin?" },
    a: {
      es: "Si lo olvidaste sin querer, quedó perdonado con los demás. Si es grave, dilo en tu próxima confesión. Al final puedes decir: «Y de todos los pecados que no recuerdo».",
      en: "If you forgot it without meaning to, it was forgiven with the others. If it is serious, mention it at your next confession. At the end you can say: \"And for all the sins I cannot remember.\""
    }
  },
  {
    q: { es: "¿Cara a cara o detrás de la rejilla?", en: "Face to face or behind the screen?" },
    a: {
      es: "Tú eliges. La Iglesia ofrece las dos formas para que te sientas en confianza. En muchas parroquias hay un confesionario con rejilla para confesarte sin que te vean.",
      en: "You choose. The Church offers both so that you feel at ease. Many parishes have a confessional with a screen so you can confess without being seen."
    }
  },
  {
    q: { es: "¿Puedo confesarme por videollamada, chat o con esta app?", en: "Can I confess by video call, chat or with this app?" },
    a: {
      es: "No. La Confesión requiere que el penitente y el sacerdote estén presentes en persona. Esta app solo te ayuda a prepararte y a recordar qué decir.",
      en: "No. Confession requires the penitent and the priest to be present in person. This app only helps you prepare and remember what to say."
    }
  },
  {
    q: { es: "¿Cada cuánto debo confesarme?", en: "How often should I go to confession?" },
    a: {
      es: "La Iglesia pide confesarse al menos una vez al año si se tienen pecados graves, y siempre antes de comulgar si se ha cometido un pecado grave. Confesarse con frecuencia (por ejemplo, cada mes) ayuda mucho a crecer (Catecismo 1457-1458).",
      en: "The Church asks us to confess at least once a year if we have serious sins, and always before receiving Communion after a serious sin. Frequent confession (for example, monthly) helps us grow a great deal (Catechism 1457-1458)."
    }
  },
  {
    q: { es: "¿Qué es la penitencia?", en: "What is the penance?" },
    a: {
      es: "Es una oración o una buena obra que el sacerdote te pide para reparar el daño del pecado y ayudarte a cambiar. Cúmplela lo antes posible (Catecismo 1459-1460).",
      en: "It is a prayer or a good deed the priest asks of you to repair the harm of sin and help you change. Do it as soon as you can (Catechism 1459-1460)."
    }
  }
];
