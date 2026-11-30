import * as B from "./backend.js";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const today = () => new Date().toISOString().slice(0, 10);

/* ---------- section definitions ---------- */
const SECTIONS = {
  children: { icon: "👶", title: "الأولاد", fields: [["name", "اسم الطفل"], ["birth", "تاريخ الميلاد", "date"], ["blood", "فصيلة الدم"], ["allergy", "حساسية"], ["notes", "ملاحظات (تطعيمات، مدرسة...)", "textarea"]],
    line: (d) => `<b>${esc(d.name)}</b><small>${d.birth ? "السن: " + age(d.birth) : ""} ${d.blood ? "· " + esc(d.blood) : ""} ${d.allergy ? "· حساسية: " + esc(d.allergy) : ""}</small>${d.notes ? `<small>${esc(d.notes)}</small>` : ""}` },
  appointments: { icon: "📅", title: "المواعيد", fields: [["title", "الموعد"], ["when", "التاريخ والوقت", "datetime-local"], ["who", "لمين (أنا، الزوج، اسم طفل)"], ["place", "المكان"]],
    line: (d) => `<b>${esc(d.title)}</b><small>${fmt(d.when)} ${d.who ? "· " + esc(d.who) : ""} ${d.place ? "· " + esc(d.place) : ""}</small>`, sort: "when" },
  medicines: { icon: "💊", title: "الأدوية", fields: [["name", "اسم الدواء"], ["dose", "الجرعة"], ["times", "المواعيد (مثال: 08:00, 20:00)"], ["who", "لمين"]],
    line: (d) => `<b>${esc(d.name)}</b><small>${esc(d.dose || "")} ${d.times ? "· " + esc(d.times) : ""} ${d.who ? "· " + esc(d.who) : ""}</small><small>${(d.taken || []).includes(today()) ? "✅ اتاخد النهاردة" : "لسه النهاردة"}</small>`,
    extra: (d) => `<button class="ok" data-act="take" data-id="${d.id}">اتاخد</button>` },
  tasks: { icon: "✅", title: "المهام", fields: [["title", "المهمة"], ["due", "آخر ميعاد", "date"], ["who", "مين مسؤول"]],
    line: (d) => `<b>${esc(d.title)}</b><small>${d.due ? "لحد " + esc(d.due) : ""} ${d.who ? "· " + esc(d.who) : ""}</small>`, toggle: true },
  trips: { icon: "🧳", title: "الرحلات", fields: [["title", "الرحلة"], ["date", "التاريخ", "date"], ["budget", "الميزانية", "number"], ["packing", "قايمة الشنط", "textarea"]],
    line: (d) => `<b>${esc(d.title)}</b><small>${esc(d.date || "")} ${d.budget ? "· " + esc(d.budget) : ""}</small>${d.packing ? `<small>${esc(d.packing)}</small>` : ""}` },
  shopping: { icon: "🛒", title: "المشتريات", fields: [["name", "الصنف"], ["price", "السعر", "number"], ["cat", "التصنيف (بيت، مولود، أكل...)"]],
    line: (d) => `<b>${esc(d.name)}</b><small>${d.price ? esc(d.price) : ""} ${d.cat ? "· " + esc(d.cat) : ""}</small>`, toggle: true },
};
const TABS = [["today", "🏠", "النهاردة"], ...Object.entries(SECTIONS).map(([k, v]) => [k, v.icon, v.title]), ["journey", "🌱", "رحلة الطفل"], ["papers", "🗂️", "الورق"], ["me", "🌷", "أنا"]];

function age(b) { const d = new Date(b), n = new Date(); let y = n.getFullYear() - d.getFullYear(), m = n.getMonth() - d.getMonth(); if (n.getDate() < d.getDate()) m--; if (m < 0) { y--; m += 12; } return y > 0 ? `${y} سنة` : `${m} شهر`; }
function fmt(s) { if (!s) return ""; const d = new Date(s); return isNaN(d) ? esc(s) : d.toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: s.length > 10 ? "short" : undefined }); }

