/* خريطة الكورس: المستويات الستة وحالة المحتوى */
window.COURSE = [
  {
    id: 'A1',
    title: 'المبتدئ التام',
    blurb: 'من الصفر: النطق، التحيات، تعرّف نفسك، الحاضر، السؤال، الوقت، والأكل.',
    status: 'ready',
    lessons: window.LESSONS_A1
  },
  {
    id: 'A2',
    title: 'ما قبل المتوسط',
    blurb: 'الماضي بكل أنواعه، المستقبل، الضمائر، المقارنة، الأمر، والحاضر التام.',
    status: 'partial',
    lessons: window.LESSONS_A2,
    outline: [
      'por / para والفرق بينهم',
      'الأفعال الانعكاسية المتقدمة',
      'الحديث عن الصحة والمواعيد',
      'الشرح والوصف في مواقف السفر'
    ]
  },
  {
    id: 'B1',
    title: 'المتوسط',
    blurb: 'تتكلم في مواضيع مألوفة بثقة: شغل، سفر، رأي، وحكاية أحداث.',
    status: 'ready',
    lessons: window.LESSONS_B1
  },
  {
    id: 'B2',
    title: 'فوق المتوسط',
    blurb: 'تعبّر عن رأيك بتفصيل وتفهم النصوص الطويلة والسينما والأخبار.',
    status: 'ready',
    lessons: window.LESSONS_B2
  },
  {
    id: 'C1',
    title: 'متقدم',
    blurb: 'لغة دقيقة ومرنة في الشغل والأكاديمي، مع فروق دقيقة في المعنى.',
    status: 'ready',
    lessons: window.LESSONS_C1
  },
  {
    id: 'C2',
    title: 'الإتقان',
    blurb: 'مستوى المتحدث المتعلم: السجل والأسلوب، التعبيرات، الإقناع، والنصوص المعقدة.',
    status: 'ready',
    lessons: window.LESSONS_C2
  }
];
