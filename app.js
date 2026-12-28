/* 공통 컴포넌트: 날짜 머리·대표 사진·선택 경로 일정표·경로 지도·식사 카드·사진·티켓 화면·날짜 목록.
   모든 화면은 TRIP 데이터에서 그려진다. 값은 textContent 수준으로 이스케이프한다. */
{
const T = window.TRIP;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = iso => { const [, m, d] = iso.split("-"); return `${+m}/${+d}`; };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const pdfLabel = (l, u) => /\.pdf($|[?#])/i.test(u) ? (/보기$/.test(l) ? l : l + " 보기") : l;
const STATUS = { booked: "예매 완료", onsite: "현장 구매", target: "목표 시간", pending: "확인 중", planned: "구매 예정", free: "무료·예약 없음", none: "예약 없음", unverified: "확인 필요" };
/* 모든 날짜 공통 섹션 순서: 일정 다음 */
const SECTION_ORDER = ["map", "guide", "prep", "charge", "parking", "meals", "cost", "photos"];
const loaded = T.calendar.filter(c => T.days[c[0]]);
/* 슈퍼차저(data/chargers.js): 날짜마다 "충전" 섹션을 만들고, at이 가리키는 일정 줄에 ⚡를 붙인다 */
const evSpec = c => `${c.slow ? "완속 " : ""}${c.c}대 · 최대 ${c.kw}kW`;
for (const [id, list] of Object.entries(T.chargers || {})) {
  const day = T.days[id]; if (!day) continue;
  day.sections.push({ type: "charge", label: "충전", lots: list.map(c => ({ k: c.rec ? "추천" + (c.min ? ` · ${c.min}분` : "") : "", n: c.n, fee: evSpec(c), d: c.d, ll: c.ll, opt: c.opt })) });
  for (const c of list.filter(c => c.at)) for (const rows of [day.rows, ...(day.choice?.options || []).filter(o => !c.opt || o.id === c.opt).map(o => o.rows)]) {
    const r = (rows || []).find(r => r.place === c.at || (r.title || "").startsWith(c.at));
    if (r) r.ev = c;
  }
}

/* ---------- 작은 조각 ---------- */
const img = (src, alt, cls = "") => `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.outerHTML='<div class=&quot;ph ${cls}&quot;>사진 준비 중</div>'">`;
const timeCell = r => {
  if (r.est) return `<div class="tm est">${esc(r.est)}<small>${esc(r.t)} · 예상</small></div>`;
  const word = !/\d/.test(r.t);
  return `<div class="tm${word ? " word" : ""}${r.fixed ? " fixed" : ""}">${esc(r.t)}${r.q ? `<small>${esc(r.q)}</small>` : ""}</div>`;
};
const badges = r => {
  let h = "";
  const b = r.booking && T.bookings[r.booking];
  if (b && b.status === "booked") h += `<span class="badge b-booked">예매 완료</span>`;
  if (r.mission) h += `<a class="badge b-mission" href="#badges" data-badge="${esc(r.mission)}">${T.badges[r.mission]?.kind === "mission" ? "어린이 미션" : "배지 미션"} ›</a>`;
  if (r.kidsMenu) h += `<span class="badge b-kids">키즈메뉴</span>`;
  if (/체크아웃/.test(r.desc || "") && !/체크아웃/.test(r.title || "")) h += `<span class="badge b-co">체크아웃</span>`;
  return h;
};
const titleOf = r => r.title ?? ((T.places[r.place].full || T.places[r.place].name) + (r.act ? " " + r.act : ""));
const plansOf = day => day.choice ? day.choice.options : [{ id: "x", label: "", name: day.title, color: day.color || "#e07a3f", rows: day.rows, path: day.path, legs: day.legs || [], dir: day.dir, facts: day.facts, single: true }];
const evBody = r => `<h4>${r.who ? `<span class="whotag">${esc(r.who)}</span>` : ""}${esc(titleOf(r))}${badges(r) ? `<span class="tags">${badges(r)}</span>` : ""}</h4>${r.desc ? `<p>${esc(r.desc)}</p>` : ""}${r.ev ? `<a class="evmark" href="${esc(dirURL(r.ev.ll.join(",")))}" target="_blank" rel="noopener"><span aria-hidden="true">⚡</span><b>${r.ev.slow ? "완속 충전" : "슈퍼차저"}</b> ${esc(r.ev.mark || `${r.ev.n} · ${evSpec(r.ev)}`)} <span class="evgo">↗</span></a>` : ""}${r.stay && window.TRIP.stayAddr?.[r.stay] ? `<p class="saddr">${esc(TRIP.stayAddr[r.stay])}</p><a class="rlink" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(TRIP.stayAddr[r.stay])}" target="_blank" rel="noopener">숙소 길찾기 ↗</a>` : ""}${r.guide ? `<p class="guide">${esc(r.guide)}</p>` : ""}${r.link ? `<a class="rlink" href="${esc(r.link[1])}" target="_blank" rel="noopener">${esc(r.link[0])} ↗</a>` : ""}`;
const row = (day, opt, r, i) => r.split
  ? `<li id="${day.id}-${opt ? opt.id : "x"}-r${i}" class="split">${timeCell(r)}<div class="ev">${r.title ? `<h4>${esc(r.title)}</h4>` : ""}<div class="who-grid">${r.split.map(x => `<div class="who">${x.t ? `<span class="wt">${esc(x.t)}</span>` : ""}${evBody(x)}</div>`).join("")}</div></div></li>`
  : `<li id="${day.id}-${opt ? opt.id : "x"}-r${i}">${timeCell(r)}<div class="ev">${evBody(r)}</div></li>`;

/* ---------- 지도 ---------- */
function projector(b, W = 400) {
  const k = Math.cos(((b.n + b.s) / 2) * Math.PI / 180);
  const S = W / ((b.e - b.w) * k);
  const H = Math.round((b.n - b.s) * S);
  return { W, H, S, p: ([la, lo]) => [+((lo - b.w) * k * S).toFixed(1), +((b.n - la) * S).toFixed(1)] };
}
const LABEL_SIDE = {};
function arrowsAlong(pts, every) {
  const out = []; let acc = 0, next = every * 0.6;
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], L = Math.hypot(x2 - x1, y2 - y1);
    while (acc + L >= next && L > 0) { const f = (next - acc) / L; out.push([x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI]); next += every; }
    acc += L;
  }
  return out;
}
const NICE = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
function routeMap(day, active) {
  const m = day.map, pr = projector(m.bounds), P = pr.p, opts = plansOf(day), act = opts.find(o => o.id === active) || opts[0];
  const poly = pts => pts.map(P).map(p => p.join(",")).join(" ");
  let s = `<svg viewBox="0 0 ${pr.W} ${pr.H}" role="img" aria-label="${esc(act.name || day.title)} 경로 지도"><rect width="${pr.W}" height="${pr.H}" fill="var(--land)"/>`;
  const bg = T.mapbg && T.mapbg[day.id];
  if (bg) s += `<image href="${bg.src}" x="0" y="0" width="${pr.W}" height="${pr.H}" preserveAspectRatio="none"/>`;
  for (const [n, la, lo] of bg ? bg.towns : []) { const [x, y] = P([la, lo]); s += `<circle cx="${x}" cy="${y}" r="2.2" fill="#6b6f72"/><text class="svg-town" x="${x}" y="${y - 5}" text-anchor="middle">${esc(n)}</text>`; }
  for (const t of (m.terrain || []).filter(t => !bg || t.name)) {
    if (bg) { const c = P(t.poly.reduce((a, q) => [a[0] + q[0] / t.poly.length, a[1] + q[1] / t.poly.length], [0, 0])), lp = t.at ? P(t.at) : c; s += `<text class="svg-ter${t.tone === "sea" ? " sea" : ""}" x="${lp[0]}" y="${lp[1]}" text-anchor="${t.at ? "start" : "middle"}">${esc(t.name)}</text>`; continue; }
    const c = P(t.poly.reduce((a, q) => [a[0] + q[0] / t.poly.length, a[1] + q[1] / t.poly.length], [0, 0]));
    const lp = t.at ? P(t.at) : c;
    s += `<polygon points="${poly(t.poly)}" fill="var(--${t.tone})" stroke="var(--${t.tone})" stroke-width="${t.tone === "sea" ? 0 : 8}" stroke-linejoin="round"/>${t.name ? `<text class="svg-ter${t.tone === "sea" ? " sea" : ""}" x="${lp[0]}" y="${lp[1]}" text-anchor="${t.at ? "start" : "middle"}">${esc(t.name)}</text>` : ""}`;
  }
  for (const [n, la, lo] of m.labels || []) { const c = P([la, lo]); s += `<text class="svg-ter" x="${c[0]}" y="${c[1]}" text-anchor="middle">${esc(n)}</text>`; }
  for (const o of opts.filter(o => o !== act && o.path)) s += `<polyline points="${poly(o.path)}" fill="none" stroke="${o.color}" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="5 5" stroke-linejoin="round"/>`;
  const ap = (act.path || stopsOf(act, day).filter(id => id !== m.offmap?.to).map(id => T.places[id].ll)).map(P);
  const pl = ap.map(p => p.join(",")).join(" ");
  s += `<polyline points="${pl}" fill="none" stroke="#fff" stroke-width="7.5" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/><polyline points="${pl}" fill="none" stroke="${act.color}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const [x, y, a] of arrowsAlong(ap, 90)) s += `<path d="M-5,-4 L3,0 L-5,4" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a.toFixed(0)})" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (m.offmap) { const last = ap[ap.length - 1]; s += `<text class="svg-lab" x="${last[0] + 8}" y="${pr.H - 8}">↓ ${esc(m.offmap.text)}</text>`; }
  const evs = [], seq = stopsOf(act, day).filter(id => id !== m.offmap?.to), groups = [];
  seq.forEach((id, i) => { const xy = P(T.places[id].ll), g = groups.find(g => Math.hypot(g.xy[0] - xy[0], g.xy[1] - xy[1]) < 22); if (g) { if (!g.ids.includes(id)) g.ids.push(id); g.n.push(i + 1); } else groups.push({ xy, n: [i + 1], ids: [id] }); });
  for (const c of (T.chargers?.[day.id] || []).filter(c => !c.opt || c.opt === act.id)) {
    let [x, y] = P(c.ll); if (x < 10 || x > pr.W - 10 || y < 10 || y > pr.H - 34) continue;
    const g = groups.find(g => Math.hypot(g.xy[0] - x, g.xy[1] - y) < 19);
    if (g) { const sd = (m.side && m.side[g.ids[0]]) || T.places[g.ids[0]].side || "e"; [x, y] = sd === "n" ? [g.xy[0], g.xy[1] + 19] : [g.xy[0], g.xy[1] - 19]; }
    if (evs.some(q => Math.hypot(q[0] - x, q[1] - y) < 15)) continue;
    evs.push([x, y]);
    s += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle r="8" fill="#ffd43b" stroke="#fff" stroke-width="1.8"/><path d="M1.2,-5.4 L-3.6,1 L-0.4,1 L-1.2,5.4 L3.6,-1.2 L0.4,-1.2Z" fill="#1b2a33"/></g>`;
  }
  for (const g of groups) {
    const ox = g.xy[0], oy = g.xy[1], X0 = 16, X1 = pr.W - 16, Y0 = 16, Y1 = pr.H - 30, off = ox < X0 || ox > X1 || oy < Y0 || oy > Y1;
    let cx = Math.min(Math.max(ox, X0), X1), cy = Math.min(Math.max(oy, Y0), Y1);
    if (off) { const j = ap.findIndex(q => Math.hypot(q[0] - ox, q[1] - oy) < 1), nb = [ap[j + 1], ap[j - 1]].find(q => q && q[0] >= X0 && q[0] <= X1 && q[1] >= Y0 && q[1] <= Y1);
      if (nb) { let t = 1; for (const [v, a, b] of [[ox - nb[0], X0 - nb[0], X1 - nb[0]], [oy - nb[1], Y0 - nb[1], Y1 - nb[1]]]) if (v) t = Math.min(t, Math.max(a / v, b / v)); cx = nb[0] + (ox - nb[0]) * t; cy = nb[1] + (oy - nb[1]) * t; } }
    const dir = !off ? "" : oy > pr.H ? " ↓" : oy < 0 ? " ↑" : ox < 0 ? " ←" : " →";
    const [x, y] = [cx, cy], id = g.ids[0], side = off ? (oy > pr.H ? "n" : oy < 0 ? "s" : ox < 0 ? "e" : "w") : (m.side && m.side[id]) || T.places[id].side || LABEL_SIDE[id] || "e", num = g.n.join("·"), r = Math.max(10, num.length * 3.6 + 4);
    const lx = side === "w" ? x - r - 4 : side === "n" || side === "s" ? x : x + r + 4, ly = side === "n" ? y - 15 : side === "s" ? y + 24 : y + 4, anchor = side === "w" ? "end" : side === "n" || side === "s" ? "middle" : "start";
    s += `<rect x="${(x - r).toFixed(1)}" y="${y - 10}" width="${(2 * r).toFixed(1)}" height="20" rx="10" fill="${act.color}" stroke="#fff" stroke-width="2.5"/><text class="svg-num" x="${x}" y="${y + 4}" text-anchor="middle">${num}</text><text class="svg-lab" x="${lx}" y="${ly}" text-anchor="${anchor}">${esc(g.ids.map(i => T.places[i].name).join("·"))}${dir}</text>`;
  }
  const kmPx = pr.S / 111, km = NICE.find(k => k * kmPx >= pr.W * 0.16) || 100, len = km * kmPx;
  const nx = m.north === "bl" || m.north === "tl" ? 22 : pr.W - 26, ny = m.north === "bl" ? pr.H - 40 : 26;
  s += `<g transform="translate(${nx},${ny})"><path d="M0,-14 L6,6 L0,2 L-6,6Z" fill="var(--ink)"/><text class="svg-lab" y="20" text-anchor="middle">N</text></g>`;
  s += `<g transform="translate(${(pr.W - len - 14).toFixed(1)},${pr.H - 16})"><rect width="${len.toFixed(1)}" height="4" fill="var(--ink)"/><text class="svg-lab" y="-5">${km < 1 ? km * 1000 + "m" : km + "km"}</text></g></svg>`;
  return s;
}
function zoomMap(day) {
  const z = day.zoom, pr = projector(z.bounds), P = pr.p;
  let s = `<svg viewBox="0 0 ${pr.W} ${pr.H}" role="img" aria-label="${esc(z.title)}"><rect width="${pr.W}" height="${pr.H}" fill="var(--land)"/>`;
  s += `<polygon points="${[[z.bounds.n, z.bounds.w], [z.bounds.n, -118.2], [z.bounds.s, -118.17], [z.bounds.s, z.bounds.w]].map(P).map(p => p.join(",")).join(" ")}" fill="var(--mtn)"/>`;
  for (const r of z.roads) { const pts = r.path.map(P); s += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="var(--mut)" stroke-width="3" stroke-linecap="round"/>`; const mid = pts[Math.floor(pts.length / 2)]; s += `<text class="svg-ter" x="${mid[0]}" y="${mid[1] - 7}" text-anchor="middle">${esc(r.name)}</text>`; }
  for (const id of z.pins) {
    const pl = T.places[id], [x, y] = P(pl.ll);
    s += id === "whitney" ? `<path d="M${x},${y - 11} L${x + 10},${y + 7} L${x - 10},${y + 7}Z" fill="var(--ink)"/>` : `<circle cx="${x}" cy="${y}" r="8" fill="var(--A)" stroke="#fff" stroke-width="2.5"/>`;
    s += `<text class="svg-lab" x="${x}" y="${y + (id === "whitney" ? 22 : -13)}" text-anchor="middle">${esc(pl.name)}${pl.kind ? ` · ${esc(pl.kind)}` : ""}</text>`;
  }
  return s + `</svg>`;
}
const stopsOf = (o, day) => [...(day && day.choice && day.rows ? day.rows : []), ...o.rows].map(r => r.place).filter(Boolean).filter((id, i, a) => i === 0 || a[i - 1] !== id);