/* ---------- fun helpers ---------- */
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastT; const toast = (m) => { const t = $("toast"); t.textContent = m; t.classList.remove("show"); void t.offsetWidth; t.classList.add("show"); clearTimeout(toastT); };
const PRAISE = ["برافو عليكي! 💪", "إنتي جامدة! 🌟", "يا سلام! ✨", "كده تمام! 👏"];
const praise = () => PRAISE[Math.floor(Math.random() * PRAISE.length)];
function confetti() {
  if (reduced) return;
  const cols = ["#ff4f87", "#ffb703", "#8ecae6", "#90be6d", "#b388eb"];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement("span"); s.className = "confetti";
    s.style.cssText = `left:${Math.random() * 94}vw;background:${cols[i % 5]};animation-duration:${1.4 + Math.random() * 1.2}s;animation-delay:${Math.random() * .4}s;border-radius:${i % 2 ? "50%" : "2px"}`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 3200);
  }
}
const EMPTY = { children: ["🧸", "لسه مفيش أبطال صغيرين هنا. ضيفي أول واحد!"], appointments: ["🗓️", "مفيش مواعيد! الدنيا هادية 😌"], medicines: ["💊", "مفيش أدوية. صحة وعافية!"], tasks: ["🎯", "مفيش مهام. خدي نفس واشربي حاجة حلوة ☕"], trips: ["🏖️", "مفيش رحلات لسه. فين الفسحة الجاية؟"], shopping: ["🛍️", "الشنطة فاضية. ضيفي أول صنف!"], papers: ["📄", "مفيش ورق لسه. ضيفي أول ورقة مهمة"] };
const emptyBox = (k) => `<div class="empty"><span class="em">${EMPTY[k][0]}</span><p>${EMPTY[k][1]}</p></div>`;
const seen = {}; let lastTab = null, wasAllDone = null;

/* ---------- state ---------- */
let user = null, tab = "today", unsub = [], data = {}, profile = {}, papers = [];
const ERR = { "auth/invalid-credential": "الإيميل أو كلمة السر غلط", "auth/email-already-in-use": "الإيميل ده مسجل قبل كده", "auth/weak-password": "كلمة السر ضعيفة (6 حروف على الأقل)", "auth/invalid-email": "الإيميل مش صحيح", "auth/too-many-requests": "محاولات كتير، جربي بعد شوية", "auth/popup-closed-by-user": "اتقفلت نافذة جوجل" };

/* ---------- auth screen ---------- */
let signup = false;
function authUI() {
  $("nameWrap").classList.toggle("hidden", !signup);
  $("aGo").textContent = signup ? "إنشاء حساب" : "دخول";
  $("aSwitch").textContent = signup ? "عندي حساب، دخول" : "معنديش حساب، سجّلي جديد";
  $("aPass").autocomplete = signup ? "new-password" : "current-password";
}
const showErr = (e) => ($("aErr").textContent = ERR[e.code] || "حصلت مشكلة، جربي تاني");
$("aSwitch").onclick = () => { signup = !signup; authUI(); };
$("aGo").onclick = async () => {
  $("aErr").textContent = "";
  try { signup ? await B.signUp($("aEmail").value.trim(), $("aPass").value, $("aName").value.trim()) : await B.signIn($("aEmail").value.trim(), $("aPass").value); } catch (e) { showErr(e); }
};
$("aGoogle").onclick = async () => { try { await B.google(); } catch (e) { showErr(e); } };
$("aReset").onclick = async () => {
  const e = $("aEmail").value.trim(); if (!e) { $("aErr").textContent = "اكتبي الإيميل الأول"; return; }
  try { await B.reset(e); $("aErr").textContent = "بعتنالك رسالة لتغيير كلمة السر"; } catch (x) { showErr(x); }
};

