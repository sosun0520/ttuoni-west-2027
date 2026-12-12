/* 뚜오니 여행 라디오 · 아이들용 오프라인 앱 */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const img = (n) => `images/${n}.webp`;
  const bg = (n) => n ? `style="background-image:url(${img(n)})"` : "";
  const DAYS = (window.KCAL || []).filter((c) => K.days[c.id]);
  const ICON = { d10: "✈️", d11: "🌳", d12: "🌲", d13: "🎰", d14: "🌊", d15: "🐟", d16: "🏜️", d17: "🪨", d18: "🦖", d19: "🔭", d20: "🦭", d21: "🦦", d22: "🦀", d23: "🐧", d24: "⛴️", d25: "🏠" };

  /* ---------- 저장 ---------- */
  const SKEY = "kids-radio-v1";
  const S = Object.assign({ kid: "sb", tab: "radio", day: null, done: {}, stamps: {}, plates: {}, bingo: { sb: [], on: [] }, fav: {}, pos: {}, mis: {} }, JSON.parse(localStorage.getItem(SKEY) || "{}"));
  const save = () => localStorage.setItem(SKEY, JSON.stringify(S));

  /* ---------- 날짜 ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  function todayId() {
    const t = todayStr();
    if (!DAYS.length) return "d10";
    if (t < DAYS[0].date) return DAYS[0].id;
    if (t > DAYS[DAYS.length - 1].date) return DAYS[DAYS.length - 1].id;
    return (DAYS.find((d) => d.date === t) || DAYS[0]).id;
  }
  const dayInfo = (id) => DAYS.find((d) => d.id === id) || { id, md: "", dow: "" };
  let curDay = S.day && K.days[S.day] ? S.day : todayId();

  /* ---------- 소리 ---------- */
  const au = $("#au");
  let actx;
  function tone(seq) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      let t = actx.currentTime;
      seq.forEach(([f, d]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = "triangle"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.start(t); o.stop(t + d + 0.02); t += d * 0.9;
      });
    } catch (e) {}
  }
  const ding = () => tone([[784, 0.14], [1047, 0.3]]);
  const buzz = () => tone([[220, 0.18], [196, 0.25]]);
  const fanfare = () => tone([[523, 0.12], [659, 0.12], [784, 0.12], [1047, 0.4]]);
  const audioFile = (key) => (K.audio && K.audio[key] ? `audio/${K.audio[key][0]}.mp3` : null);
  const audioDur = (key) => (K.audio && K.audio[key] ? K.audio[key][1] : 0);

  /* 효과용 짧은 음성(퀴즈·게임): 라디오 재생과 같은 audio를 쓰되, 라디오 상태를 멈춘다 */
  let sayDone = null;
  function say(key, then) {
    const f = audioFile(key);
    radio.stopSilently();
    sayDone = then || null;
    if (!f) { if (then) setTimeout(then, 300); return; }
    au.src = f; au.currentTime = 0; au.play().catch(() => { if (sayDone === then && then) { sayDone = null; then(); } });
  }
  function hush() { sayDone = null; au.pause(); }

  /* ---------- 라디오 재생기 ---------- */
  const radio = {
    list: [], idx: -1, active: false,
    load(dayId, kid) {
      const d = K.days[dayId]; if (!d) return [];
      if (dayId === "sleep") return [];
      return (kid === "on" ? d.on : d.sb).map((e, i) => ({ key: `${dayId}.${kid}.${i}`, t: e.t, sub: e.sub || "", img: e.img, day: dayId }));
    },
    setList(list) { this.list = list; },
    play(i) {
      const it = this.list[i]; if (!it) return;
      sayDone = null; this.idx = i; this.active = true;
      const f = audioFile(it.key);
      if (au.dataset.key !== it.key) { au.src = f || ""; au.dataset.key = it.key; const p = S.pos[it.key]; au.currentTime = 0; if (p) au.addEventListener("loadedmetadata", () => { au.currentTime = p; }, { once: true }); }
      au.play().catch(() => {});
      this.meta(); render.radioUpdate();
    },
    toggle() {
      if (!this.list.length) return;
      if (this.idx < 0) return this.play(0);
      if (au.paused || !this.active) this.play(this.idx); else au.pause();
    },
    next() { if (this.idx + 1 < this.list.length) this.play(this.idx + 1); },
    prev() { if (au.currentTime > 5 || this.idx <= 0) au.currentTime = 0; else this.play(this.idx - 1); },
    stopSilently() { if (this.active) { au.pause(); this.active = false; au.dataset.key = ""; } },
    playing() { return this.active && !au.paused; },
    meta() {
      const it = this.list[this.idx]; if (!it || !("mediaSession" in navigator)) return;
      navigator.mediaSession.metadata = new MediaMetadata({ title: it.t, artist: "뚜오니 여행 라디오", album: K.days[it.day] ? K.days[it.day].title : "잠자리 이야기", artwork: [{ src: img(it.img), sizes: "1024x1024", type: "image/webp" }] });
    },
  };
  if ("mediaSession" in navigator) {
    const ms = navigator.mediaSession;
    ms.setActionHandler("play", () => radio.toggle());
    ms.setActionHandler("pause", () => au.pause());
    ms.setActionHandler("nexttrack", () => radio.next());
    ms.setActionHandler("previoustrack", () => radio.prev());
    try { ms.setActionHandler("seekbackward", () => { au.currentTime = Math.max(0, au.currentTime - 15); }); ms.setActionHandler("seekforward", () => { au.currentTime += 15; }); } catch (e) {}
  }
  let lastPosSave = 0;
  au.addEventListener("timeupdate", () => {
    if (radio.active) {
      render.progress();
      if (Date.now() - lastPosSave > 4000) { S.pos[au.dataset.key] = au.currentTime; save(); lastPosSave = Date.now(); }
    }
  });
  ["play", "pause"].forEach((ev) => au.addEventListener(ev, () => render.radioUpdate()));
  au.addEventListener("ended", () => {
    if (sayDone) { const f = sayDone; sayDone = null; f(); return; }
    if (!radio.active) return;
    const it = radio.list[radio.idx];
    if (it) { S.done[it.key] = 1; delete S.pos[it.key]; save(); }
    radio.active = true;
    if (radio.idx + 1 < radio.list.length) setTimeout(() => radio.play(radio.idx + 1), 1500);
    else { radio.active = false; render.radioUpdate(); }
  });

  /* ---------- 공통 화면 조각 ---------- */
  function dayStrip(sel, onPick, withSleep) {
    const t = todayId();
    const el = h(`<div class="days"></div>`);
    if (withSleep) el.appendChild(h(`<button data-d="sleep" class="${sel === "sleep" ? "on" : ""}"><b>🌙 잠자리</b><small>이야기 3편</small></button>`));
    DAYS.forEach((d) => {
      const st = S.stamps[S.kid + ":" + d.id] ? `<span class="st">🏅</span>` : "";
      el.appendChild(h(`<button data-d="${d.id}" class="${d.id === sel ? "on" : ""} ${d.date === todayStr() ? "today" : ""}">${st}<b>${d.md} ${d.dow}</b><small>${esc(K.days[d.id].title)}</small></button>`));
    });
    el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) onPick(b.dataset.d); });
    requestAnimationFrame(() => { const on = el.querySelector(".on"); if (on) el.scrollLeft = on.offsetLeft - el.clientWidth / 2 + on.clientWidth / 2; });
    return el;
  }
  const fmt = (s) => { s = Math.max(0, Math.round(s || 0)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };

  /* ---------- 화면들 ---------- */
  const view = $("#view");
  const render = {
    all() {
      document.querySelectorAll("#kid button").forEach((b) => b.classList.toggle("on", b.dataset.kid === S.kid));
      document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === S.tab));
      view.innerHTML = "";
      (({ radio: this.radio, mission: this.mission, games: this.games, after: this.after, stamps: this.stamps })[S.tab] || this.radio).call(this);
    },

    /* 라디오 */
    radio() {
      const pane = h(`<section class="pane"></section>`);
      pane.appendChild(dayStrip(curDay, (d) => { curDay = d; S.day = d === todayId() ? null : d; save(); radio.stopSilently(); radio.idx = -1; this.all(); }, true));
      const isSleep = curDay === "sleep";
      const list = isSleep ? K.sleep.map((s, i) => ({ key: `sl.${i}`, t: s.t, sub: "잠자리 이야기", img: s.img, day: "sleep" })) : radio.load(curDay, S.kid);
      const sameList = radio.list.length === list.length && radio.list.every((x, i) => x.key === list[i].key);
      if (!sameList) { if (radio.active) radio.stopSilently(); radio.setList(list); radio.idx = -1; }
      const d = K.days[curDay];
      if (S.kid === "on" && !isSleep) {
        const wrap = h(`<div class="oni"><div class="big ph" id="bigImg"><button class="play" id="pp" aria-label="재생"></button><h2 id="bigT"></h2><button class="moon" id="moon" aria-label="화면 어둡게">🌙</button></div><div class="thumbs" id="thumbs"></div></div>`);
        const th = $("#thumbs", wrap);
        list.forEach((it, i) => th.appendChild(h(`<button data-i="${i}" class="ph ${S.done[it.key] ? "done" : ""}" ${bg(it.img)}></button>`)));
        if (K.extra[curDay]) th.appendChild(h(`<button class="enb" data-en="1"><div><i>🔤</i>영어</div></button>`));
        if (d.qon.length) th.appendChild(h(`<button class="qz" data-quiz="1"><div><i>🧩</i>그림 퀴즈</div></button>`));
        th.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.quiz) return quiz.open(curDay, "on"); if (b.dataset.en) return english.open(curDay); radio.play(+b.dataset.i); });
        $("#pp", wrap).onclick = () => radio.toggle();
        $("#moon", wrap).onclick = () => dark.open();
        pane.appendChild(wrap);
      } else {
        const wrap = h(`<div class="radio"><div class="np"><div class="cover ph" id="cov"><span class="tag" id="tag"></span></div><h2 id="npT"></h2><div class="sub" id="npS"></div>
          <div class="prog"><div class="bar" id="bar"><i id="barI"></i></div></div><div class="times"><span id="tA">0:00</span><span id="tB">0:00</span></div>
          <div class="ctrl"><button class="s" id="b15">-15</button><button class="play" id="pp" aria-label="재생"></button><button class="s" id="f15">+15</button><button class="s" id="nx">⏭</button><button class="s moon" id="moon" aria-label="화면 어둡게">🌙</button></div></div>
          <div class="list" id="eps"></div></div>`);
        const eps = $("#eps", wrap);
        const total = list.reduce((a, it) => a + audioDur(it.key), 0);
        eps.appendChild(h(`<h3>${isSleep ? "🌙 잠자리 이야기" : esc(d.title)} · ${list.length}편 · 약 ${Math.max(1, Math.round(total / 60))}분</h3>`));
        list.forEach((it, i) => eps.appendChild(h(`<button class="ch" data-i="${i}"><div class="n">${S.done[it.key] ? "✓" : i + 1}</div><div class="tx"><b>${esc(it.t)}</b><small>${esc(it.sub)}</small></div><div class="t">${fmt(audioDur(it.key))}</div></button>`)));
        if (!isSleep && K.extra[curDay]) eps.appendChild(h(`<button class="ch en" data-en="1"><div class="n">🔤</div><div class="tx"><b>오늘의 영어 한 마디</b><small>${K.extra[curDay].en.map((w) => esc(w[0])).join(" · ")}</small></div><div class="t"></div></button>`));
        if (!isSleep && d.qsb.length) eps.appendChild(h(`<button class="ch quiz" data-quiz="1"><div class="n">🧩</div><div class="tx"><b>듣기 퀴즈 ${d.qsb.length}문제</b><small>다 맞히면 오늘의 도장을 받아요</small></div><div class="t">${S.stamps["sb:" + curDay] ? "🏅" : ""}</div></button>`));
        eps.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.quiz) return quiz.open(curDay, "sb"); if (b.dataset.en) return english.open(curDay); radio.play(+b.dataset.i); });
        $("#pp", wrap).onclick = () => radio.toggle();
        $("#b15", wrap).onclick = () => { if (radio.active) au.currentTime = Math.max(0, au.currentTime - 15); };
        $("#f15", wrap).onclick = () => { if (radio.active) au.currentTime = Math.min(au.duration || 0, au.currentTime + 15); };
        $("#nx", wrap).onclick = () => radio.next();
        $("#moon", wrap).onclick = () => dark.open();
        $("#bar", wrap).onclick = (e) => { if (!radio.active || !au.duration) return; const r = e.currentTarget.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * au.duration; };
        pane.appendChild(wrap);
      }
      view.appendChild(pane);
      this.radioUpdate();
    },
    radioUpdate() {
      const list = radio.list; const i = radio.idx >= 0 ? radio.idx : 0; const it = list[i];
      const pp = $("#pp"); if (pp) pp.classList.toggle("pause", radio.playing());
      const dp = $("#dkPlay"); if (dp) dp.classList.toggle("pause", radio.playing());
      if (it) $("#dkT").textContent = it.t;
      document.querySelectorAll("#eps .ch[data-i], #thumbs button[data-i]").forEach((b) => {
        const k = list[+b.dataset.i] && list[+b.dataset.i].key;
        b.classList.toggle(b.closest("#eps") ? "now" : "on", +b.dataset.i === radio.idx);
        b.classList.toggle("done", !!S.done[k]);
        const n = b.querySelector(".n"); if (n) n.textContent = S.done[k] ? "✓" : +b.dataset.i + 1;
      });
      if (!it) return;
      const cov = $("#cov"); if (cov) { cov.style.backgroundImage = `url(${img(it.img)})`; $("#tag").textContent = it.day === "sleep" ? "🌙 잠자리 이야기" : `${dayInfo(it.day).md} · ${i + 1}편`; $("#npT").textContent = it.t; $("#npS").textContent = it.sub; $("#tB").textContent = fmt(audioDur(it.key)); }
      const big = $("#bigImg"); if (big) { big.style.backgroundImage = `url(${img(it.img)})`; $("#bigT").textContent = it.t; }
      this.progress();
    },
    progress() {
      const it = radio.list[radio.idx]; if (!it) return;
      const dur = au.duration || audioDur(it.key) || 1;
      const bi = $("#barI"); if (bi) bi.style.width = (radio.active ? (au.currentTime / dur) * 100 : 0) + "%";
      const ta = $("#tA"); if (ta) ta.textContent = fmt(radio.active ? au.currentTime : 0);
    },

    /* 현장 미션 */
    mission() {
      const pane = h(`<section class="pane"></section>`);
      if (curDay === "sleep") curDay = todayId();
      pane.appendChild(dayStrip(curDay, (d) => { curDay = d; this.all(); }, false));
      const x = K.extra[curDay]; const mk = `${S.kid}:${curDay}`; const got = S.mis[mk] || [];
      const bar = h(`<div class="misbar">📍 ${esc(K.days[curDay].title)} · 도착하면 해 봐요 <span style="margin-left:auto">${"⭐".repeat(got.length)}${"☆".repeat(3 - got.length)}</span></div>`);
      const g = h(`<div class="mis"></div>`);
      x.mis.forEach(([m, e], i) => g.appendChild(h(`<button class="mc ${got.includes(i) ? "on" : ""}" data-i="${i}"><span class="sp" data-sp="${i}">🔊</span><i>${e}</i><div>${esc(m)}</div><div class="ck">${got.includes(i) ? "✓" : ""}</div></button>`)));
      g.onclick = (e) => { const sp = e.target.closest("[data-sp]"); if (sp) return say(`mis.${curDay}.${sp.dataset.sp}`);
        const b = e.target.closest(".mc"); if (!b) return; const i = +b.dataset.i; let arr = S.mis[mk] || [];
        arr = arr.includes(i) ? arr.filter((v) => v !== i) : [...arr, i]; S.mis[mk] = arr; save();
        if (arr.length === 3 && arr.includes(i)) { celebrate("⭐", "미션 완료!"); say("ui.misDone"); } else if (arr.includes(i)) ding();
        this.all(); };
      pane.append(bar, g); view.appendChild(pane);
    },

    /* 가족 게임 */
    games() {
      const pane = h(`<section class="pane"><div class="gmenu">
        <button data-g="twenty" style="background:#2f6db5"><i>❓</i>스무고개<small>앱이 내는 문제 · 우리가 내는 문제</small></button>
        <button data-g="plates" style="background:#3a9b6a"><i>🚘</i>번호판 찾기<small>미국 50개 주 중 몇 개?</small></button>
        <button data-g="bingo" style="background:#e07a3f"><i>🎯</i>창밖 빙고<small>${S.kid === "on" ? "온이는 9칸" : "서빈이는 16칸"}</small></button>
        <button data-g="mimic" style="background:#9b6cd1"><i>🦦</i>흉내 내기<small>동물·탈것 흉내</small></button>
        <button data-g="wyr" style="background:#c27a2c"><i>🤔</i>둘 중에 고르기<small>너라면 어느 쪽?</small></button>
        <button data-g="sleep" style="background:#34495e"><i>🌙</i>잠자리 이야기<small>차에서 눈 감고 듣기</small></button>
      </div></section>`);
      pane.addEventListener("click", (e) => { const b = e.target.closest("button[data-g]"); if (!b) return; const g = b.dataset.g;
        if (g === "sleep") { curDay = "sleep"; S.tab = "radio"; save(); return render.all(); }
        games[g](); });
      view.appendChild(pane);
    },

    /* 다녀온 뒤 */
    after() {
      const pane = h(`<section class="pane"></section>`);
      if (curDay === "sleep") curDay = todayId();
      pane.appendChild(dayStrip(curDay, (d) => { curDay = d; this.all(); }, false));
      const d = K.days[curDay]; const kid = S.kid;
      const fk = `${curDay}.${kid}`;
      const wrap = h(`<div class="after"><div class="box"><h2>제일 좋았던 건 뭐였어?</h2><div class="pics" id="pics"></div></div>
        <div class="box"><h2>말로 남기는 여행 일기</h2><div class="rec"><button class="mic" id="mic">🎙️</button><div class="ask" id="ask">${esc(kid === "on" ? d.after.on : d.after.sb)}</div><button class="spk" id="askSp">🔊</button></div><div class="clips" id="clips"></div></div></div>`);
      const pics = $("#pics", wrap);
      d.after.pics.slice(0, 6).forEach(([n, l]) => pics.appendChild(h(`<button class="ph ${S.fav[fk] === n ? "on" : ""}" data-n="${n}" ${bg(n)}><span class="lbl">${esc(l)}</span></button>`)));
      pics.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; S.fav[fk] = b.dataset.n; save(); pics.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b)); ding(); });
      $("#askSp", wrap).onclick = () => say(`${curDay}.${kid === "on" ? "aon" : "asb"}`);
      $("#mic", wrap).onclick = (e) => rec.toggle(e.currentTarget, curDay, kid);
      view.appendChild(pane); pane.appendChild(wrap);
      rec.list(curDay);
    },

    /* 도장 책 */
    stamps() {
      const n = DAYS.filter((d) => S.stamps[S.kid + ":" + d.id]).length, p = Object.keys(S.plates).length, heard = Object.keys(S.done).filter((k) => k.split(".")[1] === S.kid).length;
      const pane = h(`<section class="pane"><div class="book"><div class="bt"><small>TRAVEL RADIO · WEST 2027</small><h2>${S.kid === "on" ? "온이" : "서빈이"} 여행 도장 책</h2></div><div class="sgrid" id="sg"></div>
        <div class="sum"><div>🏅 도장 ${n} / ${DAYS.length}</div><div>🚘 번호판 ${p} / 50</div><div>🎧 들은 이야기 ${heard}편</div><div>⭐ 미션 ${Object.entries(S.mis).filter(([k]) => k.startsWith(S.kid + ":")).reduce((a, [, v]) => a + v.length, 0)}개</div><div id="recN">🎙️ 여행 일기 …</div></div></div></section>`);
      const sg = $("#sg", pane);
      DAYS.forEach((d) => { const on = S.stamps[S.kid + ":" + d.id]; sg.appendChild(h(`<div class="sg ${on ? "on" : ""}"><div class="c">${on ? `<div><i>${ICON[d.id] || "⭐"}</i>${d.md}</div>` : "?"}</div><b>${esc(K.days[d.id].title)}</b><span class="ms">${"⭐".repeat((S.mis[S.kid + ":" + d.id] || []).length)}</span></div>`)); });
      const ab = h(`<button class="albtn">📖 여행 앨범 보기</button>`); ab.onclick = () => album.open(); $(".book", pane).appendChild(ab);
      view.appendChild(pane);
      rec.count().then((c) => { const el = $("#recN"); if (el) el.textContent = `🎙️ 여행 일기 ${c}개`; });
    },
  };

  /* ---------- 덮는 화면 ---------- */
  const layer = $("#layer");
  function openLayer(title, onClose) {
    layer.innerHTML = ""; layer.hidden = false;
    const head = h(`<div class="lh"><button class="back" aria-label="닫기">←</button><h2>${title}</h2></div>`);
    head.querySelector(".back").onclick = () => { hush(); layer.hidden = true; layer.innerHTML = ""; if (onClose) onClose(); render.all(); };
    layer.appendChild(head);
    return head;
  }
  function celebrate(icon, text) {
    const c = h(`<div class="celebrate"><div class="stampbig"><div><i>${icon}</i>${text}</div></div></div>`);
    document.body.appendChild(c); fanfare(); setTimeout(() => c.remove(), 2600);
  }

  /* ---------- 퀴즈 ---------- */
  const quiz = {
    open(dayId, kid) {
      radio.stopSilently();
      const d = K.days[dayId]; const qs = kid === "on" ? d.qon : d.qsb;
      let qi = 0, wrong = 0;
      const head = openLayer(kid === "on" ? "🧩 그림 퀴즈" : `🧩 ${esc(d.title)} 퀴즈`);
      const dots = h(`<div class="dots"></div>`); head.appendChild(dots);
      const spk = h(`<button class="spk" aria-label="다시 듣기">🔊</button>`); head.appendChild(spk);
      const body = h(`<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:18px"></div>`); layer.appendChild(body);
      const show = () => {
        dots.innerHTML = qs.map((_, i) => `<i class="${i < qi ? "f" : i === qi ? "c" : ""}"></i>`).join("");
        body.innerHTML = "";
        const q = qs[qi];
        const qkey = `${dayId}.${kid === "on" ? "qon" : "qsb"}.${qi}`;
        spk.onclick = () => say(qkey);
        if (kid === "on") {
          body.appendChild(h(`<div class="qbox">${esc(q[0])}</div>`));
          const g = h(`<div class="popts"></div>`);
          q[1].forEach(([n, l], i) => g.appendChild(h(`<button class="ph" data-i="${i}" ${bg(n)}><span class="lbl">${esc(l)}</span></button>`)));
          // 정답 위치를 섞는다
          if (Math.random() < 0.5) g.appendChild(g.firstElementChild);
          g.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || g.dataset.lock) return;
            if (+b.dataset.i === q[2]) { g.dataset.lock = 1; b.classList.add("ok"); ding(); say(`${dayId}.qonw.${qi}`, next); }
            else { b.classList.add("bad", "shake"); buzz(); say("ui.no"); } });
          body.appendChild(g);
        } else {
          body.appendChild(h(`<div class="qbox">${esc(q[0])}</div>`));
          const g = h(`<div class="opts"></div>`);
          const col = ["#2f6db5", "#3a9b6a", "#e07a3f", "#9b6cd1"];
          q[1].forEach((o, i) => g.appendChild(h(`<button class="opt" data-i="${i}" style="background:${col[i]}"><span class="n">${i + 1}</span>${esc(o)}</button>`)));
          g.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || g.dataset.lock || b.classList.contains("bad")) return;
            if (+b.dataset.i === q[2]) {
              g.dataset.lock = 1; b.classList.add("ok"); g.querySelectorAll(".opt").forEach((x) => x !== b && x.classList.add("bad")); ding();
              const why = h(`<div class="why"><span>⭐</span><div>${esc(q[3])}</div><button class="go">${qi + 1 < qs.length ? "다음 문제" : "도장 받기"}</button></div>`);
              why.querySelector(".go").onclick = next; body.appendChild(why);
              say(`${dayId}.qsbw.${qi}`);
            } else { wrong++; b.classList.add("bad", "shake"); buzz(); say("ui.no"); } });
          body.appendChild(g);
        }
        say(qkey);
      };
      const next = () => {
        qi++;
        if (qi < qs.length) return show();
        S.stamps[kid + ":" + dayId] = S.stamps[kid + ":" + dayId] || todayStr(); save();
        body.innerHTML = ""; dots.innerHTML = qs.map(() => `<i class="f"></i>`).join("");
        body.appendChild(h(`<div class="reveal ph" ${bg(d.cover)}><h3>${ICON[dayId] || "⭐"} 오늘의 도장!</h3></div>`));
        celebrate(ICON[dayId] || "⭐", dayInfo(dayId).md);
        say("ui.quizDone");
      };
      say(kid === "on" ? "ui.quizOn" : "ui.quizSb", show);
    },
  };

  /* ---------- 오늘의 영어 한 마디 ---------- */
  const english = {
    open(dayId) {
      radio.stopSilently();
      const words = K.extra[dayId].en; let i = 0, mr = null;
      const head = openLayer("🔤 오늘의 영어 한 마디");
      const dots = h(`<div class="dots"></div>`); head.appendChild(dots);
      const body = h(`<div style="flex:1;min-height:0;display:flex;flex-direction:column"></div>`); layer.appendChild(body);
      const show = () => {
        const [en, ko, pic] = words[i];
        dots.innerHTML = words.map((_, j) => `<i class="${j < i ? "f" : j === i ? "c" : ""}"></i>`).join("");
        body.innerHTML = "";
        const w = h(`<div class="word"><div class="pic ph" ${bg(pic)}></div><div class="wt"><b>${esc(en)}</b><span>${esc(ko)}</span>
          <div class="btns"><button style="background:#e07a3f" id="wl">🔊 듣기</button><button style="background:#d9473b" id="wr">🎙️ 따라 말하기</button><button style="background:#2f6db5" id="wn">${i + 1 < words.length ? "➡️ 다음 단어" : "🎉 끝!"}</button></div></div></div>`);
        body.appendChild(w);
        $("#wl", w).onclick = () => say(`en.${dayId}.${i}`);
        $("#wn", w).onclick = () => { if (i + 1 < words.length) { i++; show(); } else { fanfare(); layer.querySelector(".back").click(); } };
        $("#wr", w).onclick = async (ev) => {
          const btn = ev.currentTarget;
          if (mr && mr.state === "recording") return mr.stop();
          hush(); let stream;
          try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { btn.textContent = "🎙️ 마이크 안 돼요"; return; }
          const type = MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : "audio/webm"; const ch = [];
          mr = new MediaRecorder(stream, { mimeType: type }); mr.ondataavailable = (e) => e.data.size && ch.push(e.data);
          mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); btn.textContent = "🎙️ 따라 말하기"; au.src = URL.createObjectURL(new Blob(ch, { type })); au.play().catch(() => {}); };
          mr.start(); btn.textContent = "⏹ 다 말했어요"; setTimeout(() => mr && mr.state === "recording" && mr.stop(), 6000);
        };
        if (i === 0 && !show.intro) { show.intro = 1; say("ui.enIntro", () => say(`en.${dayId}.0`)); } else say(`en.${dayId}.${i}`);
      };
      show();
    },
  };

  /* ---------- 여행 앨범 ---------- */
  const album = {
    async open() {
      hush(); radio.stopSilently();
      const kid = S.kid, name = kid === "on" ? "온이" : "서빈이";
      const recs = (await rec.all()).filter((r) => r.kid === kid);
      const head = openLayer(`📖 ${name} 여행 앨범`);
      const wrap = h(`<div class="album"></div>`); layer.appendChild(wrap);
      const first = DAYS[0], last = DAYS[DAYS.length - 1];
      wrap.appendChild(h(`<div class="page cover"><div><h3>TRAVEL ALBUM · WEST 2027</h3><h2>${name}의 미국 서부 여행</h2><div class="chip" style="display:inline-block;margin-top:10px">${first.md} – ${last.md} · 16일</div></div><div class="ph" ${bg("v-ggb")}></div></div>`));
      DAYS.forEach((d) => {
        const k = K.days[d.id], fav = S.fav[`${d.id}.${kid}`] || k.cover, st = S.stamps[`${kid}:${d.id}`], ms = (S.mis[`${kid}:${d.id}`] || []).length;
        const label = S.fav[`${d.id}.${kid}`] ? ((k.after.pics.find((p) => p[0] === fav) || [])[1] || "") : "";
        const pg = h(`<div class="page"><div class="ph" ${bg(fav)}></div><div class="side"><h3>${d.md} ${d.dow}요일 · ${esc(d.city)}</h3><h2>${esc(k.title)}</h2>
          ${label ? `<div class="chip">★ 제일 좋았던 것: ${esc(label)}</div>` : ""}
          <div class="row"><span class="chip ${st ? "ok" : ""}">${st ? "🏅 퀴즈 도장" : "퀴즈 도장 아직"}</span><span class="chip ${ms === 3 ? "ok" : ""}">${"⭐".repeat(ms) || "☆"} 미션 ${ms}/3</span></div>
          <div class="row">${K.extra[d.id].en.map((w) => `<span class="chip">${esc(w[0])}</span>`).join("")}</div>
          <div class="clips"></div></div></div>`);
        const cl = pg.querySelector(".clips");
        recs.filter((r) => r.day === d.id).forEach((r) => { const c = h(`<div class="clip"><button class="p">▶</button>목소리 일기 · ${fmt(r.dur)}</div>`);
          c.querySelector(".p").onclick = () => { hush(); au.src = URL.createObjectURL(r.blob); au.play().catch(() => {}); }; cl.appendChild(c); });
        wrap.appendChild(pg);
      });
      const nS = DAYS.filter((d) => S.stamps[`${kid}:${d.id}`]).length, nM = Object.entries(S.mis).filter(([k]) => k.startsWith(kid + ":")).reduce((a, [, v]) => a + v.length, 0);
      wrap.appendChild(h(`<div class="page cover"><div><h3>THE END</h3><h2>정말 멋진 여행이었어!</h2><div class="row" style="justify-content:center;margin-top:16px"><span class="chip">🏅 도장 ${nS}개</span><span class="chip">⭐ 미션 ${nM}개</span><span class="chip">🎙️ 목소리 일기 ${recs.length}개</span><span class="chip">🚘 번호판 ${Object.keys(S.plates).length}개</span></div></div><div class="ph" ${bg("v-otterpup")}></div></div>`));
      const nav = h(`<div class="anav"><button>◀</button><span></span><button>▶</button></div>`); layer.appendChild(nav);
      const total = DAYS.length + 2, cur = () => Math.round(wrap.scrollLeft / (wrap.clientWidth + 20));
      const upd = () => { nav.querySelector("span").textContent = `${cur() + 1} / ${total}`; };
      const go = (n) => { wrap.scrollTo({ left: Math.max(0, Math.min(total - 1, n)) * (wrap.clientWidth + 20), behavior: "smooth" }); };
      nav.children[0].onclick = () => go(cur() - 1); nav.children[2].onclick = () => go(cur() + 1);
      wrap.addEventListener("scroll", upd); upd();
      say("ui.album");
    },
  };

  /* ---------- 가족 게임 ---------- */
  const games = {
    twenty() {
      const head = openLayer("❓ 스무고개");
      const body = h(`<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:16px"></div>`); layer.appendChild(body);
      body.appendChild(h(`<div class="btns" style="flex:1"><button style="background:#2f6db5;height:auto;flex-direction:column;font-size:34px" data-m="app"><span style="font-size:70px">📻</span>앱이 내는 문제</button><button style="background:#3a9b6a;height:auto;flex-direction:column;font-size:34px" data-m="own"><span style="font-size:70px">🙋</span>우리가 내는 문제</button></div>`));
      body.onclick = (e) => { const b = e.target.closest("button[data-m]"); if (!b) return; body.onclick = null; b.dataset.m === "app" ? this.twentyApp(body) : this.twentyOwn(body); };
      say("ui.twIntro");
    },
    twentyApp(body) {
      let order = K.twenty.map((_, i) => i).sort(() => Math.random() - 0.5), oi = 0;
      const run = () => {
        const ti = order[oi % order.length], t = K.twenty[ti]; let hn = 0;
        body.innerHTML = "";
        const hints = h(`<div class="hints"></div>`);
        const btns = h(`<div class="btns"><button style="background:#2f6db5" id="nh">💡 다음 힌트</button><button style="background:#9b6cd1" id="rv">🎉 정답 공개</button></div>`);
        body.append(hints, btns);
        const addHint = () => {
          hints.querySelectorAll(".new").forEach((x) => x.classList.remove("new"));
          hints.appendChild(h(`<div class="hint new"><b>힌트 ${hn + 1}</b>${esc(t.h[hn])}</div>`)); hints.scrollTop = 1e6;
          say(`tw.${ti}.${hn}`); hn++;
          if (hn >= t.h.length) $("#nh", btns).style.opacity = .35;
        };
        $("#nh", btns).onclick = () => { if (hn < t.h.length) addHint(); };
        $("#rv", btns).onclick = () => {
          body.innerHTML = "";
          body.appendChild(h(`<div class="reveal ${t.img ? "ph" : ""}" ${bg(t.img)}>${t.img ? "" : t.emoji || "⭐"}<h3>${esc(t.a)}</h3></div>`));
          const nb = h(`<div class="btns"><button style="background:#e07a3f">➡️ 다음 문제</button></div>`); body.appendChild(nb);
          nb.firstChild.onclick = () => { oi++; run(); };
          fanfare(); say(`tw.${ti}.a`);
        };
        addHint();
      };
      run();
    },
    twentyOwn(body) {
      let n = 0;
      const draw = () => {
        body.innerHTML = "";
        body.appendChild(h(`<div class="qbox" style="font-size:26px">가족 중 한 명이 마음속으로 하나를 정해요. 나머지는 '예, 아니요'로 답할 수 있는 질문을 해요. 질문할 때마다 ＋1을 눌러요.</div>`));
        body.appendChild(h(`<div class="cnt" style="justify-content:center;flex:1;align-content:center">${Array.from({ length: 20 }, (_, i) => `<i class="${i < n ? "u" : ""}" style="width:64px;height:64px;font-size:22px">${i + 1}</i>`).join("")}</div>`));
        const b = h(`<div class="btns"><button style="background:#2f6db5" id="p1">＋1 질문했어요</button><button style="background:#3a9b6a" id="ok">🎉 맞혔어요!</button><button style="background:#555" id="rs">↺ 처음부터</button></div>`);
        body.appendChild(b);
        $("#p1", b).onclick = () => { if (n < 20) { n++; tone([[600 + n * 20, 0.12]]); draw(); if (n === 20) buzz(); } };
        $("#ok", b).onclick = () => { celebrate("🎉", `${n}번 만에!`); };
        $("#rs", b).onclick = () => { n = 0; draw(); };
      };
      draw(); say("ui.twOwn");
    },
    plates() {
      const head = openLayer("🚘 번호판 찾기");
      const cnt = h(`<div class="j" style="font-size:26px;color:var(--gold)"></div>`); head.appendChild(cnt);
      const g = h(`<div class="plates"></div>`); layer.appendChild(g);
      const upd = () => { cnt.textContent = `${Object.keys(S.plates).length} / 50`; };
      K.states.forEach(([ab, ko]) => g.appendChild(h(`<button data-s="${ab}" class="${S.plates[ab] ? "on" : ""}"><b>${ab}</b><small>${ko}</small></button>`)));
      g.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const s = b.dataset.s;
        if (S.plates[s]) delete S.plates[s]; else { S.plates[s] = todayStr(); ding(); }
        b.classList.toggle("on", !!S.plates[s]); save(); upd(); };
      upd(); say("ui.plates");
    },
    bingo() {
      const kid = S.kid, n = kid === "on" ? 3 : 4;
      const head = openLayer(`🎯 창밖 빙고 · ${n}×${n}`);
      const rs = h(`<button class="spk" style="background:var(--card2);font-size:22px;width:auto;padding:0 20px;border-radius:30px">새 판</button>`); head.appendChild(rs);
      const key = kid; const st = S.bingo[key] && S.bingo[key].cells && S.bingo[key].cells.length === n * n ? S.bingo[key] : null;
      let cells, marks, lines;
      const fresh = () => { cells = K.bingo.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, n * n); marks = []; lines = 0; S.bingo[key] = { cells, marks, lines }; save(); };
      if (st) ({ cells, marks, lines } = st); else fresh();
      const g = h(`<div class="bingo" style="grid-template-columns:repeat(${n},1fr)"></div>`); layer.appendChild(g);
      const countLines = () => { let c = 0; const m = (r, col) => marks.includes(r * n + col);
        for (let i = 0; i < n; i++) { if ([...Array(n)].every((_, j) => m(i, j))) c++; if ([...Array(n)].every((_, j) => m(j, i))) c++; }
        if ([...Array(n)].every((_, j) => m(j, j))) c++; if ([...Array(n)].every((_, j) => m(j, n - 1 - j))) c++; return c; };
      const draw = () => { g.innerHTML = ""; cells.forEach((ci, i) => { const [e, l] = K.bingo[ci]; g.appendChild(h(`<button data-i="${i}" class="${marks.includes(i) ? "on" : ""}"><i>${e}</i>${esc(l)}</button>`)); }); };
      g.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const i = +b.dataset.i;
        marks = marks.includes(i) ? marks.filter((x) => x !== i) : [...marks, i]; b.classList.toggle("on");
        const c = countLines(); if (c > lines) { celebrate("🎯", "빙고!"); say("ui.bingo"); } else if (marks.includes(i)) ding();
        lines = c; S.bingo[key] = { cells, marks, lines }; save(); };
      rs.onclick = () => { fresh(); draw(); };
      draw();
    },
    mimic() {
      openLayer("🦦 흉내 내기");
      let i = Math.floor(Math.random() * K.mimic.length);
      const body = h(`<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:16px"></div>`); layer.appendChild(body);
      const run = () => { const [n, name, how] = K.mimic[i % K.mimic.length];
        body.innerHTML = "";
        body.appendChild(h(`<div class="reveal ph" ${bg(n)}><h3>${esc(name)}</h3></div>`));
        body.appendChild(h(`<div class="qbox" style="text-align:center">${esc(how)}</div>`));
        const b = h(`<div class="btns"><button style="background:#e07a3f">🔊 다시 듣기</button><button style="background:#9b6cd1">➡️ 다음</button></div>`); body.appendChild(b);
        b.children[0].onclick = () => say(`mi.${i % K.mimic.length}`);
        b.children[1].onclick = () => { i++; run(); };
        say(`mi.${i % K.mimic.length}`); };
      run();
    },
    wyr() {
      openLayer("🤔 둘 중에 고르기");
      let i = Math.floor(Math.random() * K.wyr.length);
      const body = h(`<div style="flex:1;min-height:0;display:flex;flex-direction:column;gap:16px"></div>`); layer.appendChild(body);
      const run = () => { const [a, b] = K.wyr[i % K.wyr.length];
        body.innerHTML = "";
        const w = h(`<div class="wyr"><button style="background:#2f6db5">${esc(a)}</button><div class="or">아니면</div><button style="background:#e07a3f">${esc(b)}</button></div>`);
        w.onclick = (e) => { const x = e.target.closest("button"); if (!x) return; w.querySelectorAll("button").forEach((y) => y.classList.toggle("on", y === x)); ding(); };
        body.appendChild(w);
        const bb = h(`<div class="btns"><button style="background:#555">🔊 다시 듣기</button><button style="background:#9b6cd1">➡️ 다음</button></div>`); body.appendChild(bb);
        bb.children[0].onclick = () => say(`wy.${i % K.wyr.length}`);
        bb.children[1].onclick = () => { i++; run(); };
        say(`wy.${i % K.wyr.length}`); };
      run();
    },
  };

  /* ---------- 녹음 (IndexedDB) ---------- */
  const rec = {
    db: null, mr: null, chunks: [], t0: 0,
    open() { return this.db ? Promise.resolve(this.db) : new Promise((res, rej) => { const r = indexedDB.open("kids-radio", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("rec", { keyPath: "id", autoIncrement: true });
      r.onsuccess = () => { this.db = r.result; res(this.db); }; r.onerror = () => rej(r.error); }); },
    all() { return this.open().then((db) => new Promise((res) => { const out = []; const c = db.transaction("rec").objectStore("rec").openCursor();
      c.onsuccess = () => { const cur = c.result; if (cur) { out.push(cur.value); cur.continue(); } else res(out); }; c.onerror = () => res(out); })).catch(() => []); },
    count() { return this.all().then((a) => a.length); },
    async toggle(btn, day, kid) {
      if (this.mr && this.mr.state === "recording") { this.mr.stop(); return; }
      hush(); radio.stopSilently();
      let stream;
      try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { $("#ask").textContent = "마이크를 쓸 수 없어요. 엄마 아빠에게 말해 줘!"; return; }
      const type = MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : "audio/webm";
      this.mr = new MediaRecorder(stream, { mimeType: type }); this.chunks = []; this.t0 = Date.now();
      this.mr.ondataavailable = (e) => e.data.size && this.chunks.push(e.data);
      this.mr.onstop = async () => { stream.getTracks().forEach((t) => t.stop()); btn.classList.remove("on"); btn.textContent = "🎙️";
        const blob = new Blob(this.chunks, { type }); const dur = (Date.now() - this.t0) / 1000;
        if (dur < 1) return;
        const db = await this.open(); db.transaction("rec", "readwrite").objectStore("rec").add({ day, kid, blob, dur, ts: Date.now() }).onsuccess = () => { ding(); this.list(day); }; };
      this.mr.start(); btn.classList.add("on"); btn.textContent = "⏹";
    },
    async list(day) {
      const el = $("#clips"); if (!el) return;
      const items = (await this.all()).filter((r) => r.day === day);
      el.innerHTML = items.length ? "" : `<div class="empty">아직 녹음이 없어요. 빨간 버튼을 눌러 이야기해 봐요.</div>`;
      items.forEach((r) => { const c = h(`<div class="clip"><button class="p">▶</button>${r.kid === "on" ? "온이" : "서빈"} · ${fmt(r.dur)}<button class="del">지우기</button></div>`);
        c.querySelector(".p").onclick = () => { radio.stopSilently(); sayDone = null; au.src = URL.createObjectURL(r.blob); au.play().catch(() => {}); };
        const del = c.querySelector(".del");
        del.onclick = async () => { if (!del.classList.contains("sure")) { del.classList.add("sure"); del.textContent = "정말 지울까요?"; setTimeout(() => { del.classList.remove("sure"); del.textContent = "지우기"; }, 3000); return; }
          const db = await this.open(); db.transaction("rec", "readwrite").objectStore("rec").delete(r.id).onsuccess = () => this.list(day); };
        el.appendChild(c); });
    },
  };

  /* ---------- 화면 어둡게 ---------- */
  const dark = {
    open() { $("#dark").hidden = false; render.radioUpdate(); },
    close() { $("#dark").hidden = true; render.all(); },
  };
  $("#dkPlay").onclick = () => radio.toggle();
  $("#dkNext").onclick = () => radio.next();
  $("#dkPrev").onclick = () => radio.prev();
  $("#dkExit").onclick = () => dark.close();

  /* ---------- 시작 ---------- */
  $("#kid").onclick = (e) => { const b = e.target.closest("button"); if (!b || b.dataset.kid === S.kid) return; S.kid = b.dataset.kid; save(); radio.stopSilently(); radio.idx = -1; render.all(); };
  $("#tabs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (S.tab !== b.dataset.tab) { S.tab = b.dataset.tab; save(); } render.all(); };
  // 하루가 바뀌면 오늘 날짜로 돌아간다
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !S.day && curDay !== "sleep" && curDay !== todayId() && !radio.playing()) { curDay = todayId(); render.all(); } });
  render.all();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
