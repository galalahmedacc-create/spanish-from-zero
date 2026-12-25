/* B2 — الدروس ١ إلى ٥ */
window.LESSONS_B2 = [
  {
    id: 'B2.1',
    title: 'subjuntivo الماضي',
    goal: 'تعبّر عن رغبة أو شك في الماضي، وتطلب بأدب شديد.',
    grammar: {
      title: 'imperfecto de subjuntivo',
      explain: 'التكوين سهل: خد تصريف «هم» في الماضي (hablaron)، اشيل <b>-ron</b>، وتضيف: <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>. يعني hablaron → hablara, hablaras, hablara... وcomieron → comiera، وvivieron → viviera. الشواذ: fuera (ser وir)، tuviera (tener)، hiciera (hacer)، pudiera (poder)، dijera (decir)، viniera (venir). بنستخدمه بعد <b>que</b> لما الفعل الرئيسي في الماضي: <b>Quería que vinieras</b>، ومع <b>como si</b> (كأن): <b>Habla como si fuera el jefe</b>. و<b>quisiera</b> لوحدها بتستخدم للطلب المؤدب جدًا.',
      examples: [
        { es: 'Quería que vinieras antes.', ar: 'كنت عايزك تيجي بدري.' },
        { es: 'No creía que fuera tan difícil.', ar: 'مكنتش مصدق إنه صعب للدرجة دي.' },
        { es: 'Habla como si fuera el jefe.', ar: 'بيتكلم كأنه المدير.' },
        { es: 'Quisiera hacerle una pregunta.', ar: 'كنت أود أسأل حضرتك سؤال.' }
      ]
    },
    vocab: [
      { es: 'quisiera', ar: 'كنت أود (مؤدب جدًا)' },
      { es: 'como si', ar: 'كأن' },
      { es: 'a pesar de', ar: 'بالرغم من' },
      { es: 'viniera', ar: 'يجي (subjuntivo ماضي)' },
      { es: 'fuera', ar: 'يكون (subjuntivo ماضي)' },
      { es: 'tuviera', ar: 'يكون عنده (subjuntivo ماضي)' },
      { es: 'hiciera', ar: 'يعمل (subjuntivo ماضي)' },
      { es: 'pudiera', ar: 'يقدر (subjuntivo ماضي)' },
      { es: 'dijera', ar: 'يقول (subjuntivo ماضي)' },
      { es: 'entendiera', ar: 'يفهم (subjuntivo ماضي)' }
    ],
    phrases: [
      { es: 'Quería que me llamaras ayer.', ar: 'كنت عايزك تكلمني امبارح.' },
      { es: 'A pesar de que llovía, salimos.', ar: 'بالرغم إنها كانت بتمطر، خرجنا.' },
      { es: 'Me habló como si no me conociera.', ar: 'كلمني كأنه ميعرفنيش.' },
      { es: 'Si pudiera, te ayudaría.', ar: 'لو أقدر، كنت ساعدتك.' }
    ],
    exercises: [
      { q: 'كنت عايزك تيجي: «Quería que ___»', opts: ['vinieras', 'vienes', 'viniste', 'vengas'], a: 0, es: true },
      { q: 'كأنه مش فاهم: «Como si no ___»', opts: ['entendiera', 'entiende', 'entendió', 'entienda'], a: 0, es: true },
      { q: 'يا ريت كان قدر: «Ojalá ___ venir ayer.»', opts: ['pudiera', 'puede', 'pudo', 'pueda'], a: 0, es: true },
      { q: '«quisiera» معناها؟', opts: ['كنت أود', 'أنا عايز', 'كنت عايز', 'يا ريت'], a: 0 }
    ]
  },
  {
    id: 'B2.2',
    title: 'الشرط غير الواقعي',
    goal: 'تتكلم عن حاجة مفيش منها: «لو كان عندي، كنت عملت».',
    grammar: {
      title: 'si + imperfecto de subjuntivo → condicional',
      explain: 'الشرط غير الواقعي بيتكوّن من <b>si</b> + subjuntivo الماضي، وبعدها نتيجة بالـ <b>condicional</b>: <b>Si tuviera dinero, viajaría</b> (لو كان عندي فلوس، كنت سافرت). مينفعش «si tenía» ولا «si tendría» — الشكل الصح دايمًا: si + tuviera/fuera/pudiera + viajaría/haría/iría. وأشهر جملة نصح: <b>Si yo fuera tú, no lo haría</b> (لو كنت مكانك، مكنتش عملتها).',
      examples: [
        { es: 'Si tuviera dinero, viajaría por el mundo.', ar: 'لو كان عندي فلوس، كنت سافرت حول العالم.' },
        { es: 'Si yo fuera tú, hablaría con ella.', ar: 'لو كنت مكانك، كنت كلمتها.' },
        { es: 'Si pudiéramos, iríamos contigo.', ar: 'لو كنا نقدر، كنا رحنا معاك.' },
        { es: '¿Qué harías en mi lugar?', ar: 'هتعمل إيه لو كنت مكاني؟' }
      ]
    },
    vocab: [
      { es: 'viajaría', ar: 'كنت هسافر' },
      { es: 'tendría', ar: 'كان هيكون عنده' },
      { es: 'haría', ar: 'كان هيعمل' },
      { es: 'sería', ar: 'كان هيكون' },
      { es: 'podría', ar: 'كان هيقدر' },
      { es: 'estaría', ar: 'كان هيكون (حالة/مكان)' },
      { es: 'el sueño', ar: 'الحلم' },
      { es: 'la oportunidad', ar: 'الفرصة' },
      { es: 'el mundo', ar: 'العالم' },
      { es: 'en el lugar de', ar: 'في مكان' }
    ],
    phrases: [
      { es: 'Si fuera rico, no trabajaría.', ar: 'لو كنت غني، مكنتش هشتغل.' },
      { es: 'Sería un sueño para mí.', ar: 'هيكون حلم بالنسبة لي.' },
      { es: 'Si tuviéramos más tiempo, aprenderíamos más.', ar: 'لو كان عندنا وقت أكتر، كنا اتعلمنا أكتر.' },
      { es: 'No lo cambiaría por nada.', ar: 'مكنتش هغيّره بأي حاجة.' }
    ],
    exercises: [
      { q: 'لو كان عندي فلوس كنت سافرت: «Si ___ dinero, viajaría.»', opts: ['tuviera', 'tenía', 'tendría', 'tengo'], a: 0, es: true },
      { q: 'لو كنت مكانك مكنتش عملتها: «Si yo ___ tú, no lo haría.»', opts: ['fuera', 'era', 'sería', 'soy'], a: 0, es: true },
      { q: '«¿Qué harías en mi lugar?» معناها؟', opts: ['هتعمل إيه لو كنت مكاني؟', 'إنت فين؟', 'هتعمل إيه بكرة؟', 'إيه رأيك في مكاني؟'], a: 0 },
      { q: '«la oportunidad» معناها؟', opts: ['الفرصة', 'الحلم', 'العالم', 'المكان'], a: 0 }
    ]
  },
  {
    id: 'B2.3',
    title: 'الكلام المنقول',
    goal: 'تنقل كلام حد تاني: «قال إنه…»، «سألني لو…»، «طلب مني…».',
    grammar: {
      title: 'dijo que / preguntó si / pidió que',
      explain: 'لما بتنقل كلام حد، الفعل بينزل خطوة للماضي: <b>«Estoy cansado» → Dijo que estaba cansado</b>. و<b>«Voy a venir» → Dijo que iba a venir</b>. الأسئلة بتتحول لـ <b>preguntó si</b> (سأل لو): <b>Me preguntó si quería ir</b>. والطلبات بـ <b>pidió que</b> + subjuntivo: <b>Me pidió que esperara</b>. وكلمات المكان والزمان بتتغير: aquí → allí، hoy → ese día، mañana → al día siguiente.',
      examples: [
        { es: 'Dijo que estaba muy ocupado.', ar: 'قال إنه كان مشغول جدًا.' },
        { es: 'Me preguntó si quería ir con ellos.', ar: 'سألني لو كنت عايز أروح معاهم.' },
        { es: 'Me pidió que esperara un momento.', ar: 'طلب مني أستنى لحظة.' },
        { es: 'Explicó que no podía venir ese día.', ar: 'وضّح إنه مش قادر يجي اليوم ده.' }
      ]
    },
    vocab: [
      { es: 'dijo que', ar: 'قال إن' },
      { es: 'preguntó si', ar: 'سأل لو' },
      { es: 'pidió que', ar: 'طلب إن' },
      { es: 'contestó que', ar: 'رد إن' },
      { es: 'explicó que', ar: 'وضّح إن' },
      { es: 'añadió que', ar: 'أضاف إن' },
      { es: 'comentó que', ar: 'علّق إن' },
      { es: 'según él', ar: 'على كلامه' },
      { es: 'al parecer', ar: 'على ما يبدو' },
      { es: 'esa misma tarde', ar: 'بعد الضهرية نفسها' }
    ],
    phrases: [
      { es: 'Me contó que había cambiado de trabajo.', ar: 'حكيلي إنه غيّر شغله.' },
      { es: 'Según él, la reunión fue bien.', ar: 'على كلامه، الاجتماع مشي كويس.' },
      { es: 'Me preguntaron si sabía español.', ar: 'سألوني لو كنت أعرف إسباني.' },
      { es: 'Nos pidieron que llegáramos temprano.', ar: 'طلبوا مننا نوصل بدري.' }
    ],
    exercises: [
      { q: 'قال إنه تعبان: «Dijo que ___ cansado.»', opts: ['estaba', 'está', 'estuvo', 'esté'], a: 0, es: true },
      { q: 'سألني لو كنت عايز أروح: «Me preguntó si ___ ir.»', opts: ['quería', 'quiero', 'quise', 'quiera'], a: 0, es: true },
      { q: 'طلب مني أستنى: «Me pidió que ___»', opts: ['esperara', 'espero', 'esperé', 'espere'], a: 0, es: true },
      { q: '«al parecer» معناها؟', opts: ['على ما يبدو', 'على كلامه', 'بالرغم من', 'في الحقيقة'], a: 0 }
    ]
  },
  {
    id: 'B2.4',
    title: 'المبني للمجهول',
    goal: 'تقول «اتبنى»، «اتكتب»، «بيتكلم» من غير ما تذكر مين عمل الحاجة.',
    grammar: {
      title: 'ser + participio و se + فعل',
      explain: 'المبني للمجهول بيتكوّن من <b>ser</b> + التصريف الثالث: <b>La casa fue construida en 1990</b> (البيت اتبنى سنة ١٩٩٠). لو عايز تقول مين عملها، تضيف <b>por</b>: <b>fue escrito por García Márquez</b>. وفيه طريقة أسهل وأكتر شيوعًا في الكلام: <b>se</b> + الفعل في تالت شخص: <b>Se habla español</b> (بيتكلم إسباني)، <b>Se venden coches</b> (عربيات للبيع). التصريف الثالث بيتطابق في الجنس والعدد مع اللي بيتكلم عنه.',
      examples: [
        { es: 'La casa fue construida en 1990.', ar: 'البيت اتبنى سنة ١٩٩٠.' },
        { es: 'El libro fue escrito por un periodista.', ar: 'الكتاب اتكتب بواسطة صحفي.' },
        { es: 'Aquí se habla español.', ar: 'هنا بيتكلموا إسباني.' },
        { es: 'Se venden coches usados.', ar: 'عربيات مستعملة للبيع.' }
      ]
    },
    vocab: [
      { es: 'fue', ar: 'اتعمل (مفرد)' },
      { es: 'fueron', ar: 'اتعملوا (جمع)' },
      { es: 'construido', ar: 'مبني' },
      { es: 'escrito', ar: 'مكتوب' },
      { es: 'hecho', ar: 'معمول' },
      { es: 'dicho', ar: 'مقول' },
      { es: 'se habla', ar: 'بيتكلم' },
      { es: 'se vende', ar: 'للبيع (مفرد)' },
      { es: 'se venden', ar: 'للبيع (جمع)' },
      { es: 'por', ar: 'بواسطة' }
    ],
    phrases: [
      { es: 'El edificio fue terminado el año pasado.', ar: 'العمارة اتخلصت السنة اللي فاتت.' },
      { es: 'Se dice que va a llover.', ar: 'بيقولوا إنها هتمطر.' },
      { es: 'Los documentos fueron enviados ayer.', ar: 'المستندات اتبعتت امبارح.' },
      { es: 'Aquí no se permite fumar.', ar: 'مش مسموح بالتدخين هنا.' }
    ],
    exercises: [
      { q: 'البيت اتبنى سنة ١٩٩٠: «La casa ___ construida en 1990.»', opts: ['fue', 'era', 'es', 'estaba'], a: 0, es: true },
      { q: 'هنا بيتكلموا إسباني: «Aquí ___ español.»', opts: ['se habla', 'se hablan', 'habla', 'es hablado'], a: 0, es: true },
      { q: 'الكتب اتباعت: «Los libros ___ vendidos.»', opts: ['fueron', 'fue', 'son', 'eran'], a: 0, es: true },
      { q: '«escrito» من أنهي فعل؟', opts: ['escribir', 'leer', 'decir', 'hacer'], a: 0, es: true }
    ]
  },
  {
    id: 'B2.5',
    title: 'الأفعال مع حروف الجر',
    goal: 'تعرف الحرف الصح اللي بيروح مع كل فعل، وده اللي بيفرق بين كلام طبيعي وكلام مترجم.',
    grammar: {
      title: 'verbo + preposición',
      explain: 'أفعال كتير في الإسباني بتحتاج حرف جر معين، والحرف مش دايمًا منطقي: <b>depender de</b> (يعتمد على)، <b>insistir en</b> (يصر على)، <b>acostumbrarse a</b> (يتعوّد على)، <b>contar con</b> (يعتمد على حد)، <b>pensar en</b> (يفكر في)، <b>preocuparse por</b> (يقلق على)، <b>interesarse por</b> (يهتم بـ)، <b>confiar en</b> (يثق في)، <b>alegrarse de</b> (يفرح بـ). الحفظ هنا ضروري، والاستماع بيثبّتها أسرع من القواعد.',
      examples: [
        { es: 'Depende de lo que quieras.', ar: 'بيعتمد على إنت عايز إيه.' },
        { es: 'Insisto en pagar yo.', ar: 'مصمم أدفع أنا.' },
        { es: 'Me acostumbré al ruido.', ar: 'اتعوّدت على الدوشة.' },
        { es: 'Cuento contigo para eso.', ar: 'معتمد عليك في ده.' }
      ]
    },
    vocab: [
      { es: 'depender de', ar: 'يعتمد على' },
      { es: 'insistir en', ar: 'يصر على' },
      { es: 'acostumbrarse a', ar: 'يتعوّد على' },
      { es: 'contar con', ar: 'يعتمد على (شخص)' },
      { es: 'pensar en', ar: 'يفكر في' },
      { es: 'preocuparse por', ar: 'يقلق على' },
      { es: 'interesarse por', ar: 'يهتم بـ' },
      { es: 'confiar en', ar: 'يثق في' },
      { es: 'alegrarse de', ar: 'يفرح بـ' },
      { es: 'darse cuenta de', ar: 'ياخد باله من' }
    ],
    phrases: [
      { es: 'Pienso en cambiar de trabajo.', ar: 'بفكر أغيّر شغلي.' },
      { es: 'Me alegro de verte.', ar: 'مبسوط إني شفتك.' },
      { es: 'No te preocupes por eso.', ar: 'متقلقش من ده.' },
      { es: 'Me di cuenta del error.', ar: 'خدت بالي من الغلط.' }
    ],
    exercises: [
      { q: 'بيعتمد على: «___ de»', opts: ['Depende', 'Depender', 'Dependo', 'Depende en'], a: 0, es: true },
      { q: 'أنا مهتم بالتاريخ: «Me intereso ___ la historia.»', opts: ['por', 'en', 'de', 'a'], a: 0, es: true },
      { q: 'أثق فيك: «Confío ___ ti.»', opts: ['en', 'de', 'por', 'a'], a: 0, es: true },
      { q: '«preocuparse por» معناها؟', opts: ['يقلق على', 'يهتم بـ', 'يفرح بـ', 'يثق في'], a: 0 }
    ]
  }
];