/* ---------- local papers (IndexedDB) ---------- */
const idb = () => new Promise((res, rej) => { const r = indexedDB.open("um-papers-" + user.uid, 1); r.onupgradeneeded = () => r.result.createObjectStore("p", { keyPath: "id" }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, fn) => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction("p", mode), s = t.objectStore("p"), r = fn(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
const loadPapers = async () => { papers = (await tx("readonly", (s) => s.getAll())) || []; papers.sort((a, b) => b.createdAt - a.createdAt); };
const toB64 = (blob) => new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });

/* ---------- app shell ---------- */
function startApp() {
  $("authView").classList.add("hidden"); $("appView").classList.remove("hidden");
  $("hi").textContent = "أهلاً " + (profile.name || user.name || "يا أمّ");
  unsub.forEach((f) => f && f()); unsub = [];
  Object.keys(SECTIONS).forEach((k) => unsub.push(B.subscribe(user.uid, k, (rows) => { data[k] = rows; if (tab === "today" || tab === k || (tab === "journey" && k === "children")) render(); })));
  loadPapers().then(() => { if (tab === "today" || tab === "papers") render(); });
  renderNav(); render(); startReminders();
}
function renderNav() {
  $("nav").innerHTML = TABS.map(([k, i, t]) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}"><span>${i}</span>${t}</button>`).join("");
}
$("nav").onclick = (e) => { const b = e.target.closest("[data-tab]"); if (!b) return; tab = b.dataset.tab; renderNav(); render(); window.scrollTo(0, 0); };
$("out").onclick = () => B.logout();
$("dark").onclick = () => { document.body.classList.toggle("dark"); localStorage.setItem("um-dark", document.body.classList.contains("dark") ? "1" : ""); };
if (localStorage.getItem("um-dark")) document.body.classList.add("dark");

function render() {
  const v = $("view");
  if (lastTab !== tab) { v.classList.remove("enter"); void v.offsetWidth; v.classList.add("enter"); lastTab = tab; }
  if (tab === "today") return (v.innerHTML = todayHTML());
  if (tab === "journey") return renderJourney(v);
  if (tab === "papers") return renderPapers(v);
  if (tab === "me") return renderMe(v);
  const S = SECTIONS[tab], rows = (data[tab] || []).slice();
  if (S.sort) rows.sort((a, b) => String(a[S.sort]).localeCompare(String(b[S.sort])));
  const keep = {}; v.querySelectorAll("[data-f]").forEach((i) => (keep[i.dataset.f] = i.value));
  v.innerHTML = `<div class="card"><h2>${S.icon} ${S.title}</h2>
    ${S.fields.map(([k, l, t]) => `<label>${l}</label>${t === "textarea" ? `<textarea data-f="${k}" rows="2"></textarea>` : `<input data-f="${k}" type="${t || "text"}">`}`).join("")}
    <button class="full" id="addBtn">➕ إضافة</button></div>
    <div class="card">${rows.length ? rows.map((d) => `<div class="row ${d.done ? "done" : ""} ${isNew(tab, d.id) ? "pop" : ""}"><div class="t">${S.line(d)}</div><div class="acts">${S.toggle ? `<button class="ok" data-act="toggle" data-id="${d.id}">${d.done ? "↩" : "✔"}</button>` : ""}${S.extra ? S.extra(d) : ""}<button class="del" data-act="del" data-id="${d.id}">حذف</button></div></div>`).join("") : emptyBox(tab)}</div>`;
  markSeen(tab, rows);
  v.querySelectorAll("[data-f]").forEach((i) => keep[i.dataset.f] && (i.value = keep[i.dataset.f]));
}
$("view").onclick = async (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.id === "addBtn") {
    const o = {}; let any = false;
    $("view").querySelectorAll("[data-f]").forEach((i) => { o[i.dataset.f] = i.value.trim(); if (i.value.trim()) any = true; });
    if (!any || !o[SECTIONS[tab].fields[0][0]]) return alert("اكتبي العنوان الأول");
    if (tab === "tasks" || tab === "shopping") o.done = false;
    await B.add(user.uid, tab, o); toast("اتضافت ✨"); return;
  }
  const id = b.dataset.id, act = b.dataset.act; if (!act) return;
  const row = (data[tab] || []).find((d) => d.id === id);
  if (act === "del" && confirm("تمسحي؟")) { await B.remove(user.uid, tab, id); toast("اتمسحت 🗑️"); }
  if (act === "toggle") { await B.update(user.uid, tab, id, { done: !row.done }); if (!row.done) { b.classList.add("bounce"); toast(praise()); } }
  if (act === "take") { const t = new Set(row.taken || []); t.add(today()); await B.update(user.uid, tab, id, { taken: [...t] }); toast("اتاخد 💊 ألف سلامة!"); }
  if (act === "pdel" && confirm("تمسحي الورقة دي من الموبايل؟")) { await tx("readwrite", (s) => s.delete(id)); await loadPapers(); render(); }
  if (act === "popen") { const p = papers.find((x) => x.id === id); if (p?.file) { const u = URL.createObjectURL(p.file); window.open(u, "_blank"); setTimeout(() => URL.revokeObjectURL(u), 60000); } }
};

const isNew = (k, id) => seen[k] && !seen[k].has(id);
const markSeen = (k, rows) => { seen[k] = new Set(rows.map((r) => r.id)); };

