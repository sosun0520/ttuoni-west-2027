/* 이야기 합치기: 기본(c1–c4) + 더 듣기(m1–m4: K.more, 서빈이용) */
(function () {
  var K = window.K, more = K.more || {};
  Object.keys(K.days).forEach(function (id) {
    var m = more[id] || {};
    K.days[id].sb = K.days[id].sb.concat(m.sb || []);
  });
})();
