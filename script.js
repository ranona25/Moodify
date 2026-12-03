"use strict";

/* ===== جملة البداية (الشاشة الأولى) ===== */
if (typeof I18N !== "undefined") {
  I18N.ar.tag2 = "موودك مش شرط يحدد اختياراتك، خلي Moodify يسهلهالك.";
  I18N.en.tag2 = "Your mood doesn't have to define your choices. Let Moodify make them easier.";
  delete I18N.ar.tag2_m;
}

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const S = {lang: ["ar", "en"].includes(localStorage.getItem("mf_lang")) ? localStorage.getItem("mf_lang") : "ar", user: null, favs: [], view: "home", mood: 0, mTab: "eg", cat: "dance", mo: "all", mg: "all", ac: "all", playing: null, hist: [], gdr: null, am: "login", qs: null};

/* ===== اللغة والنوع (ذكر / أنثى) ===== */
const MALE = {"قولي":"قول","جربي":"جرب","إنتي":"إنت","انتي":"إنت","ابحثي":"ابحث","حاسة":"حاسس","دوسي":"دوس","خلصتي":"خلصت","كسبتي":"كسبت","خسرتي":"خسرت","اختاري":"اختار","افتحي":"افتح","اكتبي":"اكتب","تستاهلي":"تستاهل","قادرة":"قادر","بتبقي":"بتبقى","مبسوطة":"مبسوط","تعبانة":"تعبان","زهقانة":"زهقان","مخنوقة":"مخنوق"};
const MRE = new RegExp("(?<![\u0600-\u06FF])(" + Object.keys(MALE).join("|") + ")(?![\u0600-\u06FF])", "g");
const isM = () => !!(S.user && S.user.gender == "m");
const G = () => isM() ? "m" : "f";
const gx = s => (S.lang == "ar" && isM() && typeof s == "string") ? s.replace(MRE, w => MALE[w]) : s;
const t = k => { const d = I18N[S.lang] || I18N.ar; const km = (S.lang == "ar" && isM() && d[k + "_m"] != null) ? k + "_m" : k; const v = d[km] != null ? d[km] : (I18N.en[k] != null ? I18N.en[k] : k); return gx(v); };
const L = o => o[S.lang] || o.en;
const mname = m => S.lang == "ar" ? (isM() ? m.am : m.ar) : m.en;
const sname = s => S.lang == "ar" ? s[0] : s[1];
const BR = '<span class="logo-m">M</span><span class="logo-o1">O</span><span class="logo-o2">O</span>DIFY';

/* ===== الاتصال بالسيرفر (ولو مفيش سيرفر بيشتغل محلياً) ===== */
const LS = (k, d) => JSON.parse(localStorage.getItem(k) || d), SV = (k, v) => localStorage.setItem(k, JSON.stringify(v));
async function localApi(p, b){
  const U = LS("mf_users", "{}"); b = b || {}; const e = (b.email || "").trim().toLowerCase(), me = localStorage.getItem("mf_me"), fk = "mf_favs_" + me;
  const h = x => btoa(unescape(encodeURIComponent(x))), pub = (m, u) => ({email: m, name: u.name, gender: u.gender || "f"});
  if (p == "register") { if (!b.name || !e.includes("@") || (b.password || "").length < 6) return {error: "invalid"}; if (U[e]) return {error: "exists"}; U[e] = {name: b.name, pw: h(b.password), gender: b.gender == "m" ? "m" : "f"}; SV("mf_users", U); localStorage.setItem("mf_me", e); return {user: pub(e, U[e]), favs: []}; }
  if (p == "login") { if (!U[e] || U[e].pw != h(b.password || "")) return {error: "bad"}; localStorage.setItem("mf_me", e); return {user: pub(e, U[e]), favs: LS("mf_favs_" + e, "[]")}; }
  if (p == "logout") { localStorage.removeItem("mf_me"); return {ok: true}; }
  if (p == "me") { if (!me || !U[me]) return {user: null}; return {user: pub(me, U[me]), favs: LS(fk, "[]")}; }
  if (p == "forgot") { if (U[e]) { U[e].code = String(100000 + Math.floor(Math.random() * 900000)); SV("mf_users", U); return {ok: true, code: U[e].code}; } return {ok: true}; }
  if (p == "reset") { if (!U[e] || !U[e].code || U[e].code != String(b.code) || (b.password || "").length < 6) return {error: "bad"}; U[e].pw = h(b.password); delete U[e].code; SV("mf_users", U); return {ok: true}; }
  if (p == "fav") { let f = LS(fk, "[]"); f = f.some(x => x.id == b.item.id) ? f.filter(x => x.id != b.item.id) : [b.item, ...f]; SV(fk, f); return {favs: f}; }
  return {reply: null};
}
const api = async (p, b) => { try { const r = await fetch("/api/" + p, {method: b ? "POST" : "GET", headers: {"Content-Type": "application/json"}, body: b ? JSON.stringify(b) : undefined}); return await r.json(); } catch (e) { return localApi(p, b); } };
const audio = new Audio();
let cleanup = null;
const reg = {};

/* ===== خلفية المجرة المتحركة ===== */
(function(){
  const c = $("#galaxy"), x = c.getContext("2d"); let W, H, st = [], sh = null;
  const rs = () => { W = c.width = innerWidth; H = c.height = innerHeight; st = Array.from({length: Math.min(260, W * H / 5500 | 0)}, () => ({x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.7 + .2, v: Math.random() * .22 + .03, p: Math.random() * 6.28, h: Math.random() < .3 ? 200 : 260})); };
  addEventListener("resize", rs); rs();
  (function f(){
    x.clearRect(0, 0, W, H);
    for (const s of st) { s.p += .03; s.y += s.v; if (s.y > H) { s.y = 0; s.x = Math.random() * W; } x.fillStyle = `hsla(${s.h},100%,${80 + Math.sin(s.p) * 15}%,${.5 + Math.sin(s.p) * .4})`; x.beginPath(); x.arc(s.x, s.y, s.r, 0, 6.3); x.fill(); }
    if (!sh && Math.random() < .006) sh = {x: Math.random() * W, y: Math.random() * H * .5, l: 0};
    if (sh) { sh.x += 11; sh.y += 5; sh.l++; const g = x.createLinearGradient(sh.x - 90, sh.y - 40, sh.x, sh.y); g.addColorStop(0, "transparent"); g.addColorStop(1, "#cfe6ff"); x.strokeStyle = g; x.lineWidth = 2; x.beginPath(); x.moveTo(sh.x - 90, sh.y - 40); x.lineTo(sh.x, sh.y); x.stroke(); if (sh.l > 60) sh = null; }
    requestAnimationFrame(f);
  })();
})();

