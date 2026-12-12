/* طبقة قراءة البيانات العامة عبر REST — بدون تحميل SDK في صفحات الطلاب */
(function () {
  var cfg = window.AWAEL || {};
  var base = cfg.projectId
    ? 'https://firestore.googleapis.com/v1/projects/' + cfg.projectId + '/databases/(default)/documents'
    : '';
  var TTL = 5 * 60 * 1000;

  function val(v) {
    if (!v) return null;
    if ('stringValue' in v) return v.stringValue;
    if ('integerValue' in v) return Number(v.integerValue);
    if ('doubleValue' in v) return Number(v.doubleValue);
    if ('booleanValue' in v) return v.booleanValue;
    if ('nullValue' in v) return null;
    if ('timestampValue' in v) return v.timestampValue;
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(val);
    if ('mapValue' in v) return obj(v.mapValue.fields || {});
    return null;
  }
  function obj(fields) {
    var o = {};
    for (var k in fields) o[k] = val(fields[k]);
    return o;
  }
  function docObj(doc) {
    var o = obj(doc.fields || {});
    o.id = String(doc.name || '').split('/').pop();
    return o;
  }

  function cacheGet(k) {
    try {
      var raw = sessionStorage.getItem('awael:' + k);
      if (!raw) return null;
      var p = JSON.parse(raw);
      if (Date.now() - p.t > TTL) return null;
      return p.v;
    } catch (e) { return null; }
  }
  function cacheSet(k, v) {
    try { sessionStorage.setItem('awael:' + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {}
  }

  function listCol(name) {
    var url = base + '/' + name + '?pageSize=300&key=' + encodeURIComponent(cfg.apiKey);
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('read ' + name + ' failed: ' + r.status);
      return r.json();
    }).then(function (j) { return (j.documents || []).map(docObj); });
  }

  function runQuery(collection, filters) {
    var where = null;
    if (filters && filters.length === 1) {
      where = { fieldFilter: { field: { fieldPath: filters[0][0] }, op: 'EQUAL', value: { stringValue: filters[0][1] } } };
    }
    var body = {
      structuredQuery: {
        from: [{ collectionId: collection }],
        limit: 300
      }
    };
    if (where) body.structuredQuery.where = where;
    var url = base + ':runQuery?key=' + encodeURIComponent(cfg.apiKey);
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      cache: 'no-store'
    }).then(function (r) {
      if (!r.ok) throw new Error('query ' + collection + ' failed: ' + r.status);
      return r.json();
    }).then(function (rows) {
      return rows.filter(function (x) { return x.document; }).map(function (x) { return docObj(x.document); });
    });
  }

  function getDoc(col, id) {
    var url = base + '/' + col + '/' + encodeURIComponent(id) + '?key=' + encodeURIComponent(cfg.apiKey);
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('read ' + col + '/' + id + ' failed: ' + r.status);
      return r.json();
    }).then(function (j) { return j ? docObj(j) : null; });
  }

  /* استهلاك كود: قراءة الكود ثم تحويله إلى مستخدم مرة واحدة */
  function redeemCode(code) {
    var id = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!id) return Promise.reject(new Error('اكتب الكود'));
    return getDoc('codes', id).then(function (c) {
      if (!c) throw new Error('الكود غير موجود');
      if (c.used === true) throw new Error('هذا الكود مستخدم بالفعل');
      var url = base + '/codes/' + encodeURIComponent(id) +
        '?updateMask.fieldPaths=used&updateMask.fieldPaths=usedAt&key=' + encodeURIComponent(cfg.apiKey);
      var body = { fields: { used: { booleanValue: true }, usedAt: { stringValue: new Date().toISOString() } } };
      return fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (r) {
        if (!r.ok) throw new Error('تعذر تفعيل الكود (' + r.status + ')');
        return c;
      });
    });
  }

  function unlockedCodes() {
    try { return JSON.parse(localStorage.getItem('awael:unlocked') || '[]'); } catch (e) { return []; }
  }
  function unlock(courseId, code) {
    var arr = unlockedCodes();
    if (arr.indexOf(courseId) < 0) arr.push(courseId);
    try { localStorage.setItem('awael:unlocked', JSON.stringify(arr)); } catch (e) {}
    try { localStorage.setItem('awael:code:' + courseId, code); } catch (e) {}
  }
  function isUnlocked(courseId) { return unlockedCodes().indexOf(courseId) >= 0; }

  window.AW = {
    cfg: cfg, base: base, listCol: listCol, runQuery: runQuery, getDoc: getDoc,
    redeemCode: redeemCode, unlock: unlock, isUnlocked: isUnlocked, unlockedCodes: unlockedCodes,
    cacheGet: cacheGet, cacheSet: cacheSet
  };
})();
