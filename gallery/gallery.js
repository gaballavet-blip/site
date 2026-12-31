/* gallery.js — groups index + presentation-style viewer */
(function () {
  'use strict';

  var GROUPS = [
    {
      slug: 'whatis',
      name: 'ما هو علم الأمراض؟',
      sub: 'سلسلة الباثولوجيا العامة · المحاضرة الأولى',
      desc: 'تعريف المرض وأصل الكلمة، مستويات دراسة المرض، النقاط الخمس، ثم الصحة والمرض ودور أخصائي الباثولوجيا.',
      cover: ['wh-01', 'wh-05', 'wh-13'],
      items: [
        ['wh-01', 'الغلاف: ما هو علم الأمراض؟'],
        ['wh-02', 'أهداف التعلّم'],
        ['wh-03', 'خريطة المحاضرة'],
        ['wh-04', 'القسم الأول: تعريف علم الأمراض'],
        ['wh-05', 'تعريف علم الأمراض وأصل الكلمة'],
        ['wh-06', 'مستويات دراسة المرض'],
        ['wh-07', 'أقسام علم الأمراض'],
        ['wh-08', 'نشاط ١: فكّر وناقش'],
        ['wh-09', 'القسم الثاني: نقاط دراسة المرض الخمس'],
        ['wh-10', 'النقاط الخمس في أي مرض'],
        ['wh-11', 'أولاً: الأسباب'],
        ['wh-12', 'ثانياً: آلية حدوث المرض'],
        ['wh-13', 'ثالثاً: الصورة المرضية'],
        ['wh-14', 'رابعاً وخامساً: المصير والمضاعفات'],
        ['wh-15', 'مثال محلول: السل'],
        ['wh-16', 'القسم الثالث: الصحة والمرض'],
        ['wh-17', 'الصحة والمرض والاعتلال'],
        ['wh-18', 'مصطلحات أساسية للطالب'],
        ['wh-19', 'القسم الرابع: أخصائي الباثولوجيا'],
        ['wh-20', 'دور أخصائي الباثولوجيا'],
        ['wh-21', 'من العينة إلى التشخيص'],
        ['wh-22', 'القسم الخامس: الخلاصة والتقييم'],
        ['wh-23', 'نشاط ٢: حالة جماعية'],
        ['wh-24', 'الرسائل الأساسية'],
        ['wh-25', 'اختبار سريع'],
        ['wh-26', 'الختام والأسئلة']
      ]
    },
    {
      slug: 'etiology',
      name: 'الأسباب وآلية المرض',
      sub: 'سلسلة الباثولوجيا العامة · المحاضرة الثانية',
      desc: 'من السبب إلى الإصابة: العوامل المهيئة والمسببة، الأسباب الداخلية والخارجية، تتابع الأحداث في الأنسجة، ومصير المرض.',
      cover: ['et-01', 'et-06', 'et-13'],
      items: [
        ['et-01', 'الغلاف: الأسباب وآلية المرض'],
        ['et-02', 'أهداف التعلّم'],
        ['et-03', 'خريطة النقاط الخمس'],
        ['et-04', 'نشاط ١: حالة العجول'],
        ['et-05', 'القسم الأول: الأسباب'],
        ['et-06', 'معنى الأسباب والعوامل المهيئة'],
        ['et-07', 'الأسباب داخلية وخارجية'],
        ['et-08', 'مجموعات عوامل المرض'],
        ['et-09', 'مثلث المرض: العائل والمسبب والبيئة'],
        ['et-10', 'إثبات السببية ومصطلحاتها'],
        ['et-11', 'القسم الثاني: آلية المرض'],
        ['et-12', 'من السبب إلى الإصابة'],
        ['et-13', 'تتابع الأحداث في آلية المرض'],
        ['et-14', 'آليات إصابة الخلية'],
        ['et-15', 'مثال محلول: داء الكلب'],
        ['et-16', 'نشاط ٢: تتبّع مسار المرض'],
        ['et-17', 'القسم الثالث إلى الخامس: الصورة والمصير'],
        ['et-18', 'الصورة المرضية: عياني ومجهري'],
        ['et-19', 'وصف الإصابة العيانية'],
        ['et-20', 'المصير والمضاعفات'],
        ['et-21', 'الرسائل الأساسية'],
        ['et-22', 'اختبار سريع'],
        ['et-23', 'بطاقة الخروج ٣-٢-١'],
        ['et-24', 'الختام والشكر']
      ]
    }
    ,{slug:'ch01',name:'Chapter 01 - Cell injury',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch01.webp'],items:[['../assets/chapters/ch01.webp','Chapter 01 - Cell injury']]},
{slug:'ch02',name:'Chapter 02 - Pigments and calcification',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch02.webp'],items:[['../assets/chapters/ch02.webp','Chapter 02 - Pigments and calcification']]},
{slug:'ch03',name:'Chapter 03 - Inflammation',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch03.webp'],items:[['../assets/chapters/ch03.webp','Chapter 03 - Inflammation']]},
{slug:'ch04',name:'Chapter 04 - Healing and repair',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch04.webp'],items:[['../assets/chapters/ch04.webp','Chapter 04 - Healing and repair']]},
{slug:'ch05',name:'Chapter 05 - Circulatory disturbances',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch05.webp'],items:[['../assets/chapters/ch05.webp','Chapter 05 - Circulatory disturbances']]},
{slug:'ch06',name:'Chapter 06 - Growth and neoplasia',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch06.webp'],items:[['../assets/chapters/ch06.webp','Chapter 06 - Growth and neoplasia']]},
{slug:'ch07',name:'Chapter 07 - Post-mortem changes',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch07.webp'],items:[['../assets/chapters/ch07.webp','Chapter 07 - Post-mortem changes']]},
{slug:'ch08',name:'Chapter 08 - Granulomatous diseases and immunity',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch08.webp'],items:[['../assets/chapters/ch08.webp','Chapter 08 - Granulomatous diseases and immunity']]},
{slug:'ch10',name:'Chapter 10 - Liver, Gall Bladder and Pancreas',sub:'صور المرجع المولدة',desc:'مجموعة صور الفصل كعرض تقديمي',cover:['../assets/chapters/ch10.webp'],items:[['../assets/chapters/ch10.webp','Chapter 10 - Liver, Gall Bladder and Pancreas']]}
  ];

  var bySlug = {};
  GROUPS.forEach(function (g) { bySlug[g.slug] = g; });

  var cardsEl = document.getElementById('cards');
  var viewer = document.getElementById('viewer');
  var vTitle = document.getElementById('vTitle');
  var vCount = document.getElementById('vCount');
  var vImg = document.getElementById('vImg');
  var vLabel = document.getElementById('vLabelText');
  var vPrev = document.getElementById('vPrev');
  var vNext = document.getElementById('vNext');
  var vDots = document.getElementById('vDots');
  var vStage = document.getElementById('vStage');
  var vClose = document.getElementById('vClose');
  var vHint = document.getElementById('vHint');
  var vStrip = document.getElementById('vStrip');

  var ar = function (n) { return n.toLocaleString('ar-EG'); };
  var state = null; // {slug, i}
  var lastFocus = null;

  /* ---------- index ---------- */
  function imgPath(code) { return code.indexOf('/')>=0 ? code : 'img/' + code + '.jpg'; }
  function thumbPath(code) { return code.indexOf('/')>=0 ? code : 'img/t/' + code + '.jpg'; }

  GROUPS.forEach(function (g) {
    var a = document.createElement('a');
    a.className = 'card';
    a.href = '#/' + g.slug + '/1';
    a.setAttribute('data-slug', g.slug);

    var mosaic = document.createElement('div');
    mosaic.className = 'cover';
    var main = document.createElement('img');
    main.className = 'main';
    main.src = imgPath(g.cover[0]);
    main.alt = '';
    main.decoding = 'async';
    mosaic.appendChild(main);
    var set = document.createElement('div');
    set.className = 'set';
    g.cover.slice(1).forEach(function (code) {
      var im = document.createElement('img');
      im.src = thumbPath(code);
      im.alt = '';
      im.loading = 'lazy';
      im.decoding = 'async';
      set.appendChild(im);
    });
    mosaic.appendChild(set);

    var body = document.createElement('div');
    body.className = 'card-body';
    body.innerHTML =
      '<h2 class="g-name"></h2>' +
      '<p class="g-sub"></p>' +
      '<div class="g-foot"><span class="pill"></span>' +
      '<span class="go">افتح العرض<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></span></div>';
    body.querySelector('.g-name').textContent = g.name;
    body.querySelector('.g-sub').textContent = g.desc;
    body.querySelector('.pill').textContent = ar(g.items.length) + ' صورة';

    a.appendChild(mosaic);
    a.appendChild(body);
    cardsEl.appendChild(a);
  });

  /* ---------- viewer ---------- */
  function buildStrip(g) {
    vStrip.innerHTML = '';
    g.items.forEach(function (it, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'الصورة ' + (k + 1));
      var im = document.createElement('img');
      im.src = thumbPath(it[0]);
      im.alt = '';
      im.loading = 'lazy';
      im.decoding = 'async';
      b.appendChild(im);
      b.addEventListener('click', function () { show(k, true); });
      vStrip.appendChild(b);
    });
  }

  function buildDots(g) {
    vDots.innerHTML = '';
    g.items.forEach(function (_, k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'v-dot';
      b.setAttribute('aria-label', 'الصورة ' + ar(k + 1));
      b.addEventListener('click', function () { show(k, true); });
      vDots.appendChild(b);
    });
  }

  function render() {
    if (!state) return;
    var g = bySlug[state.slug];
    if (!g) return closeViewer();
    var i = state.i;
    var it = g.items[i];

    vTitle.textContent = g.name;
    vCount.textContent = (i + 1) + ' / ' + g.items.length;
    vLabel.textContent = it[1];
    vImg.alt = it[1];

    var src = imgPath(it[0]);
    if (vImg.getAttribute('src') !== src) {
      vImg.style.opacity = '0.4';
      vImg.onload = function () { vImg.style.opacity = '1'; };
      vImg.src = src;
    }

    if (i > 0) hideHint();
    vPrev.disabled = i === 0;
    vNext.disabled = i === g.items.length - 1;

    var dots = vDots.children;
    for (var k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === i);

    var strip = vStrip.children;
    for (var m = 0; m < strip.length; m++) strip[m].classList.toggle('on', m === i);
    if (strip[i]) {
      var el = strip[i];
      var left = el.offsetLeft - (vStrip.clientWidth - el.offsetWidth) / 2;
      if (Math.abs(vStrip.scrollLeft - left) > 8) vStrip.scrollTo({ left: left, behavior: 'smooth' });
    }

    preload(g, i - 1);
    preload(g, i + 1);
  }

  var preloaded = {};
  function preload(g, i) {
    if (i < 0 || i >= g.items.length) return;
    var src = imgPath(g.items[i][0]);
    if (preloaded[src]) return;
    preloaded[src] = true;
    var im = new Image();
    im.src = src;
  }

  function show(i, push) {
    if (!state) return;
    var g = bySlug[state.slug];
    i = Math.max(0, Math.min(g.items.length - 1, i));
    state.i = i;
    render();
    if (push) {
      var h = '#/' + state.slug + '/' + (i + 1);
      if (location.hash !== h) history.pushState(null, '', h);
    }
  }

  function openViewer(slug, i, push) {
    var g = bySlug[slug];
    if (!g) return;
    if (!state) {
      lastFocus = document.activeElement;
      document.body.style.overflow = 'hidden';
      viewer.hidden = false;
      viewer.classList.add('open');
      buildDots(g);
      buildStrip(g);
    }
    state = { slug: slug, i: Math.max(0, Math.min(g.items.length - 1, i)) };
    render();
    if (push !== false) {
      var h = '#/' + slug + '/' + (state.i + 1);
      if (location.hash !== h) history.pushState(null, '', h);
    }
    if (push !== false) vClose.focus({ preventScroll: true });
  }

  function closeViewer(fromHash) {
    if (!state) return;
    state = null;
    viewer.classList.remove('open');
    viewer.hidden = true;
    document.body.style.overflow = '';
    if (!fromHash && location.hash) {
      history.pushState(null, '', location.pathname + location.search);
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var m = /^#\/([a-z0-9-]+)\/(\d+)$/.exec(location.hash || '');
    if (!m) return null;
    return { slug: m[1], i: parseInt(m[2], 10) - 1 };
  }

  function syncFromHash() {
    var r = parseHash();
    if (!r || !bySlug[r.slug]) { closeViewer(true); return; }
    openViewer(r.slug, r.i, false);
  }

  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);

  /* ---------- controls ---------- */
  vClose.addEventListener('click', function () { closeViewer(false); });
  vPrev.addEventListener('click', function () { show(state ? state.i - 1 : 0, true); });
  vNext.addEventListener('click', function () { show(state ? state.i + 1 : 0, true); });

  document.addEventListener('keydown', function (e) {
    if (!state) return;
    if (e.key === 'Escape') { closeViewer(false); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageDown') { e.preventDefault(); show(state.i + 1, true); }
    else if (e.key === 'ArrowRight' || e.key === 'PageUp') { e.preventDefault(); show(state.i - 1, true); }
    else if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); show(state.i + 1, true); }
    else if (e.key === 'Home') { e.preventDefault(); show(0, true); }
    else if (e.key === 'End') { e.preventDefault(); show(bySlug[state.slug].items.length - 1, true); }
  });

  /* swipe */
  var sx = 0, sy = 0, swiping = false, moved = false;
  vStage.addEventListener('pointerdown', function (e) {
    if (!state || e.target.closest('button')) return;
    sx = e.clientX; sy = e.clientY; swiping = true; moved = false;
  });
  vStage.addEventListener('pointermove', function (e) {
    if (!swiping) return;
    if (Math.abs(e.clientX - sx) > 12) moved = true;
  });
  vStage.addEventListener('pointerup', function (e) {
    if (!swiping) return;
    swiping = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)) return;
    hideHint();
    if (dx < 0) show(state.i + 1, true); else show(state.i - 1, true);
  });
  vStage.addEventListener('pointercancel', function () { swiping = false; });

  function hideHint() { if (vHint) vHint.classList.add('gone'); }

  /* start */
  syncFromHash();
})();
