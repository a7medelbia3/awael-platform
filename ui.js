/* عناصر واجهة مشتركة */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function money(n) {
    var cur = (window.AW && AW.cfg.currency) || 'ج.م';
    if (n === 0 || n === '0') return 'مجاني';
    var num = Number(n || 0);
    return (num % 1 === 0 ? num : num.toFixed(2)) + ' ' + cur;
  }
  function initial(name) { return (String(name || 'أ').trim()[0] || 'أ'); }
  var TONES = ['teal', 'indigo', 'red', 'gold', 'plum'];
  function toneFor(text) {
    var s = String(text || '').trim();
    if (!s) return 'green';
    if (/ابتدائي/.test(s)) return 'teal';
    if (/إعدادي|اعدادي/.test(s)) return 'gold';
    if (/ثانوي/.test(s)) return 'indigo';
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
    return TONES[h % TONES.length];
  }

  function qs(k) { return new URLSearchParams(location.search).get(k); }

  var DEFAULT_COVER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">' +
    '<rect width="640" height="360" fill="#12463a"/>' +
    '<g fill="none" stroke="#f7f6f1" stroke-width="1.2" opacity="0.22">' +
    '<circle cx="520" cy="70" r="70"/><circle cx="520" cy="70" r="110"/><circle cx="520" cy="70" r="150"/></g>' +
    '<path d="M74 268V196a46 46 0 0 1 92 0v72" fill="none" stroke="#f7f6f1" stroke-width="12" stroke-linecap="round"/>' +
    '<circle cx="120" cy="220" r="11" fill="#c8a463"/>' +
    '<rect x="74" y="284" width="92" height="8" rx="4" fill="#f7f6f1" opacity="0.85"/>' +
    '</svg>');

  function coverInner(c, teacher) {
    if (c.cover) return '<img src="' + esc(c.cover) + '" alt="" loading="lazy" onerror="this.remove()">';
    return '<img src="' + DEFAULT_COVER + '" alt="" aria-hidden="true">';
  }

  function courseCard(c, teacher) {
    var t = teacher || {};
    var cover = coverInner(c, t);
    var tname = t.name ? '<a class="tname" href="teacher.html?id=' + encodeURIComponent(t.id) + '">' + esc(t.name) + '</a>' : '';
    return '' +
      '<article class="card tone-' + toneFor(c.stage) + '">' +
        '<a class="cover" href="course.html?id=' + encodeURIComponent(c.id) + '"' + (c.cover ? '' : ' data-cover="' + esc(c.id) + '"') + '>' + cover +
          (c.stage ? '<span class="stage-tag">' + esc(c.stage) + (c.grade ? ' · ' + esc(c.grade) : '') + '</span>' : '') +
        '</a>' +
        '<div class="card-body">' +
          '<h3 class="card-title"><a href="course.html?id=' + encodeURIComponent(c.id) + '">' + esc(c.title) + '</a></h3>' +
          (tname ? '<div class="small muted">' + tname + '</div>' : '') +
          '<p class="card-desc">' + esc(c.desc || '') + '</p>' +
          '<div class="price-row">' +
            '<div class="price">' + money(c.price) + ((c.lessonCount || (Array.isArray(c.lessons) ? c.lessons.length : 0)) ? ' <small>· ' + (c.lessonCount || c.lessons.length) + ' درس</small>' : '') + '</div>' +
            '<a class="btn btn-primary btn-sm" href="course.html?id=' + encodeURIComponent(c.id) + '">التفاصيل</a>' +
          '</div>' +
          (t.name ? '<a class="tbio" href="teacher.html?id=' + encodeURIComponent(t.id) + '">' +
            '<span class="tavatar">' + (t.photo ? '<img src="' + esc(t.photo) + '" alt="">' : esc(initial(t.name))) + '</span>' +
            '<span>' + esc(t.bio || t.subject || 'مستر') + '</span></a>' : '') +
        '</div>' +
      '</article>';
  }

  function toast(msg, ms) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, ms || 2600);
  }

  /* يجيب أغلفة الكورسات المخزنة في قاعدة البيانات ويحطها مكان العنصر الاحتياطي */
  function loadCovers(scope) {
    var els = (scope || document).querySelectorAll('[data-cover]');
    Array.prototype.forEach.call(els, function (el) {
      var id = el.getAttribute('data-cover');
      if (!id || el.getAttribute('data-loaded')) return;
      el.setAttribute('data-loaded', '1');
      AW.getCover(id).then(function (data) {
        if (!data) return;
        var img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';
        img.src = data;
        el.innerHTML = '';
        el.appendChild(img);
      }).catch(function () {});
    });
  }


  function teacherCard(t, opts) {
    opts = opts || {};
    var stages = opts.stages || [];
    var roleBits = [t.subject, stages.join(' / ')].filter(Boolean);
    var role = roleBits.join(' · ');
    if (opts.count) role += (role ? ' · ' : '') + (opts.count === 1 ? 'كورس واحد' : opts.count + ' كورسات');
    var href = 'teacher.html?id=' + encodeURIComponent(t.id);
    var photo = t.photo ? '<img src="' + esc(t.photo) + '" alt="" loading="lazy">' : '<span class="silh" role="img" aria-label="صورة المدرس"></span>';
    return '<article class="tcard reveal">' +
      '<a class="tphoto" href="' + href + '" aria-label="صفحة ' + esc(t.name) + '">' + photo + '</a>' +
      '<div class="tbody">' +
        '<h3><a href="' + href + '">' + esc(t.name) + '</a></h3>' +
        (role ? '<p class="trole">' + esc(role) + '</p>' : '') +
        (t.bio ? '<p class="tbio2">' + esc(t.bio) + '</p>' : '') +
        '<a class="go" href="' + href + '">صفحة المدرس ←</a>' +
      '</div></article>';
  }

  window.UI = { esc: esc, toneFor: toneFor, money: money, initial: initial, qs: qs, courseCard: courseCard, teacherCard: teacherCard, toast: toast, loadCovers: loadCovers, coverInner: coverInner };
})();