/* ===== تسجيل الدخول ===== */
function setLang(l){ S.lang = l; localStorage.setItem("mf_lang", l); document.documentElement.lang = l; document.documentElement.dir = l == "ar" ? "rtl" : "ltr"; S.user ? shell() : authV(S.am); }
function authV(m){
  S.am = m;
  $("#root").innerHTML = `<div class="aur"></div><button class="lgc" id="lg">${S.lang == "ar" ? "EN" : "AR"}</button><div class="auth"><div class="acard"><h1 class="brand">${BR}</h1><p class="tg">${t("tag2")}</p>
  <div class="tabs"><button id="t1" class="${m == "login" ? "on" : ""}">${t("login")}</button><button id="t2" class="${m == "signup" ? "on" : ""}">${t("signup")}</button></div>
  ${m == "signup" ? `<input id="n" placeholder="${t("name")}" autocomplete="name"><div class="gp"><button data-g="f" class="${S.gdr == "f" ? "on" : ""}">${t("female")}</button><button data-g="m" class="${S.gdr == "m" ? "on" : ""}">${t("male")}</button></div>` : ""}
  <input id="e" type="email" placeholder="${t("email")}" autocomplete="email">${m == "forgot" ? `<input id="c" placeholder="${t("code")}">` : ""}
  <input id="p" type="password" placeholder="${t(m == "forgot" ? "newpass" : "pass")}" autocomplete="${m == "login" ? "current-password" : "new-password"}">
  <div class="err" id="er"></div><button class="pbtn" id="go">${m == "forgot" ? t("reset") : t(m)}</button>
  ${m == "login" ? `<span class="lnk" id="l3">${t("forgot")}</span>` : m == "forgot" ? `<span class="lnk" id="sc">${t("sendcode")}</span><span class="lnk" id="l1">${t("haveAcc")}</span>` : ""}</div></div>`;
  const er = (x, ok) => { $("#er").className = "err" + (ok ? " ok" : ""); $("#er").textContent = x; };
  $("#lg").onclick = () => setLang(S.lang == "ar" ? "en" : "ar");
  $("#t1").onclick = () => authV("login"); $("#t2").onclick = () => authV("signup");
  if ($("#l1")) $("#l1").onclick = () => authV("login"); if ($("#l3")) $("#l3").onclick = () => authV("forgot");
  $$(".gp button").forEach(b => b.onclick = () => { S.gdr = b.dataset.g; $$(".gp button").forEach(x => x.classList.toggle("on", x == b)); });
  if ($("#sc")) $("#sc").onclick = async () => { const r = await api("forgot", {email: $("#e").value}); er(t("codeSent") + (r.code ? " : " + r.code : ""), 1); };
  $("#go").onclick = async () => {
    const b = {email: $("#e").value, password: $("#p").value};
    if (m == "signup") { if (!S.gdr) return er(t("e_gender")); b.name = $("#n").value; b.gender = S.gdr; }
    if (m == "forgot") b.code = $("#c").value;
    const r = await api(m == "forgot" ? "reset" : m == "signup" ? "register" : "login", b);
    if (r.error) return er(t("e_" + r.error));
    if (m == "forgot") { authV("login"); $("#er").className = "err ok"; $("#er").textContent = t("resetDone"); return; }
    S.user = r.user; S.favs = r.favs || []; shell();
  };
}

/* ===== الهيكل العام ===== */
const TABS = ["home", "mood", "music", "movies", "acts", "favs", "ai"];
function shell(){
  closeModal(); audio.pause();
  $("#root").innerHTML = `<header><b class="brand">${BR}</b><nav id="nv">${TABS.map(v => `<button data-v="${v}" class="${v == S.view ? "on" : ""}">${t(v)}</button>`).join("")}</nav><button class="chip" id="lg">${t("lang")}</button><button class="chip" id="lo">${t("logout")}</button></header><main id="vw"></main>`;
  $("#nv").onclick = e => { const v = e.target.dataset.v; if (v) go(v); };
  $("#lg").onclick = () => setLang(S.lang == "ar" ? "en" : "ar");
  $("#lo").onclick = async () => { await api("logout", {}); S.user = null; S.favs = []; audio.pause(); authV("login"); };
  view();
}
function go(v){ S.view = v; closeModal(); $$("#nv button").forEach(b => b.classList.toggle("on", b.dataset.v == v)); view(); scrollTo(0, 0); }
function view(){ ({home: homeV, mood: moodV, music: musicV, movies: moviesV, acts: actsV, favs: favsV, ai: aiV})[S.view](); }

/* ===== مساعدات ===== */
const isFav = id => S.favs.some(f => f.id == id);
const mv = i => { const m = MOVIES[i]; return {ar: m[0], en: m[1], g: m[2], o: m[3], sa: m[4], se: m[5], n: m[6]}; };
const mvItem = i => ({id: "m" + i, type: "movie", idx: i});
/* الكارت بيبدأ برسمة مؤقتة، وبعدين البوستر الحقيقي بيحل محلها */
const mvArt = i => { const m = mv(i); return art("film", GEN[m.g].c[0], GEN[m.g].c[1], L(m)); };
const fb = el => { el.onerror = null; el.src = art("note", "#7C4DFF", "#5BA8FF", ""); };
const faceOf = (m, i) => "img/moods/" + G() + "_" + m.k + ".jpg";
const faceFb = (el, i) => { const m = MOODS[i]; el.onerror = null; el.src = face(m.ex, G(), i, m.c[0], m.c[1]); };
const actImg = a => art(a.s, a.c[0], a.c[1], "");
const actCard = a => `<div class="card ac" data-act="${a.k}"><img class="im" src="${actImg(a)}" alt=""><div class="t"><b>${esc(L(a))}</b></div></div>`;
const bindActs = root => $$("[data-act]", root).forEach(e => e.onclick = () => activity(e.dataset.act));
function card(i){
  reg[i.id] = i;
  const f = `<button class="fav ${isFav(i.id) ? "on" : ""}" data-f="${i.id}">${t(isFav(i.id) ? "saved" : "save")}</button>`;
  if (i.type == "movie") { const m = mv(i.idx); return `<div class="card mv" data-k="${i.id}"><img class="im" data-m="${i.idx}" src="${mvArt(i.idx)}" alt="">${m.n ? `<span class="newb">${t("newT")}</span>` : ""}${f}<div class="t"><b>${esc(L(m))}</b><span>${GEN[m.g][S.lang]}</span></div></div>`; }
  return `<div class="card" data-k="${i.id}"><img class="im" src="${esc(i.img)}" onerror="fb(this)" alt="">${f}<span class="play">${t(S.playing == i.id ? "stop" : "play")}</span><div class="t"><b>${esc(i.title)}</b><span>${esc(i.sub)}</span></div></div>`;
}
function fill(el, items){
  if (!items.length) { el.innerHTML = `<div class="msg">${t("none")}</div>`; return; }
  el.innerHTML = items.map(card).join(""); loadPosters(el);
}
const wait = el => el.innerHTML = `<div class="msg">${t("loading")}</div>`;

/* ===== بوسترات الأفلام =====
   الترتيب: لينك يدوي (POSTER_URLS) ثم صورة محلية (LOCAL_POSTERS) ثم ويكيبيديا ثم iTunes ثم رسمة احتياطية.
   أي صورة مكسورة أو مش بوستر بيتم تخطيها لوحده. */
const pc = JSON.parse(localStorage.getItem("mf_pc8") || "{}");
const pm = {};
const nrm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\p{L}\p{N}]/gu, "");
const sameTitle = (a, b) => {
  a = nrm(a); b = nrm(b);
  if (a.length < 2 || b.length < 2) return false;
  return a == b || (a.length >= 8 && b.length >= 8 && (a.includes(b) || b.includes(a)));
};
const noParen = s => String(s || "").replace(/\s*\(.*?\)\s*$/, "");

/* تأكد إن الصورة بوستر حقيقي: طولية وكبيرة */
const okImg = u => new Promise(r => {
  const im = new Image();
  im.onload = () => r(im.naturalWidth >= 100 && im.naturalHeight >= im.naturalWidth * 1.2);
  im.onerror = () => r(false);
  im.src = u;
});

/* حد أقصى 4 طلبات في نفس الوقت */
let busy = 0; const waitQ = [];
const slot = () => new Promise(res => { const go = () => { if (busy < 4) { busy++; res(); } else waitQ.push(go); }; go(); });
const freeSlot = () => { busy--; const n = waitQ.shift(); if (n) n(); };