function todayHTML() {
  const now = new Date(), in7 = new Date(now.getTime() + 7 * 864e5), t = today();
  const ap = (data.appointments || []).filter((a) => a.when && new Date(a.when) >= new Date(now.getTime() - 36e5) && new Date(a.when) <= in7).sort((a, b) => a.when.localeCompare(b.when));
  const med = (data.medicines || []).filter((m) => !(m.taken || []).includes(t));
  const tk = (data.tasks || []).filter((x) => !x.done);
  const exp = papers.filter((p) => p.expiry && new Date(p.expiry) <= new Date(now.getTime() + 30 * 864e5));
  const hasWork = (data.medicines || []).length + (data.tasks || []).length > 0;
  const allDone = hasWork && !med.length && !tk.length;
  if (wasAllDone === false && allDone) setTimeout(confetti, 150);
  wasAllDone = allDone;
  const box = (h, items) => `<div class="card"><h2>${h}</h2>${items.length ? items.join("") : "<p>🌿 تمام، مفيش حاجة.</p>"}</div>`;
  const party = allDone ? `<div class="card party"><span class="em">🎉</span><h2>يا بطلة! خلصتي كل حاجة النهاردة</h2><p>روحي ريّحي شوية، تستاهلي 💕</p></div>` : !hasWork ? `<div class="card empty"><span class="em">🌸</span><p>أهلاً بيكي! ابدأي بإضافة طفل أو دواء أو مهمة من الشريط تحت.</p></div>` : "";
  return party + box("📅 مواعيد الأسبوع ده", ap.map((a) => `<div class="row"><div class="t">${SECTIONS.appointments.line(a)}</div></div>`)) +
    box("💊 أدوية النهاردة", med.map((m) => `<div class="row"><div class="t">${SECTIONS.medicines.line(m)}</div><button class="ok" data-act="take" data-id="${m.id}" data-tab2="medicines">اتاخد</button></div>`)) +
    box("✅ مهام مفتوحة", tk.slice(0, 8).map((x) => `<div class="row"><div class="t">${SECTIONS.tasks.line(x)}</div></div>`)) +
    box("🗂️ ورق قرب ينتهي (30 يوم)", exp.map((p) => `<div class="row"><div class="t"><b>${esc(p.title)}</b><small>ينتهي ${esc(p.expiry)}</small></div></div>`));
}
// medicine "taken" button on Today screen
const baseClick = $("view").onclick;
$("view").onclick = (e) => { const b = e.target.closest("button"); if (b && b.dataset.tab2) { tab = "medicines"; return baseClick(e).then(() => { tab = "today"; }); } return baseClick(e); };