/* ---------- 섹션 ---------- */
function planBlock(day, o, active) {
  if (o.single) return `<div class="plan single" style="--c:${o.color}"><ol class="tl">${o.rows.map((r, i) => row(day, null, r, i)).join("")}</ol>
    ${o.dir ? `<a class="go" href="${esc(o.dir)}" target="_blank" rel="noopener">길찾기 · 구글 지도 ↗</a>` : ""}</div>`;
  return `<div class="plan" data-opt="${o.id}" style="--c:${o.color}" ${o.id === active ? "" : "hidden"}><h3 class="plan-h">${esc(o.label)} · ${esc(o.name)}</h3><ol class="tl">${o.rows.map((r, i) => row(day, o, r, i)).join("")}</ol>
    ${o.dir ? `<a class="go" href="${esc(o.dir)}" target="_blank" rel="noopener">${o.label ? esc(o.label) + " " : ""}길찾기 · 구글 지도 ↗</a>` : ""}</div>`;
}
function scheduleSec(day, active) {
  const c = day.choice;
  if (!c) return `<section class="sec" id="${day.id}-plan" data-tab="일정"><h2>일정</h2>${planBlock(day, plansOf(day)[0], "x")}</section>`;
  const head = day.rows ? `<ol class="tl pre">${day.rows.map((r, i) => row(day, { id: "p" }, r, i)).join("")}</ol>` : "";
  return `<section class="sec" id="${day.id}-plan" data-tab="일정"><h2>${esc(c.title || "일정 · 두 가지 길")}</h2><div class="pretrack">${head}
    <div class="choice" role="group" aria-label="경로 선택">${c.options.map(o => `<button class="opt" style="--c:${o.color}" data-pick="${o.id}" aria-pressed="${o.id === active}"><span class="lbl">${esc(o.label)}</span><b>${esc(o.name)}</b><span class="s">${esc(o.sub)} · ${esc(o.when)}</span></button>`).join("")}</div></div>
    <div class="plans">${c.options.map(o => planBlock(day, o, active)).join("")}</div></section>`;
}
function mapSec(day, s, active) {
  const opts = plansOf(day), o = opts.find(x => x.id === active) || opts[0], multi = !!day.choice;
  const legsOf = x => { const st = stopsOf(x, day); let cur = 0; return (x.legs || []).length ? `<ol class="legs">${x.legs.map(l => { let i = st.indexOf(l.from, cur); if (i < 0) i = st.indexOf(l.from); cur = i + 1; const a = i + 1; return `<li><span class="n">${a || "·"}</span><div><span class="t">${esc(T.places[l.from].name)} → ${esc(T.places[l.to].name)}</span> · ${esc(l.mode)} ${esc(l.time)}${l.basis ? `<small>${esc(l.basis)}</small>` : ""}</div></li>`; }).join("")}</ol>` : ""; };
  const figs = list => list.map(f => `<figure class="mapimg"${f.opt ? ` data-opt="${f.opt}" ${f.opt === active ? "" : "hidden"}` : ""}>${f.title ? `<h3>${esc(f.title)}</h3>` : ""}${img(f.src, f.alt)}${f.legend ? `<ul class="olegend">${f.legend.map(([n, c]) => `<li><i style="background:${esc(c)}"></i>${esc(n)}</li>`).join("")}</ul>` : ""}${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ""}${f.link ? `<a class="maplink" href="${esc(f.link[1])}" target="_blank" rel="noopener">${esc(f.link[0])} ↗</a>` : ""}</figure>`).join("");
  return `<section class="sec" id="${day.id}-map" data-tab="지도" style="--c:${o.color}"><h2>지도</h2>
    ${multi && day.map ? `<div class="mapswitch" role="group" aria-label="지도 경로">${opts.map(x => `<button data-pick="${x.id}" style="--c:${x.color}" aria-pressed="${x.id === active}">${esc(x.label)}${x.short ? " " + esc(x.short) : ""}</button>`).join("")}</div>` : ""}
    ${day.map ? opts.map(x => `<div class="mapcard route-map"${multi ? ` data-opt="${x.id}" ${x.id === active ? "" : "hidden"}` : ""} style="--c:${x.color}">${multi ? `<h3>${esc(x.label)} · ${esc(x.name)}</h3>` : ""}${routeMap(day, x.id)}${T.chargers?.[day.id] ? `<p class="evkey"><svg viewBox="-9 -9 18 18" width="18" height="18" aria-hidden="true"><circle r="8.5" fill="#ffd43b"/><path d="M1.2,-5.4 L-3.6,1 L-0.4,1 L-1.2,5.4 L3.6,-1.2 L0.4,-1.2Z" fill="#1b2a33"/></svg>전기차 충전소</p>` : ""}${legsOf(x)}</div>`).join("") : ""}
    ${s.images ? figs(s.images) : ""}
    ${s.text ? s.text.map(t => `<p class="maptxt">${esc(t)}</p>`).join("") : ""}
    ${s.links ? `<div class="links">${s.links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>` : ""}
  </section>`;
}
const food = f => `<article class="food${f.photo ? "" : " nophoto"}">${f.photo ? img(f.photo, f.alt) : ""}<div><h4>${esc(f.name)}</h4>${f.how || f.pre ? `<p class="ftags">${f.how ? `<span class="ftag">${esc(f.how)}</span>` : ""}${f.pre ? `<span class="ftag pre">사전 주문 추천</span>` : ""}</p>` : ""}${f.rating ? `<p class="rate"><span class="st">★</span> ${esc(f.rating)}<span class="src">${esc(f.ratingSrc)}</span></p>` : ""}${f.meta ? `<p class="meta">${esc(f.meta)}</p>` : ""}${f.desc ? `<p class="d">${f.desc.map(esc).join("<br>")}</p>` : ""}${f.rec ? `<p class="d rec"><b>대표 메뉴</b> ${esc(f.rec)}</p>` : ""}${f.kidsMenu ? `<p class="d rec kidsm"><b>키즈 메뉴</b> ${esc(f.kidsMenu)}</p>` : ""}${f.kidsRec ? `<p class="d rec"><b>아이들 먹기 좋은</b> ${esc(f.kidsRec)}</p>` : ""}<div class="flinks">${f.kids ? `<a href="${esc(f.kids)}" target="_blank" rel="noopener">키즈 메뉴 ↗</a>` : ""}${f.menu ? `<a href="${esc(f.menu)}" target="_blank" rel="noopener">${esc(f.menuLabel || "메뉴판")} ↗</a>` : ""}${f.map ? `<a href="${esc(f.map)}" target="_blank" rel="noopener">길찾기 ↗</a>` : ""}${f.order ? `<a class="ord" href="${esc(f.order)}" target="_blank" rel="noopener">온라인 주문 ↗</a>` : ""}</div>${f.order ? `<p class="ordnote">주문할 때 배달(Delivery) 말고 픽업(Pickup)을 골라요${f.pre ? " · 받는 시간을 미리 정할 수 있는지는 당일 확인해요" : ""}</p>` : ""}</div></article>`;
const MEAL_ORDER = ["아침", "점심", "저녁"];
/* A3 한 장에 맞추기 위한 날짜별 인쇄 배율 */
const PZ = { d11: 0.88, d12: 0.40, d13: 0.70, d14: 0.74, d15: 0.76, d16: 0.83, d17: 0.40, d18: 0.46, d19: 0.80, d20: 0.72, d21: 0.66, d22: 0.78, d23: 0.62, d24: 0.74 };
const roadsOf = d => d?.sections.find(x => x.roads)?.roads;
function nextRoads(day, active) {
  if (!roadsOf(day) && !day.sections.some(x => x.type === "prep")) return "";
  const i = T.calendar.findIndex(c => c[0] === day.id), nx = T.days[T.calendar[i + 1]?.[0]];
  return roadsOf(nx) ? roadBox(day, nx, "내일", active) : "";
}
const isRoadLink = ([n]) => /도로|Caltrans/.test(n);
function roadsSec(day, active) {
  const today = roadsOf(day) ? roadBox(day, day, "오늘", active) : "", tom = nextRoads(day, active);
  if (!today && !tom) return "";
  const links = day.sections.flatMap(x => x.links || []).filter(isRoadLink);
  return `<section class="sec txt roads" id="${day.id}-roads" data-tab="도로"><h2>도로</h2>${today}${tom}${links.length ? `<div class="links">${links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>` : ""}</section>`;
}
function roadBox(host, d, when, active) {
  const r = roadsOf(d), sameChoice = d === host;
  return `<div class="roadbox" data-roads="${d.id}" hidden><div class="rb-h"><b>${when} 도로 · ${md(d.date)}</b><span class="rb-t"></span></div>
    ${r.routes.map(x => { const o = d.choice?.options.find(y => y.id === x.opt);
      return `<div class="rb-route"${sameChoice && o ? ` data-opt="${x.opt}" ${x.opt === active ? "" : "hidden"}` : ""}>${o ? `<span class="rb-lbl" style="--c:${o.color}">${esc(o.label)}</span>` : ""}<ul>${x.hw.map(h => `<li data-hw="${esc(h)}"><i></i><b>${esc(h)}</b><span>확인 중</span></li>`).join("")}${r.park ? `<li data-hw="park"><i></i><b>${esc(r.park)}</b><span>확인 중</span></li>` : ""}</ul></div>`; }).join("")}</div>`;
}
const fmtChecked = iso => { try { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(iso)).map(x => [x.type, x.value])); return `${p.month}/${p.day} ${p.hour}:${p.minute} 확인`; } catch { return ""; } };
function fillRoads(id, data) {
  for (const box of document.querySelectorAll(`.roadbox[data-roads="${id}"]`)) {
    if (!data || !data.hw) { box.hidden = true; continue; }
    box.querySelector(".rb-t").textContent = data.checkedAt ? fmtChecked(data.checkedAt) : "";
    for (const li of box.querySelectorAll("li[data-hw]")) {
      const k = li.dataset.hw, v = k === "park" ? data.park : data.hw[k];
      li.className = !v ? "unk" : v.ok ? "ok" : "warn";
      li.querySelector("span").textContent = !v ? "정보 없음" : v.ok ? String(v.text || "제한 없음") : String(v.text || "제한 있음");
    }
    box.hidden = false;
  }
}
async function liveRoads(ids) {
  try { const db = await window.claude.use("db"); if (!db) return;
    for (const id of ids) db.doc("roads/" + id).onSnapshot(snap => { if (snap.exists) fillRoads(id, snap.data()); }, () => { });
  } catch { }
}
/* GitHub 페이지: 예약 작업이 저장소에 올리는 data/roads-live.json을 읽어요 (30분마다 다시) */
function fileRoads(ids) {
  const pull = () => fetch("data/roads-live.json?t=" + Date.now(), { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => { if (j) for (const id of ids) if (j[id]) fillRoads(id, j[id]); }).catch(() => { });
  pull(); setInterval(() => { if (!document.hidden) pull(); }, 30 * 60 * 1000);
}
function watchRoads() {
  const ids = [...new Set([...document.querySelectorAll(".roadbox[data-roads]")].map(b => b.dataset.roads))];
  for (const id of ids) fillRoads(id, (T.roads || {})[id] || null);
  if (Date.now() >= Date.parse("2027-01-09T00:00:00-08:00")) { if (window.claude?.use) liveRoads(ids); else fileRoads(ids); }
  for (const sec of document.querySelectorAll("section.roads")) {
    const empty = !sec.querySelector(".roadbox:not([hidden])") && !sec.querySelector(".links a");
    sec.hidden = empty;
    if (empty) sec.closest(".day")?.querySelector(`.tabs a[data-to="${sec.id}"]`)?.remove();
  }
}
const dirURL = q => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);
const lotsHTML = (lots, active) => { let g0 = null; return `<ul class="lots">${lots.map(l => { const oa = l.opt ? ` data-opt="${l.opt}" ${l.opt === active ? "" : "hidden"}` : ""; const gh = l.g && l.g !== g0 ? `<li class="lg"${oa}>${esc(l.g)}</li>` : ""; g0 = l.g || g0; return `${gh}<li${oa}${l.nolink ? ' class="none"' : ""}><div class="lt">${l.k ? `<i class="lk${/무료/.test(l.k) ? " free" : ""}">${esc(l.k)}</i>` : ""}<b>${esc(l.n)}</b>${l.fee ? `<em class="fee">${esc(l.fee)}</em>` : ""}${l.d ? `<span>${esc(l.d)}</span>` : ""}</div>${l.nolink ? "" : `<a href="${esc(dirURL(l.ll ? l.ll.join(",") : l.q))}" target="_blank" rel="noopener">길찾기 ↗</a>`}</li>`; }).join("")}</ul>`; };
function sectionHTML(day, s, active) {
  const id = `${day.id}-${s.type}`;
  switch (s.type) {
    case "map": return mapSec(day, s, active);
    case "meals": {
      const meals = MEAL_ORDER.filter(m => s.groups.some(g => g.tag === m)), cur = meals[0];
      const grp = g => `<div class="mealgrp"${g.opt ? ` data-opt="${g.opt}" ${g.opt === active ? "" : "hidden"}` : ""}><div class="mealhead"><span class="mealtag">${esc(g.tag)}</span>${esc(g.detail)}</div>${g.empty ? `<p class="empty">${esc(g.empty)}</p>` : ""}${g.note ? `<p class="mealnote">${esc(g.note)}</p>` : ""}${g.label ? `<p class="altlabel${g.label === "확정" ? " fixed" : ""}">${esc(g.label)}</p>` : ""}${(g.items || []).map(food).join("")}${g.alt ? `<p class="altlabel">${esc(g.altLabel || "대안")}</p>${g.alt.map(food).join("")}` : ""}</div>`;
      return `<section class="sec" id="${id}" data-tab="${s.label}"><h2>${s.label}</h2>${meals.length > 1 ? `<div class="mealswitch" role="tablist" aria-label="식사">${meals.map(m => `<button role="tab" data-meal="${m}" aria-selected="${m === cur}">${m}</button>`).join("")}</div>` : ""}${meals.map(m => `<div class="mealpane" data-meal-pane="${m}" ${m === cur ? "" : "hidden"}>${s.groups.filter(g => g.tag === m).map(grp).join("")}</div>`).join("")}</section>`;
    }
    case "photos": return `<section class="sec" id="${id}" data-tab="${s.label}"><h2>${s.label}</h2><div class="gal">${s.items.map(p => p.group ? `<h3 class="galh">${esc(p.group)}</h3>` : `<figure${p.opt ? ` data-opt="${p.opt}" ${p.opt === active ? "" : "hidden"}` : ""}><a href="${esc(p.info || p.url)}" target="_blank" rel="noopener">${img(p.src, p.cap)}<figcaption>${esc(p.cap)} ↗</figcaption></a></figure>`).join("")}</div></section>`;
    default: return `<section class="sec txt" id="${id}" data-tab="${s.label}"><h2>${s.label}</h2>${s.lots ? lotsHTML(s.lots, active) : ""}${s.cards ? s.cards.map(c => `<div class="gcard"${c.opt ? ` data-opt="${c.opt}"` : ""}><h3>${esc(c.n)}</h3><dl>${c.items.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>${c.ko ? `<a class="kolink" href="${esc(c.ko[1])}" target="_blank" rel="noopener">한국어 설명 · ${esc(c.ko[0])} ↗</a>` : ""}</div>`).join("") : ""}${(s.text || []).map(t => `<p>${esc(t)}</p>`).join("")}${s.list ? `<ol class="glist">${s.list.map(t => `<li>${esc(t)}</li>`).join("")}</ol>` : ""}${(s.images || []).map(f => `<figure class="mapimg">${f.title ? `<h3>${esc(f.title)}</h3>` : ""}${f.pins ? `<div class="pinwrap">${img(f.src, f.alt)}${f.pins.map(([n, x, y]) => `<span class="fpin${/^[↑↓←→]$/.test(n) ? " arw" : ""}" style="left:${x}%;top:${y}%">${esc(n)}</span>`).join("")}</div>` : img(f.src, f.alt)}${f.cap ? `<figcaption>${esc(f.cap)}</figcaption>` : ""}</figure>`).join("")}${s.links?.filter(l => !isRoadLink(l)).length ? `<div class="links">${s.links.filter(l => !isRoadLink(l)).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>` : ""}</section>`;
  }
}
function dayHTML(day) {
  const active = day.choice ? (store.get("route-" + day.id) || day.choice.options[0].id) : "x";
  const idx = T.calendar.findIndex(c => c[0] === day.id), prev = T.calendar[idx - 1], next = T.calendar[idx + 1];
  const secs = day.sections.filter(x => x.type !== "cost").filter(x => !(x.type === "prep" && !(x.text || []).length && !x.list && !(x.cards || []).length && !(x.links || []).filter(l => !isRoadLink(l)).length)).sort((x, y) => SECTION_ORDER.indexOf(x.type) - SECTION_ORDER.indexOf(y.type));
  const roads = roadsSec(day, active);
  const order = [...(roads ? ["도로"] : []), "일정", ...secs.map(s => s.label)];
  const main = [roads, scheduleSec(day, active)];
  const side = secs.map(s => sectionHTML(day, s, active));
  const tabIds = { 도로: `${day.id}-roads`, 일정: `${day.id}-plan`, 지도: `${day.id}-map` };
  for (const s of day.sections) if (!tabIds[s.label]) tabIds[s.label] = `${day.id}-${s.type}`;
  return `<article class="day" id="${day.id}" data-day="${day.id}"${PZ[day.id] ? ` style="--pz:${PZ[day.id]}"` : ""}><div class="day-gap" aria-hidden="true"></div>
    <header class="daybar"><div class="row1"><button class="backbtn" data-histback aria-label="뒤로 가기"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 3L2.5 8 7 13M3 8h10.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="menubtn" data-sheet aria-haspopup="dialog" aria-label="날짜 메뉴"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4h11M2.5 8h11M2.5 12h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button><a class="ticketbtn" href="#passes${day.id.slice(1)}">패스</a><div class="dategroup">
      <button class="arrow" data-go="${prev?.[0] || (T.overview ? "trip" : "")}" ${prev && T.days[prev[0]] || !prev && T.overview ? "" : "disabled"} aria-label="이전 날짜"><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <span class="datebtn"><span class="dt">${md(day.date)} ${esc(T.calendar[idx][2])} · ${esc(day.city)}</span></span>
      <button class="arrow" data-go="${next?.[0] || ""}" ${next && T.days[next[0]] ? "" : "disabled"} aria-label="다음 날짜"><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>
      <nav class="tabs${order.length > 6 ? " many" : ""}" aria-label="${md(day.date)} 섹션">${order.map(l => `<a href="#${tabIds[l]}" data-to="${tabIds[l]}">${esc(l)}</a>`).join("")}</nav></header>
    <figure class="cover">${img(day.cover.src, day.cover.alt)}<figcaption><p class="dno">DAY ${String(day.no).padStart(2, "0")} · ${md(day.date)} ${esc(day.dow)}${(T.checkout || []).includes(day.id) ? `<span class="badge b-co">체크아웃</span>` : ""}</p><h1>${esc(day.title)}</h1></figcaption></figure>
    <div class="day-inner"><div class="col-main">${main.join("")}</div><div class="col-side">${side.join("")}</div></div></article>`;
}


/* ---------- 첫 화면: 전체 경로 지도 + 날짜별 이동 ---------- */
function sumHTML() {
  const S = T.summary; if (!S) return "";
  const n = S.stays.reduce((t, x) => t + x[1], 0), cities = [...new Set(S.stays.map(x => x[0]))];
  return `<p class="ovtext"><b>${n}박 ${n + 1}일</b> 동안 <b>${S.kmApprox ? "약 " : ""}${S.km}km</b>${S.kmNote ? `(${esc(S.kmNote)})` : ""}를 운전해요. ${esc(S.lead || "")}<b>${S.sights.length}곳</b>을 구경하고, <b>${cities.length}개 도시</b>에서 자요.</p><p class="ovstay">${S.stays.map(([c, k]) => `<span>${esc(c)} <b>${k}박</b></span>`).join("")}</p>`;
}
function overviewHTML() {
  const O = T.overview, pr = projector(O.bounds), P = pr.p;
  let s = `<svg viewBox="0 0 ${pr.W} ${pr.H}" role="img" aria-label="전체 여행 경로 지도"><rect width="${pr.W}" height="${pr.H}" fill="var(--land)"/><image href="${O.src}" x="0" y="0" width="${pr.W}" height="${pr.H}" preserveAspectRatio="none"/>`;
  /* 도시 사이 이동만 한 줄로 이어서 그린다(당일 왕복·시내 이동은 빼서 꼬리·끊김이 없게) */
  const all = [];
  for (const [id] of T.calendar) {
    const d = T.days[id]; if (!d || !d.map || (O.skip || []).includes(id)) continue;
    const o = plansOf(d)[0], st = stopsOf(o, d).filter(k => T.places[k]);
    all.push(T.places[st[0]].ll, ...((O.paths || {})[id] || o.path || st.map(k => T.places[k].ll)), T.places[st[st.length - 1]].ll);
  }
  const pl = all.map(P).map(p => p.join(",")).join(" ");
  s += `<polyline points="${pl}" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/><polyline points="${pl}" fill="none" stroke="var(--A)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const q of O.pins) {
    const [x, y] = P(T.places[q.at].ll), sd = q.side || "e";
    const lx = sd === "w" ? x - 9 : sd === "e" ? x + 9 : x, ly = sd === "n" ? y - 18 : sd === "s" ? y + 16 : y - 3, an = sd === "w" ? "end" : sd === "e" ? "start" : "middle";
    s += `<a href="#${q.day}" data-day-link="${q.day}" class="ovpin"><circle cx="${x}" cy="${y}" r="5.5" fill="var(--ink)" stroke="#fff" stroke-width="2"/><text class="svg-lab" x="${lx}" y="${ly}" text-anchor="${an}">${esc(q.name)}</text><text class="svg-when" x="${lx}" y="${ly + 12}" text-anchor="${an}">${esc(q.when)}</text></a>`;
  }
  s += `<g transform="translate(${pr.W - 22},24)"><path d="M0,-12 L5,5 L0,2 L-5,5Z" fill="var(--ink)"/><text class="svg-lab" y="18" text-anchor="middle">N</text></g></svg>`;
  const list = T.calendar.map(([id, iso, dw]) => { const d = T.days[id]; return `<li><a href="#${id}" data-day-link="${id}"><span class="ovd"><b>${md(iso)}</b> ${esc(dw)}</span><span class="ovm">${esc(T.moves?.[id] || d?.title || "")}${(T.checkout || []).includes(id) ? ` <span class="badge b-co">체크아웃</span>` : ""}</span><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a></li>`; }).join("");
  return `<article class="day ov" id="trip" data-day="trip"><div class="day-gap" aria-hidden="true"></div>
    <header class="daybar"><div class="row1"><button class="backbtn" data-histback aria-label="뒤로 가기"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M7 3L2.5 8 7 13M3 8h10.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="menubtn" data-sheet aria-haspopup="dialog" aria-label="날짜 메뉴"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4h11M2.5 8h11M2.5 12h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button><a class="ticketbtn" href="#tickets">패스</a><div class="dategroup">
      <button class="arrow" disabled aria-label="이전 날짜"><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <span class="datebtn"><span class="dt">전체 일정</span></span>
      <button class="arrow" data-go="${loaded[0][0]}" aria-label="다음 날짜"><svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div></header>
    <div class="ovhead"><p class="dno">2027. 1. 10 – 1. 25 · 16일</p><h1>뚜오니네 미국서부여행</h1></div>
    <div class="day-inner"><div class="col-main"><section class="sec" id="trip-map" data-tab="전체"><h2>전체 지도</h2>${sumHTML()}<div class="mapcard ovmap">${s}</div></section></div>
    <div class="col-side"><section class="sec" id="trip-list" data-tab="날짜"><h2>날짜별 이동</h2><ol class="ovlist">${list}</ol></section></div></div></article>`;
}

/* ---------- 티켓 화면 · 전체 티켓 · 배지 도감 ---------- */
const tkTabs = (n, on) => `<nav class="tk-tabs" aria-label="패스: 티켓과 배지"><a href="#passes${n}" ${on === "t" ? 'aria-current="true"' : ""}>${md(T.days["d" + n].date)} 티켓</a><a href="#tickets" ${on === "a" ? 'aria-current="true"' : ""}>전체 티켓</a><a href="#badges" ${on === "b" ? 'aria-current="true"' : ""}>배지 도감</a></nav>`;
const rowRef = (dayId, pred) => { const d = T.days[dayId]; if (!d) return []; const pre = d.choice && d.rows ? d.rows.map((r, i) => [{ id: "p", label: "" }, r, i]) : []; return [...pre, ...(d.choice ? d.choice.options.flatMap(o => o.rows.map((r, i) => [o, r, i])) : d.rows.map((r, i) => [null, r, i]))].filter(([, r]) => pred(r)); };
const whereLinks = (dayId, pred, withDate) => rowRef(dayId, pred).map(([o, r, i]) => `<a href="#${dayId}-${o ? o.id : "x"}-r${i}" data-back="${o && o.id !== "p" ? o.id : ""}">${withDate ? md(T.days[dayId].date) + " " : ""}${o && o.label ? esc(o.label) + " " : ""}${esc(r.t)} 일정 보기 ›</a>`).join("");
const cal = id => T.calendar.find(c => c[0] === id);
const dayIds = loaded.map(c => c[0]);
/* 모든 티켓: 예약(행에서 참조된 날짜) + 날짜별 공용 패스(C3 등) */
function allTickets() {
  const L = Object.entries(T.bookings).map(([id, b]) => ({ id, b, days: dayIds.filter(d => rowRef(d, r => r.booking === id).length) }));
  const seen = new Set();
  for (const d of dayIds) for (const p of T.days[d].passes || []) { if (seen.has(p)) continue; seen.add(p); L.push({ id: null, b: p, days: dayIds.filter(x => (T.days[x].passes || []).includes(p)) }); }
  const key = t => (t.days[0] || "d99") + (bigTime(t) || "99");
  return L.sort((a, b) => key(a).localeCompare(key(b)));
}
const bigTime = ({ id, b, days }) => { const m = (b.slot || "").match(/\b(\d{1,2}:\d{2})\b/); if (m) return m[1]; const r = id && days[0] && rowRef(days[0], r => r.booking === id)[0]; const n = r && String(r[1].t).match(/\d{1,2}:\d{2}/); return n ? n[0] : ""; };
const headCount = p => { if (!p) return ""; let m = p.match(/(\d+)\s*(매|장)/); if (m) return m[1] + m[2]; m = p.match(/가족\s*(\d+)\s*인/); if (m) return m[1] + "인"; m = p.match(/성인\s*(\d+).*어린이\s*(\d+)/); return m ? +m[1] + +m[2] + "인" : ""; };
const dateLabel = days => !days.length ? "미정" : days.length === 1 ? `${md(cal(days[0])[1])} ${cal(days[0])[2]}` : `${md(cal(days[0])[1])}–${md(cal(days.at(-1))[1]).split("/")[1]}`;
/* 실물 QR: 데이터의 qr 필드(이미지 경로 1개 또는 여러 개). 누르면 크게 */
const QR_OPEN = Date.parse("2027-01-09T00:00:00-08:00");
const qrLock = () => T.qrPrivate && Date.now() < QR_OPEN ? `<span class="qrlock"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 7.2v6.3"/><circle cx="12" cy="16.6" r=".4"/></svg><b>출국 전날 열려요</b></span>` : "";
const qrSlot = (b, sub, f = {}) => { const L = (b.qr || []).map(q => [].concat(q)); return L.length ? `<div class="qrrow"${f.open ? " data-open=\"1\"" : ""} data-title="${esc(b.title)}" data-sub="${esc(sub || "")}" data-date="${esc(f.date || "")}" data-time="${esc(f.time || "")}" data-hc="${esc(f.hc || "")}" data-kind="${f.fly ? "E-TICKET" : "ADMIT"}">${L.map(([u, l], i) => `<figure><button class="qrimg" data-qrzoom="${esc(u)}" data-qrlab="${esc(l || "")}" aria-label="입장 코드 ${i + 1} 크게 보기"><img src="${esc(u)}" alt="입장 코드 ${i + 1}">${f.open ? "" : qrLock()}</button>${l ? `<figcaption>${esc(l)}</figcaption>` : ""}</figure>`).join("")}</div>${!f.open && T.qrPrivate && Date.now() >= QR_OPEN ? `<a class="rlink qrpriv" href="${esc(T.qrPrivate)}" target="_blank" rel="noopener">선명한 QR 보기</a>` : ""}` : ""; };
function passCard(t, withDate) {
  const { id, b, days } = t, tm = bigTime(t), hc = headCount(b.people), fly = /대한항공|KE \d/.test(b.title);
  const links = (id ? days.map(d => whereLinks(d, r => r.booking === id, withDate && days.length > 1)).join("") : "") + (b.link ? `<a href="${esc(b.link[1])}" target="_blank" rel="noopener">${esc(b.link[0])} ↗</a>` : "") + (b.links || []).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("");
  const no = String(allTickets().findIndex(x => x.b === b) + 1).padStart(2, "0");
  return `<article class="pass s-${b.status}"><div class="pass-band"><span>${fly ? "E-TICKET" : "ADMIT"} · 뚜오니네 미국서부</span><span>No.${no}</span></div><div class="pass-main"><h3>${esc(b.title)} <span class="pill p-${b.status}">${STATUS[b.status]}</span></h3>
    <dl class="pass-grid"><div><dt>날짜</dt><dd>${dateLabel(days)}</dd></div><div><dt>시간</dt><dd>${tm || "자유"}</dd></div>${hc ? `<div><dt>인원</dt><dd>${hc}</dd></div>` : ""}</dl></div>
    <div class="pass-cut" aria-hidden="true"></div><div class="pass-stub">${qrSlot(b, dateLabel(days) + (tm ? " · " + tm : ""), { date: dateLabel(days), time: tm, hc, fly })}${b.slot ? `<p class="slot">${esc(b.slot)}</p>` : ""}${b.people ? `<p class="ppl">${esc(b.people)}</p>` : ""}${b.note ? `<p>${esc(b.note)}</p>` : ""}${b.items ? `<table class="ptab">${b.items.map(([n, q, c]) => `<tr><td>${esc(n)}</td><td>${esc(q)}</td><td>${esc(c)}</td></tr>`).join("")}${b.total ? `<tr class="tot"><td>${esc(b.total[0])}</td><td></td><td>${esc(b.total[1])}</td></tr>` : ""}</table>` : ""}${b.steps ? `<ul class="psteps">${b.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${links ? `<div class="where">${links}</div>` : ""}</div></article>`;
}
const missionRow = (id, b) => `<a class="mrow" href="#badges" data-badge="${id}"><span class="mico" style="--bc:${b.color || "#9a7400"}">${b.icon || "⭐"}</span><span><b>${esc(b.title)}</b><small>${esc(b.time)} · ${b.kind === "mission" ? "어린이 미션" : "배지 미션"}</small></span><span class="mgo">도감 ›</span></a>`;
function ticketHTML(day) {
  const n = day.id.slice(1);
  const tks = allTickets().filter(t => t.days.includes(day.id) && t.b.status !== "free");
  const free = allTickets().filter(t => t.days.includes(day.id) && t.b.status === "free");
  const bdg = Object.entries(T.badges).filter(([, b]) => b.day === day.id);
  return `<section class="ticket" id="passes${n}" aria-label="${md(day.date)} 패스 · 티켓"><div class="tk-top"><a href="#${day.id}" data-back>‹ 일정으로</a>${tkTabs(n, "t")}</div><div class="tk-body">
    <h1>${md(day.date)} 티켓</h1><p class="fam">가족 ${T.family.adults + T.family.kids}명 · 성인 ${T.family.adults} · 어린이 ${T.family.kids}</p>
    ${tks.length ? "" : `<p class="nobook">이날 필요한 티켓은 없어요.</p>`}
    ${tks.map(t => passCard(t)).join("")}
    ${free.length ? `<h2 class="tgroup">무료·예약 없음</h2>${free.map(t => freeRow(t)).join("")}` : ""}
    ${bdg.length ? `<h2 class="tgroup">배지·미션</h2>${bdg.map(([id, b]) => missionRow(id, b)).join("")}` : ""}
</div></section>`;
}
const freeRow = t => `<div class="frow"><div><b>${esc(t.b.title)}</b><small>${dateLabel(t.days)}${t.b.slot ? " · " + esc(t.b.slot) : ""}</small>${t.b.note ? `<p>${esc(t.b.note)}</p>` : ""}</div></div>`;
const TGROUPS = [["준비 필요", ["pending", "planned", "unverified", "none"]], ["예매 완료", ["booked"]], ["당일 현장", ["onsite", "target"]]];
function ticketsHTML(dayId) {
  const all = allTickets();
  const g = TGROUPS.map(([label, st]) => [label, all.filter(t => st.includes(t.b.status))]);
  const free = all.filter(t => t.b.status === "free");
  return `<div class="tk-top"><a href="#${dayId}" data-back>‹ 일정으로</a>${tkTabs(dayId.slice(1), "a")}</div><div class="tk-body">
    <h1>전체 티켓</h1><p class="fam">1/10–1/25 · 가족 ${T.family.adults + T.family.kids}명</p>
    <div class="tsum">${g.map(([l, L], i) => `<a href="#tg${i}" data-tg="tg${i}" class="${i === 0 && L.length ? "warn" : ""}"><b>${L.length}</b>${l}</a>`).join("")}<a href="#tg3" data-tg="tg3"><b>${free.length}</b>무료</a></div>
    ${g.map(([l, L], i) => L.length ? `<h2 class="tgroup" id="tg${i}">${l} <span>${L.length}</span></h2>${L.map(t => passCard(t, true)).join("")}` : "").join("")}
    <h2 class="tgroup" id="tg3">무료·예약 없음 <span>${free.length}</span></h2>${free.map(t => freeRow(t)).join("")}
</div>`;
}
function badgeCard(id, b) {
  const c = cal(b.day), got = store.get(`badge:${id}:got`) === "1";
  const done = b.steps.filter((_, i) => store.get(`badge:${id}:${i}`) === "1").length;
  const goto = whereLinks(b.day, r => r.mission === id);
  return `<article class="bcard${got ? " got" : ""}" id="bg-${id}"><div class="bhead"><span class="mico" style="--bc:${b.color || "#9a7400"}">${b.icon || "⭐"}</span><span class="bdate">${md(c[1])} ${c[2]}</span><span class="btime">${esc(b.time)}</span>${b.kind === "badge" ? `<span class="bstate">${got ? "배지 받음" : done === b.steps.length ? "준비 끝" : `준비 ${done}/${b.steps.length}`}</span>` : `<span class="bstate">${done}/${b.steps.length}</span>`}</div>
    <h3>${esc(b.title)}</h3><p class="bwho">${esc(b.who)}</p><p>${esc(b.note)}</p>
    <ul class="steps">${b.steps.map((t, i) => `<li><label><input type="checkbox" data-step="${id}:${i}" ${store.get(`badge:${id}:${i}`) === "1" ? "checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul>
    ${b.kind === "badge" ? `<label class="gotbtn"><input type="checkbox" data-got="${id}" ${got ? "checked" : ""}><span>실제 배지 받음</span></label>` : ""}
    <div class="where">${(() => { const dl = b.download || b.jr?.files?.[0]; return dl ? `<a href="${esc(dl[1])}" target="_blank" rel="noopener">${esc(pdfLabel(dl[0], dl[1]))}${/\.zip($|[?#])/i.test(dl[1]) ? " ↓" : " ↗"}</a>` : ""; })()}${b.link ? `<a href="${esc(b.link[1])}" target="_blank" rel="noopener">${esc(b.link[0])} ↗</a>` : ""}${goto}</div></article>`;
}
const medal = (id, b, n) => { const got = store.get(`badge:${id}:got`) === "1"; return `<a class="medal${got ? " got" : ""}${b.kind === "mission" ? " mis" : ""}" href="#badges" data-badge="${id}" style="--bc:${b.color || "#9a7400"}"><span class="disc"><span class="em">${b.icon || "⭐"}</span>${got ? "" : `<span class="q" aria-hidden="true">?</span>`}</span><small class="no">No.${String(n).padStart(2, "0")}</small><b>${esc(b.short || b.title)}</b></a>`; };
function badgesHTML(dayId) {
  const all = Object.entries(T.badges).sort((a, b) => a[1].day.localeCompare(b[1].day));
  const bad = all.filter(([, b]) => b.kind === "badge"), mis = all.filter(([, b]) => b.kind === "mission");
  return `<div class="tk-top"><a href="#${dayId}" data-back>‹ 일정으로</a>${tkTabs(dayId.slice(1), "b")}</div><div class="tk-body">
    <div class="dexbook"><div class="hd"><span class="em" aria-hidden="true">🧭</span><div class="k">BADGE BOOK · WEST 2027</div><h1>서빈이 배지 도감</h1><p class="sub">미국 서부에서 모으는 배지 ${bad.length}종</p></div><div class="dex">${bad.map(([id, b], i) => medal(id, b, i + 1)).join("")}</div></div>
    <h2 class="bgroup">어린이 미션</h2><div class="dexbook"><div class="dex">${mis.map(([id, b], i) => medal(id, b, bad.length + i + 1)).join("")}</div></div>
    <h2 class="bgroup">레인저 책자</h2><div class="books">${bad.filter(([, b]) => b.jr).map(([id, b]) => { const c = cal(b.day), j = b.jr; return `<details class="brow"><summary><span class="mico" style="--bc:${b.color || "#9a7400"}">${b.icon || "⭐"}</span><span class="bt"><b>${esc(b.short || b.title)}</b><small>${md(c[1])} ${c[2]}</small></span><span class="bst${j.files.length && !j.chip ? " has" : ""}">${esc(j.chip || (j.files.length ? "책자 있음" : j.onsite || ""))}</span></summary><div class="bbody"><p><em>나이</em>${esc(j.age)}</p><p><em>받는 법</em>${esc(j.how)}</p>${j.files.length ? `<div class="bfiles">${j.files.map(([l, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(pdfLabel(l, u))}${/\.zip($|[?#])/i.test(u) ? " ↓" : " ↗"}</a>`).join("")}</div>` : ""}${j.mail ? `<p class="bmailh"><em>주고받은 메일</em></p>${qrSlot({ qr: j.mail, title: (b.short || b.title) + " 레인저 메일" }, "", { open: true })}` : ""}</div></details>`; }).join("")}</div>
    <h2 class="bgroup">준비할 것</h2>${bad.map(([id, b]) => badgeCard(id, b)).join("")}${mis.map(([id, b]) => badgeCard(id, b)).join("")}</div>`;
}

/* ---------- 날짜 목록 ---------- */
function sheetHTML() {
  const co = id => (T.checkout || []).includes(id) ? `<span class="badge b-co">체크아웃</span>` : "";
  return `<div class="sheet menu" id="datesheet" role="dialog" aria-modal="true" aria-label="날짜 메뉴"><div class="scrim" data-close></div><nav class="panel"><div class="mhead"><b>뚜오니네 미국서부여행</b><button class="mclose" data-close aria-label="닫기"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div>
    ${T.overview ? `<a href="#trip" data-day-link="trip" class="mtop"><span class="me" aria-hidden="true">🗺️</span>전체 일정 · 지도</a>` : ""}
    <div class="mdays">${T.calendar.map(([id, iso, dw, city]) => `<a href="#${id}" class="${T.days[id] ? "" : "off"}" data-day-link="${id}"><span class="dd">${md(iso)}</span><span class="dw">${dw}</span><span class="mv">${esc(T.moves?.[id] || city)}</span></a>`).join("")}</div>
    <div class="mlinks"><a href="#tickets" data-close>전체 티켓</a><a href="#badges" data-close>배지 도감</a></div></nav></div>`;
}

/* ---------- 조립과 동작 ---------- */
const root = document.getElementById("app");
root.innerHTML = (T.overview ? overviewHTML() : "") + loaded.map(c => dayHTML(T.days[c[0]])).join("") + `<div class="endpad"></div>` + loaded.map(c => ticketHTML(T.days[c[0]])).join("") + `<section class="ticket" id="tickets" aria-label="전체 티켓"></section><section class="ticket" id="badges" aria-label="배지 도감"></section>` + sheetHTML();
/* 섹션 제목 앞 이모지(탭 이름에는 넣지 않음) */
const SEC_EMOJI = { 도로: "🚗", 일정: "🗓️", 지도: "🗺️", "준비·주의": "🎒", 충전: "⚡", 주차: "🅿️", 식사: "🍽️", 사진: "📷", "예상 비용": "💵", "관람 안내": "🧭", "층별 동선": "🏛️", "출국 안내": "✈️" };
for (const sec of root.querySelectorAll(".day section[data-tab]")) { const h = sec.querySelector(":scope>h2"), e = SEC_EMOJI[sec.dataset.tab]; if (h && e) h.insertAdjacentHTML("afterbegin", `<span class="sec-em" aria-hidden="true">${e}</span>`); }
const board = document.getElementById("badges");
const tkAll = document.getElementById("tickets");
const drawTickets = () => { const y = tkAll.scrollTop; tkAll.innerHTML = ticketsHTML(lastDay); tkAll.scrollTop = y; };
const drawBoard = () => { const y = board.scrollTop; board.innerHTML = badgesHTML(lastDay); board.scrollTop = y; };
/* 월렛 스타일 입장 코드 보기: 옆으로 넘겨 여러 장 */
const XSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
function openWallet(btn) {
  const row = btn.closest(".qrrow"), items = [...row.querySelectorAll("[data-qrzoom]")], i0 = items.indexOf(btn);
  const col = getComputedStyle(btn.closest(".pass") || document.body).getPropertyValue("--sk").trim() || "#1b2a33";
  const v = document.createElement("div"); v.className = "wallet"; v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true"); v.setAttribute("aria-label", row.dataset.title);
  const D = row.dataset, fname = l => D.kind === "E-TICKET" ? "승객" : /^[A-Z]\d+$/.test(l) ? "좌석" : /\d+ \/ \d+/.test(l) ? "티켓" : "구분";
  v.innerHTML = `<div class="wl-top"><span class="wl-count">${items.length > 1 ? `${i0 + 1} / ${items.length}` : ""}</span><button class="wl-x" data-wlclose aria-label="닫기">${XSVG}</button></div>
    <div class="wl-track">${items.map(b => { const l = b.dataset.qrlab, doc = /\.webp$/.test(b.dataset.qrzoom); return `<article class="wl-card${doc ? " doc" : ""}" style="--wc:${col}">
      <div class="wl-head"><span class="wl-org"><i aria-hidden="true">✦</i>뚜오니네 미국서부</span><span class="wl-hf"><small>날짜</small><b>${esc(D.date)}</b></span></div>
      <div class="wl-primary"><small>${D.kind}</small><b>${esc(D.title)}</b></div>
      <div class="wl-fields">${D.time ? `<span><small>시간</small><b>${esc(D.time)}</b></span>` : ""}${l ? `<span><small>${fname(l)}</small><b>${esc(l)}</b></span>` : ""}${D.hc ? `<span><small>인원</small><b>${esc(D.hc)}</b></span>` : ""}</div>
      <div class="wl-code"><img src="${esc(b.dataset.qrzoom)}" alt="입장 코드" onload="this.parentNode.style.aspectRatio=this.naturalWidth+'/'+this.naturalHeight">${row.dataset.open ? "" : qrLock()}</div></article>`; }).join("")}</div>
    ${items.length > 1 ? `<div class="wl-dots" aria-hidden="true">${items.map((_, k) => `<i class="${k === i0 ? "on" : ""}"></i>`).join("")}</div>` : ""}<button class="qrclose" data-wlclose>닫기</button>`;
  document.body.append(v);
  const tr = v.querySelector(".wl-track"), cards = [...tr.children], cnt = v.querySelector(".wl-count"), dots = [...v.querySelectorAll(".wl-dots i")];
  const center = k => cards[k].offsetLeft - (tr.clientWidth - cards[k].offsetWidth) / 2;
  tr.scrollLeft = center(i0);
  tr.addEventListener("scroll", () => { const mid = tr.scrollLeft + tr.clientWidth / 2; let k = 0, best = 1e9; cards.forEach((c, j) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < best) { best = d; k = j; } }); if (items.length > 1) cnt.textContent = `${k + 1} / ${items.length}`; dots.forEach((d, j) => d.classList.toggle("on", j === k)); }, { passive: true });
  v.querySelector(".wl-x").focus();
}
document.addEventListener("click", e => { const z = e.target.closest("[data-qrzoom]"); if (z) { openWallet(z); return; } if (e.target.closest("[data-wlclose]")) e.target.closest(".wallet")?.remove(); });
document.addEventListener("change", e => { const s = e.target.dataset.step, g = e.target.dataset.got; if (!s && !g) return; store.set(s ? `badge:${s}` : `badge:${g}:got`, e.target.checked ? "1" : "0"); drawBoard(); });

function pick(dayEl, id) {
  store.set("route-" + dayEl.dataset.day, id);
  for (const b of dayEl.querySelectorAll("[data-pick]")) b.setAttribute("aria-pressed", b.dataset.pick === id);
  for (const el of dayEl.querySelectorAll("[data-opt]")) el.hidden = el.dataset.opt !== id;
  const c = dayEl.querySelector(`.plan[data-opt="${id}"]`)?.style.getPropertyValue("--c");
  if (c) dayEl.querySelector(`[id$="-map"]`)?.style.setProperty("--c", c);
  window.TripLive?.draw?.(true);
  spy();
}
const headerH = el => (el.closest(".day")?.querySelector(".daybar")?.offsetHeight || 0);
/* 한 화면에 하루: 현재 날짜만 보이고 좌우로 넘긴다 */
let curDay = null;
const dayIdx = id => T.calendar.findIndex(c => c[0] === id);
function showDay(id) {
  if (!id || id === curDay || !document.getElementById(id)) return false;
  const prev = curDay; curDay = id; if (id !== "trip") lastDay = id;
  for (const d of document.querySelectorAll(".day")) d.classList.toggle("cur", d.id === id);
  const el = document.getElementById(id);
  if (prev && !matchMedia("(prefers-reduced-motion: reduce)").matches) el.animate?.([{ transform: `translateX(${dayIdx(id) > dayIdx(prev) ? 28 : -28}px)`, opacity: .35 }, { transform: "none", opacity: 1 }], { duration: 220, easing: "ease-out" });
  el.querySelector(".daybar").dataset.cur = "";
  drawFnav(id);
  window.TripLive?.draw?.();
  return true;
}
function jump(id, smooth = true) {
  const el = document.getElementById(id); if (!el) return;
  const day = el.closest(".day");
  if (showDay(day.id)) smooth = false;
  const y = el === day ? 0 : el.getBoundingClientRect().top + scrollY - headerH(el) - 14;
  scrollTo({ top: y, behavior: smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto" });
  if (el !== day) { clearTimeout(jump.t); jump.t = setTimeout(() => { const y2 = Math.min(el.getBoundingClientRect().top + scrollY - headerH(el) - 14, document.documentElement.scrollHeight - innerHeight); if (Math.abs(scrollY - y2) > 6) scrollTo({ top: y2, behavior: "auto" }); }, 750); }
}
let spyLock = 0;
function spy() {
  if (spyLock) return;
  for (const day of document.querySelectorAll(".day")) {
    const bar = day.querySelector(".daybar"), line = bar.getBoundingClientRect().bottom + 30;
    let cur = null;
    for (const s of day.querySelectorAll("section[data-tab]")) { if (s.offsetParent === null) continue; if (s.getBoundingClientRect().top <= line) cur = s.id; }
    if (!cur) cur = day.querySelector("section[data-tab]").id;
    if (bar.dataset.cur === cur) continue;
    bar.dataset.cur = cur;
    for (const a of bar.querySelectorAll(".tabs a")) { const on = a.dataset.to === cur; a.setAttribute("aria-current", on); if (on) { const tb = a.parentElement; if (a.offsetLeft < tb.scrollLeft || a.offsetLeft + a.offsetWidth > tb.scrollLeft + tb.clientWidth) tb.scrollLeft = a.offsetLeft - 12; } }
  }
}
// 넓은 화면에선 두 열이라 위치 순서로 계산되도록 섹션 위치 기준 사용
let settle; addEventListener("scroll", () => { if (spyLock) { clearTimeout(settle); settle = setTimeout(() => { spyLock = 0; spy(); }, 160); return; } requestAnimationFrame(spy); }, { passive: true });
const ro = new ResizeObserver(() => spy()); ro.observe(root);
document.addEventListener("load", e => { if (e.target.tagName === "IMG") spy(); }, true);

/* 아래 날짜 넘기기 막대 (사용자 선택 B안, 2026-12-11) */
const fnav = document.createElement("nav"); fnav.className = "fbar"; fnav.setAttribute("aria-label", "날짜 넘기기"); document.body.append(fnav);
function drawFnav(id) {
  const i = dayIdx(id), d = T.days[id], today = window.TripLive?.today();
  const prev = id === "trip" ? null : i > 0 && T.days[T.calendar[i - 1][0]] ? [T.calendar[i - 1][0], md(T.calendar[i - 1][1]) + " " + T.calendar[i - 1][2]] : i === 0 && T.overview ? ["trip", "전체"] : null;
  const nx = id === "trip" ? loaded[0] : T.calendar[i + 1], next = nx && T.days[nx[0]] ? [nx[0], md(nx[1]) + " " + nx[2]] : null;
  const side = (v, c) => v ? `<a class="${c}" href="#${v[0]}" data-go="${v[0]}" aria-label="${c === "l" ? "이전" : "다음"} 날짜 ${esc(v[1])}">${c === "l" ? "<b>‹</b>" : ""}${esc(v[1])}${c === "r" ? "<b>›</b>" : ""}</a>` : `<span class="${c}"></span>`;
  fnav.innerHTML = side(prev, "l") + (today && today !== id ? `<a class="c" href="#${today}" data-go="${today}">오늘로</a>` : `<span class="c">${id === "trip" ? "전체 일정" : `DAY ${String(d.no).padStart(2, "0")}`}</span>`) + side(next, "r");
}
const sheet = document.getElementById("datesheet");
const openSheet = on => { sheet.classList.toggle("open", on); if (on) sheet.querySelector('[aria-current=true],a:not(.off)')?.focus(); };
let savedY = null, lastDay = loaded[0][0], pendingBadge = null;
/* 일정표 안 뒤로 가기: 본 화면 순서를 기억했다가 버튼으로 history.back() */
const NAVK = "navstack";
function navTrack(h) {
  let st; try { st = JSON.parse(sessionStorage.getItem(NAVK) || "[]"); } catch { st = []; }
  if (st.length > 1 && st[st.length - 2] === h) st.pop(); else if (st[st.length - 1] !== h) st.push(h);
  if (st.length > 50) st = st.slice(-50);
  try { sessionStorage.setItem(NAVK, JSON.stringify(st)); } catch { }
  document.body.classList.toggle("canback", st.length > 1);
}
function navPush(u) { history.pushState(null, "", u); navTrack(location.hash.slice(1)); }
function route() {
  const h = location.hash.slice(1);
  navTrack(h);
  const tk = document.querySelectorAll(".ticket");
  tk.forEach(t => t.classList.toggle("open", t.id === h));
  if (h === "tickets") { if (savedY === null) savedY = scrollY; drawTickets(); tkAll.classList.add("open"); document.title = "전체 티켓 · 뚜오니네 미국서부여행"; return; }
  if (h === "badges") { if (savedY === null) savedY = scrollY; drawBoard(); board.classList.add("open"); document.title = "배지 도감 · 뚜오니네 미국서부여행"; if (pendingBadge) { const el = document.getElementById("bg-" + pendingBadge); pendingBadge = null; if (el) { board.scrollTop = el.offsetTop - 120; el.animate?.([{ outline: "3px solid var(--yel)" }, { outline: "3px solid transparent" }], 1800); } } return; }
  if (/^passes\d+$/.test(h)) { lastDay = "d" + h.slice(6); if (savedY === null) savedY = scrollY; document.title = `${md(T.days["d" + h.slice(6)]?.date || "")} 패스 · 뚜오니네 미국서부여행`; return; }
  document.title = "뚜오니네 미국서부여행";
  if (savedY !== null && (h === lastDay || h === "" || /^d\d+$/.test(h) && h === lastDay)) { const y = savedY; savedY = null; requestAnimationFrame(() => scrollTo(0, y)); return; }
  savedY = null;
  if (h === "" && T.overview && curDay) { showDay("trip"); scrollTo(0, 0); return; }
  if (h && document.getElementById(h)) { jump(h, false); return; }
  if (!curDay) showDay(h === "" && T.overview ? "trip" : lastDay);
}
let sw = null;
const NOSWIPE = ".route-map,.mapcard,.mapimg,svg,.gal,.tabs,.mapswitch,.choice,.who-grid,.mealswitch,[data-meal],.sheet,.ticket,input,textarea,[data-noswipe]";
document.addEventListener("touchstart", e => { sw = null; if (e.touches.length !== 1 || e.target.closest(NOSWIPE) || sheet.classList.contains("open") || /^#(passes|tickets|badges)/.test(location.hash)) return; const t = e.touches[0]; sw = { x: t.clientX, y: t.clientY, t: Date.now() }; }, { passive: true });
document.addEventListener("touchend", e => {
  if (!sw) return; const t = e.changedTouches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y, dt = Date.now() - sw.t; sw = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6 || dt > 700) return;
  const i = dayIdx(curDay), nx = T.calendar[i + (dx < 0 ? 1 : -1)];
  if (i === 0 && dx > 0 && T.overview) { navPush("#trip"); jump("trip", false); return; }
  if (!nx || !T.days[nx[0]]) return;
  navPush("#" + nx[0]); jump(nx[0], false);
}, { passive: true });
document.addEventListener("click", e => {
  const tg = e.target.closest("[data-tg]"); if (tg) { e.preventDefault(); const el = document.getElementById(tg.dataset.tg); if (el) tkAll.scrollTo({ top: el.offsetTop - 70, behavior: "smooth" }); return; }
  const bl = e.target.closest("[data-badge]"); if (bl) { pendingBadge = bl.dataset.badge; if (location.hash === "#badges") { e.preventDefault(); route(); } return; }
  const mb = e.target.closest("[data-meal]");
  if (mb) { const sec = mb.closest("section"); for (const b of sec.querySelectorAll("[data-meal]")) b.setAttribute("aria-selected", b === mb); for (const p of sec.querySelectorAll("[data-meal-pane]")) p.hidden = p.dataset.mealPane !== mb.dataset.meal; return; }
  if (e.target.closest("[data-histback]")) { e.preventDefault(); history.back(); return; }
  const t = e.target.closest("[data-pick],[data-go],[data-sheet],[data-close],[data-day-link],.tabs a,[data-back]");
  if (!t) return;
  if (t.dataset.pick) { pick(t.closest(".day"), t.dataset.pick); return; }
  if (t.hasAttribute("data-sheet")) { sheet.querySelectorAll("a").forEach(a => a.setAttribute("aria-current", a.dataset.dayLink === t.closest(".day").dataset.day)); openSheet(true); return; }
  if (t.hasAttribute("data-close")) { openSheet(false); return; }
  if (t.dataset.go !== undefined && t.dataset.go) { e.preventDefault(); navPush("#" + t.dataset.go); jump(t.dataset.go); return; }
  if (t.dataset.dayLink) { e.preventDefault(); openSheet(false); navPush("#" + t.dataset.dayLink); jump(t.dataset.dayLink); return; }
  if (t.matches(".tabs a")) { e.preventDefault(); const bar = t.closest(".daybar"); bar.dataset.cur = t.dataset.to; bar.querySelectorAll(".tabs a").forEach(a => a.setAttribute("aria-current", a === t)); spyLock = 1; clearTimeout(settle); settle = setTimeout(() => { spyLock = 0; spy(); }, 1200); history.replaceState(null, "", "#" + t.dataset.to); jump(t.dataset.to); return; }
  if (t.hasAttribute("data-back")) {
    const href = t.getAttribute("href").slice(1);
    if (t.dataset.back) { const d = document.getElementById(href)?.closest(".day"); if (d) pick(d, t.dataset.back); }
    if (href !== lastDay) { e.preventDefault(); savedY = null; document.querySelectorAll(".ticket").forEach(x => x.classList.remove("open")); navPush("#" + href); jump(href, false); const li = document.getElementById(href); li?.animate?.([{ background: "var(--ambbg)" }, { background: "transparent" }], 1600); }
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.querySelector(".wallet")) { document.querySelector(".wallet").remove(); return; } if (e.key === "Escape") { openSheet(false); if (/^#(passes|tickets|badges)/.test(location.hash)) location.hash = lastDay; } });
function toast(msg) { let t = document.getElementById("toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); t.style.cssText = "position:fixed;left:16px;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:70;background:var(--ink);color:var(--bg);padding:12px 14px;border-radius:14px;font-size:14.5px;text-align:center"; document.body.append(t); } t.textContent = msg; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2600); }
/* popstate는 링크 이동과 뒤로·앞으로 가기 모두에서 불린다(pushState로 만든 기록은 hashchange가 안 불림) */
addEventListener("popstate", () => { document.querySelector(".wallet")?.remove(); route(); });
addEventListener("beforeprint", () => { document.querySelectorAll("img[loading=lazy]").forEach(i => i.loading = "eager"); document.querySelectorAll("[data-opt],[data-meal-pane]").forEach(el => { el.dataset.wasHidden = el.hidden ? "1" : ""; el.hidden = false; }); });
addEventListener("afterprint", () => document.querySelectorAll("[data-opt],[data-meal-pane]").forEach(el => { el.hidden = el.dataset.wasHidden === "1"; }));
/* 실시간 일정(live.js·live-ui.js)이 쓰는 연결 고리. 여행 중 앱을 열면 오늘 날짜로 시작한다 */
window.TripApp = { cur: () => curDay, go: id => { navPush("#" + id); route(); }, drawNav: () => { if (curDay) drawFnav(curDay); }, closeSheet: () => openSheet(false), toast };
const startDay = window.TripLive?.startDay(location.hash.slice(1));
if (startDay) history.replaceState(null, "", "#" + startDay);
route(); spy(); watchRoads();
}