async function wikiP(m){
  const jobs = m.o == "fo" ? [["en", m.en + " film", m.en]] : [["ar", m.ar + " فيلم", m.ar], ["en", m.en + " film", m.en]];
  for (const [lg, q, name] of jobs) {
    try {
      const r = await fetch(`https://${lg}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=500&format=json&origin=*`).then(r => r.json());
      const p = Object.values((r.query || {}).pages || {})
        .filter(p => p.thumbnail && p.thumbnail.height >= p.thumbnail.width * 1.2 && sameTitle(noParen(p.title), name))
        .sort((a, b) => a.index - b.index)[0];
      if (p) return p.thumbnail.source;
    } catch (e) {}
  }
  return "";
}
async function itunesP(m){
  try {
    const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(m.en)}&media=movie&entity=movie&limit=5`).then(r => r.json());
    const x = (r.results || []).find(x => x.artworkUrl100 && sameTitle(x.trackName, m.en));
    if (x) return x.artworkUrl100.replace("100x100", "500x750");
  } catch (e) {}
  return "";
}
const manualP = async m => (typeof POSTER_URLS !== "undefined" && POSTER_URLS[m.en]) || "";
const localP = async m => (typeof LOCAL_POSTERS !== "undefined" && LOCAL_POSTERS[m.en]) || "";

function poster(i){
  const m = mv(i);
  if (pc[i]) return Promise.resolve(pc[i]);
  if (pm[i]) return pm[i];
  return pm[i] = (async () => {
    await slot();
    let u = "";
    for (const fn of [manualP, localP, wikiP, itunesP]) {
      try {
        const c = await fn(m);
        if (c && await okImg(c)) { u = c; break; }
      } catch (e) {}
    }
    freeSlot();
    if (u) { pc[i] = u; localStorage.setItem("mf_pc8", JSON.stringify(pc)); }
    return u;
  })();
}
function loadPosters(root){
  $$("img[data-m]", root).forEach(img => poster(+img.dataset.m).then(u => { if (u && img.isConnected) img.src = u; }));
}

/* ===== صور المطربين من ويكيبيديا ===== */
const sp = JSON.parse(localStorage.getItem("mf_sp3") || "{}");
async function singerPhoto(s){
  const key = s[1]; if (LOCAL_SINGERS[key]) return LOCAL_SINGERS[key]; if (sp[key] !== undefined) return sp[key]; let u = "";
  try { const r = await fetch("https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=" + encodeURIComponent(s[3] || s[1] + " singer") + "&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=300&format=json&origin=*").then(r => r.json()); const p = Object.values((r.query || {}).pages || {}).filter(p => p.thumbnail && p.title.toLowerCase().includes(s[1].split(" ")[0].toLowerCase())).sort((a, b) => a.index - b.index)[0]; if (p) u = p.thumbnail.source; } catch (e) {}
  sp[key] = u; localStorage.setItem("mf_sp3", JSON.stringify(sp)); return u;
}
function singersRow(o){
  return `<div class="avs">${SINGERS[o].map((s, i) => `<div class="av" data-si="${o}:${i}"><img data-sp="${o}:${i}" src="${avatar(s[1], i)}" alt=""><span>${esc(sname(s))}</span></div>`).join("")}</div>`;
}
function bindSingers(root, onPick){
  $$("[data-sp]", root).forEach(img => { const [o, i] = img.dataset.sp.split(":"); singerPhoto(SINGERS[o][+i]).then(u => { if (u) { const old = img.src; img.onerror = () => { img.onerror = null; img.src = old; }; img.src = u; } }); });
  $$("[data-si]", root).forEach(e => e.onclick = () => { const [o, i] = e.dataset.si.split(":"), s = SINGERS[o][+i]; onPick(o, [s[2] || s[1], s[0]]); });
}

/* ===== الأغاني من iTunes ===== */
async function songs(qs, n = 24){
  for (const q of [].concat(qs)) {
    try {
      const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=${n}`).then(r => r.json()), seen = new Set();
      const out = r.results.filter(x => x.previewUrl && x.artworkUrl100 && !seen.has(x.trackId) && seen.add(x.trackId)).map(x => ({id: "s" + x.trackId, type: "song", title: x.trackName, sub: x.artistName, img: x.artworkUrl100.replace("100x100", "400x400"), prev: x.previewUrl}));
      if (out.length) return out;
    } catch (e) {}
  }
  return [];
}
const loadSongs = (el, q, n) => { wait(el); songs(q, n).then(r => fill(el, r)); };
function playSong(i){
  if (S.playing == i.id) { audio.pause(); S.playing = null; }
  else { audio.src = i.prev; audio.play().catch(() => {}); S.playing = i.id; audio.onended = () => { S.playing = null; refreshPlay(); }; }
  refreshPlay();
}
function refreshPlay(){ $$(".card").forEach(c => { const p = $(".play", c); if (p) p.textContent = t(S.playing == c.dataset.k ? "stop" : "play"); }); }

/* ===== أحداث الكروت ===== */
document.addEventListener("click", e => {
  const f = e.target.closest("[data-f]");
  if (f) { e.stopPropagation(); const it = reg[f.dataset.f]; const was = isFav(it.id); S.favs = was ? S.favs.filter(x => x.id != it.id) : [it, ...S.favs]; $$(`[data-f="${it.id}"]`).forEach(b => { b.classList.toggle("on", !was); b.textContent = t(was ? "save" : "saved"); }); api("fav", {item: it}); if (S.view == "favs") favsV(); return; }
  const c = e.target.closest(".card[data-k]"); if (!c) return;
  const it = reg[c.dataset.k]; if (!it) return;
  it.type == "song" ? playSong(it) : movieModal(it.idx);
});

/* ===== النافذة المنبثقة ===== */
function modal(html){ closeModal(); const m = document.createElement("div"); m.className = "modal"; m.id = "mdl"; m.innerHTML = `<div class="mbox"><button class="x">X</button>${html}</div>`; document.body.appendChild(m); m.onclick = e => { if (e.target == m || e.target.className == "x") closeModal(); }; return m; }
function closeModal(){ if (cleanup) { cleanup(); cleanup = null; } const m = $("#mdl"); if (m) m.remove(); }
function movieModal(i){
  const m = mv(i), q = encodeURIComponent(m.en + " official trailer");
  const md = modal(`<h3>${esc(L(m))}</h3><div class="mv-d"><img id="mp" src="${mvArt(i)}" alt=""><div><span class="tag">${GEN[m.g][S.lang]}</span><span class="tag">${t("origins")[m.o]}</span>${m.n ? `<span class="tag">${t("newT")}</span>` : ""}<p><b>${t("story")}:</b>\n${esc(S.lang == "ar" ? m.sa : m.se)}</p></div></div>
  <div class="row wrap"><a class="btn" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">${t("trailer")}</a><button class="btn alt" id="mf">${t(isFav("m" + i) ? "saved" : "save")}</button></div>`);
  poster(i).then(u => { if (u && $("#mp", md)) $("#mp", md).src = u; });
  $("#mf", md).onclick = e => { const it = mvItem(i); reg[it.id] = it; const was = isFav(it.id); S.favs = was ? S.favs.filter(x => x.id != it.id) : [it, ...S.favs]; e.target.textContent = t(was ? "save" : "saved"); api("fav", {item: it}); };
}

/* ===== الصفحات ===== */
const newIdx = () => MOVIES.map((x, i) => i).filter(i => MOVIES[i][6]);
function homeV(){
  const mix = [...MOVIES.keys()].filter(i => !MOVIES[i][6]).sort(() => Math.random() - .5).slice(0, 8).map(mvItem);
  $("#vw").innerHTML = `<div class="hero"><h1>${t("hello")} ${esc(S.user.name)}</h1><p>${t("heroSub")}</p><button class="btn" id="hs">${t("tryMood")}</button></div>
  <h2>${t("howFeel")}</h2><div class="moods">${MOODS.map((m, i) => `<div class="mood" data-i="${i}"><img src="${faceOf(m, i)}" onerror="faceFb(this,${i})" alt=""><b>${esc(mname(m))}</b></div>`).join("")}</div>
  <h2>${t("newMovies")}</h2><div class="grid" id="hn"></div>
  <h2>${t("egArtists")}</h2>${singersRow("eg")}
  <h2>${t("movies")}</h2><div class="grid" id="hm"></div><h2>${t("trending")}</h2><div class="grid" id="hs2"></div>
  <h2>${t("acts")}</h2><div class="grid" id="ha">${ACTS.slice().sort(() => Math.random() - .5).slice(0, 8).map(actCard).join("")}</div>`;
  $("#hs").onclick = () => go("mood");
  $$(".mood").forEach(e => e.onclick = () => { S.mood = +e.dataset.i; go("mood"); });
  bindActs($("#ha"));
  bindSingers($("#vw"), (o, qs) => { S.mTab = o; S.qs = qs; go("music"); });
  fill($("#hn"), newIdx().slice(0, 8).map(mvItem)); fill($("#hm"), mix); loadSongs($("#hs2"), "top hits", 12);
}

