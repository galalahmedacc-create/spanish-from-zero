/* A1 — الدروس ٧ إلى ١٢ */
window.LESSONS_A1 = (window.LESSONS_A1 || []).concat([
  {
    id: 'A1.7',
    title: 'السؤال — من، فين، إيه',
    goal: 'تسأل وتفهم السؤال، وده أهم حاجة في أي محادثة حقيقية.',
    grammar: {
      title: 'أدوات الاستفهام',
      explain: 'الإسباني بيحط علامة استفهام مقلوبة <b>¿</b> في أول السؤال و<b>?</b> في آخره، وده بيساعدك تعرف إن الجملة سؤال من أول كلمة. الأدوات: <b>qué</b> (إيه)، <b>quién</b> (مين)، <b>dónde</b> (فين)، <b>cómo</b> (إزاي)، <b>cuándo</b> (إمتى)، <b>cuánto</b> (قد إيه / بكام)، <b>por qué</b> (ليه)، <b>cuál</b> (أنهي).',
      examples: [
        { es: '¿Qué es esto?', ar: 'ده إيه؟' },
        { es: '¿Dónde vives?', ar: 'ساكن فين؟' },
        { es: '¿Cuándo llegas?', ar: 'بتوصل إمتى؟' },
        { es: '¿Por qué estudias español?', ar: 'بتدرس إسباني ليه؟' }
      ]
    },
    vocab: [
      { es: 'qué', ar: 'إيه' },
      { es: 'quién', ar: 'مين' },
      { es: 'dónde', ar: 'فين' },
      { es: 'cómo', ar: 'إزاي' },
      { es: 'cuándo', ar: 'إمتى' },
      { es: 'cuánto', ar: 'قد إيه / بكام' },
      { es: 'por qué', ar: 'ليه' },
      { es: 'cuál', ar: 'أنهي' },
      { es: 'hay', ar: 'فيه (وجود)' },
      { es: 'porque', ar: 'لأن' }
    ],
    phrases: [
      { es: '¿Cómo te llamas?', ar: 'اسمك إيه؟' },
      { es: '¿De dónde eres?', ar: 'إنت منين؟' },
      { es: '¿Cuánto cuesta?', ar: 'بكام؟' },
      { es: '¿Hay un banco cerca?', ar: 'فيه بنك قريب؟' }
    ],
    exercises: [
      { q: '«___ te llamas?» (اسمك إيه؟)', opts: ['Cómo', 'Dónde', 'Cuándo', 'Quién'], a: 0, es: true },
      { q: '«فين» بالإسباني؟', opts: ['dónde', 'cuándo', 'qué', 'cuánto'], a: 0, es: true },
      { q: '«¿Cuánto cuesta?» معناها؟', opts: ['بكام؟', 'فين؟', 'إمتى؟', 'ليه؟'], a: 0 },
      { q: '«___ es tu profesor?» (مين مدرّسك؟)', opts: ['Quién', 'Qué', 'Cómo', 'Cuál'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.8',
    title: 'tener و hay والعيلة',
    goal: 'تقول عندك إيه، وتعرف تتكلم عن أهلك وسنّك.',
    grammar: {
      title: 'tener (عند / يملك) و hay (فيه)',
      explain: '<b>tener</b>: tengo, tienes, tiene, tenemos, tenéis, tienen. بنستخدمه للملكية والسن: <b>Tengo 25 años</b> (عندي ٢٥ سنة — من غير كلمة «سنة» جمع). و<b>hay</b> ثابتة ما بتتصرفش، معناها «فيه / موجود»: <b>Hay un banco aquí</b>. الفرق: hay للسؤال عن وجود حاجة في مكان، tener لإن حد يملكها.',
      examples: [
        { es: 'Tengo dos hermanos.', ar: 'عندي أخين.' },
        { es: '¿Tienes tiempo?', ar: 'عندك وقت؟' },
        { es: 'Hay un problema.', ar: 'فيه مشكلة.' },
        { es: 'Mi familia vive en Giza.', ar: 'عيلتي ساكنة في الجيزة.' }
      ]
    },
    vocab: [
      { es: 'tener', ar: 'عند / يملك' },
      { es: 'años', ar: 'سنين' },
      { es: 'hermano', ar: 'أخ' },
      { es: 'hermana', ar: 'أخت' },
      { es: 'padre', ar: 'أب' },
      { es: 'madre', ar: 'أم' },
      { es: 'hijo', ar: 'ابن' },
      { es: 'familia', ar: 'عيلة' },
      { es: 'abuelo', ar: 'جد' },
      { es: 'perro', ar: 'كلب' }
    ],
    phrases: [
      { es: 'Tengo veinticinco años.', ar: 'عندي ٢٥ سنة.' },
      { es: '¿Cuántos hermanos tienes?', ar: 'عندك كام أخ؟' },
      { es: 'Hay un restaurante aquí.', ar: 'فيه مطعم هنا.' },
      { es: 'Mi madre es profesora.', ar: 'أمي مدرسة.' }
    ],
    exercises: [
      { q: 'عندي ٢٥ سنة: «___ 25 años.»', opts: ['Tengo', 'Tienes', 'Hay', 'Soy'], a: 0, es: true },
      { q: '«فيه مطعم هنا» بالإسباني؟', opts: ['Hay un restaurante aquí.', 'Tengo un restaurante aquí.', 'Es un restaurante aquí.', 'Estoy un restaurante aquí.'], a: 0, es: true },
      { q: '«hermana» معناها؟', opts: ['أخت', 'أخ', 'أم', 'جدة'], a: 0 },
      { q: '«¿___ un perro?» (عندك كلب؟)', opts: ['Tienes', 'Tengo', 'Hay', 'Eres'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.9',
    title: 'الأرقام والوقت والأيام',
    goal: 'تعرف تقول الساعة وتحدد ميعاد، وتفهم الأرقام لحد ١٠٠.',
    grammar: {
      title: 'الساعة',
      explain: 'السؤال: <b>¿Qué hora es?</b> الرد: <b>Es la una</b> (الساعة واحدة — مفرد)، و<b>Son las dos / tres / cuatro</b> (اتنين وتلاتة وأربعة — جمع). وبنزوّد الدقايق: <b>y media</b> (ونص)، <b>y cuarto</b> (وربع)، <b>menos cuarto</b> (إلا ربع). والعشرات: veinte, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa, cien.',
      examples: [
        { es: 'Son las tres y media.', ar: 'الساعة تلاتة ونص.' },
        { es: 'Es la una y cuarto.', ar: 'الساعة واحدة وربع.' },
        { es: 'Hoy es lunes.', ar: 'النهاردة الاتنين.' },
        { es: 'Mañana es martes.', ar: 'بكرة التلات.' }
      ]
    },
    vocab: [
      { es: 'veinte', ar: 'عشرين' },
      { es: 'treinta', ar: 'تلاتين' },
      { es: 'cuarenta', ar: 'أربعين' },
      { es: 'cincuenta', ar: 'خمسين' },
      { es: 'cien', ar: 'مية' },
      { es: 'lunes', ar: 'الاتنين' },
      { es: 'martes', ar: 'التلات' },
      { es: 'miércoles', ar: 'الأربع' },
      { es: 'jueves', ar: 'الخميس' },
      { es: 'viernes', ar: 'الجمعة' }
    ],
    phrases: [
      { es: '¿Qué hora es?', ar: 'الساعة كام؟' },
      { es: 'Son las ocho de la mañana.', ar: 'الساعة تمانية الصبح.' },
      { es: 'El lunes trabajo.', ar: 'الاتنين بشتغل.' },
      { es: 'Nos vemos el viernes.', ar: 'نتقابل الجمعة.' }
    ],
    exercises: [
      { q: '«Son las dos» معناها؟', opts: ['الساعة اتنين', 'الساعة واحدة', 'فيه اتنين', 'بعد اتنين يوم'], a: 0 },
      { q: '«الجمعة» بالإسباني؟', opts: ['viernes', 'lunes', 'jueves', 'martes'], a: 0, es: true },
      { q: '٥٠ = ؟', opts: ['cincuenta', 'quince', 'cuarenta', 'sesenta'], a: 0, es: true },
      { q: 'الساعة ٣:٣٠: «Son las tres y ___»', opts: ['media', 'cuarto', 'cien', 'hora'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.10',
    title: 'المستقبل القريب والحاضر المستمر',
    goal: 'تقول هتعمل إيه بكرة، وإيه اللي بتعمله دلوقتي بالظبط.',
    grammar: {
      title: 'ir a + مصدر، و estar + -ando / -iendo',
      explain: 'تصريف <b>ir</b> (يروح): voy, vas, va, vamos, vais, van. و<b>ir a + مصدر</b> = هعمل: <b>Voy a estudiar</b> (هذاكر). والحاضر المستمر: <b>estar + فعل بـ -ando/-iendo</b>: <b>Estoy comiendo</b> (باكل دلوقتي). الفرق إن «voy a» نية أو خطة، و«estoy + ...ndo» حاصل في اللحظة.',
      examples: [
        { es: 'Voy a estudiar mañana.', ar: 'هذاكر بكرة.' },
        { es: 'Vamos a comer ahora.', ar: 'هنأكل دلوقتي.' },
        { es: 'Estoy trabajando.', ar: 'أنا بشتغل دلوقتي.' },
        { es: 'Ella está leyendo.', ar: 'هي بتقرأ دلوقتي.' }
      ]
    },
    vocab: [
      { es: 'ir', ar: 'يروح' },
      { es: 'venir', ar: 'يجي' },
      { es: 'estar', ar: 'يكون (حالة / مكان)' },
      { es: 'hacer', ar: 'يعمل' },
      { es: 'ahora', ar: 'دلوقتي' },
      { es: 'después', ar: 'بعدين' },
      { es: 'luego', ar: 'بعد شوية' },
      { es: 'hoy', ar: 'النهاردة' },
      { es: 'mañana', ar: 'بكرة / الصبح' },
      { es: 'siempre', ar: 'دايمًا' }
    ],
    phrases: [
      { es: '¿Qué vas a hacer hoy?', ar: 'هتعمل إيه النهاردة؟' },
      { es: 'Voy a casa ahora.', ar: 'أنا رايح البيت دلوقتي.' },
      { es: 'Estamos estudiando español.', ar: 'إحنا بندرس إسباني دلوقتي.' },
      { es: 'Luego hablamos.', ar: 'نتكلم بعدين.' }
    ],
    exercises: [
      { q: 'هروح البيت: «___ a casa.»', opts: ['Voy', 'Vas', 'Estoy', 'Soy'], a: 0, es: true },
      { q: 'إحنا هنشتغل: «___ a trabajar.»', opts: ['Vamos', 'Voy', 'Estamos', 'Van'], a: 0, es: true },
      { q: 'هو بياكل دلوقتي: «Él ___ comiendo.»', opts: ['está', 'es', 'va', 'tiene'], a: 0, es: true },
      { q: '«mañana» معناها؟', opts: ['بكرة / الصبح', 'امبارح', 'دلوقتي', 'بعدين'], a: 0 }
    ]
  },
  {
    id: 'A1.11',
    title: 'يومك — الأفعال الانعكاسية',
    goal: 'تحكي روتينك من الصحيان لحد النوم.',
    grammar: {
      title: 'levantarse و أخواتها',
      explain: 'الأفعال الانعكاسية بتحط ضمير بيرجع للفاعل: <b>me, te, se, nos, os, se</b>. مثال <b>levantarse</b> (يقوم من النوم): me levanto, te levantas, se levanta, nos levantamos, os levantáis, se levantan. الفكرة إن الفعل واقع على صاحبه: «بقوم نفسي»، «بستحمى».',
      examples: [
        { es: 'Me levanto a las siete.', ar: 'بصحى الساعة سبعة.' },
        { es: 'Me ducho por la mañana.', ar: 'بستحمى الصبح.' },
        { es: '¿A qué hora te acuestas?', ar: 'بتنام الساعة كام؟' },
        { es: 'Se viste rápido.', ar: 'هو بيلبس بسرعة.' }
      ]
    },
    vocab: [
      { es: 'levantarse', ar: 'يقوم من النوم' },
      { es: 'despertarse', ar: 'يصحى' },
      { es: 'ducharse', ar: 'يستحمى' },
      { es: 'vestirse', ar: 'يلبس' },
      { es: 'acostarse', ar: 'ينام' },
      { es: 'lavarse', ar: 'يغسل (إيده / سنانه)' },
      { es: 'peinarse', ar: 'يمشط شعره' },
      { es: 'dormir', ar: 'ينام (فعل عادي)' },
      { es: 'temprano', ar: 'بدرّي' },
      { es: 'tarde', ar: 'متأخر' }
    ],
    phrases: [
      { es: 'Me despierto a las seis.', ar: 'بصحى الساعة ستة.' },
      { es: 'Me acuesto tarde.', ar: 'بنام متأخر.' },
      { es: '¿Te duchas por la noche?', ar: 'بتستحمى بالليل؟' },
      { es: 'Nos levantamos temprano.', ar: 'بنصحى بدرّي.' }
    ],
    exercises: [
      { q: 'أنا بصحى الساعة ٧: «___ a las siete.»', opts: ['Me despierto', 'Te despiertas', 'Se despierta', 'Despierto'], a: 0, es: true },
      { q: '«acostarse» معناها؟', opts: ['ينام / يروح ينام', 'يصحى', 'يلبس', 'يستحمى'], a: 0 },
      { q: '«¿Cuándo ___ duchas?» (بتستحمى إمتى؟)', opts: ['te', 'me', 'se', 'nos'], a: 0, es: true },
      { q: 'هي بتلبس بسرعة: «Ella ___ viste rápido.»', opts: ['se', 'te', 'me', 'le'], a: 0, es: true }
    ]
  },
  {
    id: 'A1.12',
    title: 'gustar والأكل والمطعم',
    goal: 'تقول بتحب إيه، وتطلب أكل في مطعم من غير ما تتوه.',
    grammar: {
      title: 'gustar: الحاجة هي اللي بتعجبك',
      explain: 'في الإسباني مش «أنا بحب» بالمعنى الحرفي، لكن «الحاجة بتعجبني»: <b>me gusta el café</b>. الضمير بيتغير مع اللي بيحب: me / te / le / nos / os / les. ولو الحاجة جمع بنقول <b>me gustan los libros</b>. نفس الفكرة في <b>me duele</b> (وجعني).',
      examples: [
        { es: 'Me gusta el café.', ar: 'بحب القهوة.' },
        { es: '¿Te gusta la carne?', ar: 'بتحب اللحمة؟' },
        { es: 'Me gustan los vídeos.', ar: 'بحب الفيديوهات.' },
        { es: 'La cuenta, por favor.', ar: 'الحساب لو سمحت.' }
      ]
    },
    vocab: [
      { es: 'gustar', ar: 'يعجب / يحب' },
      { es: 'el pan', ar: 'العيش' },
      { es: 'la carne', ar: 'اللحمة' },
      { es: 'el pollo', ar: 'الفراخ' },
      { es: 'el pescado', ar: 'السمك' },
      { es: 'la fruta', ar: 'الفاكهة' },
      { es: 'el café', ar: 'القهوة' },
      { es: 'la cuenta', ar: 'الحساب' },
      { es: 'el menú', ar: 'المنيو' },
      { es: 'la sopa', ar: 'الشوربة' }
    ],
    phrases: [
      { es: 'Quiero una mesa para dos.', ar: 'عايز ترابيزة لاتنين.' },
      { es: '¿Qué me recomienda?', ar: 'تنصحني بإيه؟' },
      { es: 'Sin azúcar, por favor.', ar: 'من غير سكر، لو سمحت.' },
      { es: 'Está delicioso.', ar: 'ده لذيذ.' }
    ],
    exercises: [
      { q: 'بحب القهوة: «___ el café.»', opts: ['Me gusta', 'Me gustan', 'Te gusta', 'Le gusta'], a: 0, es: true },
      { q: 'بيحب الفيديوهات: «Le ___ los vídeos.»', opts: ['gustan', 'gusta', 'gusto', 'gustas'], a: 0, es: true },
      { q: '«الحساب لو سمحت» بالإسباني؟', opts: ['La cuenta, por favor.', 'El menú, por favor.', 'La mesa, por favor.', 'El pan, por favor.'], a: 0, es: true },
      { q: '«el pescado» معناها؟', opts: ['السمك', 'الفراخ', 'اللحمة', 'العيش'], a: 0 }
    ]
  }
]);