/* ---------- child journey (reviewed batches only) ---------- */
let JD = null, jKid = null, jStop = null;
function stopFor(birth) { const days = Math.max(0, Math.floor((Date.now() - new Date(birth)) / 864e5)); let s = JD.stops[0]; JD.stops.forEach((x) => { if (days >= x.d0) s = x; }); return { s, over: days > JD.stops[JD.stops.length - 1].d0 + 45 }; }
function renderJourney(v) {
  if (!JD) { v.innerHTML = `<div class="card"><p>🌱 ثواني...</p></div>`; fetch("journey.json").then((r) => r.json()).then((j) => { JD = j; if (tab === "journey") render(); }).catch(() => (v.innerHTML = `<div class="card"><p>مقدرتش أفتح رحلة الطفل، جربي تاني.</p></div>`)); return; }
  const kids = (data.children || []).filter((k) => k.birth);
  const list = JD.stops;
  if (!jKid || !kids.find((k) => k.id === jKid)) jKid = kids[0] && kids[0].id;
  const kid = kids.find((k) => k.id === jKid);
  let stop;
  if (jStop && list.find((x) => x.id === jStop)) stop = list.find((x) => x.id === jStop);
  else if (kid) stop = stopFor(kid.birth).s; else stop = list[0];
  const over = kid && stopFor(kid.birth).over && stop.id === stopFor(kid.birth).s.id;
  const done = new Set(kid ? kid.jt || [] : []);
  const li = (kind, i, t) => { const key = stop.id + ":" + kind + i; return `<label class="jt"><input type="checkbox" data-jt="${key}" ${done.has(key) ? "checked" : ""} ${kid ? "" : "disabled"}><span>${esc(t)}</span></label>`; };
  const ul = (a) => `<ul>${a.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const mine = list.filter((x) => x.skills.length).map((x) => x.id);
  const total = (stop.vaccines || []).length + stop.skills.length, got = [...done].filter((k) => k.startsWith(stop.id + ":")).length;
  v.innerHTML = `<div class="card"><h2>🌱 رحلة الطفل</h2>
   <div class="warn">⚠️ معلومات عامة للتوعية من مصادر موثوقة (WHO وCDC وAAP وNHS ووزارة الصحة المصرية)، مش بديل لكلام الدكتور. لو قلقانة على طفلك كلمي الدكتور.</div>
   ${kids.length ? `<label>الطفل</label><select id="jKid">${kids.map((k) => `<option value="${k.id}" ${k.id === jKid ? "selected" : ""}>${esc(k.name)} (${age(k.birth)})</option>`).join("")}</select>` : `<p>ضيفي طفل بتاريخ ميلاده من تبويب "الأولاد" وهنختار لك المرحلة المناسبة تلقائي. دلوقتي تقدري تتصفحي المراحل.</p>`}
   <label>المرحلة</label><select id="jStop">${list.map((x) => `<option value="${x.id}" ${x.id === stop.id ? "selected" : ""}>${esc(x.title)} (${esc(x.age)})</option>`).join("")}</select>
   ${over ? `<p class="small">المراحل الأكبر لسه بتتراجع وهتتضاف قريب. ده آخر مرحلة متاحة.</p>` : ""}</div>
  <div class="card jc"><h2>${esc(stop.title)} <small>${esc(stop.age)}</small></h2>
   ${kid ? `<div class="jbar"><i style="width:${total ? Math.round(got / total * 100) : 0}%"></i></div><small>${got} من ${total} اتعلّمت ✔</small>` : ""}
   <p>${esc(stop.expect)}</p>
   <h3>💉 التطعيمات</h3>${(stop.vaccines || []).map((t, i) => li("v", i, t)).join("")}
   <h3>🍼 الأكل</h3>${ul(stop.feeding)}
   <h3>😴 النوم</h3><p>${esc(stop.sleep)}</p>
   <h3>🎯 المهارات (علّمي اللي ظهر)</h3>${stop.skills.map((t, i) => li("s", i, t)).join("")}
   <h3>🧸 اللعب</h3><p>${esc(stop.play)}</p>
   <h3>🛡️ الأمان</h3>${ul(stop.safety)}
   <h3>🧩 مشاكل وحلولها</h3>${stop.problems.map((p) => `<details><summary>${esc(p.t)}</summary><p><b>ليه بتحصل:</b> ${esc(p.why)}</p><p><b>اعملي إيه:</b> ${esc(p.do)}</p><p class="dr"><b>🩺 امتى الدكتور:</b> ${esc(p.doctor)}</p></details>`).join("")}
   <div class="warn dr2"><b>🚨 علامات خطر:</b> ${esc(stop.doctor)}</div>
   <details><summary>📚 المصادر</summary>${ul(stop.sources)}</details></div>`;
  $("jKid") && ($("jKid").onchange = (e) => { jKid = e.target.value; jStop = null; render(); });
  $("jStop").onchange = (e) => { jStop = e.target.value; render(); };
  v.querySelectorAll("[data-jt]").forEach((c) => (c.onchange = async () => {
    const s = new Set(kid.jt || []); c.checked ? s.add(c.dataset.jt) : s.delete(c.dataset.jt);
    kid.jt = [...s]; await B.update(user.uid, "children", kid.id, { jt: kid.jt });
    if (c.checked) { toast(praise()); }
  }));
}

function renderPapers(v) {
  v.innerHTML = `<div class="card"><h2>🗂️ الورق والمستندات</h2>
   <div class="warn">⚠️ الملفات دي بتتحفظ على الموبايل ده وفي المتصفح ده بس. مش بتتزامن مع أجهزة تانية، وهتضيع لو مسحتي بيانات المتصفح. اعملي نسخة احتياطية من تبويب "أنا".</div>
   <label>اسم الورقة</label><input id="pTitle"><label>تاريخ الانتهاء (اختياري)</label><input id="pExp" type="date">
   <label>ملاحظة</label><input id="pNote"><label>الملف (صورة أو PDF، لحد 3 ميجا)</label><input id="pFile" type="file" accept="image/*,application/pdf">
   <button class="full" id="pAdd">➕ حفظ على الموبايل</button><div class="err" id="pErr"></div></div>
   <div class="card">${papers.length ? papers.map((p) => `<div class="row"><div class="t"><b>${esc(p.title)}</b><small>${p.expiry ? "ينتهي " + esc(p.expiry) : ""} ${esc(p.note || "")}</small>${p.file ? `<small>📎 ${esc(p.file.name)}</small>` : ""}</div><div class="acts">${p.file ? `<button class="ok" data-act="popen" data-id="${p.id}">فتح</button>` : ""}<button class="del" data-act="pdel" data-id="${p.id}">حذف</button></div></div>`).join("") : emptyBox("papers")}</div>`;
  $("pAdd").onclick = async () => {
    const title = $("pTitle").value.trim(), f = $("pFile").files[0];
    if (!title) return ($("pErr").textContent = "اكتبي اسم الورقة");
    if (f && f.size > 3 * 1024 * 1024) return ($("pErr").textContent = "الملف أكبر من 3 ميجا");
    const rec = { id: "p" + Date.now(), title, expiry: $("pExp").value, note: $("pNote").value.trim(), createdAt: Date.now() };
    if (f) rec.file = new File([f], f.name, { type: f.type });
    try { await tx("readwrite", (s) => s.put(rec)); await loadPapers(); render(); } catch (e) { $("pErr").textContent = "مقدرتش أحفظ الملف على المتصفح ده"; }
  };
}

function renderMe(v) {
  v.innerHTML = `<div class="card"><h2>🌷 بياناتي</h2><p dir="ltr">${esc(user.email)}</p>
   <label>اسمي</label><input id="pName" value="${esc(profile.name || user.name || "")}">
   <label>اسم الزوج</label><input id="pHus" value="${esc(profile.husband || "")}">
   <button class="full" id="pSave">حفظ</button></div>
   <div class="card"><h2>💾 نسخة احتياطية</h2>
   <p>بتنزّل ملف فيه كل بياناتك والورق اللي على الموبايل ده. احتفظي بيه في مكان أمان.</p>
   <button class="full" id="bk">تنزيل نسخة احتياطية</button>
   <label>استرجاع ورق من نسخة احتياطية</label><input type="file" id="rs" accept="application/json"><div class="err" id="meErr"></div></div>
   <div class="card"><h2>🔔 تنبيهات</h2><p>تنبيه الأدوية بيشتغل والتطبيق مفتوح بس.</p><button class="full alt" id="nt">تفعيل التنبيهات</button></div>`;
  $("pSave").onclick = async () => { profile = { name: $("pName").value.trim(), husband: $("pHus").value.trim() }; await B.setProfile(user.uid, profile); $("hi").textContent = "أهلاً " + (profile.name || ""); $("meErr").textContent = "اتحفظ ✔"; };
  $("nt").onclick = () => "Notification" in window && Notification.requestPermission();
  $("bk").onclick = async () => {
    const out = { app: "um-backup", version: 1, date: new Date().toISOString(), profile, collections: {}, papers: [] };
    for (const k of Object.keys(SECTIONS)) out.collections[k] = await B.readAll(user.uid, k);
    for (const p of papers) out.papers.push({ ...p, file: p.file ? { name: p.file.name, type: p.file.type, data: await toB64(p.file) } : null });
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: "application/json" })); a.download = "um-backup-" + today() + ".json"; a.click();
  };
  $("rs").onchange = async (e) => {
    try {
      const j = JSON.parse(await e.target.files[0].text()); if (j.app !== "um-backup") throw 0;
      for (const p of j.papers || []) { if (p.file) p.file = new File([await (await fetch(p.file.data)).blob()], p.file.name, { type: p.file.type }); await tx("readwrite", (s) => s.put(p)); }
      await loadPapers(); $("meErr").textContent = `اتسترجع ${(j.papers || []).length} ورقة ✔`;
    } catch (x) { $("meErr").textContent = "الملف مش نسخة احتياطية صحيحة"; }
  };
}

/* ---------- reminders (only while the app is open) ---------- */
let remTimer;
function startReminders() {
  clearInterval(remTimer);
  remTimer = setInterval(() => {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const hm = new Date().toTimeString().slice(0, 5), t = today();
    (data.medicines || []).forEach((m) => {
      if ((m.taken || []).includes(t)) return;
      if ((m.times || "").split(/[,،\s]+/).includes(hm)) new Notification("💊 ميعاد دواء", { body: `${m.name} ${m.dose || ""}` });
    });
  }, 60000);
}

/* ---------- boot ---------- */
authUI();
if (!B.configured) { $("loading")?.remove(); } if (!B.configured) $("setup").classList.remove("hidden");
else B.onAuth(async (u) => {
  user = u; setTimeout(() => $("loading")?.remove(), 350);
  if (!u) { unsub.forEach((f) => f && f()); unsub = []; data = {}; papers = []; $("appView").classList.add("hidden"); $("authView").classList.remove("hidden"); return; }
  try { profile = await B.getProfile(u.uid); } catch (e) { profile = {}; }
  startApp();
});
