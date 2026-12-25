/* الإسباني من الصفر — app logic (vanilla JS, no build step) */
(function () {
  'use strict';

  var LS = 'espanol.progress.v2';
  var COURSE = window.COURSE || [];
  var PASS = 0.8;

  var progress = load();
  var stack = [];
  var view = { name: 'home' };
  var tts = { rate: 0.9, voice: null, warned: false };

  /* ---------------- storage ---------------- */
  function load() {
    try {
      var raw = localStorage.getItem(LS);
      if (!raw) return { done: {}, tests: {}, scores: {}, last: null, rate: 0.9 };
      var p = JSON.parse(raw);
      return {
        done: p.done || {},
        tests: p.tests || {},
        scores: p.scores || {},
        last: p.last || null,
        rate: typeof p.rate === 'number' ? p.rate : 0.9
      };
    } catch (e) {
      return { done: {}, tests: {}, scores: {}, last: null, rate: 0.9 };
    }
  }
  function save() {
    try { localStorage.setItem(LS, JSON.stringify(progress)); } catch (e) {}
  }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function N(v) {
    return String(v).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function levelById(id) {
    for (var i = 0; i < COURSE.length; i++) if (COURSE[i].id === id) return COURSE[i];
    return null;
  }
  function levelIndex(id) {
    for (var i = 0; i < COURSE.length; i++) if (COURSE[i].id === id) return i;
    return -1;
  }
  function readyLessons(level) { return (level.lessons || []).length; }
  function doneCount(level) {
    var n = 0;
    (level.lessons || []).forEach(function (l) { if (progress.done[l.id]) n++; });
    return n;
  }
  function levelUnlocked(level) {
    var i = levelIndex(level.id);
    if (i <= 0) return true;
    var prev = COURSE[i - 1];
    return !!progress.tests[prev.id];
  }
  function levelPct(level) {
    var total = readyLessons(level);
    if (!total) return 0;
    return Math.round((doneCount(level) / total) * 100);
  }
  function allDone(level) {
    var total = readyLessons(level);
    return total > 0 && doneCount(level) >= total;
  }
  function nextLesson(level) {
    var ls = level.lessons || [];
    for (var i = 0; i < ls.length; i++) if (!progress.done[ls[i].id]) return ls[i];
    return null;
  }
  function currentLevel() {
    for (var i = 0; i < COURSE.length; i++) {
      var lv = COURSE[i];
      if (lv.status === 'soon') return lv;
      if (!progress.tests[lv.id]) return lv;
    }
    return COURSE[COURSE.length - 1];
  }
  function overallPct() {
    var total = 0, done = 0;
    COURSE.forEach(function (lv) {
      if (!readyLessons(lv)) return;
      total += readyLessons(lv);
      done += doneCount(lv);
    });
    return total ? Math.round((done / total) * 100) : 0;
  }
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  /* ---------------- speech ---------------- */
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    var vs = window.speechSynthesis.getVoices() || [];
    for (var i = 0; i < vs.length; i++) if (/^es(-|_)?/i.test(vs[i].lang)) return vs[i];
    for (var j = 0; j < vs.length; j++) if (/^es/i.test(vs[j].name)) return vs[j];
    return null;
  }
  if ('speechSynthesis' in window) {
    tts.voice = pickVoice();
    window.speechSynthesis.onvoiceschanged = function () { tts.voice = pickVoice(); };
  }
  function speak(text) {
    if (!('speechSynthesis' in window)) {
      toast('المتصفح ده مش بيدعم النطق. جرّب Chrome.');
      return;
    }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-ES';
    u.rate = progress.rate || 0.9;
    if (tts.voice) u.voice = tts.voice;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    if (!tts.voice && !tts.warned) {
      tts.warned = true;
      setTimeout(function () {
        var v = pickVoice();
        if (!v) toast('مفيش صوت إسباني متسطب على الجهاز — التطبيق هيستخدم الصوت الافتراضي.');
      }, 600);
    }
  }

  /* ---------------- icons ---------------- */
  var ICON = {
    speaker: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10 6 6 6-6 6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7.5 19l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3.6 13H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 5 7.5l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 11 3.6V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1.3Z"/></svg>'
  };

  /* ---------------- shell ---------------- */
  function topbar(title, sub) {
    return '<header class="topbar">' +
      '<div class="brand"><div class="brand-mark">ES</div>' +
      '<div class="brand-text"><b>' + esc(title) + '</b><span>' + esc(sub) + '</span></div></div>' +
      '<div class="spacer"></div>' +
      '<button class="icon-btn" data-act="settings" aria-label="الإعدادات">' + ICON.gear + '</button>' +
      '</header>';
  }

  /* ---------------- home ---------------- */
  function renderHome() {
    var lv = currentLevel();
    var nl = lv && lv.status !== 'soon' ? nextLesson(lv) : null;
    var pct = overallPct();

    var h = topbar('الإسباني من الصفر', 'من A1 لـ C2 — بالعربي');

    h += '<section class="card hero">';
    h += '<h1>ابدأ من الصفر، خطوة كل يوم</h1>';
    h += '<p>مسار مرتب على مستويات أوروبية (A1 ← C2): كل درس كلمات جديدة، قاعدة واحدة بالأمثلة، وتمارين قصيرة. مفيش مستوى بيفتح غير لما تعدّي اللي قبله.</p>';
    h += '<div class="hero-tags"><span class="pill">دروس قصيرة</span><span class="pill yellow">نطق مسموع</span><span class="pill green">تقدمك محفوظ</span></div>';
    h += '<div class="progress-wrap"><div class="progress-meta"><span>تقدمك في الكورس</span><span>' + N(pct) + '٪</span></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>';

    var courseDone = COURSE.every(function (x) { return !!progress.tests[x.id]; });
    if (courseDone) {
      h += '<div class="note-box lilac" style="margin-bottom:12px">🎓 خلّصت المسار كله — ستين درس من A1 لـ C2. تقدر ترجع لأي درس في أي وقت من المسار تحت.</div>';
      h += '<button class="btn btn-yellow btn-block" data-act="scroll-levels">شوف المسار كامل</button>';
    } else if (nl) {
      h += '<button class="btn btn-primary btn-block" data-act="lesson" data-level="' + lv.id + '" data-lesson="' + nl.id + '">' +
        'كمّل: ' + esc(nl.title) + ' ←</button>';
    } else if (lv && lv.status !== 'soon' && allDone(lv)) {
      h += '<button class="btn btn-yellow btn-block" data-act="test" data-level="' + lv.id + '">اختبار ' + esc(lv.id) + ' جاهز ←</button>';
    } else {
      h += '<button class="btn btn-soft btn-block" data-act="scroll-levels">شوف المسار</button>';
    }
    h += '</section>';

    h += '<div class="section-title" id="levels"><h2>المسار</h2><span>6 مستويات</span></div>';
    h += '<div class="level-list">';
    COURSE.forEach(function (level, i) {
      var unlocked = levelUnlocked(level);
      var done = progress.tests[level.id];
      var cls = 'level-card';
      if (!unlocked || level.status === 'soon') cls += ' is-locked';
      else if (done) cls += ' is-done';
      else if (level.id === (currentLevel() || {}).id) cls += ' is-current';

      var side;
      if (level.status === 'soon') side = '<span class="level-side">قادم</span>';
      else if (done) side = '<span class="level-side" style="color:var(--green)">' + ICON.check + '</span>';
      else if (!unlocked) side = '<span class="level-side">' + ICON.lock + '</span>';
      else side = '<span class="level-side"><span class="mini-bar"><i style="width:' + levelPct(level) + '%"></i></span>' + N(levelPct(level)) + '٪</span>';

      h += '<button class="' + cls + '" data-act="' + (unlocked || level.status === 'soon' ? 'level' : 'locked-level') + '" data-level="' + level.id + '">' +
        '<span class="level-badge">' + esc(level.id) + '</span>' +
        '<span class="level-main"><h3>' + esc(level.title) +
        (level.status === 'partial' ? ' <span class="pill grey">جزء منه جاهز</span>' : '') +
        '</h3><p>' + esc(level.blurb) + '</p></span>' +
        side + '</button>';
    });
    h += '</div>';

    h += '<div class="section-title"><h2>إزاي تاخد أقصى فايدة</h2></div>';
    h += '<div class="note-box lilac">درس واحد في اليوم كفاية. اسمع كل كلمة بصوت عالي وكررها، وخلّص التمارين قبل ما تقفل. لما تخلّص دروس المستوى، اعمل اختباره — لازم تجيب ٨٠٪ عشان اللي بعده يفتح.</div>';
    h += '<div class="footer">الإسباني من الصفر · نسخة ١<br>صوت النطق من متصفح الموبايل</div>';
    return h;
  }

  /* ---------------- level ---------------- */
  function renderLevel(levelId) {
    var level = levelById(levelId);
    if (!level) return renderHome();
    var unlocked = levelUnlocked(level);
    var nl = nextLesson(level);

    var h = topbar(level.id + ' · ' + level.title, 'المستوى ' + N(levelIndex(level.id) + 1) + ' من ' + N(COURSE.length));
    h += '<div class="back-row"><button class="back-btn" data-act="home">' + ICON.chev + ' المسار</button></div>';

    h += '<section class="card level-head">';
    h += '<h1>' + esc(level.id) + ' — ' + esc(level.title) + '</h1>';
    h += '<p>' + esc(level.blurb) + '</p>';
    h += '<div class="hero-tags">' +
      (level.status === 'soon'
        ? '<span class="pill grey">قادم</span><span class="pill">خطة جاهزة</span>'
        : (level.status === 'partial'
          ? '<span class="pill yellow">' + N(readyLessons(level)) + ' دروس جاهزة</span><span class="pill grey">والباقي بيضاف</span>'
          : '<span class="pill">' + N(readyLessons(level)) + ' درس</span><span class="pill green">المحتوى كامل</span>')) +
      '</div>';
    if (level.status !== 'soon') {
      h += '<div class="progress-wrap"><div class="progress-meta"><span>' + N(doneCount(level)) + ' من ' + N(readyLessons(level)) + ' دروس</span><span>' + N(levelPct(level)) + '٪</span></div><div class="bar"><i style="width:' + levelPct(level) + '%"></i></div></div>';
    }
    h += '</section>';

    if (!unlocked) {
      var prev = COURSE[levelIndex(level.id) - 1];
      h += '<div class="note-box" style="margin-top:14px">' + ICON.lock + ' المستوى ده مقفول لحد ما تعدّي اختبار ' + esc(prev.id) + '.</div>';
    }

    if (level.status === 'soon') {
      h += '<div class="note-box" style="margin-top:14px">المحتوى ده لسه بيتجهز. دي خطة اللي هيغطيه، وهيتفتح لما يبقى جاهز — مش هتلاقي دروس ناقصة أو تمارين فاضية.</div>';
      h += '<div class="section-title"><h2>الخطة</h2><span>' + N((level.outline || []).length) + ' محاور</span></div>';
      h += '<div class="grammar-box"><ul style="display:flex;flex-direction:column;gap:9px">';
      (level.outline || []).forEach(function (o) { h += '<li style="font-size:13.5px;color:var(--ink-2)">• ' + esc(o) + '</li>'; });
      h += '</ul></div>';
      return h;
    }

    h += '<div class="section-title"><h2>الدروس</h2><span>' + N(doneCount(level)) + '/' + N(readyLessons(level)) + '</span></div>';
    (level.lessons || []).forEach(function (lesson, i) {
      var isDone = !!progress.done[lesson.id];
      var isNext = !isDone && unlocked && (!nl || nl.id === lesson.id);
      var cls = 'lesson-row' + (isDone ? ' is-done' : '') + (isNext ? ' is-next' : '') + (unlocked ? '' : ' is-locked');
      h += '<button class="' + cls + '" data-act="lesson" data-level="' + level.id + '" data-lesson="' + lesson.id + '">' +
        '<span class="lesson-num">' + (isDone ? ICON.check : N(i + 1)) + '</span>' +
        '<span class="lesson-info"><b>' + esc(lesson.title) + '</b><span>' + esc(lesson.goal) + '</span></span>' +
        '<span class="chev">' + ICON.chev + '</span></button>';
    });

    if (level.status !== 'soon') {
      var canTest = allDone(level) && unlocked;
      h += '<div class="test-card">';
      h += '<h3>' + (progress.tests[level.id] ? '✅ عدّيت اختبار ' + esc(level.id) : 'اختبار ' + esc(level.id)) + '</h3>';
      h += '<p>' + (canTest ? '١٢ سؤال من كل دروس المستوى. لازم ٨٠٪ عشان ' + (COURSE[levelIndex(level.id) + 1] ? 'المستوى اللي بعده يفتح' : 'تخلص المسار') + '.'
        : 'يفتح لما تخلّص كل دروس المستوى.') + '</p>';
      h += '<button class="btn ' + (canTest ? 'btn-yellow' : 'btn-ghost') + ' btn-block" style="margin-top:12px" ' +
        (canTest ? '' : 'disabled ') + 'data-act="test" data-level="' + level.id + '">' +
        (canTest ? 'ابدأ الاختبار' : 'مقفول') + '</button>';
      h += '</div>';
    }

    if (level.outline && level.outline.length) {
      h += '<div class="section-title"><h2>اللي جاي في ' + esc(level.id) + '</h2></div>';
      h += '<div class="grammar-box"><ul style="display:flex;flex-direction:column;gap:7px">';
      level.outline.forEach(function (o) { h += '<li style="font-size:13.5px;color:var(--ink-2)">• ' + esc(o) + '</li>'; });
      h += '</ul></div>';
    }

    return h;
  }

  /* ---------------- lesson ---------------- */
  var sess = null; // active lesson/test session

  function startLesson(levelId, lessonId) {
    var level = levelById(levelId);
    var lesson = (level.lessons || []).filter(function (l) { return l.id === lessonId; })[0];
    if (!lesson) return;
    sess = { mode: 'lesson', level: level, lesson: lesson, step: 0, qi: 0, right: 0, answered: false, questions: buildLessonQuestions(lesson) };
    view = { name: 'lesson' };
    render();
  }

  function buildLessonQuestions(lesson) {
    var qs = (lesson.exercises || []).map(function (e) {
      return { q: e.q, sub: e.sub || '', opts: e.opts, a: e.a, es: !!e.es, src: lesson.id };
    });
    var words = shuffle(lesson.vocab).slice(0, 4);
    var allAr = [];
    COURSE.forEach(function (lv) { (lv.lessons || []).forEach(function (l) { l.vocab.forEach(function (w) { allAr.push(w.ar); }); }); });
    words.forEach(function (w) {
      var pool = allAr.filter(function (x) { return x !== w.ar; });
      var opts = shuffle([w.ar].concat(shuffle(pool).slice(0, 3)));
      qs.push({ q: 'إيه معنى «' + w.es + '»؟', sub: '', opts: opts, a: opts.indexOf(w.ar), es: false, src: lesson.id });
    });
    return qs;
  }

  function buildTest(level) {
    var pool = [];
    (level.lessons || []).forEach(function (lesson) {
      (lesson.exercises || []).forEach(function (e) {
        pool.push({ q: e.q, sub: e.sub || '', opts: e.opts, a: e.a, es: !!e.es, src: lesson.id });
      });
    });
    var words = [];
    (level.lessons || []).forEach(function (l) { l.vocab.forEach(function (w) { words.push(w); }); });
    var allAr = [];
    COURSE.forEach(function (lv) { (lv.lessons || []).forEach(function (l) { l.vocab.forEach(function (w) { allAr.push(w.ar); }); }); });
    shuffle(words).forEach(function (w) {
      var poolOpts = allAr.filter(function (x) { return x !== w.ar; });
      var opts = shuffle([w.ar].concat(shuffle(poolOpts).slice(0, 3)));
      pool.push({ q: 'إيه معنى «' + w.es + '»؟', sub: '', opts: opts, a: opts.indexOf(w.ar), es: false, src: 'vocab' });
    });
    return shuffle(pool).slice(0, 12);
  }

  function startTest(levelId) {
    var level = levelById(levelId);
    sess = { mode: 'test', level: level, step: 0, qi: 0, right: 0, answered: false, questions: buildTest(level) };
    view = { name: 'test' };
    render();
  }

  function renderLesson() {
    if (!sess) return renderHome();
    var l = sess.lesson, level = sess.level;
    var steps = ['الهدف', 'الكلمات', 'تمارين'];
    var h = topbar(l.id, level.id + ' · ' + level.title);
    h += '<div class="back-row"><button class="back-btn" data-act="level" data-level="' + level.id + '">' + ICON.chev + ' دروس ' + esc(level.id) + '</button></div>';

    if (sess.step < 3) {
      h += '<div class="stepper">';
      for (var i = 0; i < 3; i++) h += '<i class="' + (i < sess.step ? 'done' : (i === sess.step ? 'on' : '')) + '"></i>';
      h += '</div>';
    }

    if (sess.step === 0) {
      h += '<h1 class="lesson-title">' + esc(l.title) + '</h1>';
      h += '<p class="lesson-goal">' + esc(l.goal) + '</p>';
      h += '<div class="grammar-box"><h3>📌 ' + esc(l.grammar.title) + '</h3>';
      h += '<div class="explain">' + l.grammar.explain + '</div>';
      h += '<div class="ex-list">';
      l.grammar.examples.forEach(function (ex) {
        h += '<div class="ex-row"><span class="ex-text"><span class="ex-es">' + esc(ex.es) + '</span><span class="ex-ar">' + esc(ex.ar) + '</span></span>' +
          '<button class="speak" data-act="speak" data-text="' + esc(ex.es) + '" aria-label="اسمع">' + ICON.speaker + '</button></div>';
      });
      h += '</div></div>';
      h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="step" data-step="1">التالي: الكلمات</button>';

    } else if (sess.step === 1) {
      h += '<h1 class="lesson-title">كلمات الدرس</h1>';
      h += '<p class="lesson-goal">دوس على أي كلمة تسمعها، وكررها بصوت عالي.</p>';
      h += '<div class="vocab-list">';
      l.vocab.forEach(function (w) {
        h += '<div class="vocab-row"><span class="v-main"><span class="v-es">' + esc(w.es) + '</span><span class="v-ar">' + esc(w.ar) + '</span>' +
          (w.note ? '<span class="v-note">' + esc(w.note) + '</span>' : '') + '</span>' +
          '<button class="speak" data-act="speak" data-text="' + esc(w.es) + '" aria-label="اسمع">' + ICON.speaker + '</button></div>';
      });
      h += '</div>';
      if (l.phrases && l.phrases.length) {
        h += '<div class="section-title"><h2>جمل تستخدمها</h2></div><div class="ex-list">';
        l.phrases.forEach(function (p) {
          h += '<div class="ex-row"><span class="ex-text"><span class="ex-es">' + esc(p.es) + '</span><span class="ex-ar">' + esc(p.ar) + '</span></span>' +
            '<button class="speak" data-act="speak" data-text="' + esc(p.es) + '" aria-label="اسمع">' + ICON.speaker + '</button></div>';
        });
        h += '</div>';
      }
      h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="step" data-step="2">التالي: التمارين</button>';

    } else if (sess.step === 2) {
      var q = sess.questions[sess.qi];
      var total = sess.questions.length;
      h += '<div class="progress-meta" style="margin-bottom:10px"><span>سؤال ' + N(sess.qi + 1) + ' من ' + N(total) + '</span><span>' + N(sess.right) + ' صح</span></div>';
      h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((sess.qi / total) * 100) + '%"></i></div>';
      h += '<div class="quiz-q">' + esc(q.q) + '</div>';
      if (q.sub) h += '<div class="quiz-sub">' + esc(q.sub) + '</div>';
      q.opts.forEach(function (opt, i) {
        var cls = 'opt';
        if (sess.answered) {
          if (i === q.a) cls += ' correct';
          else if (i === sess.pick) cls += ' wrong';
        }
        h += '<button class="' + cls + '" data-act="answer" data-i="' + i + '" ' + (sess.answered ? 'disabled' : '') + '>' +
          '<span class="key">' + 'أبجد'[i] + '</span>' +
          '<span class="' + (q.es ? 'opt-es' : '') + '">' + esc(opt) + '</span></button>';
      });
      if (sess.answered) {
        var ok = sess.pick === q.a;
        h += '<div class="feedback ' + (ok ? 'ok' : 'no') + '">' + (ok ? '✅ صح. ' : '❌ لأ، الصح: <b>' + esc(q.opts[q.a]) + '</b>. ') + '</div>';
        h += '<button class="btn btn-primary btn-block" style="margin-top:12px" data-act="nextq">' +
          (sess.qi + 1 < total ? 'السؤال اللي بعده' : 'شوف النتيجة') + '</button>';
      }

    } else {
      var score = sess.questions.length ? Math.round((sess.right / sess.questions.length) * 100) : 0;
      h += '<div class="result-card"><div class="score-ring" style="--p:' + score + '%"><b>' + N(score) + '</b></div>';
      h += '<h2>' + (score >= 60 ? 'الدرس خلص 👏' : 'خلّصت الدرس') + '</h2>';
      h += '<p>' + N(sess.right) + ' صح من ' + N(sess.questions.length) + '. ' + (score >= 60 ? 'كمّل عادي.' : 'الأحسن تعيد الدرس مرة قبل ما تكمّل.') + '</p>';
      h += '<div class="result-actions">';
      var ls = level.lessons, idx = -1;
      ls.forEach(function (x, i) { if (x.id === l.id) idx = i; });
      var nxt = idx + 1 < ls.length ? ls[idx + 1] : null;
      if (nxt) h += '<button class="btn btn-primary btn-block" data-act="lesson" data-level="' + level.id + '" data-lesson="' + nxt.id + '">الدرس اللي بعده: ' + esc(nxt.title) + '</button>';
      else h += '<button class="btn btn-yellow btn-block" data-act="level" data-level="' + level.id + '">ارجع للمستوى — اختباره جاهز</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="lesson" data-level="' + level.id + '" data-lesson="' + l.id + '">أعيد الدرس</button>';
      h += '</div></div>';
    }
    return h;
  }

  function renderTest() {
    if (!sess) return renderHome();
    var level = sess.level;
    var h = topbar('اختبار ' + level.id, '١٢ سؤال · النجاح ٨٠٪');
    h += '<div class="back-row"><button class="back-btn" data-act="level" data-level="' + level.id + '">' + ICON.chev + ' رجوع للمستوى</button></div>';

    if (sess.step === 1) {
      var score = Math.round((sess.right / sess.questions.length) * 100);
      var passed = score >= PASS * 100;
      var next = COURSE[levelIndex(level.id) + 1];
      h += '<div class="result-card"><div class="score-ring" style="--p:' + score + '%"><b>' + N(score) + '</b></div>';
      h += '<h2>' + (passed ? 'عدّيت! 🎉' : 'لسه محتاج مرة كمان') + '</h2>';
      h += '<p>' + N(sess.right) + ' صح من ' + N(sess.questions.length) + '. ' +
        (passed ? (next ? 'المستوى ' + next.id + ' اتفتح.' : 'مبروك — خلّصت الكورس كله من A1 لـ C2 🎓') : 'لازم ١٠ صح من ١٢ عشان تفتح ' + (next ? next.id : 'المستوى اللي بعده') + '.') + '</p>';
      h += '<div class="result-actions">';
      if (passed && next) h += '<button class="btn btn-primary btn-block" data-act="level" data-level="' + next.id + '">افتح ' + esc(next.id) + ' — ' + esc(next.title) + '</button>';
      if (passed && !next) h += '<button class="btn btn-yellow btn-block" data-act="home">ارجع للمسار — الكورس خلص 🎉</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="test" data-level="' + level.id + '">' + (passed ? 'أعيد الاختبار' : 'جرّب تاني') + '</button>';
      h += '<button class="btn btn-ghost btn-block" data-act="level" data-level="' + level.id + '">ارجع للدروس</button>';
      h += '</div></div>';
      return h;
    }

    var q = sess.questions[sess.qi];
    h += '<div class="progress-meta" style="margin-bottom:10px"><span>سؤال ' + N(sess.qi + 1) + ' من ' + N(sess.questions.length) + '</span><span>بدون تصحيح دلوقتي</span></div>';
    h += '<div class="bar" style="margin-bottom:16px"><i style="width:' + Math.round((sess.qi / sess.questions.length) * 100) + '%"></i></div>';
    h += '<div class="quiz-q">' + esc(q.q) + '</div>';
    if (q.sub) h += '<div class="quiz-sub">' + esc(q.sub) + '</div>';
    q.opts.forEach(function (opt, i) {
      h += '<button class="opt" data-act="answer" data-i="' + i + '"><span class="key">' + 'أبجد'[i] + '</span>' +
        '<span class="' + (q.es ? 'opt-es' : '') + '">' + esc(opt) + '</span></button>';
    });
    return h;
  }

  /* ---------------- settings sheet ---------------- */
  function openSettings() {
    var sheet = document.getElementById('sheet');
    sheet.querySelector('.sheet-title').textContent = 'الإعدادات';
    var speed = progress.rate >= 1 ? 'عادي' : 'بطيء';
    sheet.querySelector('.sheet-body').innerHTML =
      '<p><b>سرعة النطق:</b> ' + speed + '</p>' +
      '<button class="btn btn-soft btn-block" style="margin:10px 0 18px" data-act="speed">غيّر السرعة لـ ' + (progress.rate >= 1 ? 'بطيء' : 'عادي') + '</button>' +
      '<p><b>المحتوى دلوقتي:</b> المسار كامل من A1 لـ C2 — ٦٠ درس: A1 (١٢) · A2 (٨) · B1 (١٠) · B2 (١٠) · C1 (١٠) · C2 (١٠).</p>' +
      '<p style="margin-top:12px"><b>تثبيت على الموبايل:</b></p>' +
      '<ol><li>افتح اللينك في Chrome.</li><li>دوس على النقط التلاتة فوق.</li><li>اختار «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق».</li></ol>' +
      '<p style="margin-top:12px"><b>تقدمك:</b> ' + N(overallPct()) + '٪ من الكورس · ' + N(Object.keys(progress.done).length) + ' درس مكتمل</p>' +
      '<button class="btn btn-ghost btn-block" style="margin-top:12px;color:var(--red)" data-act="reset">امسح التقدم وابدأ من الأول</button>';
    sheet.hidden = false;
  }

  /* ---------------- router ---------------- */
  function render() {
    var app = document.getElementById('app');
    var html = '';
    if (view.name === 'home') html = renderHome();
    else if (view.name === 'level') html = renderLevel(view.level);
    else if (view.name === 'lesson') html = renderLesson();
    else if (view.name === 'test') html = renderTest();
    app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  function go(next) {
    stack.push(view);
    view = next;
    try { history.pushState({ d: stack.length }, ''); } catch (e) {}
    render();
  }
  function back() {
    if (stack.length) { view = stack.pop(); render(); }
    else { view = { name: 'home' }; render(); }
  }
  window.addEventListener('popstate', function () {
    if (stack.length) { view = stack.pop(); render(); }
  });

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');

    if (act === 'speak') { speak(el.getAttribute('data-text')); return; }
    if (act === 'settings') { openSettings(); return; }
    if (act === 'speed') {
      progress.rate = progress.rate >= 1 ? 0.9 : 1.05;
      save(); openSettings();
      toast('سرعة النطق: ' + (progress.rate >= 1 ? 'عادي' : 'بطيء'));
      return;
    }
    if (act === 'reset') {
      if (confirm('هتمسح كل تقدمك وترجع من الأول. متأكد؟')) {
        progress = { done: {}, tests: {}, scores: {}, last: null, rate: progress.rate };
        save(); document.getElementById('sheet').hidden = true; stack = []; view = { name: 'home' }; render(); toast('اتمسح. نبدأ من الأول.');
      }
      return;
    }
    if (act === 'home') { stack = []; view = { name: 'home' }; render(); return; }
    if (act === 'scroll-levels') { var s = document.getElementById('levels'); if (s) s.scrollIntoView({ behavior: 'smooth' }); return; }
    if (act === 'locked-level') { toast('المستوى ده مقفول — عدّي اختبار اللي قبله الأول.'); return; }
    if (act === 'level') {
      var lid = el.getAttribute('data-level');
      var lv = levelById(lid);
      if (lv && lv.status === 'soon') { go({ name: 'level', level: lid }); return; }
      if (lv && !levelUnlocked(lv)) { toast('المستوى ده مقفول — عدّي اختبار ' + COURSE[levelIndex(lid) - 1].id + ' الأول.'); return; }
      go({ name: 'level', level: lid });
      return;
    }
    if (act === 'lesson') {
      var lvlId = el.getAttribute('data-lvl') || el.getAttribute('data-level');
      startLesson(lvlId, el.getAttribute('data-lesson'));
      return;
    }
    if (act === 'test') {
      startTest(el.getAttribute('data-level'));
      return;
    }
    if (act === 'step') {
      sess.step = parseInt(el.getAttribute('data-step'), 10);
      sess.qi = 0; sess.right = 0; sess.answered = false;
      render();
      return;
    }
    if (act === 'answer') {
      var i = parseInt(el.getAttribute('data-i'), 10);
      var qq = sess.questions[sess.qi];
      if (sess.mode === 'test') {
        if (i === qq.a) sess.right++;
        sess.qi++;
        if (sess.qi >= sess.questions.length) { sess.step = 1; sess.qi = sess.questions.length - 1; finishTest(); }
        render();
        return;
      }
      if (sess.answered) return;
      sess.pick = i;
      sess.answered = true;
      if (i === qq.a) sess.right++;
      render();
      return;
    }
    if (act === 'nextq') {
      sess.qi++;
      sess.answered = false;
      sess.pick = null;
      if (sess.qi >= sess.questions.length) {
        sess.step = 3;
        progress.done[sess.lesson.id] = true;
        progress.scores[sess.lesson.id] = Math.round((sess.right / sess.questions.length) * 100);
        progress.last = sess.lesson.id;
        save();
      }
      render();
      return;
    }
  });

  function finishTest() {
    var score = Math.round((sess.right / sess.questions.length) * 100);
    sess.score = score;
    if (score >= PASS * 100) {
      progress.tests[sess.level.id] = score;
      save();
    }
  }

  document.querySelector('.sheet-close').addEventListener('click', function () {
    document.getElementById('sheet').hidden = true;
  });
  document.getElementById('sheet').addEventListener('click', function (e) {
    if (e.target.id === 'sheet') this.hidden = true;
  });

  /* ---------------- boot ---------------- */
  render();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