function moodV(){
  const m = MOODS[S.mood];
  $("#vw").innerHTML = `<h2>${t("howFeel")}</h2><div class="moods">${MOODS.map((x, i) => `<div class="mood ${i == S.mood ? "on" : ""}" data-i="${i}"><img src="${faceOf(x, i)}" onerror="faceFb(this,${i})" alt=""><b>${esc(mname(x))}</b></div>`).join("")}</div>
  <h2>${t("songsFor")}</h2><div class="grid" id="ms"></div><h2>${t("moviesFor")}</h2><div class="grid" id="mf"></div>
  <h2>${t("actsFor")}</h2><div class="grid" id="ma">${m.a.map(k => actCard(ACTS.find(a => a.k == k))).join("")}</div>`;
  $$(".mood").forEach(e => e.onclick = () => { S.mood = +e.dataset.i; moodV(); });
  bindActs($("#ma"));
  loadSongs($("#ms"), m.q, 12);
  fill($("#mf"), MOVIES.map((x, i) => i).filter(i => MOVIES[i][2] == m.g).sort(() => Math.random() - .5).slice(0, 8).map(mvItem));
}

function musicV(){
  $("#vw").innerHTML = `<h2>${t("music")}</h2><div class="row"><input id="sq" placeholder="${t("searchSong")}"><button class="btn" id="sb">${t("search")}</button></div>
  <h2>${t("cats")}</h2><div class="chips">${CATS.map(c => `<button class="chip ${S.cat == c.k && !S.qs ? "on" : ""}" data-c="${c.k}">${L(c)}</button>`).join("")}</div>
  <h2>${t("singers")}</h2><div class="chips">${["eg", "ar", "fo"].map(o => `<button class="chip ${S.mTab == o ? "on" : ""}" data-t="${o}">${t("origins")[o]}</button>`).join("")}</div>
  ${singersRow(S.mTab)}<div class="grid" id="mg" style="margin-top:14px"></div>`;
  const run = q => loadSongs($("#mg"), q, 30);
  $$("[data-c]").forEach(b => b.onclick = () => { S.cat = b.dataset.c; S.qs = null; musicV(); });
  $$("[data-t]").forEach(b => b.onclick = () => { S.mTab = b.dataset.t; S.qs = null; musicV(); });
  bindSingers($("#vw"), (o, qs) => { S.qs = qs; run(qs); });
  $("#sb").onclick = () => { const q = $("#sq").value.trim(); if (q) { S.qs = [q]; run(q); } };
  $("#sq").onkeydown = e => { if (e.key == "Enter") $("#sb").click(); };
  const first = S.qs || CATS.find(c => c.k == S.cat).q; run(first);
}

function moviesV(){
  $("#vw").innerHTML = `<h2>${t("movies")}</h2><div class="row"><input id="fq" placeholder="${t("searchMovie")}"></div>
  <div class="chips">${["all", "new", "eg", "ar", "fo"].map(o => `<button class="chip ${S.mo == o ? "on" : ""}" data-o="${o}">${o == "new" ? t("newT") : t("origins")[o]}</button>`).join("")}</div>
  <div class="chips"><button class="chip ${S.mg == "all" ? "on" : ""}" data-g="all">${t("all")}</button>${Object.keys(GEN).map(g => `<button class="chip ${S.mg == g ? "on" : ""}" data-g="${g}">${GEN[g][S.lang]}</button>`).join("")}</div><div class="grid" id="fg"></div>`;
  const draw = () => { const q = $("#fq").value.trim().toLowerCase(); fill($("#fg"), MOVIES.map((x, i) => i).filter(i => (S.mo == "all" || (S.mo == "new" ? MOVIES[i][6] : MOVIES[i][3] == S.mo)) && (S.mg == "all" || MOVIES[i][2] == S.mg) && (!q || MOVIES[i][0].toLowerCase().includes(q) || MOVIES[i][1].toLowerCase().includes(q))).map(mvItem)); };
  $$("[data-o]").forEach(b => b.onclick = () => { S.mo = b.dataset.o; moviesV(); });
  $$("[data-g]").forEach(b => b.onclick = () => { S.mg = b.dataset.g; moviesV(); });
  $("#fq").oninput = draw; draw();
}

const ACAT = [["all", "allActs"], ["relax", "cRelax"], ["body", "cBody"], ["game", "cGame"], ["create", "cCreate"]];
function actsV(){
  $("#vw").innerHTML = `<h2>${t("acts")}</h2><div class="chips">${ACAT.map(c => `<button class="chip ${S.ac == c[0] ? "on" : ""}" data-ac="${c[0]}">${t(c[1])}</button>`).join("")}</div><div class="grid" id="ag">${ACTS.filter(a => S.ac == "all" || a.cat == S.ac).map(actCard).join("")}</div>`;
  $$("[data-ac]").forEach(b => b.onclick = () => { S.ac = b.dataset.ac; actsV(); });
  bindActs($("#ag"));
}

function favsV(){
  $("#vw").innerHTML = `<h2>${t("favs")}</h2>` + (S.favs.length ? `<div class="grid" id="fv"></div>` : `<div class="msg">${t("favEmpty")}</div>`);
  if (S.favs.length) fill($("#fv"), S.favs);
}

