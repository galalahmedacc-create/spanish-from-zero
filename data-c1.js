/* C1 — الدروس ١ إلى ٥ */
window.LESSONS_C1 = [
  {
    id: 'C1.1',
    title: 'subjuntivo في الجمل الوصفية',
    goal: 'تفرّق بين حاجة موجودة فعلًا وحاجة بتتمناها — وده بيفرق في المعنى.',
    grammar: {
      title: 'indicativo أو subjuntivo بعد الاسم؟',
      explain: 'لما بتوصف اسم، اختيار الفعل بيغيّر المعنى. لو الحاجة أو الشخص موجود ومعروف، بنستخدم <b>indicativo</b>: <b>Busco a alguien que habla árabe</b> (بدوّر على حد بيتكلم عربي — وأنا متأكد إن فيه). ولو الحاجة مش موجودة أو مش متأكد منها، بنستخدم <b>subjuntivo</b>: <b>Busco a alguien que hable árabe</b> (بدوّر على حد بيتكلم عربي — مش عارف إذا كان فيه). نفس الفكرة مع النفي: <b>No hay nadie que sepa la respuesta</b>، ومع <b>el hecho de que</b>: <b>El hecho de que no venga me preocupa</b>.',
      examples: [
        { es: 'Busco un piso que tenga terraza.', ar: 'بدوّر على شقة فيها تراس (أي شقة).' },
        { es: 'Vivo en un piso que tiene terraza.', ar: 'ساكن في شقة فيها تراس (موجودة).' },
        { es: 'No conozco a nadie que hable ruso.', ar: 'مش أعرف حد بيتكلم روسي.' },
        { es: 'El hecho de que lo diga él es importante.', ar: 'إنه هو اللي يقولها ده مهم.' }
      ]
    },
    vocab: [
      { es: 'buscar', ar: 'يدوّر على' },
      { es: 'alguien que', ar: 'حد يكون' },
      { es: 'nadie que', ar: 'مفيش حد يكون' },
      { es: 'el hecho de que', ar: 'كون إن' },
      { es: 'a menos que', ar: 'إلا لو' },
      { es: 'por mucho que', ar: 'مهما' },
      { es: 'quien', ar: 'اللي (شخص)' },
      { es: 'el que', ar: 'اللي' },
      { es: 'cuyo', ar: 'اللي بتاعه' },
      { es: 'siempre que', ar: 'بشرط إن' }
    ],
    phrases: [
      { es: 'Por mucho que lo intentes, no cambiará.', ar: 'مهما حاولت، مش هيتغير.' },
      { es: 'Necesito un profesor que sea paciente.', ar: 'محتاج مدرّس يكون صبور.' },
      { es: 'Es la persona cuyo nombre no recuerdo.', ar: 'ده الشخص اللي مش فاكر اسمه.' },
      { es: 'Lo haré siempre que me ayudes.', ar: 'هعمله بشرط إنك تساعدني.' }
    ],
    exercises: [
      { q: 'بدوّر على شقة فيها تراس (مش عارف إذا كان فيه): «Busco un piso que ___ terraza.»', opts: ['tenga', 'tiene', 'tenía', 'tendrá'], a: 0, es: true },
      { q: 'ساكن في شقة فيها تراس: «Vivo en un piso que ___ terraza.»', opts: ['tiene', 'tenga', 'tuviera', 'tendría'], a: 0, es: true },
      { q: 'مهما حاولت: «Por mucho que lo ___»', opts: ['intentes', 'intentas', 'intentaste', 'intentarás'], a: 0, es: true },
      { q: '«el hecho de que» معناها؟', opts: ['كون إن', 'بالرغم من', 'بشرط إن', 'قبل ما'], a: 0 }
    ]
  },
  {
    id: 'C1.2',
    title: 'الشرط المركب: لو كنت عملت',
    goal: 'تندم أو تحلّل حاجة فاتت: «لو كنت ذاكرت، كنت نجحت».',
    grammar: {
      title: 'si + pluscuamperfecto de subjuntivo → condicional compuesto',
      explain: 'الشرط المستحيل في الماضي: <b>si</b> + <b>hubiera/hubiese</b> + التصريف الثالث، والنتيجة <b>habría</b> + التصريف الثالث: <b>Si hubiera estudiado, habría aprobado</b> (لو كنت ذاكرت، كنت نجحت). في الكلام الطبيعي النتيجة بتاخد نفس الشكل التاني كمان: <b>Si hubiera estudiado, hubiera aprobado</b> — الاتنين صح، والتاني أكتر شيوعًا في أمريكا اللاتينية. ولو عايز تخلط: ماضي في الشرط وحاضر في النتيجة: <b>Si hubiera aceptado, ahora sería jefe</b>.',
      examples: [
        { es: 'Si hubiera sabido, habría venido.', ar: 'لو كنت عرفت، كنت جيت.' },
        { es: 'Si me lo hubieras dicho, te habría ayudado.', ar: 'لو كنت قلتلي، كنت ساعدتك.' },
        { es: 'Si hubiéramos salido antes, no habríamos perdido el tren.', ar: 'لو كنا خرجنا بدري، مكانش فاتنا القطر.' },
        { es: 'Si hubiera aceptado, ahora sería jefe.', ar: 'لو كان قبل، دلوقتي كان بقى مدير.' }
      ]
    },
    vocab: [
      { es: 'hubiera', ar: 'كان (مع التصريف الثالث)' },
      { es: 'hubieras', ar: 'كنت (مع التصريف الثالث)' },
      { es: 'hubiéramos', ar: 'كنا (مع التصريف الثالث)' },
      { es: 'habría', ar: 'كان هـ (نتيجة)' },
      { es: 'habrías', ar: 'كنت هـ' },
      { es: 'habríamos', ar: 'كنا هـ' },
      { es: 'sabido', ar: 'عرفت (من saber)' },
      { es: 'perdido', ar: 'ضاع / خسر (من perder)' },
      { es: 'el arrepentimiento', ar: 'الندم' },
      { es: 'la consecuencia', ar: 'النتيجة / التبعية' }
    ],
    phrases: [
      { es: 'No habría llegado tarde si hubiera salido antes.', ar: 'مكانش وصلت متأخر لو كنت خرجت بدري.' },
      { es: 'Si lo hubiera pensado mejor, no lo habría hecho.', ar: 'لو كنت فكرت أحسن، مكنتش عملته.' },
      { es: 'De haberlo sabido, habría actuado distinto.', ar: 'لو كنت عرفته، كنت تصرفت بشكل تاني.' },
      { es: 'No sirve de nada el arrepentimiento ahora.', ar: 'الندم دلوقتي مش بيفيد بحاجة.' }
    ],
    exercises: [
      { q: 'لو كنت عرفت، كنت جيت: «Si lo ___ , habría venido.»', opts: ['hubiera sabido', 'había sabido', 'supiera', 'sabría'], a: 0, es: true },
      { q: 'لو كنت قلتلي، كنت ساعدتك: «Si me lo hubieras dicho, te ___ ayudado.»', opts: ['habría', 'había', 'hubiera', 'sería'], a: 0, es: true },
      { q: 'لو كنا خرجنا بدري مكانش فاتنا القطر: «Si hubiéramos salido antes, no ___ perdido el tren.»', opts: ['habríamos', 'habíamos', 'hubiéramos', 'seríamos'], a: 0, es: true },
      { q: '«la consecuencia» معناها؟', opts: ['النتيجة / التبعية', 'الندم', 'الفرصة', 'السبب'], a: 0 }
    ]
  },
  {
    id: 'C1.3',
    title: 'المجهول واللا شخصي المتقدم',
    goal: 'تكتب وتتكلم بأسلوب محايد زي التقارير والأخبار.',
    grammar: {
      title: 'se dice que / hay que / se trata de',
      explain: 'فيه أكتر من طريقة تشيل الفاعل من الجملة. <b>المجهول الرسمي</b>: ser + تصريف ثالث + por: <b>La ley fue aprobada por el congreso</b>. <b>المجهول المنعكس</b> (الأكتر شيوعًا): <b>se</b> + فعل: <b>Se aprobó la ley</b>. و<b>اللا شخصي</b>: <b>hay que</b> + مصدر (لازم)، <b>se trata de</b> (الموضوع هو)، <b>se dice que</b> (بيقولوا)، <b>se espera que</b> + subjuntivo (متوقع إن)، <b>cabe señalar</b> (يجدر الإشارة). في الكتابة الرسمية بنفضّل المجهول لأنه بيبعد المسؤولية عن الشخص ويركّز على الفعل.',
      examples: [
        { es: 'Se aprobó la ley el mes pasado.', ar: 'القانون اتوافق عليه الشهر اللي فات.' },
        { es: 'Se dice que la empresa va a cerrar.', ar: 'بيقولوا إن الشركة هتقفل.' },
        { es: 'Hay que revisar los datos.', ar: 'لازم نراجع البيانات.' },
        { es: 'Se trata de un problema antiguo.', ar: 'الموضوع مشكلة قديمة.' }
      ]
    },
    vocab: [
      { es: 'se dice que', ar: 'بيقولوا إن' },
      { es: 'se espera que', ar: 'متوقع إن' },
      { es: 'hay que', ar: 'لازم' },
      { es: 'se trata de', ar: 'الموضوع هو' },
      { es: 'cabe señalar', ar: 'يجدر الإشارة' },
      { es: 'se considera', ar: 'بيتعتبر' },
      { es: 'se debe', ar: 'يجب' },
      { es: 'fue aprobado', ar: 'اتوافق عليه' },
      { es: 'por parte de', ar: 'من جانب' },
      { es: 'el informe', ar: 'التقرير' }
    ],
    phrases: [
      { es: 'Se espera que la reunión empiece a las diez.', ar: 'متوقع إن الاجتماع يبدأ الساعة عشرة.' },
      { es: 'Se considera un experto en la materia.', ar: 'بيتعتبر خبير في الموضوع.' },
      { es: 'Cabe señalar que faltan datos.', ar: 'يجدر الإشارة إن فيه بيانات ناقصة.' },
      { es: 'El informe fue revisado por parte del equipo.', ar: 'التقرير اتراجع من جانب الفريق.' }
    ],
    exercises: [
      { q: 'القانون اتوافق عليه: «___ la ley.»', opts: ['Se aprobó', 'Se aprobaron', 'Fue aprobar', 'Se aprueba'], a: 0, es: true },
      { q: 'متوقع إن الاجتماع يبدأ: «___ que la reunión empiece a las diez.»', opts: ['Se espera', 'Se esperan', 'Espera', 'Se esperó'], a: 0, es: true },
      { q: 'لازم نراجع البيانات: «___ revisar los datos.»', opts: ['Hay que', 'Se hay', 'Hay', 'Tiene que'], a: 0, es: true },
      { q: '«se trata de» معناها؟', opts: ['الموضوع هو', 'بيقولوا', 'لازم', 'يجدر'], a: 0 }
    ]
  },
  {
    id: 'C1.4',
    title: 'السجل: رسمي مقابل عامي',
    goal: 'تعرف تختار الكلمة المناسبة للموقف: شغل، إيميل، ولا كلام مع أصحابك.',
    grammar: {
      title: 'registro formal / informal',
      explain: 'نفس المعنى بيتقال بأكتر من سجل. في الرسمي: <b>solicitar</b> بدل <b>pedir</b>، <b>no obstante</b> بدل <b>pero</b>، <b>asimismo</b> بدل <b>también</b>، <b>de este modo</b> بدل <b>así</b>، <b>previo aviso</b> (بإشعار مسبق)، <b>en calidad de</b> (بصفة). وفي العامي: <b>vale</b> (تمام)، <b>tío</b> (يا صاحبي)، <b>guay</b> (جامد)، <b>curro</b> (شغل)، <b>pasta</b> (فلوس). الغلط الشائع إن حد يكتب إيميل شغل بعامية، أو يتكلم مع مديره بكلام الشارع — المطلوب إنك تعرف السجلين وتنقل بينهم.',
      examples: [
        { es: 'Le solicito una reunión, si es posible.', ar: 'بطلب من حضرتك اجتماع، لو ممكن (رسمي).' },
        { es: '¿Nos vemos y hablamos, vale?', ar: 'نتقابل ونتكلم، تمام؟ (عامي).' },
        { es: 'No obstante, seguimos esperando.', ar: 'مع ذلك، لسه بنستنى (رسمي).' },
        { es: 'El curro está guay, pero no pagan mucho.', ar: 'الشغل جامد بس مش بيدفعوا كتير (عامي).' }
      ]
    },
    vocab: [
      { es: 'solicitar', ar: 'يطلب (رسمي)' },
      { es: 'no obstante', ar: 'مع ذلك (رسمي)' },
      { es: 'asimismo', ar: 'كذلك (رسمي)' },
      { es: 'de este modo', ar: 'بهذه الطريقة' },
      { es: 'previo aviso', ar: 'بإشعار مسبق' },
      { es: 'en calidad de', ar: 'بصفة' },
      { es: 'vale', ar: 'تمام (عامي)' },
      { es: 'guay', ar: 'جامد (عامي)' },
      { es: 'el curro', ar: 'الشغل (عامي)' },
      { es: 'la pasta', ar: 'الفلوس (عامي)' }
    ],
    phrases: [
      { es: 'Le escribo en calidad de cliente.', ar: 'بكتب لحضرتك بصفة عميل.' },
      { es: 'Cualquier cambio se avisará con previo aviso.', ar: 'أي تغيير هيتبلّغ بإشعار مسبق.' },
      { es: 'De este modo evitamos problemas.', ar: 'بالطريقة دي بنتجنب مشاكل.' },
      { es: 'No tengo pasta este mes.', ar: 'معنديش فلوس الشهر ده (عامي).' }
    ],
    exercises: [
      { q: 'بطلب من حضرتك اجتماع (رسمي): «Le ___ una reunión.»', opts: ['solicito', 'pido', 'pregunto', 'quiero'], a: 0, es: true },
      { q: 'مع ذلك (رسمي): «___ , seguimos esperando.»', opts: ['No obstante', 'Pero', 'Aunque', 'Sin embargo de'], a: 0, es: true },
      { q: '«previo aviso» معناها؟', opts: ['بإشعار مسبق', 'بعد الإشعار', 'من غير إشعار', 'بصفة رسمية'], a: 0 },
      { q: '«el curro» معناها؟', opts: ['الشغل (عامي)', 'الفلوس', 'البيت', 'الأكل'], a: 0 }
    ]
  },
  {
    id: 'C1.5',
    title: 'روابط معقدة',
    goal: 'توصل شروط وأسباب بجمل طويلة من غير ما تفقد الخيط.',
    grammar: {
      title: 'siempre y cuando / en la medida en que / dado que',
      explain: 'الروابط دي بتحدد علاقة دقيقة بين جملتين: <b>siempre y cuando</b> + subjuntivo (بشرط إن): <b>Te lo presto siempre y cuando lo cuides</b>. <b>a fin de que</b> + subjuntivo (كَي): <b>Habla alto a fin de que todos oigan</b>. <b>en la medida en que</b> (بقدر ما): <b>En la medida en que estudies, mejorarás</b>. <b>dado que</b> (بما إن — سبب معروف): <b>Dado que no hay tiempo, empezamos ya</b>. <b>en tanto que</b> (في حين إن / بصفة كوني).',
      examples: [
        { es: 'Te ayudo siempre y cuando me lo pidas.', ar: 'هساعدك بشرط إنك تطلب مني.' },
        { es: 'Habla claro a fin de que todos entiendan.', ar: 'اتكلم بوضوح كَي الكل يفهم.' },
        { es: 'En la medida en que practiques, mejorarás.', ar: 'بقدر ما تتمرن، هتتحسن.' },
        { es: 'Dado que no hay tiempo, empezamos ahora.', ar: 'بما إن مفيش وقت، نبدأ دلوقتي.' }
      ]
    },
    vocab: [
      { es: 'siempre y cuando', ar: 'بشرط إن (+ subjuntivo)' },
      { es: 'a fin de que', ar: 'كَي (+ subjuntivo)' },
      { es: 'en la medida en que', ar: 'بقدر ما' },
      { es: 'dado que', ar: 'بما إن' },
      { es: 'en tanto que', ar: 'في حين إن' },
      { es: 'a condición de que', ar: 'بشرط إن' },
      { es: 'con tal de que', ar: 'بشرط إن' },
      { es: 'puesto que', ar: 'بما إن' },
      { es: 'de ahí que', ar: 'ومن هنا (+ subjuntivo)' },
      { es: 'por consiguiente', ar: 'وبالتالي' }
    ],
    phrases: [
      { es: 'Puedes venir con tal de que avises.', ar: 'تقدر تيجي بشرط إنك تقول.' },
      { es: 'Puesto que estás aquí, ayúdame.', ar: 'بما إنك هنا، ساعدني.' },
      { es: 'No estudió; de ahí que suspendiera.', ar: 'مذاكرش، ومن هنا رسب.' },
      { es: 'Por consiguiente, cambiamos el plan.', ar: 'وبالتالي، غيّرنا الخطة.' }
    ],
    exercises: [
      { q: 'هساعدك بشرط إنك تطلب: «Te ayudo siempre y cuando me lo ___»', opts: ['pidas', 'pides', 'pediste', 'pedirás'], a: 0, es: true },
      { q: 'بما إن مفيش وقت: «___ que no hay tiempo, empezamos.»', opts: ['Dado', 'Desde', 'Dentro', 'Debido'], a: 0, es: true },
      { q: 'بقدر ما تتمرن: «En la medida en que ___»', opts: ['practiques', 'practicas', 'practicaste', 'practicarás'], a: 0, es: true },
      { q: '«por consiguiente» معناها؟', opts: ['وبالتالي', 'بشرط إن', 'بما إن', 'في حين إن'], a: 0 }
    ]
  }
];
