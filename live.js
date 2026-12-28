/* 실시간 일정 관리 · 계산과 저장 (화면은 live-ui.js)
   - 시각은 휴대폰 설정과 상관없이 미국 서부(America/Los_Angeles) 기준. 인터넷이 필요 없다.
   - data/*.js 원본은 읽기만 한다. 완료 체크와 지연 내역은 localStorage "live:<날짜>"에 따로 둔다.
   - 테스트 모드의 기록은 "live-test:<날짜>"에 두어 실제 기록과 섞이지 않는다. */
{
const T = window.TRIP, TZ = "America/Los_Angeles", DAY = 1440;
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch { } }
};

/* ---------- 시계 ---------- */
const FMT = new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
function wall(ms) {
  const p = Object.fromEntries(FMT.formatToParts(new Date(ms)).map(x => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}
/* 서부 현지 날짜·시각 → 실제 시점(ms) */
function epoch(iso, hm) {
  const want = Date.parse(`${iso}T${hm}:00Z`);
  let ms = want;
  for (let i = 0; i < 2; i++) { const w = wall(ms); ms += want - (Date.parse(w.iso + "T00:00:00Z") + w.min * 60000); }
  return ms;
}
const testInfo = () => LS.get("live-testmode");
const now = () => { const t = testInfo(); return wall(Date.now() + (t ? t.offset : 0)); };
const dayOf = iso => { const c = T.calendar.find(c => c[1] === iso); return c && T.days[c[0]] ? c[0] : null; };
const today = () => dayOf(now().iso);
function setTest(iso, hm) { LS.set("live-testmode", { offset: epoch(iso, hm) - Date.now() }); }
function endTest() { LS.del("live-testmode"); for (const c of T.calendar) LS.del("live-test:" + c[0]); }

/* ---------- 저장 ---------- */
const keyOf = id => (testInfo() ? "live-test:" : "live:") + id;
const load = id => { const s = LS.get(keyOf(id)) || {}; return { delays: s.delays || [], marks: s.marks || {} }; };
const save = (id, s) => s.delays.length || Object.keys(s.marks).length ? LS.set(keyOf(id), s) : (LS.del(keyOf(id)), true);

/* ---------- 일정 줄 읽기 ---------- */
const HM = /\d{1,2}:\d{2}/g;
const toMin = s => { const [h, m] = s.split(":"); return +h * 60 + +m; };
const fmt = m => (m >= DAY ? "다음 날 " : "") + `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const dur = m => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h}시간${r ? ` ${r}분` : ""}` : `${r}분`; };
const title = r => r.title ?? ((T.places[r.place].full || T.places[r.place].name) + (r.act ? " " + r.act : ""));
/* "약 2시간 30분–3시간", "약 20–25분" → 긴 쪽(분) */
function legMin(s) {
  const one = p => { const h = p.match(/(\d+)\s*시간/), m = p.match(/(\d+)\s*분/); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); };
  return Math.max(0, ...String(s || "").split("–").map(one));
}
/* 시작 시각보다 먼저 가 있어야 하는 시간(분). 크루즈 30분은 예매 안내(15:00까지 도착), 나머지는 여유로 잡은 값 */
const LEAD = { keOut: 90, cruise: 30, oshow: 10 };
const ANYTIME = /아무 때나|하루 종일|예약 없이 입장/;
const MOVING = /출발|이동|복귀|돌아가|걷기/;

