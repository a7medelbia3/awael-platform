(function () {
  var grid = document.getElementById('grid');
  var subjEl = document.getElementById('subjects');
  var tSec = document.getElementById('teachers-sec');
  var tGrid = document.getElementById('tgrid');
  var state = { courses: [], teachers: {}, stage: '', subject: '' };

  function skeletons() {
    grid.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
  }

  function render() {
    var list = state.courses.filter(function (c) {
      return (!state.stage || c.stage === state.stage) && (!state.subject || c.subject === state.subject);
    });
    if (!list.length) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1">مفيش كورسات في الاختيار ده لسه.</div>';
      return;
    }
    grid.innerHTML = list.map(function (c) { return UI.courseCard(c, state.teachers[c.teacherId]); }).join('');
    UI.loadCovers(grid);
  }

  function renderSubjects() {
    var subs = {};
    state.courses.forEach(function (c) { if (c.subject) subs[c.subject] = (subs[c.subject] || 0) + 1; });
    var keys = Object.keys(subs);
    if (keys.length < 2) { subjEl.classList.add('hide'); return; }
    subjEl.classList.remove('hide');
    subjEl.innerHTML = '<button class="stage-btn" data-subject="" aria-selected="true">كل المواد</button>' +
      keys.map(function (k) { return '<button class="stage-btn" data-subject="' + UI.esc(k) + '" aria-selected="false">' + UI.esc(k) + ' <span class="muted">(' + subs[k] + ')</span></button>'; }).join('');
    subjEl.querySelectorAll('.stage-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        subjEl.querySelectorAll('.stage-btn').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
        b.setAttribute('aria-selected', 'true');
        state.subject = b.dataset.subject;
        render();
      });
    });
  }

  function renderTeachers() {
    var list = Object.keys(state.teachers).map(function (k) { return state.teachers[k]; })
      .filter(function (t) { return state.courses.some(function (c) { return c.teacherId === t.id; }); });
    if (!list.length) { tSec.classList.add('hide'); return; }
    tSec.classList.remove('hide');
    tGrid.innerHTML = list.map(function (t) {
      var n = state.courses.filter(function (c) { return c.teacherId === t.id; }).length;
      return '<a class="tcard" href="teacher.html?id=' + encodeURIComponent(t.id) + '">' +
        '<span class="tavatar">' + (t.photo ? '<img src="' + UI.esc(t.photo) + '" alt="">' : UI.esc(UI.initial(t.name))) + '</span>' +
        '<span style="flex:1;min-width:0"><b>' + UI.esc(t.name) + '</b><span>' + UI.esc(t.subject || '') + ' · ' + n + ' كورس</span></span>' +
        '<span class="small muted">‹</span></a>';
    }).join('');
  }

  function load() {
    skeletons();
    var cached = AW.cacheGet('catalog');
    if (cached) { state.courses = cached.courses; state.teachers = cached.teachers; renderSubjects(); render(); renderTeachers(); return; }
    Promise.all([
      AW.runQuery('courses', [['status', 'published']]),
      AW.listCol('teachers')
    ]).then(function (res) {
      var teachers = {};
      res[1].forEach(function (t) { teachers[t.id] = t; });
      state.courses = res[0].sort(function (a, b) { return String(b.createdAt || '').localeCompare(String(a.createdAt || '')); });
      state.teachers = teachers;
      AW.cacheSet('catalog', { courses: state.courses, teachers: teachers });
      renderSubjects(); render(); renderTeachers();
    }).catch(function (e) {
      grid.innerHTML = '<div class="empty" style="grid-column:1/-1">تعذر تحميل الكورسات. جرّب تحديث الصفحة.<br><span class="small">' + UI.esc(e.message) + '</span></div>';
    });
  }

  document.querySelectorAll('.stage-btn[data-stage]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.stage-btn[data-stage]').forEach(function (x) { x.setAttribute('aria-selected', 'false'); });
      b.setAttribute('aria-selected', 'true');
      state.stage = b.dataset.stage;
      render();
    });
  });

  load();
})();
