/* A1 — الدروس ١ إلى ٦ */
window.LESSONS_A1 = [
  {
    id: 'A1.1',
    title: 'التحيات والنطق',
    goal: 'تسلّم على أي حد، وتفهم أول ٥ قواعد نطق بتفرق معاك.',
    grammar: {
      title: 'النطق: ٥ حاجات بس',
      explain: 'الإسباني بيتكتب قريب من نطقه. اللي يفرق معاك في الأول: حرف <b>h</b> صامت خالص (hola = أولا)، حرف <b>j</b> بيتنطق خ زي الخاء (trabajo = تراباخو)، حرف <b>ñ</b> بيتنطق نْي (mañana)، حرفي <b>ll</b> بيتنطقوا ي (llave = يابي)، وحرف <b>v</b> بيتنطق زي b. وباقي الحروف زي ما هي.',
      examples: [
        { es: 'hola', ar: 'أهلاً (الـ h مش بتتنطق)' },
        { es: 'trabajo', ar: 'شغل — الـ j خ' },
        { es: 'mañana', ar: 'بكرة / الصبح' },
        { es: 'llave', ar: 'مفتاح — الـ ll ي' }
      ]
    },
    vocab: [
      { es: 'hola', ar: 'أهلاً / سلام' },
      { es: 'buenos días', ar: 'صباح الخير' },
      { es: 'buenas tardes', ar: 'مساء الخير (بعد الضهر)' },
      { es: 'buenas noches', ar: 'مساء الخير / تصبح على خير' },
      { es: 'adiós', ar: 'مع السلامة' },
      { es: 'hasta luego', ar: 'أشوفك بعدين' },
      { es: 'por favor', ar: 'لو سمحت' },
      { es: 'gracias', ar: 'شكرًا' },
      { es: 'sí', ar: 'أيوة' },
      { es: 'no', ar: 'لأ' }
    ],
    phrases: [
      { es: '¡Hola! ¿Qué tal?', ar: 'أهلاً! إيه الأخبار؟' },
      { es: 'Buenos días, señor.', ar: 'صباح الخير يا أستاذ.' },
      { es: 'Muchas gracias.', ar: 'شكرًا جزيلاً.' },
      { es: 'Adiós, hasta mañana.', ar: 'سلام، أشوفك بكرة.' }
    ],
    exercises: [
      { q: 'إزاي بننطق «hola»؟', opts: ['أولا — الـ h صامتة', 'هولا', 'خولا', 'جولا'], a: 0 },
      { q: '«gracias» معناها إيه؟', opts: ['شكرًا', 'لو سمحت', 'مع السلامة', 'صباح الخير'], a: 0 },
      { q: 'حرف j في «trabajo» بيتنطق زي إيه؟', opts: ['خ', 'هـ', 'ج', 'ي'], a: 0 },
      { q: 'عايز تسلّم على حد بالليل قبل ما ينام — تقول إيه؟', opts: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hasta luego'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.2',
    title: 'أنا وإنت — فعل ser',
    goal: 'تعرّف نفسك وتقول إنت مين، بفعل الكينونة الأساسي.',
    grammar: {
      title: 'فعل ser (يكون — للهوية)',
      explain: 'ser هو الفعل اللي بتقول بيه مين إنت وإيه صفاتك الثابتة. تصريفه في الحاضر: <b>yo soy</b> (أنا)، <b>tú eres</b> (إنت)، <b>él / ella es</b> (هو / هي)، <b>nosotros somos</b> (إحنا)، <b>vosotros sois</b> (إنتو)، <b>ellos son</b> (هم). الإسباني بيستغنى عن الضمير غالبًا لأن النهاية بتقول مين الفاعل.',
      examples: [
        { es: 'Soy de Egipto.', ar: 'أنا من مصر.' },
        { es: 'Tú eres estudiante.', ar: 'إنت طالب.' },
        { es: 'Ella es profesora.', ar: 'هي مدرسة.' },
        { es: 'Nosotros somos amigos.', ar: 'إحنا أصحاب.' }
      ]
    },
    vocab: [
      { es: 'yo', ar: 'أنا' },
      { es: 'tú', ar: 'إنت / إنتي' },
      { es: 'él', ar: 'هو' },
      { es: 'ella', ar: 'هي' },
      { es: 'nosotros', ar: 'إحنا' },
      { es: 'ellos', ar: 'هم' },
      { es: 'ser', ar: 'يكون (الهوية)' },
      { es: 'señor', ar: 'أستاذ / سيد' },
      { es: 'señora', ar: 'مدام' },
      { es: 'amigo', ar: 'صاحب' }
    ],
    phrases: [
      { es: '¿De dónde eres?', ar: 'إنت منين؟' },
      { es: 'Soy de El Cairo.', ar: 'أنا من القاهرة.' },
      { es: '¿Tú eres español?', ar: 'إنت إسباني؟' },
      { es: 'Ella es mi amiga.', ar: 'دي صاحبتي.' }
    ],
    exercises: [
      { q: 'أنا من مصر: «___ de Egipto.»', opts: ['Soy', 'Eres', 'Es', 'Son'], a: 0, es: true },
      { q: 'إنت طالب: «Tú ___ estudiante.»', opts: ['eres', 'soy', 'es', 'somos'], a: 0, es: true },
      { q: '«nosotros» معناها؟', opts: ['إحنا', 'إنتو', 'هم', 'هي'], a: 0 },
      { q: '«Ella es profesora» معناها؟', opts: ['هي مدرسة', 'هو مدرس', 'إنت مدرس', 'إحنا مدرسين'], a: 0 }
    ]
  },
  {
    id: 'A1.3',
    title: 'المذكر والمؤنث — el / la',
    goal: 'تعرف إزاي تختار أداة الاسم الصح، وده أساس كل حاجة بعد كده.',
    grammar: {
      title: 'الأداة بتتبع الاسم',
      explain: 'كل اسم في الإسباني مذكر أو مؤنث، حتى للأشياء. الغالب: المذكر بيخلص بـ <b>-o</b> وبياخد <b>el / un</b>، والمؤنث بيخلص بـ <b>-a</b> وبياخد <b>la / una</b>. el و la = «ال»، وun / una = «واحد / واحدة» (أداة نكرة). فيه شواذ مهمة: <b>el día</b> (اليوم)، <b>la mano</b> (الإيد)، <b>el problema</b> (المشكلة).',
      examples: [
        { es: 'el libro / un libro', ar: 'الكتاب / كتاب' },
        { es: 'la casa / una casa', ar: 'البيت / بيت' },
        { es: 'el coche', ar: 'العربية' },
        { es: 'la mano', ar: 'الإيد (شاذة: مؤنث بـ el)' }
      ]
    },
    vocab: [
      { es: 'el libro', ar: 'الكتاب' },
      { es: 'la mesa', ar: 'الترابيزة' },
      { es: 'la casa', ar: 'البيت' },
      { es: 'el coche', ar: 'العربية' },
      { es: 'la puerta', ar: 'الباب' },
      { es: 'el hombre', ar: 'الراجل' },
      { es: 'la mujer', ar: 'الست / المرأة' },
      { es: 'el agua', ar: 'المية', note: 'مؤنث، بس بتاخد el عشان تبدأ بـ a مشددة' },
      { es: 'un', ar: 'واحد (مذكر)' },
      { es: 'una', ar: 'واحدة (مؤنث)' }
    ],
    phrases: [
      { es: '¿Dónde está el baño?', ar: 'فين الحمام؟' },
      { es: 'Quiero un café.', ar: 'عايز قهوة.' },
      { es: 'La puerta está abierta.', ar: 'الباب مفتوح.' },
      { es: 'Es una casa grande.', ar: 'ده بيت كبير.' }
    ],
    exercises: [
      { q: 'اختار الأداة: «___ casa»', opts: ['la', 'el', 'los', 'un'], a: 0, es: true },
      { q: 'اختار الأداة: «___ libro»', opts: ['el', 'la', 'las', 'una'], a: 0, es: true },
      { q: '«الترابيزة» بالإسباني؟', opts: ['la mesa', 'el mesa', 'la libro', 'el casa'], a: 0, es: true },
      { q: 'إيه الصح مع «mujer»؟', opts: ['una mujer', 'un mujer', 'el mujer', 'unos mujer'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.4',
    title: 'الصفات و ser / estar',
    goal: 'توصف الناس والأشياء، وتفرق بين الصفة الثابتة والحالة المؤقتة.',
    grammar: {
      title: 'الصفة بتتبع الاسم',
      explain: 'الصفة بتيجي بعد الاسم وبتطابقه في الجنس والعدد: <b>un chico alto</b> / <b>una chica alta</b> / <b>unos chicos altos</b>. و<b>ser</b> للصفة الثابتة في الشخص، و<b>estar</b> للحالة المؤقتة: <b>Es alegre</b> (شخصيته مبسوطة) لكن <b>Está cansado</b> (تعبان دلوقتي). تصريف estar: estoy, estás, está, estamos, estáis, están.',
      examples: [
        { es: 'Es alto y delgado.', ar: 'هو طويل ونحيف (صفة).' },
        { es: 'Está cansado hoy.', ar: 'هو تعبان النهاردة (حالة).' },
        { es: 'La casa es nueva.', ar: 'البيت جديد.' },
        { es: 'Estamos contentos.', ar: 'إحنا مبسوطين دلوقتي.' }
      ]
    },
    vocab: [
      { es: 'alto', ar: 'طويل' },
      { es: 'bajo', ar: 'قصير' },
      { es: 'guapo', ar: 'وسيم' },
      { es: 'cansado', ar: 'تعبان' },
      { es: 'contento', ar: 'مبسوط' },
      { es: 'triste', ar: 'زعلان' },
      { es: 'nuevo', ar: 'جديد' },
      { es: 'viejo', ar: 'قديم / عجوز' },
      { es: 'grande', ar: 'كبير' },
      { es: 'pequeño', ar: 'صغير' }
    ],
    phrases: [
      { es: 'Mi hermano es muy alto.', ar: 'أخويا طويل جدًا.' },
      { es: 'Estoy muy cansado.', ar: 'أنا تعبان جدًا.' },
      { es: '¿Cómo estás?', ar: 'إزيك؟' },
      { es: 'Estoy bien, gracias.', ar: 'أنا كويس، شكرًا.' }
    ],
    exercises: [
      { q: 'بنت طويلة: «una chica ___»', opts: ['alta', 'alto', 'altos', 'altas'], a: 0, es: true },
      { q: 'هو تعبان دلوقتي: «Él ___ cansado.»', opts: ['está', 'es', 'eres', 'soy'], a: 0, es: true },
      { q: 'شخصيتها مبسوطة دايمًا: «Ella ___ contenta.»', opts: ['es', 'está', 'estás', 'estamos'], a: 0, es: true },
      { q: '«pequeño» معناها؟', opts: ['صغير', 'كبير', 'جديد', 'وسيم'], a: 0 }
    ]
  },
  {
    id: 'A1.5',
    title: 'أفعال -ar في الحاضر',
    goal: 'تتكلم عن نفسك وعن يومك بأكبر عيلة أفعال في الإسباني.',
    grammar: {
      title: 'hablar: بنشيل -ar ونزوّد النهاية',
      explain: 'أكبر عيلة أفعال بتخلص بـ <b>-ar</b>. بنشيل -ar وبنزوّد: <b>yo hablo</b>، <b>tú hablas</b>، <b>él/ella habla</b>، <b>nosotros hablamos</b>، <b>vosotros habláis</b>، <b>ellos hablan</b>. نفس النهايات على كل فعل -ar: trabajar، estudiar، comprar.',
      examples: [
        { es: 'Hablo un poco de español.', ar: 'بتكلم إسباني شوية.' },
        { es: '¿Trabajas aquí?', ar: 'إنت بتشتغل هنا؟' },
        { es: 'Estudiamos juntos.', ar: 'بنذاكر مع بعض.' },
        { es: 'Ellos compran pan.', ar: 'هم بيشتروا عيش.' }
      ]
    },
    vocab: [
      { es: 'hablar', ar: 'يتكلم' },
      { es: 'trabajar', ar: 'يشتغل' },
      { es: 'estudiar', ar: 'يذاكر' },
      { es: 'comprar', ar: 'يشتري' },
      { es: 'necesitar', ar: 'يحتاج' },
      { es: 'mirar', ar: 'يبص / يتفرج' },
      { es: 'escuchar', ar: 'يسمع' },
      { es: 'llamar', ar: 'يتصل / ينادي' },
      { es: 'tomar', ar: 'ياخد / يشرب' },
      { es: 'llegar', ar: 'يوصل' }
    ],
    phrases: [
      { es: '¿Hablas inglés?', ar: 'بتتكلم إنجليزي؟' },
      { es: 'Necesito trabajar mañana.', ar: 'محتاج أشتغل بكرة.' },
      { es: 'Escucho música todos los días.', ar: 'بسمع موسيقى كل يوم.' },
      { es: 'Llego a las ocho.', ar: 'بوصل الساعة تمانية.' }
    ],
    exercises: [
      { q: 'أنا بتكلم: «yo ___»', opts: ['hablo', 'hablas', 'habla', 'hablamos'], a: 0, es: true },
      { q: 'إحنا بنشتغل: «nosotros ___»', opts: ['trabajamos', 'trabajan', 'trabajas', 'trabajo'], a: 0, es: true },
      { q: '«necesito» معناها؟', opts: ['محتاج', 'بشتري', 'بوصل', 'بتصل'], a: 0 },
      { q: 'إنت بتدرس: «tú ___»', opts: ['estudias', 'estudia', 'estudio', 'estudian'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.6',
    title: 'أفعال -er و -ir',
    goal: 'تكمل عيلتين الأفعال التانية، وتقدر تتكلم عن الأكل والشرب والحياة.',
    grammar: {
      title: 'comer و vivir',
      explain: 'عيلة <b>-er</b>: como, comes, come, comemos, coméis, comen. عيلة <b>-ir</b>: vivo, vives, vive, vivimos, vivís, viven. الفرق بينهم في النهايات بسيط جدًا، وأغلب الأفعال في الإسباني بتنتمي لواحدة من التلاتة (-ar، -er، -ir).',
      examples: [
        { es: 'Como arroz todos los días.', ar: 'باكل رز كل يوم.' },
        { es: '¿Dónde vives?', ar: 'إنت ساكن فين؟' },
        { es: 'Aprendo español.', ar: 'بتعلم إسباني.' },
        { es: 'Ellos escriben cartas.', ar: 'هم بيكتبوا جوابات.' }
      ]
    },
    vocab: [
      { es: 'comer', ar: 'ياكل' },
      { es: 'beber', ar: 'يشرب' },
      { es: 'vivir', ar: 'يعيش / يسكن' },
      { es: 'aprender', ar: 'يتعلم' },
      { es: 'leer', ar: 'يقرأ' },
      { es: 'escribir', ar: 'يكتب' },
      { es: 'vender', ar: 'يبيع' },
      { es: 'correr', ar: 'يجري' },
      { es: 'abrir', ar: 'يفتح' },
      { es: 'recibir', ar: 'يستقبل' }
    ],
    phrases: [
      { es: 'Vivo en El Cairo.', ar: 'ساكن في القاهرة.' },
      { es: 'Bebo mucha agua.', ar: 'بشرب مية كتير.' },
      { es: 'Aprendo español por la noche.', ar: 'بتعلم إسباني بالليل.' },
      { es: '¿Qué comes?', ar: 'بتاكل إيه؟' }
    ],
    exercises: [
      { q: 'أنا باكل: «yo ___»', opts: ['como', 'comes', 'come', 'comemos'], a: 0, es: true },
      { q: 'إحنا عايشين في القاهرة: «nosotros ___ en El Cairo.»', opts: ['vivimos', 'viven', 'vives', 'vivo'], a: 0, es: true },
      { q: '«aprender» معناها؟', opts: ['يتعلم', 'يبيع', 'يفتح', 'يجري'], a: 0 },
      { q: 'هو بيكتب: «él ___»', opts: ['escribe', 'escribo', 'escribes', 'escriben'], a: 0, es: true }
    ]
  }
];
