/* 이야기 합치기: 기본(c1–c4) + 더 듣기(m1–m4: K.more, 서빈이용) */
(function () {
  var K = window.K, more = K.more || {};
  Object.keys(K.days).forEach(function (id) {
    var m = more[id] || {};
    K.days[id].sb = K.days[id].sb.concat(m.sb || []);
    var ord = (K.order || {})[id];
    if (ord) {
      var list = K.days[id].sb, byT = {};
      list.forEach(function (e) { byT[e.t] = e; });
      var sorted = ord.map(function (t) { return byT[t]; }).filter(Boolean);
      list.forEach(function (e) { if (sorted.indexOf(e) < 0) sorted.push(e); });
      K.days[id].sb = sorted;
    }
  });
})();
