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
    ,{slug:'inflammation',name:'Chapter 03 - Inflammation',sub:'General Pathology',desc:'مجموعة صور الالتهاب كعرض تقديمي',cover:['img/inf-01.svg','img/inf-02.svg','img/inf-03.svg'],items:[['img/inf-01.svg','Inflammation 1'],['img/inf-02.svg','Inflammation 2'],['img/inf-03.svg','Inflammation 3'],['img/inf-04.svg','Inflammation 4'],['img/inf-05.svg','Inflammation 5'],['img/inf-06.svg','Inflammation 6'],['img/inf-07.svg','Inflammation 7'],['img/inf-08.svg','Inflammation 8']]}
    ,{slug:'ch01',name:'Chapter 01 - Cell Injury',sub:'General Pathology',desc:'General Pathology',cover:['img/ch01-01.svg','img/ch01-02.svg','img/ch01-03.svg'],items:[['img/ch01-01.svg','Chapter 01 - Cell Injury 1'],['img/ch01-02.svg','Chapter 01 - Cell Injury 2'],['img/ch01-03.svg','Chapter 01 - Cell Injury 3'],['img/ch01-04.svg','Chapter 01 - Cell Injury 4'],['img/ch01-05.svg','Chapter 01 - Cell Injury 5'],['img/ch01-06.svg','Chapter 01 - Cell Injury 6'],['img/ch01-07.svg','Chapter 01 - Cell Injury 7'],['img/ch01-08.svg','Chapter 01 - Cell Injury 8']]}
    ,{slug:'ch02',name:'Chapter 02 - Pigments, Deposits & Calcification',sub:'General Pathology',desc:'General Pathology',cover:['img/ch02-01.svg','img/ch02-02.svg','img/ch02-03.svg'],items:[['img/ch02-01.svg','Chapter 02 - Pigments, Deposits & Calcification 1'],['img/ch02-02.svg','Chapter 02 - Pigments, Deposits & Calcification 2'],['img/ch02-03.svg','Chapter 02 - Pigments, Deposits & Calcification 3'],['img/ch02-04.svg','Chapter 02 - Pigments, Deposits & Calcification 4'],['img/ch02-05.svg','Chapter 02 - Pigments, Deposits & Calcification 5'],['img/ch02-06.svg','Chapter 02 - Pigments, Deposits & Calcification 6'],['img/ch02-07.svg','Chapter 02 - Pigments, Deposits & Calcification 7'],['img/ch02-08.svg','Chapter 02 - Pigments, Deposits & Calcification 8']]}
    ,{slug:'ch04',name:'Chapter 04 - Healing & Repair',sub:'General Pathology',desc:'General Pathology',cover:['img/ch04-01.svg','img/ch04-02.svg','img/ch04-03.svg'],items:[['img/ch04-01.svg','Chapter 04 - Healing & Repair 1'],['img/ch04-02.svg','Chapter 04 - Healing & Repair 2'],['img/ch04-03.svg','Chapter 04 - Healing & Repair 3'],['img/ch04-04.svg','Chapter 04 - Healing & Repair 4'],['img/ch04-05.svg','Chapter 04 - Healing & Repair 5'],['img/ch04-06.svg','Chapter 04 - Healing & Repair 6'],['img/ch04-07.svg','Chapter 04 - Healing & Repair 7'],['img/ch04-08.svg','Chapter 04 - Healing & Repair 8']]}
    ,{slug:'ch05',name:'Chapter 05 - Circulatory Disturbances',sub:'General Pathology',desc:'General Pathology',cover:['img/ch05-01.svg','img/ch05-02.svg','img/ch05-03.svg'],items:[['img/ch05-01.svg','Chapter 05 - Circulatory Disturbances 1'],['img/ch05-02.svg','Chapter 05 - Circulatory Disturbances 2'],['img/ch05-03.svg','Chapter 05 - Circulatory Disturbances 3'],['img/ch05-04.svg','Chapter 05 - Circulatory Disturbances 4'],['img/ch05-05.svg','Chapter 05 - Circulatory Disturbances 5'],['img/ch05-06.svg','Chapter 05 - Circulatory Disturbances 6'],['img/ch05-07.svg','Chapter 05 - Circulatory Disturbances 7'],['img/ch05-08.svg','Chapter 05 - Circulatory Disturbances 8']]}
    ,{slug:'ch06',name:'Chapter 06 - Growth & Neoplasia',sub:'General Pathology',desc:'General Pathology',cover:['img/ch06-01.svg','img/ch06-02.svg','img/ch06-03.svg'],items:[['img/ch06-01.svg','Chapter 06 - Growth & Neoplasia 1'],['img/ch06-02.svg','Chapter 06 - Growth & Neoplasia 2'],['img/ch06-03.svg','Chapter 06 - Growth & Neoplasia 3'],['img/ch06-04.svg','Chapter 06 - Growth & Neoplasia 4'],['img/ch06-05.svg','Chapter 06 - Growth & Neoplasia 5'],['img/ch06-06.svg','Chapter 06 - Growth & Neoplasia 6'],['img/ch06-07.svg','Chapter 06 - Growth & Neoplasia 7'],['img/ch06-08.svg','Chapter 06 - Growth & Neoplasia 8']]}
    ,{slug:'ch07',name:'Chapter 07 - Post-mortem Changes',sub:'General Pathology',desc:'General Pathology',cover:['img/ch07-01.svg','img/ch07-02.svg','img/ch07-03.svg'],items:[['img/ch07-01.svg','Chapter 07 - Post-mortem Changes 1'],['img/ch07-02.svg','Chapter 07 - Post-mortem Changes 2'],['img/ch07-03.svg','Chapter 07 - Post-mortem Changes 3'],['img/ch07-04.svg','Chapter 07 - Post-mortem Changes 4'],['img/ch07-05.svg','Chapter 07 - Post-mortem Changes 5'],['img/ch07-06.svg','Chapter 07 - Post-mortem Changes 6'],['img/ch07-07.svg','Chapter 07 - Post-mortem Changes 7'],['img/ch07-08.svg','Chapter 07 - Post-mortem Changes 8']]}
    ,{slug:'ch08',name:'Chapter 08 - Granulomatous Diseases & Immunity',sub:'General Pathology',desc:'General Pathology',cover:['img/ch08-01.svg','img/ch08-02.svg','img/ch08-03.svg'],items:[['img/ch08-01.svg','Chapter 08 - Granulomatous Diseases & Immunity 1'],['img/ch08-02.svg','Chapter 08 - Granulomatous Diseases & Immunity 2'],['img/ch08-03.svg','Chapter 08 - Granulomatous Diseases & Immunity 3'],['img/ch08-04.svg','Chapter 08 - Granulomatous Diseases & Immunity 4'],['img/ch08-05.svg','Chapter 08 - Granulomatous Diseases & Immunity 5'],['img/ch08-06.svg','Chapter 08 - Granulomatous Diseases & Immunity 6'],['img/ch08-07.svg','Chapter 08 - Granulomatous Diseases & Immunity 7'],['img/ch08-08.svg','Chapter 08 - Granulomatous Diseases & Immunity 8']]}
    ,{slug:'ch10',name:'Chapter 10 - Liver, Gall Bladder & Pancreas',sub:'Systemic Pathology',desc:'Systemic Pathology',cover:['img/ch10-01.svg','img/ch10-02.svg','img/ch10-03.svg'],items:[['img/ch10-01.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 1'],['img/ch10-02.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 2'],['img/ch10-03.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 3'],['img/ch10-04.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 4'],['img/ch10-05.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 5'],['img/ch10-06.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 6'],['img/ch10-07.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 7'],['img/ch10-08.svg','Chapter 10 - Liver, Gall Bladder & Pancreas 8']]}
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
  function toJpg(p) { return p.replace(/\.svg$/, '.jpg'); }
  function imgPath(code) { return toJpg(code.indexOf('/')>=0 ? code : 'img/' + code + '.jpg'); }
  function thumbPath(code) { return toJpg(code.indexOf('/')>=0 ? code : 'img/t/' + code + '.jpg'); }
  function coverPath(code) {
    var p = toJpg(code.indexOf('/')>=0 ? code : 'img/' + code + '.jpg');
    return p.replace(/^img\//, 'img/c/');
  }

  GROUPS.forEach(function (g) {
    var a = document.createElement('a');
    a.className = 'card';
    a.href = '#/' + g.slug + '/1';
    a.setAttribute('data-slug', g.slug);

    var mosaic = document.createElement('div');
    mosaic.className = 'cover';
    var main = document.createElement('img');
    main.className = 'main';
    main.src = coverPath(g.cover[0]);
    main.alt = '';
    main.loading = 'lazy';
    main.decoding = 'async';
    mosaic.appendChild(main);
    var set = document.createElement('div');
    set.className = 'set';
    g.cover.slice(1).forEach(function (code) {
      var im = document.createElement('img');
      im.src = coverPath(code);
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
      var mid = src.replace(/^img\//, 'img/m/');
      vImg.srcset = mid + ' 800w, ' + src + ' 1600w';
      vImg.sizes = '100vw';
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
  var vZoom=document.getElementById('vZoom');function toggleZoom(){vImg.classList.remove('zoomed');}if(vZoom){vZoom.style.display='none';vZoom.addEventListener('click',function(e){e.preventDefault();});}vClose.addEventListener('click', function () { closeViewer(false); });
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


  /* click on the dark backdrop closes the view (added 2027-01-01) */
  vStage.addEventListener('click', function (e) {
    if (!state || moved) return;
    if (e.target.closest('button') || e.target === vImg || e.target.closest('.v-label') || e.target.closest('.v-dots')) return;
    closeViewer(false);
  });

  function hideHint() { if (vHint) vHint.classList.add('gone'); }

  /* start */
  syncFromHash();
})();