/* ===== الأنشطة ===== */
const AFF = ["انتي كفاية زي ما انتي.", "كل يوم بتبقي أقوى من إمبارح.", "المشاعر الصعبة بتعدي.", "خطوة صغيرة النهارده تكفي.", "تستاهلي الراحة واللطف.", "انتي قادرة تعدي اللي جاي."];
const AFFE = ["You are enough just as you are.", "Every day you grow stronger.", "Hard feelings pass.", "One small step today is enough.", "You deserve rest and kindness.", "You can handle what comes next."];
const LISTS = {
  stretch: {
    f: [["تدوير الرقبة ببطء يمينًا ويسارًا", "Roll your neck slowly left and right", 30], ["رفع الكتفين وإنزالهما 10 مرات", "Raise and drop your shoulders 10 times", 30], ["مد الذراعين لأعلى مع نفس عميق", "Reach up high and breathe deeply", 30], ["تمدد الفراشة: الجلوس وضم باطن القدمين", "Butterfly stretch: sit and press your soles together", 30], ["إمالة الجذع لكل جانب", "Side bends to each side", 30]],
    m: [["تدوير الرقبة ببطء يمينًا ويسارًا", "Roll your neck slowly left and right", 30], ["تمدد الصدر: شبك اليدين خلف الظهر", "Chest opener: clasp your hands behind your back", 30], ["تمدد الفخذ الأمامي واقفًا", "Standing quad stretch", 30], ["الانحناء للأمام ولمس القدمين", "Bend forward and touch your toes", 30], ["تمدد الكتف بسحب الذراع عبر الصدر", "Shoulder stretch across the chest", 30]]
  },
  workout: {
    f: [["قفز الجاك", "Jumping jacks", 30], ["سكوات", "Squats", 30], ["جسر الأرداف", "Glute bridges", 30], ["رفع الساقين من الاستلقاء", "Lying leg raises", 30], ["بلانك", "Plank", 30], ["طعن أمامي", "Lunges", 30]],
    m: [["قفز الجاك", "Jumping jacks", 30], ["ضغط", "Push-ups", 30], ["سكوات", "Squats", 30], ["تسلق الجبل", "Mountain climbers", 30], ["بلانك", "Plank", 40], ["بيربي", "Burpees", 30]]
  },
  yoga: {
    f: [["وضعية الجبل: وقوف مستقيم مع تنفس عميق", "Mountain pose: stand tall and breathe deeply", 30], ["وضعية الشجرة: التوازن على قدم واحدة", "Tree pose: balance on one foot", 30], ["وضعية المحارب: خطوة واسعة وذراعان ممدودتان", "Warrior pose: wide stance with arms stretched", 30], ["وضعية الطفل: الجلوس على الكعبين والانحناء للأمام", "Child's pose: sit back on your heels and fold forward", 40], ["القطة والبقرة: تقويس الظهر وفرده", "Cat-cow: arch and round your back", 30]],
    m: [["وضعية الكوبرا: رفع الصدر من الاستلقاء", "Cobra pose: lift your chest from lying down", 30], ["الكلب المقلوب: رفع الحوض لأعلى", "Downward dog: lift your hips up", 30], ["وضعية المحارب: خطوة واسعة وذراعان ممدودتان", "Warrior pose: wide stance with arms stretched", 30], ["وضعية الكرسي: جلسة وهمية مع رفع الذراعين", "Chair pose: sit back with arms raised", 30], ["وضعية الطفل: الجلوس على الكعبين والانحناء للأمام", "Child's pose: sit back on your heels and fold forward", 40]]
  },
  eyes: {a: [["النظر إلى نقطة بعيدة لمدة 20 ثانية", "Look at something far away", 20], ["الرمش ببطء 10 مرات", "Blink slowly 10 times", 20], ["تدوير العينين في دوائر", "Roll your eyes in slow circles", 20], ["تغطية العينين بالكفين لراحة كاملة", "Cover your eyes with your palms", 30], ["التركيز بين القريب والبعيد", "Focus near then far", 20]]},
  desk: {a: [["رفع الكتفين مع شهيق ثم إنزالهما", "Shoulder shrugs with a deep breath", 20], ["تدوير المعصمين", "Wrist circles", 20], ["لف الجذع وأنت جالس", "Seated twist", 30], ["إمالة الرقبة لكل جانب", "Neck tilts to each side", 30], ["الوقوف ومد الجسم للأعلى", "Stand up and reach high", 30]]}
};
const pickList = x => { const o = LISTS[x]; return o.a || o[G()]; };
function activity(k){
  if (k == "dance") { S.cat = "dance"; S.qs = null; return go("music"); }
  const a = ACTS.find(x => x.k == k), m = modal(`<h3>${esc(L(a))}</h3><div id="ab"></div>`), b = $("#ab", m);
  const lst = x => stepper(b, pickList(x).map(r => [S.lang == "ar" ? gx(r[0]) : r[1], r[2]]));
  ({breath: () => aBreath(b), b478: () => aBreath(b, [["inhale", 4, 1.5], ["hold", 7, 1.5], ["exhale", 8, 1]]), meditate: () => aTimer(b, 5, t("medTip")), journal: () => aJournal(b), gratitude: () => aGrat(b), affirm: () => aAffirm(b), timer: () => aTimer(b, 25),
  stretch: () => lst("stretch"), workout: () => lst("workout"), yoga: () => lst("yoga"), eyes: () => lst("eyes"), desk: () => lst("desk"),
  memory: () => gMemory(b), ttt: () => gTTT(b), reaction: () => gReact(b), guess: () => gGuess(b), rps: () => gRps(b), simon: () => gSimon(b), whack: () => gWhack(b), quiz: () => gQuiz(b), math: () => gMath(b), color: () => gColor(b), draw: () => aDraw(b)})[k]();
}
function aBreath(b, ph){
  ph = ph || [["inhale", 4, 1.5], ["exhale", 4, 1]];
  b.innerHTML = `<div class="breath" id="br"></div>`; const c = $("#br"); let i = 0, tm, iv;
  const run = () => { const [n, s, sc] = ph[i % ph.length]; c.style.transitionDuration = s + "s"; c.style.transform = "scale(" + sc + ")"; let left = s; c.textContent = t(n) + " " + left; clearInterval(iv); iv = setInterval(() => { left--; if (left > 0) c.textContent = t(n) + " " + left; }, 1000); tm = setTimeout(() => { i++; run(); }, s * 1000); };
  setTimeout(run, 50); cleanup = () => { clearTimeout(tm); clearInterval(iv); };
}
function aJournal(b){
  const key = "mf_j_" + S.user.email, draw = () => { $("#jl").innerHTML = JSON.parse(localStorage.getItem(key) || "[]").map(e => `<div class="ent"><small>${esc(e.d)}</small><br>${esc(e.t)}</div>`).join(""); };
  b.innerHTML = `<textarea id="jt" rows="4" placeholder="${t("writeHere")}"></textarea><div class="row"><button class="btn" id="js" style="flex:1">${t("save")}</button></div><div id="jl"></div>`;
  $("#js").onclick = () => { const x = $("#jt").value.trim(); if (!x) return; const a = JSON.parse(localStorage.getItem(key) || "[]"); a.unshift({t: x, d: new Date().toLocaleTimeString()}); localStorage.setItem(key, JSON.stringify(a)); $("#jt").value = ""; draw(); };
  draw();
}
function aGrat(b){
  const key = "mf_g_" + S.user.email;
  b.innerHTML = `<p class="msg">${t("gratPrompt")}</p>${["g1", "g2", "g3"].map(k => `<input class="gi" style="margin-bottom:8px" placeholder="${t(k)}">`).join("")}<button class="btn" id="gs" style="width:100%">${t("save")}</button><p class="msg" id="gm2"></p>`;
  $("#gs").onclick = () => { const v = $$(".gi", b).map(i => i.value.trim()).filter(Boolean); if (!v.length) return; const a = JSON.parse(localStorage.getItem(key) || "[]"); a.unshift(v); localStorage.setItem(key, JSON.stringify(a.slice(0, 30))); $$(".gi", b).forEach(i => i.value = ""); $("#gm2").textContent = t("gsaved"); };
}
function aTimer(b, min, tip){
  let s = min * 60, id = null;
  b.innerHTML = `${tip ? `<p class="msg">${tip}</p>` : ""}<div class="big" id="tm"></div><div class="row"><input id="mn" type="number" min="1" max="120" value="${min}" style="max-width:90px"><button class="btn" id="st">${t("start")}</button><button class="btn alt" id="rs">${t("resetT")}</button></div>`;
  const show = () => $("#tm").textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); show();
  $("#st").onclick = () => { if (id) { clearInterval(id); id = null; $("#st").textContent = t("start"); return; } $("#st").textContent = t("pause"); id = setInterval(() => { s--; show(); if (s <= 0) { clearInterval(id); id = null; $("#tm").textContent = t("focusDone"); $("#st").textContent = t("start"); } }, 1000); };
  $("#rs").onclick = () => { clearInterval(id); id = null; s = (+$("#mn").value || min) * 60; $("#st").textContent = t("start"); show(); };
  cleanup = () => clearInterval(id);
}
function aDraw(b){
  b.innerHTML = `<canvas class="dr" id="cv" width="500" height="320"></canvas><div class="row"><input id="cl" type="color" value="#7C4DFF" style="width:70px;padding:4px"><button class="btn alt" id="cc" style="flex:1">${t("clear")}</button></div>`;
  const cv = $("#cv"), x = cv.getContext("2d"); let d = false; x.lineWidth = 4; x.lineCap = "round";
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { d = true; x.strokeStyle = $("#cl").value; x.beginPath(); x.moveTo(...pos(e)); };
  cv.onpointermove = e => { if (d) { x.lineTo(...pos(e)); x.stroke(); } };
  cv.onpointerup = cv.onpointerleave = () => d = false;
  $("#cc").onclick = () => x.clearRect(0, 0, cv.width, cv.height);
}
function aAffirm(b){
  b.innerHTML = `<div class="big" id="af" style="font-size:24px"></div><button class="btn" id="an" style="width:100%">${t("next")}</button>`;
  const n = () => { const i = Math.floor(Math.random() * AFF.length); $("#af").textContent = S.lang == "ar" ? gx(AFF[i]) : AFFE[i]; }; n(); $("#an").onclick = n;
}
function stepper(b, list){
  let i = 0, s = 0, id = null;
  b.innerHTML = `<p id="sp" class="big" style="font-size:20px"></p><div class="big" id="sc"></div><button class="btn" id="sn" style="width:100%">${t("next")}</button>`;
  const go2 = () => { clearInterval(id); if (i >= list.length) { $("#sp").textContent = t("done"); $("#sc").textContent = ""; $("#sn").style.display = "none"; return; } $("#sp").textContent = (i + 1) + "/" + list.length + " - " + list[i][0]; s = list[i][1]; $("#sc").textContent = s; id = setInterval(() => { s--; $("#sc").textContent = s > 0 ? s : t("done2"); if (s <= 0) clearInterval(id); }, 1000); i++; };
  $("#sn").onclick = go2; go2(); cleanup = () => clearInterval(id);
}
function gMemory(b){
  const sy = "ABCDEFGH".split(""); let d = [...sy, ...sy].sort(() => Math.random() - .5), open = [], done = new Set(), n = 0, lock = false;
  b.innerHTML = `<div class="mem"></div><p class="msg" id="mc"></p>`; const g = $(".mem", b);
  const draw = () => { g.innerHTML = d.map((s, i) => { const up = open.includes(i) || done.has(i); return `<button class="${up ? "up" : ""}" data-i="${i}">${up ? s : "?"}</button>`; }).join(""); $("#mc").textContent = t("moves") + ": " + n + (done.size == 16 ? " - " + t("win") : ""); };
  g.onclick = e => { const i = +e.target.dataset.i; if (lock || isNaN(i) || open.includes(i) || done.has(i)) return; open.push(i); if (open.length == 2) { n++; const [a, c] = open; if (d[a] == d[c]) { done.add(a); done.add(c); open = []; } else { lock = true; draw(); setTimeout(() => { open = []; lock = false; draw(); }, 700); return; } } draw(); };
  draw();
}
function gTTT(b){
  let c = Array(9).fill(""), over = false; const W = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const win = p => W.some(w => w.every(i => c[i] == p));
  b.innerHTML = `<div class="ttt"></div><p class="msg" id="tr2"></p><button class="btn" id="tn" style="width:100%">${t("again")}</button>`;
  const draw = () => { $(".ttt", b).innerHTML = c.map((v, i) => `<button data-i="${i}">${v}</button>`).join(""); };
  const end = () => { if (win("X")) { over = true; $("#tr2").textContent = t("win"); } else if (win("O")) { over = true; $("#tr2").textContent = t("lose"); } else if (!c.includes("")) { over = true; $("#tr2").textContent = t("draw"); } };
  const cpu = () => { const f = p => { for (const w of W) { const v = w.map(i => c[i]); if (v.filter(x => x == p).length == 2 && v.includes("")) return w[v.indexOf("")]; } return -1; }; let m = f("O"); if (m < 0) m = f("X"); if (m < 0 && c[4] == "") m = 4; if (m < 0) { const e = c.map((v, i) => v == "" ? i : -1).filter(i => i >= 0); m = e[Math.floor(Math.random() * e.length)]; } c[m] = "O"; };
  $(".ttt", b).onclick = e => { const i = +e.target.dataset.i; if (over || isNaN(i) || c[i]) return; c[i] = "X"; end(); if (!over) { cpu(); end(); } draw(); };
  $("#tn").onclick = () => { c = Array(9).fill(""); over = false; $("#tr2").textContent = ""; draw(); };
  draw();
}
function gReact(b){
  b.innerHTML = `<button class="rx" id="rx">${t("rxStart")}</button><p class="msg" id="rm"></p>`;
  let st = 0, tm = null, state = 0; const r = $("#rx");
  r.onclick = () => {
    if (state == 0) { state = 1; r.className = "rx wait"; r.textContent = "..."; tm = setTimeout(() => { state = 2; st = performance.now(); r.className = "rx go"; r.textContent = t("rxNow"); }, 1000 + Math.random() * 2500); }
    else if (state == 1) { clearTimeout(tm); state = 0; r.className = "rx"; r.textContent = t("rxStart"); $("#rm").textContent = t("rxEarly"); }
    else { const ms = Math.round(performance.now() - st); state = 0; r.className = "rx"; r.textContent = t("rxStart"); $("#rm").textContent = ms + " ms"; }
  };
  cleanup = () => clearTimeout(tm);
}
function gGuess(b){
  let n = 1 + Math.floor(Math.random() * 50), tries = 0;
  b.innerHTML = `<p class="msg">1 - 50</p><div class="row"><input id="gi" type="number"><button class="btn" id="gb">OK</button></div><p class="big" id="gm" style="font-size:22px"></p>`;
  $("#gb").onclick = () => { const v = +$("#gi").value; if (!v) return; tries++; $("#gm").textContent = v == n ? t("win") + " (" + tries + ")" : v < n ? t("higher") : t("lower"); if (v == n) { n = 1 + Math.floor(Math.random() * 50); tries = 0; } };
}
function gRps(b){
  const O = ["rock", "paper", "scissors"]; let w = 0, l = 0;
  b.innerHTML = `<div class="row wrap" id="ro">${O.map((o, i) => `<button class="btn" data-i="${i}" style="flex:1">${t(o)}</button>`).join("")}</div><p class="big" id="rr" style="font-size:20px"></p><p class="msg" id="rs2"></p>`;
  $("#ro").onclick = e => { const i = +e.target.dataset.i; if (isNaN(i)) return; const c = Math.floor(Math.random() * 3), d = (i - c + 3) % 3; if (d == 1) w++; if (d == 2) l++; $("#rr").textContent = t(O[i]) + " - " + t(O[c]) + " : " + (d == 0 ? t("draw") : d == 1 ? t("win") : t("lose")); $("#rs2").textContent = w + " : " + l; };
}
function gSimon(b){
  const C = ["#7c4dff", "#4aa3ff", "#ff6fb5", "#3fc9a5"]; let seq = [], pos = 0, lock = true, tms = [];
  b.innerHTML = `<div class="simon">${C.map((c, i) => `<button data-i="${i}" style="background:${c}"></button>`).join("")}</div><p class="msg" id="sm"></p><button class="btn" id="ss" style="width:100%">${t("start")}</button>`;
  const pads = $$(".simon button", b), flash = i => { pads[i].style.filter = "brightness(2.3)"; tms.push(setTimeout(() => pads[i].style.filter = "", 350)); };
  const play = () => { lock = true; pos = 0; $("#sm").textContent = t("level") + " " + seq.length; seq.forEach((v, j) => tms.push(setTimeout(() => flash(v), 600 + j * 600))); tms.push(setTimeout(() => lock = false, 600 + seq.length * 600)); };
  const next = () => { seq.push(Math.floor(Math.random() * 4)); play(); };
  $("#ss").onclick = () => { tms.forEach(clearTimeout); seq = []; next(); };
  $(".simon", b).onclick = e => { const i = +e.target.dataset.i; if (lock || isNaN(i)) return; flash(i); if (i != seq[pos]) { lock = true; $("#sm").textContent = t("lose") + " - " + t("level") + " " + (seq.length - 1); seq = []; return; } pos++; if (pos == seq.length) { lock = true; tms.push(setTimeout(next, 700)); } };
  cleanup = () => tms.forEach(clearTimeout);
}
function gWhack(b){
  let sc = 0, left = 20, on = -1, iv, iv2;
  b.innerHTML = `<div class="wk">${Array.from({length: 9}, (_, i) => `<button data-i="${i}"></button>`).join("")}</div><p class="msg" id="wm"></p><button class="btn" id="ws" style="width:100%">${t("start")}</button>`;
  const cells = $$(".wk button", b), upd = () => $("#wm").textContent = t("score") + ": " + sc + " - " + left, show = () => { cells.forEach(c => c.className = ""); on = Math.floor(Math.random() * 9); cells[on].className = "hit"; };
  $("#ws").onclick = () => { clearInterval(iv); clearInterval(iv2); sc = 0; left = 20; upd(); show(); iv = setInterval(show, 750); iv2 = setInterval(() => { left--; upd(); if (left <= 0) { clearInterval(iv); clearInterval(iv2); cells.forEach(c => c.className = ""); on = -1; } }, 1000); };
  $(".wk", b).onclick = e => { const i = +e.target.dataset.i; if (i === on) { sc++; cells[on].className = ""; on = -1; upd(); } };
  cleanup = () => { clearInterval(iv); clearInterval(iv2); };
}
const QB = [
["كم عدد ألوان قوس قزح؟","How many colors are in a rainbow?",["5","6","7","8"],2],
["ما عاصمة مصر؟","What is the capital of Egypt?",[["القاهرة","Cairo"],["الإسكندرية","Alexandria"],["أسوان","Aswan"],["الأقصر","Luxor"]],0],
["أي كوكب يسمى الكوكب الأحمر؟","Which planet is called the Red Planet?",[["الزهرة","Venus"],["المريخ","Mars"],["زحل","Saturn"],["عطارد","Mercury"]],1],
["من غنى أغنية نور العين؟","Who sang Nour El Ain?",[["عمرو دياب","Amr Diab"],["محمد منير","Mohamed Mounir"],["شيرين","Sherine"],["ويجز","Wegz"]],0],
["أي فيلم من إنتاج بيكسار؟","Which film is by Pixar?",[["كوكو","Coco"],["تايتانيك","Titanic"],["طفيلي","Parasite"],["سيفن","Se7en"]],0],
["كم عدد قارات العالم؟","How many continents are there?",["5","6","7","9"],2],
["ما أكبر محيط في العالم؟","What is the largest ocean?",[["الهادئ","Pacific"],["الأطلسي","Atlantic"],["الهندي","Indian"],["المتجمد","Arctic"]],0],
["من لقبت بكوكب الشرق؟","Who was nicknamed the Star of the East?",[["فيروز","Fairuz"],["أم كلثوم","Umm Kulthum"],["أنغام","Angham"],["نجاة","Najat"]],1],
["ما أطول نهر في إفريقيا؟","What is the longest river in Africa?",[["النيل","The Nile"],["الكونغو","The Congo"],["النيجر","The Niger"],["الزامبيزي","The Zambezi"]],0],
["أي كوكب هو الأقرب إلى الشمس؟","Which planet is closest to the Sun?",[["عطارد","Mercury"],["الزهرة","Venus"],["الأرض","Earth"],["المريخ","Mars"]],0],
["كم لاعباً في فريق كرة القدم داخل الملعب؟","How many players does a football team have on the pitch?",["9","10","11","12"],2],
["ما أكبر قارة في العالم؟","What is the largest continent?",[["آسيا","Asia"],["إفريقيا","Africa"],["أوروبا","Europe"],["أمريكا الجنوبية","South America"]],0],
["ما أسرع حيوان بري؟","What is the fastest land animal?",[["الفهد","Cheetah"],["الأسد","Lion"],["الحصان","Horse"],["النمر","Tiger"]],0],
["ما الغاز الذي نتنفسه ليبقينا أحياء؟","Which gas do we breathe to stay alive?",[["الأكسجين","Oxygen"],["النيتروجين","Nitrogen"],["الهيليوم","Helium"],["الهيدروجين","Hydrogen"]],0],
["كم يوماً في السنة الكبيسة؟","How many days are in a leap year?",["364","365","366","367"],2],
["ما عاصمة فرنسا؟","What is the capital of France?",[["باريس","Paris"],["ليون","Lyon"],["مرسيليا","Marseille"],["نيس","Nice"]],0],
["ما عاصمة اليابان؟","What is the capital of Japan?",[["طوكيو","Tokyo"],["كيوتو","Kyoto"],["أوساكا","Osaka"],["هيروشيما","Hiroshima"]],0],
["من رسم لوحة الموناليزا؟","Who painted the Mona Lisa?",[["ليوناردو دا فينشي","Leonardo da Vinci"],["بيكاسو","Picasso"],["فان جوخ","Van Gogh"],["مايكل أنجلو","Michelangelo"]],0],
["ما أعلى جبل في العالم؟","What is the highest mountain in the world?",[["إفرست","Everest"],["كيليمنجارو","Kilimanjaro"],["مون بلان","Mont Blanc"],["جبل سيناء","Mount Sinai"]],0],
["ما أكبر حيوان في العالم؟","What is the largest animal in the world?",[["الحوت الأزرق","Blue whale"],["الفيل","Elephant"],["الزرافة","Giraffe"],["القرش","Shark"]],0],
["ما أكبر صحراء حارة في العالم؟","What is the largest hot desert?",[["الصحراء الكبرى","The Sahara"],["الربع الخالي","The Empty Quarter"],["صحراء جوبي","The Gobi"],["كالاهاري","The Kalahari"]],0],
["كم ناتج 7 × 8؟","What is 7 × 8?",["54","56","58","64"],1],
["كم عدد حروف اللغة العربية؟","How many letters are in the Arabic alphabet?",["26","27","28","29"],2],
["أي عضو في الجسم يضخ الدم؟","Which organ pumps blood?",[["القلب","The heart"],["الكبد","The liver"],["الرئتان","The lungs"],["المعدة","The stomach"]],0],
["ما اسم الأسد في فيلم الأسد الملك؟","What is the lion's name in The Lion King?",[["سيمبا","Simba"],["تيمون","Timon"],["بومبا","Pumbaa"],["راتاتوي","Remy"]],0],
["من هو الراعي في حكاية لعبة؟","Who is the cowboy in Toy Story?",[["وودي","Woody"],["باز","Buzz"],["ريكس","Rex"],["هام","Hamm"]],0],
["في أي مدينة يعيش باتمان؟","In which city does Batman live?",[["جوثام","Gotham"],["ميتروبوليس","Metropolis"],["نيويورك","New York"],["لندن","London"]],0],
["على أي كوكب تدور أحداث أفاتار؟","On which world is Avatar set?",[["باندورا","Pandora"],["المريخ","Mars"],["أراكيس","Arrakis"],["كريبتون","Krypton"]],0],
["من ألف سلسلة هاري بوتر؟","Who wrote the Harry Potter books?",[["ج. ك. رولينج","J. K. Rowling"],["ستيفن كينج","Stephen King"],["تولكين","J. R. R. Tolkien"],["روالد دال","Roald Dahl"]],0],
["ما اسم السمكة كثيرة النسيان في البحث عن نيمو؟","What is the forgetful fish called in Finding Nemo?",[["دوري","Dory"],["مارلن","Marlin"],["نيمو","Nemo"],["جيل","Gill"]],0],
["أي أميرة تملك قدرة على التجميد في فروزن؟","Which princess has ice powers in Frozen?",[["إلسا","Elsa"],["آنا","Anna"],["موانا","Moana"],["رابونزل","Rapunzel"]],0],
["ما أكبر دولة في العالم مساحة؟","Which is the largest country by area?",[["روسيا","Russia"],["الصين","China"],["كندا","Canada"],["أمريكا","The USA"]],0],
["ما عاصمة السعودية؟","What is the capital of Saudi Arabia?",[["الرياض","Riyadh"],["جدة","Jeddah"],["مكة","Mecca"],["الدمام","Dammam"]],0],
["ما عملة اليابان؟","What is the currency of Japan?",[["الين","Yen"],["الدولار","Dollar"],["اليورو","Euro"],["الوون","Won"]],0],
["أي دولة يشتهر بها حيوان الكنغر؟","Which country is famous for kangaroos?",[["أستراليا","Australia"],["البرازيل","Brazil"],["كندا","Canada"],["الهند","India"]],0],
["من يلقب بالهضبة؟","Who is nicknamed El Hadaba (the Plateau)?",[["عمرو دياب","Amr Diab"],["تامر حسني","Tamer Hosny"],["محمد حماقي","Mohamed Hamaki"],["محمد منير","Mohamed Mounir"]],0],
["من هو مغني الراب المصري؟","Who is an Egyptian rapper?",[["مروان بابلو","Marwan Pablo"],["أم كلثوم","Umm Kulthum"],["عمرو دياب","Amr Diab"],["محمد منير","Mohamed Mounir"]],0],
["كم عدد عظام جسم الإنسان البالغ تقريباً؟","About how many bones does an adult human have?",["106","206","306","406"],1],
["ما أسرع طائر في العالم؟","What is the fastest bird?",[["الصقر الشاهين","Peregrine falcon"],["النسر","Eagle"],["البجع","Pelican"],["الحمام","Pigeon"]],0],
["أين تقع الأهرامات الكبرى؟","Where are the Great Pyramids?",[["الجيزة","Giza"],["الأقصر","Luxor"],["أسوان","Aswan"],["الإسكندرية","Alexandria"]],0]
];
function gQuiz(b){
  const li = S.lang == "ar" ? 0 : 1, ot = o => Array.isArray(o) ? o[li] : o;
  let seen = LS("mf_qseen", "[]"), pool = QB.map((q, i) => i).filter(i => !seen.includes(i));
  if (pool.length < 6) { seen = []; pool = QB.map((q, i) => i); }
  const picks = pool.sort(() => Math.random() - .5).slice(0, 6); SV("mf_qseen", seen.concat(picks));
  const Q = picks.map(i => { const q = QB[i]; return {t: q[li], o: q[2].map((o, j) => ({t: ot(o), ok: j == q[3]})).sort(() => Math.random() - .5)}; });
  let i = 0, sc = 0;
  const show = () => {
    if (i >= Q.length) { b.innerHTML = `<div class="big">${sc} / ${Q.length}</div><button class="btn" id="qa" style="width:100%">${t("again")}</button>`; $("#qa").onclick = () => gQuiz(b); return; }
    const q = Q[i]; b.innerHTML = `<p class="msg">${i + 1} / ${Q.length}</p><h3 style="color:#fff;margin-bottom:6px">${esc(q.t)}</h3>${q.o.map((o, j) => `<button class="opt" data-j="${j}">${esc(o.t)}</button>`).join("")}`;
    $$(".opt", b).forEach(btn => btn.onclick = () => { const j = +btn.dataset.j; $$(".opt", b).forEach(x => x.disabled = true); $$(".opt", b)[q.o.findIndex(o => o.ok)].classList.add("good"); if (q.o[j].ok) sc++; else btn.classList.add("bad"); setTimeout(() => { i++; show(); }, 900); });
  };
  show();
}
function gMath(b){
  let sc = 0, left = 30, a, c, op, iv;
  b.innerHTML = `<p class="big" id="mq"></p><div class="row"><input id="ma" type="number"><button class="btn" id="mk">OK</button></div><p class="msg" id="mm"></p>`;
  const nq = () => { a = 2 + Math.floor(Math.random() * 12); c = 2 + Math.floor(Math.random() * 12); op = Math.random() < .5 ? "+" : "×"; $("#mq").textContent = a + " " + op + " " + c; $("#ma").value = ""; $("#ma").focus(); };
  const upd = () => $("#mm").textContent = t("score") + ": " + sc + " - " + left;
  iv = setInterval(() => { left--; upd(); if (left <= 0) { clearInterval(iv); $("#mq").textContent = t("done2"); } }, 1000);
  $("#mk").onclick = () => { if (left <= 0) return; if (+$("#ma").value == (op == "+" ? a + c : a * c)) sc++; upd(); nq(); };
  $("#ma").onkeydown = e => { if (e.key == "Enter") $("#mk").click(); };
  nq(); upd(); cleanup = () => clearInterval(iv);
}
function gColor(b){
  const C = [["red", "#ff4d6d"], ["blue", "#4aa3ff"], ["green", "#3fc9a5"], ["purple", "#a77bff"], ["yellow", "#ffd36b"]]; let sc = 0, left = 20, ink = 0, iv;
  b.innerHTML = `<p class="big" id="cw"></p><div class="row wrap" id="cb">${C.map((c, i) => `<button class="btn alt" data-i="${i}" style="flex:1">${t(c[0])}</button>`).join("")}</div><p class="msg" id="cm"></p>`;
  const nq = () => { const w = Math.floor(Math.random() * 5); ink = Math.floor(Math.random() * 5); $("#cw").textContent = t(C[w][0]); $("#cw").style.color = C[ink][1]; };
  const upd = () => $("#cm").textContent = t("score") + ": " + sc + " - " + left;
  iv = setInterval(() => { left--; upd(); if (left <= 0) { clearInterval(iv); $("#cw").textContent = t("done2"); $("#cw").style.color = "#fff"; } }, 1000);
  $("#cb").onclick = e => { const i = +e.target.dataset.i; if (isNaN(i) || left <= 0) return; if (i == ink) sc++; upd(); nq(); };
  nq(); upd(); cleanup = () => clearInterval(iv);
}

