(function () {
  var grid = document.getElementById('grid');
  var gradeEl = document.getElementById('grades');
  var subjEl = document.getElementById('subjects');
  var tGrid = document.getElementById('tgrid');
  var tSec = document.getElementById('teachers-sec');
  var qEl = document.getElementById('q');
  var state = { courses: [], teachers: {}, stage: '', grade: '', subject: '', q: '' };

  function chipRow(el, items, current, onPick, allLabel) {
    if (!items.length) { el.classList.add('hide'); el.innerHTML = ''; return; }
    el.classList.remove('hide');
    el.innerHTML = '<button class="stage-btn tone-green" data-val="" aria-selected="' + (current === '') + '">' + allLabel + '</button>' +
      items.map(function (it) {
        return '<button class="stage-btn tone-' + UI.toneFor(it.v) + '" data-val="' + UI.esc(it.v) + '" aria-selected="' + (current === it.v) + '">' + UI.esc(it.v) +
          (it.n ? ' <span class="muted">(' + it.n + ')</span>' : '') + '</button>';
      }).join('');
    el.querySelectorAll('.stage-btn').forEach(function (b) {
      b.addEventListener('click', function () { onPick(b.getAttribute('data-val')); });
    });
  }

  function inStage(c) { return !state.stage || c.stage === state.stage; }

  function renderGrades() {
    var seen = {}, items = [];
    state.courses.filter(inStage).forEach(function (c) {
      if (!c.grade) return;
      if (!seen[c.grade]) { seen[c.grade] = 0; items.push({ v: c.grade }); }
      seen[c.grade]++;
    });
    items.forEach(function (it) { it.n = seen[it.v]; });
    chipRow(gradeEl, items, state.grade, function (v) { state.grade = v; state.subject = ''; renderAll(); }, 'كل الصفوف');
  }

  function renderSubjects() {
    var seen = {}, items = [];
    state.courses.filter(function (c) { return inStage(c) && (!state.grade || c.grade === state.grade); }).forEach(function (c) {
      if (!c.subject) return;
      if (!seen[c.subject]) { seen[c.subject] = 0; items.push({ v: c.subject }); }
      seen[c.subject]++;
    });
    items.forEach(function (it) { it.n = seen[it.v]; });
    chipRow(subjEl, items, state.subject, function (v) { state.subject = v; renderAll(); }, 'كل المواد');
  }

  function filtered() {
    var q = state.q.trim().toLowerCase();
    return state.courses.filter(function (c) {
      if (!inStage(c)) return false;
      if (state.grade && c.grade !== state.grade) return false;
      if (state.subject && c.subject !== state.subject) return false;
      if (!q) return true;
      var t = state.teachers[c.teacherId] || {};
      return [c.title, c.subject, c.desc, t.name, c.teacherName].join(' ').toLowerCase().indexOf(q) >= 0;
    });
  }

  function render() {
    var list = filtered();
    if (!list.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><img class="empty-art" src="brand/empty.svg" alt="" aria-hidden="true">مفيش كورسات في الاختيار ده لسه.</div>';
      return;
    }
    grid.innerHTML = list.map(function (c, i) {
      var html = UI.courseCard(c, state.teachers[c.teacherId]);
      return html.replace('<article class="card">', '<article class="card reveal" style="transition-delay:' + Math.min(i * 60, 300) + 'ms">');
    }).join('');
    UI.loadCovers(grid);
    observeReveals();
  }

  function renderTeachers() {
    var list = Object.keys(state.teachers).map(function (k) { return state.teachers[k]; });
    if (!list.length) { tSec.classList.add('hide'); return; }
    tSec.classList.remove('hide');
    tGrid.innerHTML = list.map(function (t) {
      var n = state.courses.filter(function (c) { return c.teacherId === t.id; }).length;
      return '<a class="tcard reveal tone-' + UI.toneFor(t.subject) + '" href="teacher.html?id=' + encodeURIComponent(t.id) + '">' +
        '<span class="tavatar">' + (t.photo ? '<img src="' + UI.esc(t.photo) + '" alt="">' : UI.esc(UI.initial(t.name))) + '</span>' +
        '<span style="flex:1;min-width:0"><b>' + UI.esc(t.name) + '</b><span>' + UI.esc(t.subject || '') + ' · ' + (n ? n + ' كورس' : 'لسه مفيش كورسات') + '</span></span>' +
        '<span class="small muted">‹</span></a>';
    }).join('');
    observeReveals();
  }

  function renderAll() { renderGrades(); renderSubjects(); render(); }

  var io = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    }
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { io.observe(el); });
  }

  /* شريط الرسائل الدوّار */
  function startTicker() {
    var msgs = [
      'الاشتراك بكود من المدرس — كل كود بيتفعّل مرة واحدة',
      'كل الكورسات مرتبة على المرحلة والصف والمادة',
      'المدرس يقدر يضيف كورساته بنفسه من لوحة التحكم'
    ];
    var el = document.getElementById('ticker-text');
    if (!el) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = msgs[0]; return; }
    var i = 0;
    setInterval(function () {
      el.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % msgs.length;
        el.textContent = msgs[i];
        el.classList.remove('out');
      }, 320);
    }, 5200);
  }

  function load() {
    grid.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
    var cached = AW.cacheGet('catalog');
    if (cached) { state.courses = cached.courses; state.teachers = cached.teachers; renderAll(); renderTeachers(); observeReveals(); return; }
    Promise.all([AW.runQuery('courses', [['status', 'published']]), AW.listCol('teachers')])
      .then(function (res) {
        var teachers = {};
        res[1].forEach(function (t) { teachers[t.id] = t; });
        state.courses = res[0].sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });
        state.teachers = teachers;
        AW.cacheSet('catalog', { courses: state.courses, teachers: teachers });
        renderAll(); renderTeachers(); observeReveals();
      })
      .catch(function (e) {
        grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><img class="empty-art" src="brand/empty.svg" alt="" aria-hidden="true">تعذر تحميل الكورسات. جرّب تحديث الصفحة.<br><span class="small">' + UI.esc(e.message) + '</span></div>';
      });
  }

  document.querySelectorAll('#stagebar .stage-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('#stagebar .stage-btn').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
      b.setAttribute('aria-selected', 'true');
      state.stage = b.getAttribute('data-stage');
      state.grade = ''; state.subject = '';
      renderAll();
    });
  });

  var tmr = null;
  qEl.addEventListener('input', function () {
    clearTimeout(tmr);
    tmr = setTimeout(function () { state.q = qEl.value; render(); }, 160);
  });


  /* بانرات من لوحة التحكم: الرئيسية وكل قسم */
  function applyBanners() {
    if (!AW.getBanner) return;
    AW.getBanner('hero').then(function (b) {
      var box = document.querySelector('.banner-in');
      if (b && box) {
        box.style.backgroundImage = 'url(' + b + ')';
        box.classList.add('has-img');
      }
    });
    [['stages', '#courses'], ['how', '#how'], ['teachers', '#teachers-sec']].forEach(function (pair) {
      AW.getBanner(pair[0]).then(function (b) {
        if (!b) return;
        var sec = document.querySelector(pair[1]);
        if (!sec) return;
        var band = document.createElement('div');
        band.className = 'sec-band';
        band.innerHTML = '<img alt="" src="' + b + '">';
        sec.insertBefore(band, sec.firstChild);
      });
    });
  }

  document.querySelectorAll('#stagebar .stage-btn').forEach(function (b) {
    b.classList.add('tone-' + UI.toneFor(b.getAttribute('data-stage') || 'المراحل'));
  });
  var secTone = { 'courses': 'tone-teal', 'how': 'tone-gold', 'teachers-sec': 'tone-indigo' };
  Object.keys(secTone).forEach(function (id) {
    var el = document.querySelector('#' + id + ' .sec-head');
    if (el) el.classList.add(secTone[id]);
  });
  startTicker();
  load();
  applyBanners();
})();
