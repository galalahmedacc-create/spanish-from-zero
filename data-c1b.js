/* C1 — الدروس ٦ إلى ١٠ */
window.LESSONS_C1 = (window.LESSONS_C1 || []).concat([
  {
    id: 'C1.6',
    title: 'الأسلوب الاسمي والتعبيرات الرسمية',
    goal: 'تحوّل كلامك من «عملنا حاجة» لأسلوب تقارير ومقالات.',
    grammar: {
      title: 'nominalización والتعبيرات المركبة',
      explain: 'الكتابة الرسمية بتحوّل الأفعال لأسماء: <b>aumentar → el aumento de</b>، <b>decidir → la decisión de</b>، <b>aplicar → la aplicación de</b>. وبتستخدم تعبيرات مركبة بدل الفعل البسيط: <b>llevar a cabo</b> (ينفّذ)، <b>hacer hincapié en</b> (يشدد على)، <b>poner de manifiesto</b> (يوضح)، <b>tener en cuenta</b> (ياخد في الحسبان)، <b>llevar a cabo un análisis</b> (يعمل تحليل). الأسلوب ده بيخلي الجملة أكثف وأكتر رسمية، بس لو زوّدت فيه بتبقى ثقيلة — فخليك في الحد المعقول.',
      examples: [
        { es: 'El aumento del precio preocupa a todos.', ar: 'زيادة السعر بتقلق الكل.' },
        { es: 'Llevamos a cabo un análisis detallado.', ar: 'عملنا تحليل مفصل.' },
        { es: 'Hacemos hincapié en la calidad.', ar: 'بنشدّد على الجودة.' },
        { es: 'Hay que tener en cuenta el contexto.', ar: 'لازم ناخد السياق في الحسبان.' }
      ]
    },
    vocab: [
      { es: 'llevar a cabo', ar: 'ينفّذ / يعمل' },
      { es: 'hacer hincapié en', ar: 'يشدد على' },
      { es: 'poner de manifiesto', ar: 'يوضح / يكشف' },
      { es: 'tener en cuenta', ar: 'ياخد في الحسبان' },
      { es: 'el aumento', ar: 'الزيادة' },
      { es: 'la decisión', ar: 'القرار' },
      { es: 'la aplicación', ar: 'التطبيق' },
      { es: 'el análisis', ar: 'التحليل' },
      { es: 'la propuesta', ar: 'المقترح' },
      { es: 'el desarrollo', ar: 'التطور' }
    ],
    phrases: [
      { es: 'La propuesta fue aceptada sin cambios.', ar: 'المقترح اتقبل من غير تغييرات.' },
      { es: 'El estudio pone de manifiesto una tendencia clara.', ar: 'الدراسة بتوضح اتجاه واضح.' },
      { es: 'Se llevó a cabo una revisión completa.', ar: 'اتعملت مراجعة كاملة.' },
      { es: 'Debemos tener en cuenta los costes.', ar: 'لازم ناخد التكاليف في الحسبان.' }
    ],
    exercises: [
      { q: 'عملنا تحليل مفصل: «___ a cabo un análisis detallado.»', opts: ['Llevamos', 'Hacemos', 'Ponemos', 'Tenemos'], a: 0, es: true },
      { q: 'بنشدّد على الجودة: «Hacemos ___ en la calidad.»', opts: ['hincapié', 'caso', 'manifiesto', 'cuenta'], a: 0, es: true },
      { q: 'لازم ناخد السياق في الحسبان: «Hay que tener en ___ el contexto.»', opts: ['cuenta', 'caso', 'manifiesto', 'hincapié'], a: 0, es: true },
      { q: '«poner de manifiesto» معناها؟', opts: ['يوضح / يكشف', 'يشدد على', 'ينفّذ', 'ياخد في الحسبان'], a: 0 }
    ]
  },
  {
    id: 'C1.7',
    title: 'التحفظ والتلطيف (hedging)',
    goal: 'تقول رأي قوي من غير ما تبان متعصب، وتترك مساحة للاحتمال.',
    grammar: {
      title: 'cabe decir / hasta cierto punto',
      explain: 'المتحدث المتقدم بيهدّي حدة كلامه بتعبيرات تحفظ: <b>en cierto modo</b> (بمعنى ما)، <b>hasta cierto punto</b> (لحد ما)، <b>cabría decir que</b> (يمكن القول إن)، <b>conviene señalar</b> (يحسن الإشارة)، <b>no cabe duda de que</b> (مفيش شك إن — تأكيد قوي)، <b>diría que</b> (أقدر أقول إن)، <b>en principio</b> (من حيث المبدأ). التعبيرات دي بتفرق كتير في المناقشات وفي الإيميلات الرسمية، وبتمنع الجملة تبقى هجومية.',
      examples: [
        { es: 'Hasta cierto punto, estoy de acuerdo.', ar: 'لحد ما، أنا متفق.' },
        { es: 'Cabría decir que la situación ha mejorado.', ar: 'يمكن القول إن الوضع اتحسن.' },
        { es: 'Conviene señalar que faltan datos.', ar: 'يحسن الإشارة إن فيه بيانات ناقصة.' },
        { es: 'En principio, no hay problema.', ar: 'من حيث المبدأ، مفيش مشكلة.' }
      ]
    },
    vocab: [
      { es: 'en cierto modo', ar: 'بمعنى ما' },
      { es: 'hasta cierto punto', ar: 'لحد ما' },
      { es: 'cabría decir', ar: 'يمكن القول' },
      { es: 'conviene señalar', ar: 'يحسن الإشارة' },
      { es: 'no cabe duda de que', ar: 'مفيش شك إن' },
      { es: 'diría que', ar: 'أقدر أقول إن' },
      { es: 'en principio', ar: 'من حيث المبدأ' },
      { es: 'a mi juicio', ar: 'في تقديري' },
      { es: 'si bien', ar: 'وإن كان' },
      { es: 'matizar', ar: 'يوضّح الفرق / يلطّف' }
    ],
    phrases: [
      { es: 'A mi juicio, la decisión fue correcta.', ar: 'في تقديري، القرار كان صح.' },
      { es: 'Si bien es cierto que es caro, vale la pena.', ar: 'وإن كان صحيح إنه غالي، إلا إنه يستاهل.' },
      { es: 'No cabe duda de que hay que actuar.', ar: 'مفيش شك إن لازم نتحرك.' },
      { es: 'Me gustaría matizar esa idea.', ar: 'عايز أوضّح الفكرة دي شوية.' }
    ],
    exercises: [
      { q: 'لحد ما أنا متفق: «___ cierto punto, estoy de acuerdo.»', opts: ['Hasta', 'Desde', 'Hacia', 'Antes'], a: 0, es: true },
      { q: 'يمكن القول إن الوضع اتحسن: «___ decir que la situación ha mejorado.»', opts: ['Cabría', 'Cabe', 'Cabrá', 'Cabía'], a: 0, es: true },
      { q: 'يحسن الإشارة: «___ señalar que faltan datos.»', opts: ['Conviene', 'Convenir', 'Convendría a', 'Conviene de'], a: 0, es: true },
      { q: '«a mi juicio» معناها؟', opts: ['في تقديري', 'لحد ما', 'من حيث المبدأ', 'مفيش شك'], a: 0 }
    ]
  },
  {
    id: 'C1.8',
    title: 'بناء الحجة',
    goal: 'تعرض فكرة، تعترض عليها، وتوصل لنتيجة بشكل منظم ومقنع.',
    grammar: {
      title: 'por una parte / si bien / en conclusión',
      explain: 'الحجة القوية بتمشي في خطوات: عرض الفكرة <b>por una parte… por otra parte</b>، الاعتراف بالخصم <b>si bien es cierto que…</b>، الرد عليه <b>sin embargo / ahora bien</b>، السؤال البلاغي <b>cabe preguntarse si…</b>، والنتيجة <b>en conclusión / por todo lo anterior</b>. الكلمات دي هي اللي بتخلي النص مقال مش خواطر. و<b>ahora bien</b> معناها «لكن انتبه» — بتقدّم تحفظ مهم بعد موافقة جزئية.',
      examples: [
        { es: 'Por una parte es útil; por otra, es caro.', ar: 'من ناحية مفيد، ومن ناحية تانية غالي.' },
        { es: 'Si bien es cierto que hay riesgos, los beneficios son mayores.', ar: 'وإن كان فيه مخاطر، الفوايد أكبر.' },
        { es: 'Cabe preguntarse si vale la pena.', ar: 'يجدر السؤال إذا كان يستاهل.' },
        { es: 'En conclusión, apoyo la propuesta.', ar: 'في الختام، أنا بدعم المقترح.' }
      ]
    },
    vocab: [
      { es: 'por una parte', ar: 'من ناحية' },
      { es: 'por otra parte', ar: 'ومن ناحية تانية' },
      { es: 'si bien', ar: 'وإن كان' },
      { es: 'ahora bien', ar: 'لكن انتبه / غير إن' },
      { es: 'cabe preguntarse', ar: 'يجدر السؤال' },
      { es: 'en conclusión', ar: 'في الختام' },
      { es: 'el argumento', ar: 'الحجة' },
      { es: 'el riesgo', ar: 'المخاطرة' },
      { es: 'el beneficio', ar: 'الفايدة' },
      { es: 'respaldar', ar: 'يدعم' }
    ],
    phrases: [
      { es: 'Ahora bien, hay un detalle importante.', ar: 'غير إن فيه تفصيلة مهمة.' },
      { es: 'Los datos respaldan esta opinión.', ar: 'البيانات بتدعم الرأي ده.' },
      { es: 'El argumento principal es económico.', ar: 'الحجة الأساسية اقتصادية.' },
      { es: 'Por todo lo anterior, recomiendo esperar.', ar: 'بناءً على كل ده، أنصح بالانتظار.' }
    ],
    exercises: [
      { q: 'من ناحية… ومن ناحية تانية: «Por una parte… ___ otra parte…»', opts: ['por', 'en', 'de', 'para'], a: 0, es: true },
      { q: 'وإن كان فيه مخاطر: «___ es cierto que hay riesgos…»', opts: ['Si bien', 'Aunque bien', 'Como bien', 'Tan bien'], a: 0, es: true },
      { q: 'يجدر السؤال: «___ preguntarse si vale la pena.»', opts: ['Cabe', 'Cabo', 'Cabe a', 'Caben'], a: 0, es: true },
      { q: '«respaldar» معناها؟', opts: ['يدعم', 'يعترض', 'يوضّح', 'ينفي'], a: 0 }
    ]
  },
  {
    id: 'C1.9',
    title: 'الكتابة الأكاديمية والتقارير',
    goal: 'تكتب مقدمة وخاتمة تقرير أو بحث بالإسباني بشكل صحيح.',
    grammar: {
      title: 'هيكل النص الرسمي',
      explain: 'التقرير أو البحث ليه صيغ ثابتة: الافتتاح <b>El presente informe tiene como objetivo…</b> (التقرير ده هدفه…)، أو <b>A continuación se expone…</b> (فيما يلي بيتم عرض…). عرض المنهج: <b>se analizaron los datos</b> (اتحللت البيانات). الخاتمة: <b>En conclusión, los resultados indican que…</b> و<b>las conclusiones son las siguientes</b>. المصادر: <b>según los datos disponibles</b> (حسب البيانات المتاحة). وكل الجمل دي بتبعد عن «أنا» وتخلي النص محايد.',
      examples: [
        { es: 'El presente informe tiene como objetivo analizar los costes.', ar: 'هدف التقرير ده تحليل التكاليف.' },
        { es: 'A continuación se exponen los resultados.', ar: 'فيما يلي بيتم عرض النتائج.' },
        { es: 'Los resultados indican una mejora clara.', ar: 'النتايج بتشير لتحسن واضح.' },
        { es: 'Según los datos disponibles, la tendencia continúa.', ar: 'حسب البيانات المتاحة، الاتجاه مستمر.' }
      ]
    },
    vocab: [
      { es: 'el presente informe', ar: 'التقرير الحالي' },
      { es: 'tiene como objetivo', ar: 'هدفه' },
      { es: 'a continuación', ar: 'فيما يلي' },
      { es: 'se exponen', ar: 'بيتم عرض' },
      { es: 'los resultados', ar: 'النتايج' },
      { es: 'indicar', ar: 'يشير إلى' },
      { es: 'los datos disponibles', ar: 'البيانات المتاحة' },
      { es: 'la conclusión', ar: 'الخاتمة / الاستنتاج' },
      { es: 'el objetivo', ar: 'الهدف' },
      { es: 'la metodología', ar: 'المنهجية' }
    ],
    phrases: [
      { es: 'A continuación se presentan las conclusiones.', ar: 'فيما يلي بيتم عرض الاستنتاجات.' },
      { es: 'La metodología se describe en el segundo apartado.', ar: 'المنهجية موصوفة في الجزء التاني.' },
      { es: 'Los datos indican un cambio importante.', ar: 'البيانات بتشير لتغيير مهم.' },
      { es: 'En conclusión, la propuesta es viable.', ar: 'في الختام، المقترح قابل للتنفيذ.' }
    ],
    exercises: [
      { q: 'هدف التقرير ده تحليل التكاليف: «El presente informe tiene como ___ analizar los costes.»', opts: ['objetivo', 'conclusión', 'resultado', 'metodología'], a: 0, es: true },
      { q: 'فيما يلي بيتم عرض النتايج: «A continuación se ___ los resultados.»', opts: ['exponen', 'expone', 'exponer', 'expondrá'], a: 0, es: true },
      { q: 'النتايج بتشير لتحسن: «Los resultados ___ una mejora.»', opts: ['indican', 'indica', 'indicar', 'indicando'], a: 0, es: true },
      { q: '«la metodología» معناها؟', opts: ['المنهجية', 'الخاتمة', 'الهدف', 'البيانات'], a: 0 }
    ]
  },
  {
    id: 'C1.10',
    title: 'por و para — الدقة',
    goal: 'تفرّق بين الحرفين اللي بيغلط فيهم كل متعلم، بفروق حقيقية في المعنى.',
    grammar: {
      title: 'por (السبب) مقابل para (الهدف)',
      explain: '<b>para</b> للهدف والغاية والوجهة والمستقبل: <b>Estudio para aprender</b> (بذاكر عشان أتعلم)، <b>Este regalo es para ti</b>، <b>Salgo para Madrid</b>. و<b>por</b> للسبب والوسيلة والتبادل والمدة التقريبية: <b>Lo hice por amor</b> (عملته بدافع الحب)، <b>Hablo por teléfono</b>، <b>Cambié el libro por otro</b> (بدّلت الكتاب بواحد تاني)، <b>Estuve allí por dos horas</b> (تقريبي). و<b>por</b> كمان في التعبيرات: <b>por la mañana</b>، <b>por favor</b>، <b>por eso</b>، <b>por lo visto</b>.',
      examples: [
        { es: 'Estudio español para trabajar en España.', ar: 'بدرس إسباني عشان أشتغل في إسبانيا.' },
        { es: 'Lo hice por ti.', ar: 'عملته عشانك (بدافعك).' },
        { es: 'Gracias por tu ayuda.', ar: 'شكرًا على مساعدتك.' },
        { es: 'Este tren va para Alejandría.', ar: 'القطر ده رايح إسكندرية.' }
      ]
    },
    vocab: [
      { es: 'para', ar: 'عشان / لأجل (هدف)' },
      { es: 'por', ar: 'بسبب / بواسطة (سبب)' },
      { es: 'gracias por', ar: 'شكرًا على' },
      { es: 'por eso', ar: 'عشان كده' },
      { es: 'por la mañana', ar: 'الصبح' },
      { es: 'para siempre', ar: 'للأبد' },
      { es: 'por teléfono', ar: 'على التليفون' },
      { es: 'para que', ar: 'عشان (مع subjuntivo)' },
      { es: 'por lo visto', ar: 'على ما يبدو' },
      { es: 'estar para', ar: 'على وشك' }
    ],
    phrases: [
      { es: 'Estoy para salir.', ar: 'أنا على وشك الخروج.' },
      { es: 'Por lo visto, no viene.', ar: 'على ما يبدو، مش جاي.' },
      { es: 'Lo compré por veinte euros.', ar: 'اشتريته بعشرين يورو.' },
      { es: 'Te lo digo para que lo sepas.', ar: 'بقولك عشان تعرف.' }
    ],
    exercises: [
      { q: 'بذاكر عشان أتعلم: «Estudio ___ aprender.»', opts: ['para', 'por', 'de', 'en'], a: 0, es: true },
      { q: 'شكرًا على مساعدتك: «Gracias ___ tu ayuda.»', opts: ['por', 'para', 'de', 'en'], a: 0, es: true },
      { q: 'القطر ده رايح إسكندرية: «Este tren va ___ Alejandría.»', opts: ['para', 'por', 'de', 'en'], a: 0, es: true },
      { q: '«estar para» معناها؟', opts: ['على وشك', 'جاهز لـ', 'مسؤول عن', 'بدل من'], a: 0 }
    ]
  }
]);