/* ===== Moodi AI ===== */
function aiV(){
  $("#vw").innerHTML = `<h2>Moodi AI</h2><div class="chat"><div class="log" id="lg2"></div><div class="row"><input id="ci" placeholder="${t("typeHere")}"><button class="btn" id="cs">${t("send")}</button></div></div>`;
  const add = (txt, c, mi) => { const d = document.createElement("div"); d.className = "b " + c; d.textContent = txt; if (mi != null) { const bt = document.createElement("button"); bt.textContent = t("openMood"); bt.onclick = () => { S.mood = mi; go("mood"); }; d.appendChild(document.createElement("br")); d.appendChild(bt); } $("#lg2").appendChild(d); $("#lg2").scrollTop = 1e6; };
  add(t("moodiHi"), "ai");
  const find = x => { const s = x.toLowerCase(); return MOODS.findIndex(m => m.w.some(w => s.includes(w))); };
  const send = async () => {
    const x = $("#ci").value.trim(); if (!x) return; $("#ci").value = ""; add(x, "me"); S.hist.push({role: "user", content: x});
    const r = await api("chat", {message: x, gender: G(), history: S.hist.slice(-9, -1)});
    if (r.reply) {
      const mm = r.reply.match(/MOOD:\s*(\w+)\s*$/i), txt = r.reply.replace(/MOOD:\s*\w+\s*$/i, "").trim();
      const mi = mm ? MOODS.findIndex(m => m.k == mm[1].toLowerCase()) : -1; S.hist.push({role: "assistant", content: txt}); add(txt, "ai", mi >= 0 ? mi : null); return;
    }
    const i = find(x); if (i < 0) return add(t("moodiUnknown"), "ai");
    add(t("moodiFound") + " " + mname(MOODS[i]) + ". " + t("moodiTail"), "ai", i);
  };
  $("#cs").onclick = send; $("#ci").onkeydown = e => { if (e.key == "Enter") send(); };
}

/* ===== البداية ===== */
(async () => {
  if (typeof I18N == "undefined" || typeof MOVIES == "undefined") { $("#root").innerHTML = '<div style="padding:40px;text-align:center;color:#fff;font-size:20px">ملف data.js أو movies.js مش متحمل. تأكدي إن index.html وstyle.css وdata.js وmovies.js وscript.js كلهم في نفس الفولدر.</div>'; return; }
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang == "ar" ? "rtl" : "ltr";
  const r = await api("me");
  if (r.user) { S.user = r.user; S.favs = r.favs || []; shell(); } else authV("login");
})();