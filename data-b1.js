/* B1 — الدروس ١ إلى ٥ */
window.LESSONS_B1 = [
  {
    id: 'B1.1',
    title: 'subjuntivo الحاضر — الرغبة والطلب',
    goal: 'تعرف تعبّر عن رغبة أو طلب أو شك في حاجة شخص تاني يعملها.',
    grammar: {
      title: 'إزاي بنكوّن subjuntivo',
      explain: 'الـ subjuntivo مش زمن، ده «مزاج» الفعل. بنستخدمه بعد <b>que</b> لما الفاعل بيتغير وبنعبّر عن رغبة أو طلب أو شعور: <b>Quiero que vengas</b> (عايزك تيجي). التكوين: خد تصريف «أنا» في الحاضر، اشيل <b>-o</b>، وحط النهاية المعكوسة. أفعال <b>-ar</b> بتاخد <b>e</b>: hable, hables, hable, hablemos, habléis, hablen. وأفعال <b>-er / -ir</b> بتاخد <b>a</b>: coma, comas, coma... وviva, vivas... الشواذ اللي بتظهر كتير: sea (ser)، esté (estar)، vaya (ir)، tenga (tener)، pueda (poder)، sepa (saber).',
      examples: [
        { es: 'Quiero que vengas conmigo.', ar: 'عايزك تيجي معايا.' },
        { es: 'Espero que estés bien.', ar: 'أتمنى تكون كويس.' },
        { es: 'No creo que sea verdad.', ar: 'مش مصدق إن ده صح.' },
        { es: 'Ojalá tengas tiempo.', ar: 'يا رب يكون عندك وقت.' }
      ]
    },
    vocab: [
      { es: 'quiero que', ar: 'عايز إن' },
      { es: 'espero que', ar: 'أتمنى إن' },
      { es: 'ojalá', ar: 'يا رب' },
      { es: 'quizá', ar: 'يمكن' },
      { es: 'aunque', ar: 'رغم إن' },
      { es: 'vengas', ar: 'تيجي (subjuntivo)' },
      { es: 'tengas', ar: 'يكون عندك (subjuntivo)' },
      { es: 'puedas', ar: 'تقدر (subjuntivo)' },
      { es: 'sea', ar: 'يكون (subjuntivo من ser)' },
      { es: 'estés', ar: 'تكون (subjuntivo من estar)' }
    ],
    phrases: [
      { es: 'Quiero que me lo expliques otra vez.', ar: 'عايزك تشرحهولي تاني.' },
      { es: 'Espero que todo salga bien.', ar: 'أتمنى كل حاجة تطلع كويسة.' },
      { es: 'Ojalá llueva mañana.', ar: 'يا رب تمطر بكرة.' },
      { es: 'No creo que él venga.', ar: 'مش متوقع إنه يجي.' }
    ],
    exercises: [
      { q: 'عايزك تيجي: «Quiero que ___»', opts: ['vengas', 'vienes', 'venir', 'vendrás'], a: 0, es: true },
      { q: 'أتمنى تكون كويس: «Espero que ___ bien.»', opts: ['estés', 'estás', 'estar', 'estarás'], a: 0, es: true },
      { q: '«Ojalá ___ (llover) mañana»', opts: ['llueva', 'llueve', 'llover', 'lloverá'], a: 0, es: true },
      { q: '«مش مصدق إن ده صح»:', opts: ['No creo que sea verdad.', 'No creo que es verdad.', 'No creo ser verdad.', 'No creo que está verdad.'], a: 0, es: true }
    ]
  },
  {
    id: 'B1.2',
    title: 'subjuntivo في التعبيرات',
    goal: 'تستخدمه مع «عشان»، «لما»، و«مهم إن» من غير ما تفكر كتير.',
    grammar: {
      title: 'para que / cuando / es importante que',
      explain: 'فيه تعبيرات بتجبر الـ subjuntivo بعدها على طول: <b>para que</b> (عشان)، <b>antes de que</b> (قبل ما)، <b>a menos que</b> (إلا لو)، <b>sin que</b> (من غير ما)، و<b>es importante / posible / mejor que</b>. و<b>cuando</b> بتاخد subjuntivo لو الكلام عن المستقبل: <b>Cuando llegues, llámame</b> (لما توصل، كلمني)، لكن لو عن عادة في الحاضر بنستخدم العادي: <b>Cuando llego, te llamo</b>.',
      examples: [
        { es: 'Te lo digo para que lo sepas.', ar: 'بقولك عشان تعرف.' },
        { es: 'Cuando termines, avísame.', ar: 'لما تخلص، قولّي.' },
        { es: 'Es importante que practiques cada día.', ar: 'مهم إنك تتمرن كل يوم.' },
        { es: 'Dudo que llegue a tiempo.', ar: 'أشك إنه يوصل في الوقت.' }
      ]
    },
    vocab: [
      { es: 'para que', ar: 'عشان (مع subjuntivo)' },
      { es: 'antes de que', ar: 'قبل ما' },
      { es: 'a menos que', ar: 'إلا لو' },
      { es: 'sin que', ar: 'من غير ما' },
      { es: 'en cuanto', ar: 'أول ما' },
      { es: 'dudo que', ar: 'أشك إن' },
      { es: 'es posible que', ar: 'ممكن إن' },
      { es: 'es mejor que', ar: 'الأفضل إن' },
      { es: 'sepas', ar: 'تعرف (subjuntivo)' },
      { es: 'llegues', ar: 'توصل (subjuntivo)' }
    ],
    phrases: [
      { es: 'Avísame en cuanto sepas algo.', ar: 'قولّي أول ما تعرف حاجة.' },
      { es: 'Estudia ahora, antes de que sea tarde.', ar: 'ذاكر دلوقتي قبل ما يتأخر الوقت.' },
      { es: 'Es posible que llegue tarde.', ar: 'ممكن أوصل متأخر.' },
      { es: 'No lo hagas sin que te lo pidan.', ar: 'متعملهاش من غير ما يطلبوا منك.' }
    ],
    exercises: [
      { q: 'بقولك عشان تعرف: «Te lo digo para que lo ___»', opts: ['sepas', 'sabes', 'saber', 'sabrás'], a: 0, es: true },
      { q: 'لما توصل، كلمني: «Cuando ___ , llámame.»', opts: ['llegues', 'llegas', 'llegar', 'llegarás'], a: 0, es: true },
      { q: 'مهم إنك تتمرن: «Es importante que ___»', opts: ['practiques', 'practicas', 'practicar', 'practicarás'], a: 0, es: true },
      { q: '«a menos que» معناها؟', opts: ['إلا لو', 'عشان', 'قبل ما', 'أول ما'], a: 0 }
    ]
  },
  {
    id: 'B1.3',
    title: 'الشرط الواقعي: si + حاضر',
    goal: 'تقول «لو حصل كذا، هعمل كذا» في مواقف حقيقية محتملة.',
    grammar: {
      title: 'si + presente ← futuro',
      explain: 'الشرط الواقعي بيتكوّن من <b>si</b> + فعل في الحاضر، وبعدها نتيجة في المستقبل أو الأمر: <b>Si tengo tiempo, iré</b> (لو عندي وقت، هروح). مهم: بعد <b>si</b> الشرطية مبنستخدمش المستقبل أبدًا — «si tendré» غلط. ولو النتيجة أمر: <b>Si llueve, quédate en casa</b>.',
      examples: [
        { es: 'Si estudias, aprobarás el examen.', ar: 'لو ذاكرت، هتنجح في الامتحان.' },
        { es: 'Si llueve, nos quedamos en casa.', ar: 'لو مطرت، هنقعد في البيت.' },
        { es: 'Si quieres, te ayudo ahora.', ar: 'لو عايز، هساعدك دلوقتي.' },
        { es: 'Si no entiendes, pregúntame.', ar: 'لو مش فاهم، اسألني.' }
      ]
    },
    vocab: [
      { es: 'si', ar: 'لو' },
      { es: 'entonces', ar: 'يبقى / ساعتها' },
      { es: 'aprobar', ar: 'ينجح / يوافق' },
      { es: 'conseguir', ar: 'يحصل على' },
      { es: 'encontrar', ar: 'يلاقي' },
      { es: 'planear', ar: 'يخطط' },
      { es: 'depender de', ar: 'بيعتمد على' },
      { es: 'el plan', ar: 'الخطة' },
      { es: 'la decisión', ar: 'القرار' },
      { es: 'el riesgo', ar: 'المخاطرة' }
    ],
    phrases: [
      { es: 'Si consigo el trabajo, te lo digo.', ar: 'لو جبت الشغل، هقولك.' },
      { es: 'Depende de lo que decidas.', ar: 'بيعتمد على اللي هتقرره.' },
      { es: 'Si no hay riesgo, no hay recompensa.', ar: 'لو مفيش مخاطرة، مفيش مكسب.' },
      { es: 'Entonces hablamos mañana.', ar: 'يبقى نتكلم بكرة.' }
    ],
    exercises: [
      { q: 'لو عندي وقت هروح: «Si ___ tiempo, iré.»', opts: ['tengo', 'tendré', 'tuviera', 'tener'], a: 0, es: true },
      { q: 'لو مطرت هنقعد في البيت: «Si llueve, ___ en casa.»', opts: ['nos quedamos', 'nos quedaremos', 'quedamos', 'quedaremos nos'], a: 0, es: true },
      { q: '«depender de» معناها؟', opts: ['بيعتمد على', 'بيخطط لـ', 'بيوافق على', 'بيلاقي'], a: 0 },
      { q: '«aprobar» معناها؟', opts: ['ينجح / يوافق', 'يخسر', 'يحصل على', 'يقرر'], a: 0 }
    ]
  },
  {
    id: 'B1.4',
    title: 'الحكاية: indefinido + imperfecto',
    goal: 'تحكي قصة حصلت: الخلفية بالـ imperfecto والحدث بالـ indefinido.',
    grammar: {
      title: 'الخلفية والحدث',
      explain: 'لما بتحكي، الـ <b>imperfecto</b> بيرسم المشهد والعادة والوصف: <b>Era tarde y llovía</b> (كان الوقت متأخر وكانت بتمطر). والـ <b>indefinido</b> بيمشي القصة بالأحداث اللي حصلت وخلصت: <b>De repente vi a Ahmed</b>. يعني: وصف مستمر = imperfecto، حدث قطع الوصف = indefinido. وكلمة <b>mientras</b> بتاخد imperfecto غالبًا، و<b>de repente / entonces</b> بتاخد indefinido.',
      examples: [
        { es: 'Caminaba por la calle cuando vi a Ahmed.', ar: 'كنت ماشي في الشارع لما شفت أحمد.' },
        { es: 'Era tarde y llovía mucho.', ar: 'كان الوقت متأخر وكانت بتمطر جامد.' },
        { es: 'Mientras cenábamos, sonó el teléfono.', ar: 'وبينما كنا بنتعشى، رن التليفون.' },
        { es: 'Al principio no entendía nada, pero después todo cambió.', ar: 'في الأول مكنت فاهم حاجة، بس بعدين كل حاجة اتغيرت.' }
      ]
    },
    vocab: [
      { es: 'de repente', ar: 'فجأة' },
      { es: 'mientras', ar: 'بينما' },
      { es: 'al principio', ar: 'في الأول' },
      { es: 'al final', ar: 'في الآخر' },
      { es: 'primero', ar: 'أول حاجة' },
      { es: 'luego', ar: 'بعدين' },
      { es: 'contar', ar: 'يحكي' },
      { es: 'ocurrir', ar: 'يحصل' },
      { es: 'darse cuenta', ar: 'ياخد باله' },
      { es: 'el recuerdo', ar: 'الذكرى' }
    ],
    phrases: [
      { es: '¿Quieres que te cuente lo que ocurrió?', ar: 'عايز أحكيلك اللي حصل؟' },
      { es: 'Me di cuenta de que estaba solo.', ar: 'خدت بالي إني كنت لوحدي.' },
      { es: 'Al final encontramos el camino.', ar: 'في الآخر لقينا الطريق.' },
      { es: 'Primero comimos, luego salimos.', ar: 'الأول أكلنا، بعدين خرجنا.' }
    ],
    exercises: [
      { q: 'كنت ماشي وشفت أحمد: «Caminaba cuando ___ a Ahmed.»', opts: ['vi', 'veía', 'veo', 'veré'], a: 0, es: true },
      { q: 'كانت بتمطر: «___ mucho.»', opts: ['Llovía', 'Llovió', 'Llueve', 'Lloverá'], a: 0, es: true },
      { q: '«de repente» معناها؟', opts: ['فجأة', 'بعدين', 'في الأول', 'بينما'], a: 0 },
      { q: '«دarse cuenta» معناها؟', opts: ['ياخد باله', 'يحكي', 'يحصل', 'يفتكر'], a: 0 }
    ]
  },
  {
    id: 'B1.5',
    title: 'إبداء الرأي والاتفاق',
    goal: 'تقول رأيك، توافق، وتختلف بأدب من غير ما تبان قليل الذوق.',
    grammar: {
      title: 'creo que / me parece que / estoy de acuerdo',
      explain: 'أبسط طرق الرأي: <b>creo que</b> و<b>pienso que</b> و<b>me parece que</b> + فعل في الحاضر أو الماضي. الموافقة: <b>estoy de acuerdo</b>، والرفض المؤدب: <b>no estoy de acuerdo</b> أو <b>no lo veo así</b> (مش شايفها كده). لو الرأي منفي (<b>no creo que</b>) بنستخدم subjuntivo: <b>No creo que sea buena idea</b>. و<b>según</b> + شخص معناها «حسب / على رأي».',
      examples: [
        { es: 'Creo que es una buena idea.', ar: 'أنا شايف إنها فكرة كويسة.' },
        { es: 'Me parece que tenemos un problema.', ar: 'يبدو لي إن عندنا مشكلة.' },
        { es: 'No estoy de acuerdo con eso.', ar: 'أنا مش متفق مع ده.' },
        { es: 'Según Ahmed, es mejor esperar.', ar: 'على رأي أحمد، الأفضل نستنى.' }
      ]
    },
    vocab: [
      { es: 'creo que', ar: 'أنا شايف إن' },
      { es: 'me parece que', ar: 'يبدو لي إن' },
      { es: 'en mi opinión', ar: 'في رأيي' },
      { es: 'estoy de acuerdo', ar: 'أنا متفق' },
      { es: 'no estoy de acuerdo', ar: 'أنا مش متفق' },
      { es: 'según', ar: 'حسب / على رأي' },
      { es: 'la verdad', ar: 'الحقيقة' },
      { es: 'diría que', ar: 'أقدر أقول إن' },
      { es: 'tienes razón', ar: 'كلامك صح' },
      { es: 'no lo veo así', ar: 'مش شايفها كده' }
    ],
    phrases: [
      { es: 'En mi opinión, es demasiado caro.', ar: 'في رأيي، ده غالي أوي.' },
      { es: 'Tienes razón, no lo había pensado.', ar: 'كلامك صح، مكانش على بالي.' },
      { es: 'Diría que necesitamos más tiempo.', ar: 'أقدر أقول إننا محتاجين وقت أكتر.' },
      { es: 'No creo que sea el momento.', ar: 'مش شايف إن ده الوقت المناسب.' }
    ],
    exercises: [
      { q: 'في رأيي إنها فكرة كويسة: «En mi opinión, ___ una buena idea.»', opts: ['es', 'sea', 'ser', 'fue'], a: 0, es: true },
      { q: 'أنا مش متفق: «No estoy ___ acuerdo.»', opts: ['de', 'en', 'con', 'por'], a: 0, es: true },
      { q: '«tienes razón» معناها؟', opts: ['كلامك صح', 'أنا مش متفق', 'في رأيي', 'حسب كلامك'], a: 0 },
      { q: '«مش شايف إن ده صح»:', opts: ['No creo que sea verdad.', 'No creo que es verdad.', 'Creo que no sea verdad.', 'No creo ser verdad.'], a: 0, es: true }
    ]
  }
];