const activeOpt = day => { if (!day.choice) return null; let v = null; try { v = localStorage.getItem("route-" + day.id); } catch { } return day.choice.options.find(o => o.id === v) || day.choice.options[0]; };
function items(day) {
  const opt = activeOpt(day), src = day.choice
    ? [...(day.rows || []).map((r, i) => [r, "p", i]), ...opt.rows.map((r, i) => [r, opt.id, i])]
    : day.rows.map((r, i) => [r, "x", i]);
  const seen = {}; let prevEnd = null;
  const list = src.map(([r, o, i]) => {
    const text = r.est || r.t, tk = (text.match(HM) || []).map(toMin), endOnly = /^\D*~/.test(text) && tk.length === 1;
    let s0 = null, e0 = null;
    if (endOnly) { s0 = 9 * 60; e0 = tk[0]; }                         // "오전~15:00"
    else if (tk.length) { s0 = tk[0]; e0 = tk.length > 1 ? tk[1] : null; }
    else if (/^\S+ 후$/.test(text)) s0 = prevEnd;                      // "공연 후"
    if (s0 !== null) prevEnd = e0;
    const base = o + "|" + title(r); seen[base] = (seen[base] || 0) + 1;
    const b = r.booking && T.bookings[r.booking], booked = !!b && b.status === "booked";
    return { r, id: `${day.id}-${o}-r${i}`, key: base + (seen[base] > 1 ? "#" + seen[base] : ""), title: title(r), text, endOnly, s0, e0,
      booked, locked: !!r.fixed || booked, anytime: booked && ANYTIME.test((b.slot || "") + (b.note || "")), lead: LEAD[r.booking] || 0 };
  });
  return { all: list, timed: list.filter(x => x.s0 !== null).map((x, i) => [x, i]).sort((a, b) => a[0].s0 - b[0].s0 || a[1] - b[1]).map(x => x[0]), legs: opt?.legs || day.legs || [] };
}

/* 앞 일정 p가 끝난 뒤 고정 일정 L까지 필요한 시간. 실제 교통정보가 아니라 일정표에 적힌 이동시간을 쓴다 */
function travelTo(L, p, timed, legs) {
  if (p.e0 !== null && MOVING.test(p.title)) return { min: 0, leg: 0 };   // 앞 줄 자체가 이동이라 끝나면 도착
  const from = timed.slice(0, timed.indexOf(L)).reverse().find(x => x.r.place)?.r.place;
  const leg = L.r.place && L.r.place !== from ? legMin(legs.find(l => l.to === L.r.place && l.from === from)?.time) : 0;
  return { min: leg || (p.e0 === null && /출발/.test(p.title) ? L.s0 - p.s0 : 0), leg };
}

/* 원본 + 지연·체크 내역 → 화면에 보일 상태. 같은 입력이면 항상 같은 결과가 나온다 */
function compute(id, nowMin, st = load(id)) {
  const day = T.days[id], { all, timed, legs } = items(day);
  const skipped = x => st.marks[x.key]?.s === "skip", done = x => st.marks[x.key]?.s === "done";
  const anchors = st.delays.map(ev => { let i = timed.findIndex(x => x.key === ev.next); if (i < 0) i = ev.next ? timed.findIndex(x => x.s0 >= ev.s0) : -1; return { ...ev, i }; });
  for (const x of timed) { x.ext = x.locked ? 0 : anchors.filter(a => a.cur === x.key).reduce((t, a) => t + a.add, 0); x.shift = 0; x.late = 0; x.mark = st.marks[x.key]?.s || ""; }
  let d = 0;
  timed.forEach((x, i) => {
    const here = anchors.filter(a => a.i === i);
    d += here.reduce((t, a) => t + a.add, 0);
    if (!x.locked) x.shift = d;
    x.s = x.s0 + x.shift; x.e = x.e0 === null ? (x.ext ? x.s + x.ext : null) : x.e0 + x.shift + x.ext;
    if (!x.locked || skipped(x)) return;
    const p = timed.slice(0, i).reverse().find(q => !skipped(q));
    if (!p) { d = 0; return; }
    /* 이동 중(진행 중인 일정 없음)이거나 고정 일정 중에 누른 지연은 그대로 도착 시각에 더한다 */
    const extra = here.filter(a => !timed.some(q => q.key === a.cur && !q.locked)).reduce((t, a) => t + a.add, 0);
    const tr = travelTo(x, p, timed, legs); x.travel = tr.leg; x.prev = p;
    const need = tr.min + x.lead, base = Math.max(0, (p.e0 ?? p.s0) + need - x.s0);
    const end = done(p) ? Math.min(st.marks[p.key].at ?? p.s, p.e ?? p.s) : p.e ?? p.s;
    const late = end + extra + need - x.s - base;
    x.moved = !!(p.shift || p.ext || extra);
    if (x.moved) { if (late > 0) x.late = late; else if (late > -10) x.slack = -late; }
    if (x.travel >= 10) x.leaveBy = x.s - x.lead - x.travel;
    d = done(x) || x.lead ? 0 : Math.ceil(x.late / 5) * 5;   // 공연·배·비행기는 늦어도 끝나는 시각이 같다
  });
  /* 시간 경과 상태: 완료 여부와는 따로 계산한다 */
  for (const x of timed) { const nx = timed.filter(y => y !== x && y.s >= x.s && (y.s > x.s || timed.indexOf(y) > timed.indexOf(x))).reduce((m, y) => Math.min(m, y.s), DAY * 2); x.until = x.e0 === null ? nx : x.e; }
  for (const x of timed) x.when = nowMin >= x.until ? "past" : nowMin >= x.s ? "now" : "future";
  all.forEach((x, i) => { if (x.s0 === null) { const after = all.slice(i + 1).find(y => y.s0 !== null); x.when = after && nowMin >= after.s ? "past" : ""; x.mark = st.marks[x.key]?.s || ""; x.shift = x.ext = x.late = 0; } });
  const byStart = [...timed].sort((a, b) => a.s - b.s), ahead = byStart.filter(x => x.when === "future" && !x.mark);
  const nextLocked = ahead.find(x => x.locked) || null;
  if (nextLocked?.leaveBy != null && nowMin > nextLocked.leaveBy && nowMin <= nextLocked.leaveBy + 30 && nextLocked.prev && !nextLocked.prev.mark) nextLocked.overdue = nowMin - nextLocked.leaveBy;
  return { all, timed, next: ahead[0] || null, nextLocked, warn: ahead.find(x => x.late > 0) || null, moved: timed.some(x => x.shift || x.ext), marked: Object.keys(st.marks).length > 0, delays: st.delays };
}
/* 조정된 시각 글자: 원래 글자의 시각만 바꾼다("19:45 이후" → "20:00 이후") */
const shiftedText = x => { let n = 0; return x.text.replace(HM, m => fmt(toMin(m) + x.shift + (n++ || x.endOnly ? x.ext : 0))); };

