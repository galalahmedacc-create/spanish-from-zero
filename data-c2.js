/* C2 — الدروس ١ إلى ٥ */
window.LESSONS_C2 = [
  {
    id: 'C2.1',
    title: 'السجل: من العامي للرسمي',
    goal: 'تعرف تنقّل بين كلام الشارع وكلام الورق الرسمي — وتختار السجل الصح للموقف.',
    grammar: {
      title: 'السجل مش كلمات بس — ضمير وفعل وبناء',
      explain: 'السجل (registro) بيتغير في تلات حاجات مع بعض: الضمير، والفعل، وطريقة بناء الجملة. في الرسمي بنخاطب بـ <b>usted</b> وبنستخدم <b>le ruego</b> / <b>le agradecería</b> بدل الأمر المباشر: <b>Le ruego que disculpe el retraso</b> (أرجو أن تعذر التأخير) مش <b>Disculpa el retraso</b>. وبنحوّل الفعل لجملة اسمية (<b>nominalización</b>): <b>la realización del informe</b> بدل <b>hacer el informe</b>. وفي العامي العكس: <b>tú</b>، وأفعال مباشرة، وتصغيرات (<b>un ratito</b>)، وتعبيرات زي <b>echar una mano</b>. الرسمي بيربط بـ <b>asimismo</b> و<b>no obstante</b> و<b>cabe señalar</b>، والعامي بيربط بـ <b>y eso</b> و<b>o sea</b>.',
      examples: [
        { es: 'Le ruego que disculpe mi retraso.', ar: 'أرجو أن تعذر تأخري. (رسمي)' },
        { es: '¿Me echas una mano con esto?', ar: 'تساعدني في ده؟ (عامي)' },
        { es: 'En relación con su consulta, le informamos que el plazo vence el viernes.', ar: 'بخصوص استفساركم، نبلغكم إن الموعد النهائي يوم الجمعة. (رسمي)' },
        { es: 'Asimismo, cabe señalar que la documentación está incompleta.', ar: 'كمان، يجدر الإشارة إن المستندات ناقصة. (رسمي)' },
        { es: 'O sea, que no nos queda tiempo, ¿no?', ar: 'يعني مفيش وقت فاضل، صح؟ (عامي)' }
      ]
    },
    vocab: [
      { es: 'el registro', ar: 'مستوى اللغة (رسمي/عامي)', note: 'registro formal / coloquial' },
      { es: 'usted', ar: 'حضرتك (مخاطبة رسمية)' },
      { es: 'le ruego que', ar: 'أرجو منك أن' },
      { es: 'le agradecería que', ar: 'سأكون ممتنًا لو' },
      { es: 'asimismo', ar: 'كذلك، بالإضافة' },
      { es: 'no obstante', ar: 'رغم ذلك' },
      { es: 'cabe señalar', ar: 'يجدر الإشارة' },
      { es: 'a fin de', ar: 'بهدف / من أجل' },
      { es: 'echar una mano', ar: 'يساعد (عامي)' },
      { es: 'o sea', ar: 'يعني' }
    ],
    phrases: [
      { es: 'Quedo a su disposición para cualquier aclaración.', ar: 'أنا تحت أمركم لأي توضيح.' },
      { es: 'Por medio de la presente le comunico mi decisión.', ar: 'بموجب هذا الخطاب أبلغكم قراري.' },
      { es: 'Dame un toque cuando llegues.', ar: 'كلمني لما توصل. (عامي)' },
      { es: 'En definitiva, la propuesta no es viable.', ar: 'في المحصلة، الاقتراح غير قابل للتنفيذ.' }
    ],
    exercises: [
      { q: 'تحويل «Disculpa el retraso» لسجل رسمي:', opts: ['Le ruego que disculpe el retraso.', 'Oye, perdona el retraso.', 'Perdona, tío.', 'No pasa nada por el retraso.'], a: 0, es: true },
      { q: 'الكلمة الرسمية اللي بتربط جملتين في التقرير:', opts: ['asimismo', 'o sea', 'y eso', 'vale'], a: 0, es: true },
      { q: '«echar una mano» معناها؟', opts: ['يساعد', 'يسلّم', 'يمدّ إيده', 'يصفّق'], a: 0 },
      { q: 'الجملة الأكتر رسمية:', opts: ['La realización del informe requiere dos días.', 'Hacer el informe lleva dos días.', 'Necesitamos dos días pa hacer el informe.', 'El informe nos lleva dos días, ¿sabes?'], a: 0, es: true },
      { q: '«cabe señalar» معناها؟', opts: ['يجدر الإشارة', 'ممنوع الإشارة', 'من غير ما نشير', 'لازم نسكت'], a: 0 }
    ]
  },
  {
    id: 'C2.2',
    title: 'التلازم اللفظي والتعبيرات الاصطلاحية',
    goal: 'تستخدم الكلمة الصح مع الكلمة الصح، وتفهم التعبيرات اللي معناها مش في كلماتها.',
    grammar: {
      title: 'colocaciones: الكلمة الصح مع الكلمة الصح',
      explain: 'في الإسباني في كلمات بتيجي مع بعض بشكل ثابت، ولو غيّرت واحدة الجملة تبقى غلط أو غريبة. مش بنقول <b>error grande</b> بل <b>error garrafal</b>، ومش <b>hacer una decisión</b> بل <b>tomar una decisión</b>، ومش <b>dar atención</b> بل <b>prestar atención</b>. و<b>lluvia torrencial</b> مش <b>lluvia fuerte</b> في الكتابة الجدية. التعبيرات الاصطلاحية (<b>locuciones</b>) معناها مش مجموع كلماتها: <b>tomar el pelo</b> = يضحك عليك، <b>meter la pata</b> = يعمل غلطة محرجة، <b>a fin de cuentas</b> = في الآخر، <b>estar hecho polvo</b> = تعبان خالص.',
      examples: [
        { es: 'Cometió un error garrafal en el informe.', ar: 'عمل غلطة فادحة في التقرير.' },
        { es: 'Tenemos que tomar una decisión hoy mismo.', ar: 'لازم ناخد قرار النهارده بالظبط.' },
        { es: 'No me tomes el pelo, sé que no es verdad.', ar: 'متضحكش عليّ، أنا عارف إنها مش حقيقة.' },
        { es: 'Metí la pata en la reunión y no supe qué decir.', ar: 'عملت غلطة محرجة في الاجتماع ومعرفتش أقول إيه.' },
        { es: 'A fin de cuentas, lo importante es que llegamos.', ar: 'في الآخر، المهم إننا وصلنا.' }
      ]
    },
    vocab: [
      { es: 'tomar una decisión', ar: 'ياخد قرار' },
      { es: 'prestar atención', ar: 'يركّز / يهتم' },
      { es: 'error garrafal', ar: 'غلطة فادحة' },
      { es: 'lluvia torrencial', ar: 'مطر غزير جدًا' },
      { es: 'hacer hincapié', ar: 'يشدّد على' },
      { es: 'tomar el pelo', ar: 'يضحك على حد' },
      { es: 'meter la pata', ar: 'يعمل غلطة محرجة' },
      { es: 'estar hecho polvo', ar: 'تعبان خالص' },
      { es: 'a fin de cuentas', ar: 'في الآخر / في المحصلة' },
      { es: 'irse de las manos', ar: 'يخرج عن السيطرة' }
    ],
    phrases: [
      { es: 'El proyecto se nos fue de las manos.', ar: 'المشروع خرج عن سيطرتنا.' },
      { es: 'Quiero hacer hincapié en un punto.', ar: 'عايز أشدّد على نقطة.' },
      { es: 'Estoy hecho polvo después del viaje.', ar: 'أنا تعبان خالص بعد السفر.' },
      { es: 'No des más vueltas, la respuesta es no.', ar: 'متلفّش وتدور، الإجابة لأ.' }
    ],
    exercises: [
      { q: 'الكلمة الصح: «___ una decisión»', opts: ['tomar', 'hacer', 'dar', 'poner'], a: 0, es: true },
      { q: '«error garrafal» يعني؟', opts: ['غلطة فادحة', 'غلطة صغيرة', 'غلطة مقصودة', 'غلطة مكتوبة'], a: 0 },
      { q: '«Me estás tomando el pelo» معناها؟', opts: ['بتضحك عليّ', 'بتشدّ شعري', 'بتساعدني', 'بتكلمني بجد'], a: 0, es: true },
      { q: 'الوصف الصح للمطر الغزير جدًا:', opts: ['lluvia torrencial', 'lluvia grande', 'lluvia fuerte mucho', 'lluvia muy'], a: 0, es: true },
      { q: '«prestar atención» يعني؟', opts: ['يركّز', 'يسلّف انتباه', 'ياخد انتباه', 'يبع انتباه'], a: 0 }
    ]
  },
  {
    id: 'C2.3',
    title: 'الفروق الدقيقة: ponerse, volverse, hacerse',
    goal: 'تفرّق بين أربع طرق تقول بيها «بقى» — والفرق بيغيّر المعنى خالص.',
    grammar: {
      title: 'أربع أفعال لـ«بقى» ولكل واحد شغلة',
      explain: '<b>Ponerse</b> = تغيّر مؤقت في الحالة أو المزاج: <b>Se puso rojo</b> (احمرّ وجهه)، <b>Me pongo nervioso</b> (بتوتر). <b>Volverse</b> = تغيّر جوهري أو تدريجي، غالبًا لصفة ثابتة: <b>Se volvió loco</b> (اتجنّ)، <b>Se ha vuelto muy desconfiado</b> (بقى كتير الشك). <b>Hacerse</b> = بقى حاجة بجهد أو بمرور وقت أو بمهنة: <b>Se hizo médico</b> (بقى دكتور)، <b>Se hizo rico</b>. <b>Llegar a ser</b> = وصل لدرجة عليا بعد مشوار: <b>Llegó a ser director</b> (وصل لمنصب مدير). وخد بالك من <b>quedar / quedarse</b>: <b>queda lejos</b> = بعيد، و<b>se quedó en casa</b> = فضل في البيت. و<b>llevar</b> + مدة = عدّى عليه وقت: <b>Llevo dos años aquí</b>.',
      examples: [
        { es: 'Se puso rojo cuando le preguntaron.', ar: 'احمرّ وجهه لما سألوه.' },
        { es: 'Desde el accidente se ha vuelto muy prudente.', ar: 'من بعد الحادثة بقى حذر جدًا.' },
        { es: 'Se hizo traductor después de diez años.', ar: 'بقى مترجم بعد عشر سنين.' },
        { es: 'Llegó a ser director de la empresa.', ar: 'وصل لمنصب مدير الشركة.' },
        { es: 'Llevo tres años viviendo en El Cairo.', ar: 'عندي تلات سنين ساكن في القاهرة.' }
      ]
    },
    vocab: [
      { es: 'ponerse + adj.', ar: 'يتغيّر مؤقتًا (مزاج/حالة)' },
      { es: 'volverse + adj.', ar: 'يتغيّر جوهريًا' },
      { es: 'hacerse + اسم', ar: 'يبقى (مهنة/صفة بجهد)' },
      { es: 'llegar a ser', ar: 'يصل لدرجة / منصب' },
      { es: 'quedar lejos', ar: 'يبقى بعيد' },
      { es: 'quedarse', ar: 'يفضل / يبقى في مكان' },
      { es: 'llevar + tiempo', ar: 'عدّى عليه وقت' },
      { es: 'irse', ar: 'يمشي (يسيب المكان)' },
      { es: 'volverse atrás', ar: 'يتراجع عن كلامه' },
      { es: 'ponerse de acuerdo', ar: 'يتفقوا' }
    ],
    phrases: [
      { es: 'Me puse de acuerdo con él en cinco minutos.', ar: 'اتفقت معاه في خمس دقايق.' },
      { es: 'Se volvió atrás en el último momento.', ar: 'تراجع في آخر لحظة.' },
      { es: 'Se quedó callado toda la reunión.', ar: 'فضل ساكت طول الاجتماع.' },
      { es: 'El banco queda a dos calles de aquí.', ar: 'البنك بعيد عن هنا شارعين.' }
    ],
    exercises: [
      { q: 'احمرّ وجهه فجأة: «Se ___ rojo.»', opts: ['puso', 'hizo', 'volvió loco', 'llegó a ser'], a: 0, es: true },
      { q: 'بقى دكتور بعد الدراسة: «Se ___ médico.»', opts: ['hizo', 'puso', 'quedó', 'llevó'], a: 0, es: true },
      { q: 'اتجنّ من كتر الضغط: «Se ___ loco.»', opts: ['volvió', 'puso', 'hizo', 'quedó'], a: 0, es: true },
      { q: '«Llevo dos años aquí» معناها؟', opts: ['عندي سنتين هنا', 'هاخد سنتين هنا', 'سنتين فاضلين', 'أنا هنا من سنتين وراجع'], a: 0, es: true },
      { q: '«فضل في البيت»:', opts: ['Se quedó en casa.', 'Quedó en casa.', 'Se puso en casa.', 'Se hizo en casa.'], a: 0, es: true }
    ]
  },
  {
    id: 'C2.4',
    title: 'النقاش والإقناع',
    goal: 'تبني حجة مرتبة وتدافع عن رأيك وتسلّم بنقطة الخصم من غير ما تخسر موقفك.',
    grammar: {
      title: 'أطروحة ← سبب ← تسليم ← نتيجة',
      explain: 'الحجة القوية أربع خطوات: <b>الأطروحة</b> (a mi juicio, en mi opinión), <b>الأسباب</b> (en primer lugar, además, puesto que), <b>التسليم</b> بنقطة الخصم (si bien es cierto que... no es menos cierto que...), و<b>النتيجة</b> (por lo tanto, en consecuencia, en definitiva). التسليم (<b>concesión</b>) هو أقوى أداة إقناع: <b>Si bien es cierto que el coste es alto, no lo es menos que ahorra tiempo</b>. ولو عايز تحافظ على هدوء في النقاش استخدم <b>cabe argumentar</b> و<b>conviene matizar</b> و<b>hasta cierto punto</b> بدل الكلام القاطع.',
      examples: [
        { es: 'A mi juicio, la propuesta merece una segunda lectura.', ar: 'في رأيي، الاقتراح يستحق قراءة تانية.' },
        { es: 'Si bien es cierto que el coste es alto, no lo es menos que ahorra tiempo.', ar: 'صحيح إن التكلفة عالية، لكن ما يقلش أهمية إنه بيوفّر وقت.' },
        { es: 'Conviene matizar esa cifra antes de sacar conclusiones.', ar: 'الأفضل نوضّح الرقم ده قبل ما نستنتج.' },
        { es: 'En consecuencia, recomiendo posponer la decisión.', ar: 'وبالتالي، أنصح بتأجيل القرار.' },
        { es: 'Hasta cierto punto estoy de acuerdo contigo.', ar: 'أنا متفق معاك لحد معين.' }
      ]
    },
    vocab: [
      { es: 'a mi juicio', ar: 'في رأيي' },
      { es: 'en primer lugar', ar: 'في المقام الأول' },
      { es: 'puesto que', ar: 'بما إن' },
      { es: 'si bien', ar: 'صحيح إن / رغم إن' },
      { es: 'no lo es menos que', ar: 'ولا يقل أهمية إن' },
      { es: 'cabe argumentar', ar: 'يمكن القول/الاحتجاج' },
      { es: 'conviene matizar', ar: 'الأفضل نوضّح' },
      { es: 'en consecuencia', ar: 'وبالتالي' },
      { es: 'en definitiva', ar: 'في المحصلة' },
      { es: 'hasta cierto punto', ar: 'لحد معين' }
    ],
    phrases: [
      { es: 'Por un lado ahorra dinero; por otro, complica el proceso.', ar: 'من ناحية بيوفّر فلوس، ومن ناحية بيصعّب العملية.' },
      { es: 'No cabe duda de que el plazo es ajustado.', ar: 'مفيش شك إن المدة مضغوطة.' },
      { es: 'Dicho esto, sigo pensando que es la mejor opción.', ar: 'بعد كل ده، لسه شايف إنه أحسن اختيار.' },
      { es: 'Permítame discrepar en ese punto.', ar: 'اسمح لي أختلف في النقطة دي.' }
    ],
    exercises: [
      { q: 'أداة التسليم في النقاش:', opts: ['Si bien es cierto que…', 'En definitiva…', 'En primer lugar…', 'Por ejemplo…'], a: 0, es: true },
      { q: '«puesto que» معناها؟', opts: ['بما إن', 'بالرغم من', 'بعد ما', 'عشان كده'], a: 0 },
      { q: 'الجملة اللي فيها تسليم ورد في نفس الوقت:', opts: ['Si bien es cierto que es caro, ahorra tiempo.', 'Es caro y punto.', 'Es caro, por eso no.', 'Es caro, además es caro.'], a: 0, es: true },
      { q: '«conviene matizar» معناها؟', opts: ['الأفضل نوضّح', 'لازم نلغي', 'ممكن نتجاهل', 'أحسن نسكت'], a: 0 },
      { q: 'أسلوب مؤدب للاختلاف:', opts: ['Permítame discrepar en ese punto.', 'Estás equivocado.', 'Eso es una tontería.', 'No tienes ni idea.'], a: 0, es: true }
    ]
  },
  {
    id: 'C2.5',
    title: 'قراءة النص بين السطور',
    goal: 'تفهم السخرية والتلميح والمعنى المخفي في النصوص الطويلة.',
    grammar: {
      title: 'المعنى مش دايمًا في الكلمات',
      explain: 'في نصوص كتير المعنى في نغمة الجملة مش في كلماتها. <b>السخرية</b> (<b>ironía</b>): <b>¡Qué puntualidad la tuya!</b> وده بيتقال لواحد جاي متأخر. <b>التلميح</b> (<b>implicatura</b>): <b>No es que no quiera, es que no puedo</b> — مش إن مش عايز، لكن مش قادر. <b>Por poco</b> + فعل ماضي = كدت أعمل حاجة: <b>Por poco me caigo</b> (كدت أقع). <b>De ahí que</b> + subjuntivo = ومن هنا إن: <b>De ahí que no viniera</b>. و<b>como si</b> + imperfecto de subjuntivo = كأنه: <b>Habla como si lo supiera todo</b>. و<b>más que</b> / <b>más bien</b> بيغيّروا اتجاه الجملة: <b>No es tonto, más bien es distraído</b>.',
      examples: [
        { es: '¡Qué puntualidad la tuya! Llevamos una hora esperando.', ar: 'إيه الشياكة دي في المواعيد! مستنيين ساعة. (سخرية)' },
        { es: 'No es que no quiera, es que no puedo.', ar: 'مش إن مش عايز، لكن مش قادر.' },
        { es: 'Por poco pierdo el avión.', ar: 'كدت أضيّع الطيارة.' },
        { es: 'Habla como si lo supiera todo.', ar: 'بيتكلم كأنه عارف كل حاجة.' },
        { es: 'De ahí que decidiera callarse.', ar: 'ومن هنا إنه قرر يسكت.' }
      ]
    },
    vocab: [
      { es: 'la ironía', ar: 'السخرية' },
      { es: 'el matiz', ar: 'الفارق الدقيق' },
      { es: 'por poco', ar: 'كدت / بالعافية' },
      { es: 'de ahí que + subj.', ar: 'ومن هنا إن' },
      { es: 'como si + subj.', ar: 'كأنه' },
      { es: 'más bien', ar: 'بل بالأحرى' },
      { es: 'sobreentender', ar: 'يفهم ضمنًا' },
      { es: 'el doble sentido', ar: 'المعنى المزدوج' },
      { es: 'dar a entender', ar: 'يوحي / يلمّح' },
      { es: 'entre líneas', ar: 'بين السطور' }
    ],
    phrases: [
      { es: 'Dio a entender que no estaba de acuerdo.', ar: 'لمّح إنه مش موافق.' },
      { es: 'Hay que leer entre líneas.', ar: 'لازم تقرا بين السطور.' },
      { es: 'No es antipático, más bien es tímido.', ar: 'هو مش ضد الناس، بالعكس خجول.' },
      { es: 'Por poco se me olvida la cita.', ar: 'كدت أنسى الميعاد.' }
    ],
    exercises: [
      { q: '«¡Qué puntualidad la tuya!» لواحد جاي متأخر — المعنى؟', opts: ['سخرية', 'مدح حقيقي', 'سؤال', 'اعتذار'], a: 0 },
      { q: '«Por poco me caigo» معناها؟', opts: ['كدت أقع', 'وقعت فعلًا', 'مش هقع', 'وقعت مرتين'], a: 0, es: true },
      { q: '«como si lo supiera todo» — بعد como si بنستخدم؟', opts: ['imperfecto de subjuntivo', 'presente de indicativo', 'futuro', 'pretérito perfecto'], a: 0, es: true },
      { q: '«No es tonto, más bien es distraído» — más bien معناها؟', opts: ['بل بالأحرى', 'أكتر من', 'بالرغم من', 'قبل كده'], a: 0, es: true },
      { q: '«de ahí que» بعدها الفعل بيبقى؟', opts: ['subjuntivo', 'indicativo', 'مصدر', 'أمر'], a: 0 }
    ]
  }
];
