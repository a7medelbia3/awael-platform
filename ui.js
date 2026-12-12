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
  function qs(k) { return new URLSearchParams(location.search).get(k); }

  function coverInner(c, teacher) {
    var t = teacher || {};
    if (c.cover) return '<img src="' + esc(c.cover) + '" alt="" loading="lazy" onerror="this.remove()">';
    return '<div class="cover-fallback" style="position:absolute;inset:0;display:grid;place-items:center">' + esc(initial(t.name || c.title)) + '</div>';
  }

  function courseCard(c, teacher) {
    var t = teacher || {};
    var cover = coverInner(c, t);
    var tname = t.name ? '<span class="tname">' + esc(t.name) + '</span>' : '';
    return '' +
      '<article class="card">' +
        '<a class="cover" href="course.html?id=' + encodeURIComponent(c.id) + '"' + (c.cover ? '' : ' data-cover="' + esc(c.id) + '"') + '>' + cover +
          (c.stage ? '<span class="stage-tag">' + esc(c.stage) + (c.grade ? ' · ' + esc(c.grade) : '') + '</span>' : '') +
        '</a>' +
        '<div class="card-body">' +
          '<h3 class="card-title"><a href="course.html?id=' + encodeURIComponent(c.id) + '">' + esc(c.title) + '</a></h3>' +
          (tname ? '<div class="small muted">' + tname + '</div>' : '') +
          '<p class="card-desc">' + esc(c.desc || '') + '</p>' +
          '<div class="price-row">' +
            '<div class="price">' + money(c.price) + (Array.isArray(c.lessons) && c.lessons.length ? ' <small>· ' + c.lessons.length + ' درس</small>' : '') + '</div>' +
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

  window.UI = { esc: esc, money: money, initial: initial, qs: qs, courseCard: courseCard, toast: toast, loadCovers: loadCovers, coverInner: coverInner };
})();
