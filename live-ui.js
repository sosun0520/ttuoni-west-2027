/* 실시간 일정 관리 · 화면. 여행 기간(또는 테스트 모드)이 아니면 아무것도 그리지 않는다. */
{
const T = window.TRIP, L = window.TripLive, A = window.TripApp;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let openRow = null, resetOpen = false, sig = "";
const touched = new Set();   // 손댄 날짜: 여행이 끝나거나 테스트를 끄면 원래대로 되돌린다

const lateText = x => x.anytime ? `예정보다 ${L.dur(x.late)} 늦어요 · 그날 아무 때나 입장 가능`
  : x.lead && x.late <= x.lead ? `권장 도착보다 ${L.dur(x.late)} 늦을 수 있어요 · 예상`
  : `${L.dur(x.late - x.lead)} 늦을 수 있어요 · 예상`;
const kind = x => x.booked ? "booked" : x.locked ? "fixed" : "flex";

function panelHTML(c, now) {
  const f = c.nextLocked || c.next, w = c.warn, cur = c.timed.filter(x => x.when === "now" && !x.mark).pop();
  let h = `<div class="lv-top"><span class="lv-clock">현지시간 <b>${L.fmt(now.min)}</b></span>${L.testInfo() ? `<button class="lv-test-on" data-lv="testend">테스트 중 · 끝내기</button>` : cur ? `<a class="lv-cur" href="#${cur.id}" data-lv="goto" data-row="${cur.id}">지금 ${esc(cur.title)}</a>` : ""}</div>`;
  h += f ? `<a class="lv-next k-${kind(f)}" href="#${f.id}" data-lv="goto" data-row="${f.id}"><span class="lv-lab">${c.nextLocked ? "다음 확정" : "다음 일정"}</span><span class="lv-what"><b>${esc(L.fmt(f.s))}</b> ${esc(f.title)}</span><span class="lv-left">${L.dur(f.s - now.min)} 남음</span></a>`
    : `<p class="lv-end">오늘 남은 일정이 없어요</p>`;
  const n = c.nextLocked;
  if (w) h += `<p class="lv-warn${w.anytime ? " soft" : ""}" role="status">${w === f ? "" : `${esc(L.fmt(w.s))} ${esc(w.title)} · `}${lateText(w)}</p>`;
  else if (n?.overdue) h += `<p class="lv-warn" role="status">아직 출발 전이면 ${lateText({ ...n, late: n.overdue })}</p>`;
  else if (n?.slack !== undefined) h += `<p class="lv-warn soft">여유 ${L.dur(n.slack)} · 예상</p>`;
  else if (n?.leaveBy != null && now.min <= n.leaveBy) h += `<p class="lv-by">늦어도 <b>${L.fmt(n.leaveBy)}</b> 출발 · 이동 ${L.dur(n.travel)} 예상</p>`;
  const total = c.delays.reduce((t, d) => t + d.add, 0), can = c.moved || c.marked || total;
  if (resetOpen && can) h += `<div class="lv-act end">${total ? `<button data-lv="undo">방금 지연만</button><button data-lv="times">시간 전부</button>` : ""}${c.marked ? `<button data-lv="all">${total ? "체크까지 모두" : "체크 모두"}</button>` : ""}<button class="lv-x" data-lv="cancel">닫기</button></div>`;
  else if (f || can) h += `<div class="lv-act"><span class="lv-lab">${total ? `${total}분 밀림` : "밀렸어요"}</span>${f ? [15, 30, 60].map(m => `<button data-lv="delay" data-min="${m}" aria-label="이후 일정을 ${m}분 미루기">+${m}분</button>`).join("") : ""}${can ? `<button class="lv-x" data-lv="reset">초기화</button>` : ""}</div>`;
  return h;
}
function drawRow(li, x, isToday, next, now) {
  const tm = li.querySelector(":scope>.tm"), ev = li.querySelector(":scope>.ev"), h4 = ev.querySelector("h4");
  if (tm.dataset.o === undefined) tm.dataset.o = tm.innerHTML;
  li.classList.add("lv");
  const cls = { "lv-past": isToday && x.when === "past", "lv-now": isToday && x.when === "now" && !x.mark, "lv-done": x.mark === "done", "lv-skip": x.mark === "skip" };
  for (const [k, v] of Object.entries(cls)) li.classList.toggle(k, v);
  if (cls["lv-now"]) li.setAttribute("aria-current", "time"); else li.removeAttribute("aria-current");
  const adj = (x.shift || x.ext) && L.shiftedText(x) !== x.text;
  tm.innerHTML = (adj ? `<span class="lv-adj">${esc(L.shiftedText(x))}</span><small class="lv-org">원래 ${esc(x.text)}</small>` : tm.dataset.o)
    + `<button class="lv-ck ${x.mark}" data-lv="open" data-row="${li.id}" aria-expanded="${openRow === li.id}" aria-label="${esc(x.title)} 완료 표시"><i aria-hidden="true">${x.mark === "done" ? "✓" : x.mark === "skip" ? "–" : ""}</i>${x.mark === "done" ? "완료" : x.mark === "skip" ? "건너뜀" : ""}</button>`;
  li.querySelectorAll(".lv-tag,.lv-note,.lv-bar").forEach(e => e.remove());
  const tag = cls["lv-now"] ? `<span class="lv-tag now">지금</span>` : isToday && x === next ? `<span class="lv-tag">${L.dur(x.s - now.min)} 뒤</span>` : "";
  if (tag) h4?.insertAdjacentHTML("beforeend", tag);
  if (isToday && x.late > 0 && x.when === "future" && !x.mark) h4?.insertAdjacentHTML("afterend", `<p class="lv-note${x.anytime ? " soft" : ""}">${lateText(x)}</p>`);
  if (cls["lv-now"] || openRow === li.id) ev.insertAdjacentHTML("beforeend", `<div class="lv-bar"><button data-lv="done" data-row="${li.id}" aria-pressed="${x.mark === "done"}">${x.mark === "done" ? "완료 취소" : "완료"}</button><button data-lv="skip" data-row="${li.id}" aria-pressed="${x.mark === "skip"}">${x.mark === "skip" ? "건너뜀 취소" : "건너뜀"}</button></div>`);
}
function clearDay(el) {
  el.querySelectorAll("li.lv").forEach(li => {
    const tm = li.querySelector(":scope>.tm"); if (tm.dataset.o !== undefined) { tm.innerHTML = tm.dataset.o; delete tm.dataset.o; }
    li.querySelectorAll(".lv-tag,.lv-note,.lv-bar").forEach(e => e.remove());
    li.classList.remove("lv", "lv-past", "lv-now", "lv-done", "lv-skip"); li.removeAttribute("aria-current");
  });
  el.querySelector(".lv-panel")?.remove();
}
/* 오늘과 지난 날짜에만 표시한다. 지난 날짜는 체크와 조정 내역만 남긴다 */
function draw(force) {
  const now = L.now(), today = L.today(), id = A.cur(), s = [now.iso, now.min, id, !!L.testInfo()].join();
  if (!force && s === sig) return; sig = s;
  const day = T.days[id], el = document.getElementById(id), on = !!today && !!day && day.date <= now.iso;
  for (const d of touched) if (d !== id || !on) { clearDay(document.getElementById(d)); touched.delete(d); }
  for (const a of document.querySelectorAll("#datesheet .mdays a")) { const t = a.dataset.dayLink === today; a.classList.toggle("lv-today", t); }
  A.drawNav();
  if (!on) return;
  touched.add(id);
  const isToday = id === today, c = L.compute(id, isToday ? now.min : 1440 * 3);
  /* 고르지 않은 경로의 줄은 원래대로 */
  const live = new Map(c.all.map(x => [x.id, x]));
  for (const li of el.querySelectorAll(".tl>li")) { const x = live.get(li.id); if (x) drawRow(li, x, isToday, c.next, now); }
  let p = el.querySelector(".lv-panel");
  if (!isToday) { p?.remove(); return; }
  if (!p) { p = document.createElement("section"); p.className = "lv-panel"; p.setAttribute("aria-label", "실시간 일정"); el.querySelector(".cover").after(p); }
  p.innerHTML = panelHTML(c, now);
}

/* ---------- 테스트 모드(☰ 메뉴 아래) ---------- */
const first = T.calendar[0][1], last = T.calendar.at(-1)[1];
document.querySelector("#datesheet .mlinks").insertAdjacentHTML("afterend", `<details class="lv-test"><summary>테스트 모드</summary><form><input type="date" name="d" aria-label="테스트 날짜" min="${first}" max="${last}" value="2027-01-14" required><input type="time" name="t" aria-label="테스트 현지시간" value="16:42" required><button>시작</button></form></details>`);
document.querySelector(".lv-test form").addEventListener("submit", e => {
  e.preventDefault(); const f = e.target; L.setTest(f.d.value, f.t.value);
  A.closeSheet(); openRow = null; resetOpen = false; const t = L.today(); if (t) { A.go(t); scrollTo(0, 0); } draw(true);
});

document.addEventListener("click", e => {
  const b = e.target.closest("[data-lv]"); if (!b) return;
  const act = b.dataset.lv, id = A.cur(), now = L.now(), row = b.dataset.row;
  const bad = () => A.toast("이 브라우저에서는 저장할 수 없어요");
  if (act === "goto") { e.preventDefault(); const li = document.getElementById(row), top = li.getBoundingClientRect().top + scrollY - li.closest(".day").querySelector(".daybar").offsetHeight - 14; scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
  if (act === "open") openRow = openRow === row ? null : row;
  if (act === "done" || act === "skip") {
    const isToday = id === L.today(), x = L.compute(id, now.min).all.find(x => x.id === row);
    if (x && !L.mark(id, x.key, act, isToday ? now.min : undefined)) bad(); openRow = null;
  }
  if (act === "delay") { const r = L.delay(id, +b.dataset.min, now.min); if (r === "nosave") bad(); else if (!r) A.toast("뒤로 미룰 일정이 없어요"); }
  if (act === "reset") resetOpen = true;
  if (act === "cancel") resetOpen = false;
  if (act === "undo") { L.undoDelay(id); resetOpen = false; }
  if (act === "times") { L.resetDelays(id); resetOpen = false; }
  if (act === "all") { L.resetAll(id); resetOpen = false; }
  if (act === "testend") { L.endTest(); openRow = null; resetOpen = false; }
  draw(true);
});

/* ---------- 시계 돌리기 ---------- */
const tick = () => { if (document.hidden) return; if (L.today()) L.setSeen(L.now().iso); draw(); };
function wake() {
  if (document.hidden) return;
  const t = L.today(), old = L.seen();
  /* 날짜가 바뀐 뒤 앱을 다시 열면 오늘로. 보고 있는 동안에는 옮기지 않는다 */
  if (t && old && old !== L.now().iso && t !== A.cur() && !/^#(passes|tickets|badges)/.test(location.hash) && !document.querySelector(".wallet")) A.go(t);
  tick();
}
document.addEventListener("visibilitychange", wake);
addEventListener("pageshow", e => { if (e.persisted) wake(); });
addEventListener("storage", e => { if (!e.key || e.key.startsWith("live")) draw(true); });
setInterval(tick, 5000);
L.draw = draw;
draw(true); tick();
}