/* ---------- 바꾸기 ---------- */
function delay(id, add, nowMin) {
  const st = load(id), c = compute(id, nowMin, st), byLate = [...c.timed].filter(x => x.when === "now" && !x.mark && !x.locked).sort((a, b) => b.s - a.s);
  const cur = byLate[0] || null, i = c.timed.findIndex(x => x.when === "future" && !x.mark), next = c.timed[i];
  if (!next && !cur) return false;
  st.delays.push({ add, cur: cur?.key || null, next: next?.key || null, s0: next?.s0 ?? null, at: nowMin });
  return save(id, st) ? "ok" : "nosave";
}
const undoDelay = id => { const s = load(id); s.delays.pop(); save(id, s); };
const resetDelays = id => { const s = load(id); s.delays = []; save(id, s); };
const resetAll = id => save(id, { delays: [], marks: {} });
function mark(id, key, s, nowMin) { const st = load(id); if (st.marks[key]?.s === s) delete st.marks[key]; else st.marks[key] = { s, at: nowMin }; return save(id, st); }

/* 앱을 열 때 첫 화면: 여행 중이면 오늘. 링크로 특정 날짜를 열었거나 보던 날짜가 있으면 그대로 두되,
   날짜가 바뀐 뒤 어제 보던 화면이 되살아난 경우에는 오늘로 연다 */
const SEEN = "live-seen";
const seen = () => LS.get(SEEN), setSeen = iso => { if (seen() !== iso) LS.set(SEEN, iso); };
function startDay(hash) {
  const t = today(); if (!t) return null;
  if (!hash) return t;
  let restored = false; try { restored = !!sessionStorage.getItem("navstack"); } catch { }
  return restored && /^(d\d+|trip)/.test(hash) && seen() && seen() !== now().iso ? t : null;
}
window.TripLive = { wall, epoch, now, today, testInfo, setTest, endTest, load, compute, delay, undoDelay, resetDelays, resetAll, mark, shiftedText, fmt, dur, startDay, seen, setSeen };
}
