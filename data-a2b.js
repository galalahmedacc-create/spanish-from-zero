/* A2 — الدروس ٥ إلى ٨ */
window.LESSONS_A2 = (window.LESSONS_A2 || []).concat([
  {
    id: 'A2.5',
    title: 'ضمائر المفعول lo / la / le',
    goal: 'تختصر كلامك وتقول «شوفته»، «قلتلها»، «جبتهم» من غير تكرار.',
    grammar: {
      title: 'المفعول المباشر وغير المباشر',
      explain: 'المفعول المباشر (اللي بيقع عليه الفعل) ليه ضمير بيرجع للاسم: <b>lo</b> مذكر، <b>la</b> مؤنث، <b>los / las</b> جمع. والمفعول غير المباشر (لمين؟) ليه <b>le / les</b>. الأمثلة: <b>¿El libro? Lo compré</b> (اشتريته)، <b>¿La mesa? La vi</b>، <b>Le dije a ella</b> (قلتلها). لو اجتمعوا: <b>se lo dije</b> (قلتلهاله).',
      examples: [
        { es: '¿El café? Lo tomo sin azúcar.', ar: 'القهوة؟ بشربها من غير سكر.' },
        { es: 'La película la vi ayer.', ar: 'الفيلم شفته امبارح.' },
        { es: 'Le dije la verdad.', ar: 'قلتله الحقيقة.' },
        { es: 'Los libros los compré en línea.', ar: 'الكتب اشتريتها أونلاين.' }
      ]
    },
    vocab: [
      { es: 'lo', ar: 'ـه (مذكر مفعول مباشر)' },
      { es: 'la', ar: 'ـها (مؤنث مفعول مباشر)' },
      { es: 'los', ar: 'ـهم (مذكر جمع)' },
      { es: 'las', ar: 'ـهم (مؤنث جمع)' },
      { es: 'le', ar: 'لـه / لـها (غير مباشر)' },
      { es: 'les', ar: 'لـهم (غير مباشر)' },
      { es: 'dar', ar: 'يدي' },
      { es: 'decir', ar: 'يقول' },
      { es: 'ver', ar: 'يشوف' },
      { es: 'enviar', ar: 'يبعت' }
    ],
    phrases: [
      { es: 'No lo entiendo.', ar: 'مش فاهمه.' },
      { es: 'Ya te lo dije.', ar: 'أنا قلتلك ده خلاص.' },
      { es: '¿Me lo puedes enviar?', ar: 'تقدر تبعتهولي؟' },
      { es: 'Le escribí ayer.', ar: 'كتبتله امبارح.' }
    ],
    exercises: [
      { q: 'شفت الكتاب؟ «Sí, ___ vi.»', opts: ['lo', 'la', 'le', 'los'], a: 0, es: true },
      { q: 'قلتلها: «___ dije.»', opts: ['Le', 'Lo', 'La', 'Les'], a: 0, es: true },
      { q: '«le» بتستخدم إمتى؟', opts: ['لمفعول غير مباشر (لمين)', 'لمفعول مباشر مذكر', 'لمفعول مباشر مؤنث', 'للفاعل'], a: 0 },
      { q: 'اشتريت الكتب: «___ compré.»', opts: ['Los', 'Las', 'Le', 'Lo'], a: 0, es: true }
    ]
  },
  {
    id: 'A2.6',
    title: 'المقارنة والتفضيل',
    goal: 'تقارن بين حاجتين وتقول الأفضل والأسوأ.',
    grammar: {
      title: 'más / menos / tan ... como',
      explain: 'الأكبر: <b>más ... que</b>، والأصغر: <b>menos ... que</b>، والمساوي: <b>tan ... como</b>. فيه شواذ مهمة: <b>mejor</b> (أحسن)، <b>peor</b> (أوحش)، <b>mayor</b> (أكبر في السن)، <b>menor</b> (أصغر). والتفضيل المطلق: <b>el / la más ...</b> = «الأكتر ...».',
      examples: [
        { es: 'Ahmed es más alto que Ali.', ar: 'أحمد أطول من علي.' },
        { es: 'Este café es mejor que el otro.', ar: 'القهوة دي أحسن من التانية.' },
        { es: 'Es tan caro como el mío.', ar: 'ده غالي زي بتاعي.' },
        { es: 'Es el mejor restaurante de la ciudad.', ar: 'ده أحسن مطعم في البلد.' }
      ]
    },
    vocab: [
      { es: 'más', ar: 'أكتر' },
      { es: 'menos', ar: 'أقل' },
      { es: 'mejor', ar: 'أحسن' },
      { es: 'peor', ar: 'أوحش' },
      { es: 'tan ... como', ar: 'زي ... زي' },
      { es: 'igual', ar: 'نفس / متساوي' },
      { es: 'mayor', ar: 'أكبر (سن)' },
      { es: 'menor', ar: 'أصغر (سن)' },
      { es: 'caro', ar: 'غالي' },
      { es: 'barato', ar: 'رخيص' }
    ],
    phrases: [
      { es: '¿Cuál es más barato?', ar: 'أنهي أرخص؟' },
      { es: 'Habla menos que yo.', ar: 'بيتكلم أقل مني.' },
      { es: 'Es la mejor opción.', ar: 'دي أحسن اختيار.' },
      { es: 'Mi hermano es mayor que yo.', ar: 'أخويا أكبر مني.' }
    ],
    exercises: [
      { q: 'أحمد أطول من علي: «Ahmed es ___ alto que Ali.»', opts: ['más', 'menos', 'tan', 'muy'], a: 0, es: true },
      { q: 'ده أحسن مطعم: «Es ___ restaurante.»', opts: ['el mejor', 'el más bueno', 'mejor el', 'el mayor'], a: 0, es: true },
      { q: '«tan ... como» معناها؟', opts: ['زي ... زي', 'أكتر من', 'أقل من', 'أحسن من'], a: 0 },
      { q: '«أرخص» بالإسباني؟', opts: ['más barato', 'más caro', 'menos caro que', 'peor'], a: 0, es: true }
    ]
  },
  {
    id: 'A2.7',
    title: 'الأمر (imperativo)',
    goal: 'تطلب من حد يعمل حاجة، وتنصح، وتقول «متعملش كده».',
    grammar: {
      title: 'الأمر للمخاطب',
      explain: 'للمخاطب (tú) بنشيل النهاية ونحط نهاية الأمر: hablar → <b>habla</b>، comer → <b>come</b>، vivir → <b>vive</b>. الشواذ المهمة: <b>di</b> (قول)، <b>haz</b> (اعمل)، <b>ve</b> (روح)، <b>pon</b> (حط)، <b>ten</b> (خد/خلي)، <b>ven</b> (تعالى)، <b>sé</b> (كن). والنفي: <b>no</b> + تصريف «أنا» بس نهاية معكوسة: no hables، no comas، no hagas.',
      examples: [
        { es: 'Habla más despacio.', ar: 'اتكلم أبطأ شوية.' },
        { es: 'Haz la tarea ahora.', ar: 'اعمل الواجب دلوقتي.' },
        { es: 'No te preocupes.', ar: 'متقلقش.' },
        { es: 'Ven aquí, por favor.', ar: 'تعالى هنا لو سمحت.' }
      ]
    },
    vocab: [
      { es: 'habla', ar: 'اتكلم (أمر)' },
      { es: 'come', ar: 'كل (أمر)' },
      { es: 'vive', ar: 'عيش (أمر)' },
      { es: 'ven', ar: 'تعالى' },
      { es: 'di', ar: 'قول' },
      { es: 'haz', ar: 'اعمل' },
      { es: 'pon', ar: 'حط' },
      { es: 'ten', ar: 'خد / خليك' },
      { es: 'espera', ar: 'استنى' },
      { es: 'escucha', ar: 'اسمع' }
    ],
    phrases: [
      { es: 'Escucha con atención.', ar: 'اسمع بانتباه.' },
      { es: 'Espera un momento.', ar: 'استنى لحظة.' },
      { es: 'No hables tan rápido.', ar: 'متتكلمش بالسرعة دي.' },
      { es: 'Dime la verdad.', ar: 'قولي الحقيقة.' }
    ],
    exercises: [
      { q: 'اتكلم شوية: «___ un poco.»', opts: ['Habla', 'Hablas', 'Hablar', 'Hablé'], a: 0, es: true },
      { q: 'قولي: «___me.»', opts: ['Di', 'Dice', 'Decir', 'Dije'], a: 0, es: true },
      { q: 'متعملش كده: «No ___ eso.»', opts: ['hagas', 'haces', 'hacer', 'hice'], a: 0, es: true },
      { q: '«espera» معناها؟', opts: ['استنى', 'اسمع', 'اتكلم', 'تعالى'], a: 0 }
    ]
  },
  {
    id: 'A2.8',
    title: 'الحاضر التام (presente perfecto)',
    goal: 'تحكي عن حاجة حصلت ومازال أثرها، وتستخدم «لسه، خلاص، عمري ما».',
    grammar: {
      title: 'haber + participio',
      explain: 'بنكوّن الحاضر التام من <b>haber</b>: he, has, ha, hemos, habéis, han + التصريف الثالث (participio). التصريف الثالث: -ar → <b>-ado</b> (hablado)، -er/-ir → <b>-ido</b> (comido, vivido). وشواذ: hecho, dicho, visto, puesto, escrito, abierto, vuelto. بنستخدمه مع <b>ya</b> (خلاص)، <b>todavía no</b> (لسه)، <b>nunca</b> (عمري ما)، <b>alguna vez</b> (في يوم).',
      examples: [
        { es: 'He terminado el trabajo.', ar: 'خلصت الشغل.' },
        { es: '¿Has visto esta película?', ar: 'شفت الفيلم ده؟' },
        { es: 'Nunca he estado en España.', ar: 'عمري ما كنت في إسبانيا.' },
        { es: 'Todavía no he comido.', ar: 'لسه ماكلتش.' }
      ]
    },
    vocab: [
      { es: 'he', ar: 'أنا (مع التصريف الثالث)' },
      { es: 'has', ar: 'إنت (مع التصريف الثالث)' },
      { es: 'ha', ar: 'هو / هي (مع التصريف الثالث)' },
      { es: 'hemos', ar: 'إحنا (مع التصريف الثالث)' },
      { es: 'hecho', ar: 'معمول (من hacer)' },
      { es: 'dicho', ar: 'مقول (من decir)' },
      { es: 'visto', ar: 'متشاف (من ver)' },
      { es: 'escrito', ar: 'مكتوب (من escribir)' },
      { es: 'ya', ar: 'خلاص / بالفعل' },
      { es: 'nunca', ar: 'عمره ما / أبدًا' }
    ],
    phrases: [
      { es: 'Ya he comido.', ar: 'أنا أكلت خلاص.' },
      { es: '¿Alguna vez has viajado solo?', ar: 'سافرت لوحدك في يوم؟' },
      { es: 'Hemos hablado con él.', ar: 'اتكلمنا معاه.' },
      { es: 'No he dormido bien esta semana.', ar: 'مانمتش كويس الأسبوع ده.' }
    ],
    exercises: [
      { q: 'أنا خلصت: «___ terminado.»', opts: ['He', 'Has', 'Ha', 'Soy'], a: 0, es: true },
      { q: 'شفت الفيلم؟ «¿___ visto la película?»', opts: ['Has', 'He', 'Ha', 'Eres'], a: 0, es: true },
      { q: '«ya» معناها؟', opts: ['خلاص / بالفعل', 'لسه', 'أبدًا', 'دلوقتي'], a: 0 },
      { q: '«nunca» معناها؟', opts: ['عمري ما / أبدًا', 'دايمًا', 'بكرة', 'كمان'], a: 0 }
    ]
  }
]);
