/* أيقونات المنصة — مجموعة واحدة: خط 1.8، نهايات مستديرة، مقاس 24 */
(function () {
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 19.5V5a2 2 0 0 1 2-2h14v18H6.5A2.5 2.5 0 0 1 4 19.5z"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    cap: '<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>',
    flask: '<path d="M9.5 3h5"/><path d="M10 3v5.2L5.3 18a2 2 0 0 0 1.8 3h9.8a2 2 0 0 0 1.8-3L14 8.2V3"/><path d="M7.6 14h8.8"/>',
    route: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h6.5"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 21v-1.5A4.5 4.5 0 0 1 9 15h6a4.5 4.5 0 0 1 4.5 4.5V21"/>',
    users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 21v-1.4A4.1 4.1 0 0 1 6.6 15.5h4.8a4.1 4.1 0 0 1 4.1 4.1V21"/><path d="M16.5 5.2a3.4 3.4 0 0 1 0 6.6"/><path d="M18 15.6a4.1 4.1 0 0 1 3.5 4V21"/>',
    login: '<path d="M15 3h3.5A2.5 2.5 0 0 1 21 5.5v13A2.5 2.5 0 0 1 18.5 21H15"/><path d="M10 16.5 14.5 12 10 7.5"/><path d="M14.5 12H3"/>',
    logout: '<path d="M9 3H5.5A2.5 2.5 0 0 0 3 5.5v13A2.5 2.5 0 0 0 5.5 21H9"/><path d="M14 16.5 18.5 12 14 7.5"/><path d="M18.5 12H7"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12 20 3"/><path d="M16.5 3.5 20.5 7.5"/><path d="M14 6l4 4"/>',
    tag: '<path d="M20.6 13.4 12 22 2.4 12.4 11 3.8 21 3z"/><circle cx="16.6" cy="7.4" r="1.3"/>',
    play: '<path d="M8 5.2v13.6L19 12z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/>',
    check: '<path d="M20 6.5 9.2 17.3 4 12.1"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.4h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.8h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.8 12 13l8.5-6.2"/>',
    lock: '<rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M7.8 10.5V8a4.2 4.2 0 0 1 8.4 0v2.5"/>',
    phone: '<path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 3.3 2h2.6a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7 9.8a15.8 15.8 0 0 0 5.2 5.2l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    image: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.6" cy="9.6" r="1.6"/><path d="M20.5 15.5 15 10 5.5 19.5"/>',
    upload: '<path d="M12 16.5V4"/><path d="M7.2 8.8 12 4l4.8 4.8"/><path d="M4 20h16"/>',
    pencil: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14.5 5.5 18.5 9.5"/>',
    trash: '<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6.5 7 7.6 20h8.8L17.5 7"/><path d="M10.5 11v5.5"/><path d="M13.5 11v5.5"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    sparkle: '<path d="M12 3.5l1.9 5.4 5.4 1.9-5.4 1.9L12 18l-1.9-5.3L4.7 10.8l5.4-1.9z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M6.5 15H5.5A2.5 2.5 0 0 1 3 12.5V5.5A2.5 2.5 0 0 1 5.5 3h7A2.5 2.5 0 0 1 15 5.5v1"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    chevron: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    arrow: '<path d="M19 12H5"/><path d="M11.5 18.5 5 12l6.5-6.5"/>',
    list: '<path d="M8.5 6h12"/><path d="M8.5 12h12"/><path d="M8.5 18h12"/><path d="M3.6 6h.01"/><path d="M3.6 12h.01"/><path d="M3.6 18h.01"/>',
    text: '<path d="M4 6h16"/><path d="M4 12h12"/><path d="M4 18h8"/>',
    link: '<path d="M10.5 13.5a4.5 4.5 0 0 0 6.4 0l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4l-1.1 1.1"/><path d="M13.5 10.5a4.5 4.5 0 0 0-6.4 0l-2.1 2.1a4.5 4.5 0 0 0 6.4 6.4l1.1-1.1"/>',
    inbox: '<path d="M21 12.5h-5l-1.6 2.6H9.6L8 12.5H3"/><path d="M5.6 4.9 2.6 11.6V18a2 2 0 0 0 2 2h14.8a2 2 0 0 0 2-2v-6.4l-3-6.7A2 2 0 0 0 16.6 3.8H7.4a2 2 0 0 0-1.8 1.1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    shield: '<path d="M12 3 20 6v6.2c0 4.8-3.3 7.9-8 8.8-4.7-.9-8-4-8-8.8V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    video: '<rect x="2.5" y="5.5" width="14" height="13" rx="2.5"/><path d="M16.5 10.5 21.5 7.5v9l-5-3z"/>',
    hash: '<path d="M9.5 3.5 7.5 20.5"/><path d="M16.5 3.5l-2 17"/><path d="M4 8.5h16"/><path d="M3 15.5h16"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/>',
    arch: '<path d="M6 20V11a6 6 0 0 1 12 0v9" stroke-width="2.2"/><circle cx="12" cy="13" r="1.7" fill="currentColor" stroke="none"/>'
  };

  function svg(name, cls) {
    var d = P[name];
    if (!d) return '';
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>';
  }
  window.ico = svg;

  function byText(t) {
    var s = String(t || '').trim();
    var M = [
      [/^(دخول|تسجيل الدخول)/, 'login'], [/خروج/, 'logout'],
      [/حفظ|تأكيد|موافق/, 'check'], [/تعديل/, 'pencil'], [/حذف|شيل|مسح/, 'trash'],
      [/جديد|إضافة|اضافة|أضف|اضف/, 'plus'], [/توليد/, 'sparkle'], [/نسخ/, 'copy'],
      [/تفعيل|كود/, 'key'], [/صورة/, 'image'], [/إنشاء حساب|انشاء حساب/, 'user'],
      [/إزاي أبدأ|ازاي ابدأ/, 'route'], [/التفاصيل/, 'arrow'],
      [/اسم المدرس|الاسم/, 'user'], [/البريد/, 'mail'], [/الموبايل|الهاتف|واتساب/, 'phone'],
      [/كلمة السر/, 'lock'], [/المرحلة/, 'cap'], [/الصف/, 'layers'], [/المادة/, 'flask'],
      [/نبذة|الوصف|عنوان/, 'text'], [/رابط/, 'link'], [/الدروس|المحتوى/, 'list'],
      [/حالة|نشر/, 'eye'], [/السعر/, 'tag'], [/عدد/, 'hash'],
      [/المدرس/, 'users'], [/الكورس/, 'book'], [/الأكواد|الاكواد/, 'key'],
      [/البانرات|البانر/, 'image'], [/الرئيسية/, 'home']
    ];
    for (var i = 0; i < M.length; i++) if (M[i][0].test(s)) return M[i][1];
    return '';
  }

  function navIcon(a) {
    var h = (a.getAttribute('href') || '') + ' ' + (a.getAttribute('data-tab') || '');
    if (/dashboard/.test(h)) return 'shield';
    if (/student/.test(h)) return 'grid';
    if (/login/.test(h)) return 'login';
    if (/#courses/.test(h)) return 'book';
    if (/#how/.test(h)) return 'route';
    if (/index/.test(h)) return 'home';
    if (/teacher/.test(h)) return 'users';
    return '';
  }

  var RULES = [
    ['.brand-mark', function () { return 'arch'; }, 'replace'],
    ['.head-nav a, .head-nav button', navIcon],
    ['.banner-cta .btn', function (el) { return /courses/.test(el.getAttribute('href') || '') ? 'book' : 'route'; }],
    ['.banner-line', function () { return 'sparkle'; }],
    ['#stagebar .stage-btn', function () { return 'cap'; }],
    ['#grades .stage-btn', function () { return 'layers'; }],
    ['#subjects .stage-btn', function () { return 'flask'; }],
    ['.searchbar', function () { return 'search'; }],
    ['#courses .sec-head h2', function () { return 'layers'; }],
    ['#how .sec-head h2', function () { return 'route'; }],
    ['#teachers-sec .sec-head h2', function () { return 'users'; }],
    ['.panel h2', function () { return 'list'; }],
    ['.sec-head h2', function (el) { return byText(el.textContent) || 'book'; }],
    ['.steps li b', function (el) { var i = Array.prototype.indexOf.call(el.closest('.steps').children, el.closest('li')); return ['cap', 'book', 'key'][i] || 'check'; }],
    ['.crumb a', function () { return 'home'; }],
    ['.card .stage-tag', function () { return 'cap'; }],
    ['.card .tname', function () { return 'user'; }],
    ['.card .price small', function () { return 'play'; }],
    ['.card .price', function () { return 'tag'; }],
    ['.card .btn', function () { return 'arrow'; }],
    ['.tcard .small.muted', function (el) { el.textContent = ''; return 'chevron'; }],
    ['.empty', function () { return 'inbox'; }],
    ['.note.ok', function () { return 'check'; }],
    ['.note.err', function () { return 'alert'; }],
(function () {
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 19.5V5a2 2 0 0 1 2-2h14v18H6.5A2.5 2.5 0 0 1 4 19.5z"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>',
    cap: '<path d="M22 9 12 4 2 9l10 5 10-5z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>',
    flask: '<path d="M9.5 3h5"/><path d="M10 3v5.2L5.3 18a2 2 0 0 0 1.8 3h9.8a2 2 0 0 0 1.8-3L14 8.2V3"/><path d="M7.6 14h8.8"/>',
    route: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.5 6H14a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h6.5"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 21v-1.5A4.5 4.5 0 0 1 9 15h6a4.5 4.5 0 0 1 4.5 4.5V21"/>',
    users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.5 21v-1.4A4.1 4.1 0 0 1 6.6 15.5h4.8a4.1 4.1 0 0 1 4.1 4.1V21"/><path d="M16.5 5.2a3.4 3.4 0 0 1 0 6.6"/><path d="M18 15.6a4.1 4.1 0 0 1 3.5 4V21"/>',
    login: '<path d="M15 3h3.5A2.5 2.5 0 0 1 21 5.5v13A2.5 2.5 0 0 1 18.5 21H15"/><path d="M10 16.5 14.5 12 10 7.5"/><path d="M14.5 12H3"/>',
    logout: '<path d="M9 3H5.5A2.5 2.5 0 0 0 3 5.5v13A2.5 2.5 0 0 0 5.5 21H9"/><path d="M14 16.5 18.5 12 14 7.5"/><path d="M18.5 12H7"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12 20 3"/><path d="M16.5 3.5 20.5 7.5"/><path d="M14 6l4 4"/>',
    tag: '<path d="M20.6 13.4 12 22 2.4 12.4 11 3.8 21 3z"/><circle cx="16.6" cy="7.4" r="1.3"/>',
    play: '<path d="M8 5.2v13.6L19 12z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/>',
    check: '<path d="M20 6.5 9.2 17.3 4 12.1"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><path d="M12 16.4h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.8h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 6.8 12 13l8.5-6.2"/>',
    lock: '<rect x="4" y="10.5" width="16" height="10.5" rx="2.5"/><path d="M7.8 10.5V8a4.2 4.2 0 0 1 8.4 0v2.5"/>',
    phone: '<path d="M21 16.9v2.6a2 2 0 0 1-2.2 2 19.6 19.6 0 0 1-8.5-3 19.3 19.3 0 0 1-6-6 19.6 19.6 0 0 1-3-8.6A2 2 0 0 1 3.3 2h2.6a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7 9.8a15.8 15.8 0 0 0 5.2 5.2l1.2-1.1a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    image: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="8.6" cy="9.6" r="1.6"/><path d="M20.5 15.5 15 10 5.5 19.5"/>',
    upload: '<path d="M12 16.5V4"/><path d="M7.2 8.8 12 4l4.8 4.8"/><path d="M4 20h16"/>',
    pencil: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="M14.5 5.5 18.5 9.5"/>',
    trash: '<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6.5 7 7.6 20h8.8L17.5 7"/><path d="M10.5 11v5.5"/><path d="M13.5 11v5.5"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    sparkle: '<path d="M12 3.5l1.9 5.4 5.4 1.9-5.4 1.9L12 18l-1.9-5.3L4.7 10.8l5.4-1.9z"/><path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M6.5 15H5.5A2.5 2.5 0 0 1 3 12.5V5.5A2.5 2.5 0 0 1 5.5 3h7A2.5 2.5 0 0 1 15 5.5v1"/>',
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    chevron: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    arrow: '<path d="M19 12H5"/><path d="M11.5 18.5 5 12l6.5-6.5"/>',
    list: '<path d="M8.5 6h12"/><path d="M8.5 12h12"/><path d="M8.5 18h12"/><path d="M3.6 6h.01"/><path d="M3.6 12h.01"/><path d="M3.6 18h.01"/>',
    text: '<path d="M4 6h16"/><path d="M4 12h12"/><path d="M4 18h8"/>',
    link: '<path d="M10.5 13.5a4.5 4.5 0 0 0 6.4 0l2.1-2.1a4.5 4.5 0 0 0-6.4-6.4l-1.1 1.1"/><path d="M13.5 10.5a4.5 4.5 0 0 0-6.4 0l-2.1 2.1a4.5 4.5 0 0 0 6.4 6.4l1.1-1.1"/>',
    inbox: '<path d="M21 12.5h-5l-1.6 2.6H9.6L8 12.5H3"/><path d="M5.6 4.9 2.6 11.6V18a2 2 0 0 0 2 2h14.8a2 2 0 0 0 2-2v-6.4l-3-6.7A2 2 0 0 0 16.6 3.8H7.4a2 2 0 0 0-1.8 1.1z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    shield: '<path d="M12 3 20 6v6.2c0 4.8-3.3 7.9-8 8.8-4.7-.9-8-4-8-8.8V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    video: '<rect x="2.5" y="5.5" width="14" height="13" rx="2.5"/><path d="M16.5 10.5 21.5 7.5v9l-5-3z"/>',
    hash: '<path d="M9.5 3.5 7.5 20.5"/><path d="M16.5 3.5l-2 17"/><path d="M4 8.5h16"/><path d="M3 15.5h16"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/>',
    arch: '<path d="M6 20V11a6 6 0 0 1 12 0v9" stroke-width="2.2"/><circle cx="12" cy="13" r="1.7" fill="currentColor" stroke="none"/>'
  };

  function svg(name, cls) {
    var d = P[name];
    if (!d) return '';
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + d + '</svg>';
  }
  window.ico = svg;

  function byText(t) {
    var s = String(t || '').trim();
    var M = [
      [/^(دخول|تسجيل الدخول)/, 'login'], [/خروج/, 'logout'],
      [/حفظ|تأكيد|موافق/, 'check'], [/تعديل/, 'pencil'], [/حذف|شيل|مسح/, 'trash'],
      [/جديد|إضافة|اضافة|أضف|اضف/, 'plus'], [/توليد/, 'sparkle'], [/نسخ/, 'copy'],
      [/تفعيل|كود/, 'key'], [/صورة/, 'image'], [/إنشاء حساب|انشاء حساب/, 'user'],
      [/إزاي أبدأ|ازاي ابدأ/, 'route'], [/التفاصيل/, 'arrow'],
      [/اسم المدرس|الاسم/, 'user'], [/البريد/, 'mail'], [/الموبايل|الهاتف|واتساب/, 'phone'],
      [/كلمة السر/, 'lock'], [/المرحلة/, 'cap'], [/الصف/, 'layers'], [/المادة/, 'flask'],
      [/نبذة|الوصف|عنوان/, 'text'], [/رابط/, 'link'], [/الدروس|المحتوى/, 'list'],
      [/حالة|نشر/, 'eye'], [/السعر/, 'tag'], [/عدد/, 'hash'],
      [/المدرس/, 'users'], [/الكورس/, 'book'], [/الأكواد|الاكواد/, 'key'],
      [/البانرات|البانر/, 'image'], [/الرئيسية/, 'home']
    ];
    for (var i = 0; i < M.length; i++) if (M[i][0].test(s)) return M[i][1];
    return '';
  }

  function navIcon(a) {
    var h = (a.getAttribute('href') || '') + ' ' + (a.getAttribute('data-tab') || '');
    if (/dashboard/.test(h)) return 'shield';
    if (/student/.test(h)) return 'grid';
    if (/login/.test(h)) return 'login';
    if (/#courses/.test(h)) return 'book';
    if (/#how/.test(h)) return 'route';
    if (/index/.test(h)) return 'home';
    if (/teacher/.test(h)) return 'users';
    return '';
  }

  var RULES = [
    ['.brand-mark', function () { return 'arch'; }, 'replace'],
    ['.head-nav a, .head-nav button', navIcon],
    ['.banner-cta .btn', function (el) { return /courses/.test(el.getAttribute('href') || '') ? 'book' : 'route'; }],
    ['.banner-line', function () { return 'sparkle'; }],
    ['#stagebar .stage-btn', function () { return 'cap'; }],
    ['#grades .stage-btn', function () { return 'layers'; }],
    ['#subjects .stage-btn', function () { return 'flask'; }],
    ['.searchbar', function () { return 'search'; }],
    ['#courses .sec-head h2', function () { return 'layers'; }],
    ['#how .sec-head h2', function () { return 'route'; }],
    ['#teachers-sec .sec-head h2', function () { return 'users'; }],
    ['.panel h2', function () { return 'list'; }],
    ['.sec-head h2', function (el) { return byText(el.textContent) || 'book'; }],
    ['.steps li b', function (el) { var i = Array.prototype.indexOf.call(el.closest('.steps').children, el.closest('li')); return ['cap', 'book', 'key'][i] || 'check'; }],
    ['.crumb a', function () { return 'home'; }],
    ['.card .stage-tag', function () { return 'cap'; }],
    ['.card .tname', function () { return 'user'; }],
    ['.card .price small', function () { return 'play'; }],
    ['.card .price', function () { return 'tag'; }],
    ['.card .btn', function () { return 'arrow'; }],
    ['.tcard .small.muted', function (el) { el.textContent = ''; return 'chevron'; }],
    ['.empty', function () { return 'inbox'; }],
    ['.note.ok', function () { return 'check'; }],
    ['.note.err', function () { return 'alert'; }],
    ['.note', function () { return 'info'; }],
    ['.vmsg', function () { return 'info'; }],
    ['.lrow.locked', function () { return 'lock'; }],
    ['.lrow', function () { return 'play'; }],
    ['.dash-tab', function (el) { return byText(el.textContent) || 'grid'; }],
    ['.field label', function (el) { return byText(el.textContent) || 'text'; }],
    ['.btn', function (el) { return byText(el.textContent); }],
    ['.tag', function () { return 'tag'; }],
    ['.code', function () { return 'key'; }],
    ['.filebtn', function () { return 'image'; }],
    ['.prev, .coverpick', function () { return 'image'; }],
    ['.foot .wrap', function () { return 'arch'; }]
  ];

  function put(el, name, mode) {
    var html = svg(name);
    if (!html) return;
    if (mode === 'replace') el.innerHTML = html;
    else if (mode === 'append') el.insertAdjacentHTML('beforeend', html);
    else el.insertAdjacentHTML('afterbegin', html);
  }

  function decorate(root) {
    root = root || document.body;
    if (!root || !root.querySelectorAll) return;
    for (var r = 0; r < RULES.length; r++) {
      var rule = RULES[r], els = root.querySelectorAll(rule[0]);
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.getAttribute('data-ic')) continue;
        var name = rule[1](el);
        if (!name) continue;
        el.setAttribute('data-ic', '1');
        put(el, name, rule[2]);
      }
    }
  }
  window.decorateIcons = decorate;

  function boot() { decorate(document.body); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  var pending = false;
  if (window.MutationObserver) {
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; decorate(document.body); }, 70);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
