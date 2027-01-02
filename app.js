const $ = s => document.querySelector(s);
const esc = s => String(s || "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const base = "Hindi|हिन्दी,English|अंग्रेज़ी";
const middle = base + ",Mathematics|गणित,Science|विज्ञान,Social Science|सामाजिक विज्ञान,Sanskrit|संस्कृत,Urdu|उर्दू,Arts|कला,Physical Education|शारीरिक शिक्षा,Vocational Education|व्यावसायिक शिक्षा";
const SUBJECTS = {
  primary: base + ",Mathematics|गणित,Urdu|उर्दू",
  prep: base + ",Mathematics|गणित,Environmental Studies|पर्यावरण अध्ययन,Urdu|उर्दू,Arts|कला,Physical Education|शारीरिक शिक्षा",
  middle, secondary: middle + ",ICT|सूचना एवं संचार प्रौद्योगिकी",
  science: "Physics|भौतिकी,Chemistry|रसायन विज्ञान,Mathematics|गणित,Biology|जीव विज्ञान,Computer Science|कंप्यूटर विज्ञान,Informatics Practices|सूचना विज्ञान अभ्यास,Biotechnology|जैव प्रौद्योगिकी," + base,
  commerce: "Accountancy|लेखाशास्त्र,Business Studies|व्यवसाय अध्ययन,Economics|अर्थशास्त्र,Statistics|सांख्यिकी,Mathematics|गणित,Informatics Practices|सूचना विज्ञान अभ्यास," + base,
  arts: "History|इतिहास,Geography|भूगोल,Political Science|राजनीति विज्ञान,Economics|अर्थशास्त्र,Sociology|समाजशास्त्र,Psychology|मनोविज्ञान,Home Science|गृह विज्ञान,Fine Arts|ललित कला,Sanskrit|संस्कृत,Urdu|उर्दू," + base
};
const STREAMS = { science: "Science · विज्ञान", commerce: "Commerce · वाणिज्य", arts: "Arts · कला" };
function parseCSV(text) {
  const out = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); out.push(row); row = []; cell = ""; }
    else if (c !== "\r") cell += c;
  }
  row.push(cell); out.push(row);
  const head = out.shift().map(h => h.replace(/^\uFEFF/, "").trim().toLowerCase());
  return out.map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || "").trim()])));
}
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const slug = s => s.toLowerCase().replace(/ /g, "-");
const DESC = {
    1: "Explore letters, numbers and the world around you.",
    2: "Grow confidence with foundational ideas and skills.",
    3: "Connect new ideas through reading, numbers and discovery.",
    4: "Build understanding through questions and practice.",
    5: "Strengthen foundations and prepare for new challenges.",
    6: "Explore concepts across subjects with growing independence.",
    7: "Connect ideas, explain your thinking and practise.",
    8: "Develop deeper understanding and problem-solving habits.",
    9: "Build strong subject foundations and study strategies.",
    10: "Strengthen concepts and prepare for board-level learning.",
    11: "Explore subject concepts in greater depth.",
    12: "Consolidate knowledge and prepare for future pathways."
  };
const JOURNEY = `<section class="section journey-section">
      <div class="container">
        <div class="section-heading">
          <div><div class="eyebrow"><span class="eyebrow-line"></span> Find your learning path</div><h2>Every stage has<br><em>a next step.</em></h2></div>
          <p>Choose your class and explore learning resources designed for your stage.</p>
        </div>
        <div class="stage-grid">
          <a class="stage-card stage-cream" href="#/lectures/primary"><span class="stage-number">01—05</span><span class="stage-icon">✳</span><h3>Primary</h3><p>Build strong foundations through joyful discovery.</p><span class="card-arrow">↗</span></a>
          <a class="stage-card stage-blue" href="#/lectures/middle"><span class="stage-number">06—08</span><span class="stage-icon">⌘</span><h3>Middle School</h3><p>Explore ideas, connect concepts and ask why.</p><span class="card-arrow">↗</span></a>
          <a class="stage-card stage-lilac" href="#/lectures/secondary"><span class="stage-number">09—10</span><span class="stage-icon">◇</span><h3>Secondary</h3><p>Strengthen understanding and study skills.</p><span class="card-arrow">↗</span></a>
          <a class="stage-card stage-gold" href="#/lectures/senior"><span class="stage-number">11—12</span><span class="stage-icon">∑</span><h3>Senior Secondary</h3><p>Go deeper with subject-focused learning.</p><span class="card-arrow">↗</span></a>
        </div>
      </div>
    </section>`;
let rows = [], loading = !!SHEET_CSV, mocks = [];
const STAGES = { primary: ["01","Primary Education",1,5], middle: ["02","Middle School",6,8], secondary: ["03","Secondary Education",9,10], senior: ["04","Senior Secondary",11,12] };
const KIND = { lectures: ["lecture","Lectures"], material: ["material","Study material"], mock: ["mock","Mock tests"] };
const wrap = (title, html) => `<section class="section"><div class="container"><p class="crumb"><a href="#/${title[0]}">${KIND[title[0]][1]}</a></p><h2>${title[1]}</h2>${html}</div></section>`;
const tile = (href, sym, name, sub) => `<a class="subject-card" href="${esc(href)}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ""}><span class="subject-symbol">${esc(sym)}</span><div><h3>${esc(name)}</h3><p>${esc(sub)}</p></div><span class="subject-arrow">↗</span></a>`;
const grid = x => `<div class="subject-grid">${x}</div>`;
function classes(t, id) {
  const [no, name, a, b] = STAGES[id];
  return wrap([t, name], `<div class="class-grid">` + Array.from({length: b-a+1}, (_, i) => { const n = a+i; return `<a class="class-card" href="#/${t}/c/${n}"><span class="class-card-top">EMERGING SCIENCES <span>↗</span></span><strong>${String(n).padStart(2,"0")}</strong><span class="class-label">CLASS ${n}</span><p>${DESC[n] || ""}</p><span class="class-card-bottom">Explore learning <b>→</b></span></a>`; }).join("") + `</div>`);
}
function subjects(t, n, stream) {
  if (n > 10 && !STREAMS[stream]) return wrap([t, `Class ${n}: choose your stream`], grid(Object.entries(STREAMS).map(([k,v]) => tile(`#/${t}/c/${n}/${k}`, v[0], v.split(" · ")[0], "See subjects")).join("")));
  const key = n > 10 ? stream : n < 3 ? "primary" : n < 6 ? "prep" : n < 9 ? "middle" : "secondary";
  return wrap([t, `Class ${n}: choose a subject`], grid(SUBJECTS[key].split(",").map(s => { const [en,hi] = s.split("|"); return tile(`#/${t}/s/${n}/${key}/${slug(en)}`, en[0], en, hi); }).join("")));
}
function content(t, n, key, sub) {
  const found = SUBJECTS[key] && SUBJECTS[key].split(",").map(s => s.split("|")).find(s => slug(s[0]) === sub);
  if (!found) return JOURNEY;
  const [en, hi] = found, type = KIND[t][0];
  const parts = c => String(c || "").match(/^\s*(?:chapter|ch\.?|अध्याय)?\s*(\d+)?\s*[:.\-–]?\s*(.*)$/i);
  const id = c => parts(c)[1] || parts(c)[2].trim();
  const all = rows.filter(r => +r.class === n && same(r.subject, en)), names = {}, groups = {}, tests = {};
  all.forEach(r => { const x = parts(r.chapter)[2].trim(); if (x.length > (names[id(r.chapter)] || "").length) names[id(r.chapter)] = x; });
  const add = (c, html) => (groups[id(c)] = groups[id(c)] || []).push(html);
  const mine = all.filter(r => same(r.type, type));
  mine.filter(r => /^https:\/\//.test(r.link)).forEach(r => add(r.chapter, tile(r.link, "▸", r.title || "Open", r.medium ? r.medium + " medium" : "")));
  if (type === "mock") mine.filter(r => r.question).forEach(r => (tests[r.title] = tests[r.title] || []).push(r));
  mocks = Object.values(tests);
  Object.keys(tests).forEach((name,i) => add(tests[name][0].chapter, `<a class="subject-card" href="#" data-mock="${i}"><span class="subject-symbol">✓</span><div><h3>${esc(name)}</h3><p>${tests[name].length} questions</p></div></a>`));
  const body = Object.keys(groups).sort((a,b) => a.localeCompare(b, undefined, {numeric: true})).map(c => `<div class="chapter"><h3>${/^\d+$/.test(c) ? `<small>Chapter ${c}</small>` : ""}${(names[c] || "").split("|").filter(Boolean).map(x => `<span>${esc(x.trim())}</span>`).join("")}</h3>${grid(groups[c].join(""))}</div>`).join("")
    || (loading ? "<p>Loading…</p>" : grid(tile("https://youtube.com/@EmergingSciences-msc", "▸", "Watch on YouTube", "Emerging Sciences channel")));
  return wrap([t, `Class ${n} ${en} · ${hi}`], `<div id="content">${body}</div>`);
}
const ext = (u, x) => `<a href="https://emerging-sciences.github.io/emergingsciences.github.io/${u}" target="_blank" rel="noopener">${x}</a>`;
const GUIDES = {
  teacher: ["Send your lecture or PDF", [`Open our ${ext("index.html","IIT JAM website")}.`, "Tap the <b>Lectures</b> tab.", `Open ${ext("community.html","Community Lectures")}.`, "Fill in your details and share your lecture or PDF.", "Your lecture will then appear on our website."]],
  website: ["Build your own website", [`Open our ${ext("index.html","IIT JAM website")}.`, "Go to the <b>Lectures</b> tab.", `Open ${ext("community.html","Community Lectures")}.`, "Tap <b>Apni website banao</b>.", "Fill in your details and download your website ZIP.", "Extract it and upload all files to a GitHub repository.", "In GitHub open <b>Settings → Pages</b>, choose <b>main</b> and save."]]
};
function quiz(list) {
  $("#content").innerHTML = `<div id="quiz">` + list.map((q,i) => `<fieldset><legend>${i+1}. ${esc(q.question)}</legend>` +
    ["a","b","c","d"].filter(k => q[k]).map(k => `<label><input type="radio" name="q${i}" value="${k}"> ${esc(q[k])}</label>`).join("") + `</fieldset>`).join("") +
    `<button id="submit">Submit test</button><p id="score" role="status"></p></div>`;
  $("#submit").onclick = () => {
    let right = 0;
    list.forEach((q,i) => { const p = $(`input[name=q${i}]:checked`); if (p && same(p.value, q.answer)) right++; });
    $("#score").textContent = `Score: ${right} / ${list.length}`;
  };
}
function render() {
  const [, p = "", a, b, c, d] = (location.hash || "#/").split("/");
  const n = +b, ok = n >= 1 && n <= 12;
  let html = "";
  if (KIND[p]) html = STAGES[a] ? classes(p, a) : a === "c" && ok ? subjects(p, n, c) : a === "s" && ok ? content(p, n, c, d) : JOURNEY.replaceAll("#/lectures/", `#/${p}/`);
  else if (GUIDES[p]) html = `<section class="section"><div class="container"><h2>${GUIDES[p][0]}</h2><ol class="steps">${GUIDES[p][1].map(x => `<li>${x}</li>`).join("")}</ol></div></section>`;
  const fixed = ["about","contact","doubts"].includes(p) ? p : html ? null : "";
  document.querySelectorAll(".page").forEach(x => x.hidden = x.dataset.p !== fixed);
  $(".follow").hidden = fixed !== "";
  $("#app").innerHTML = html;
  document.querySelectorAll("[data-nav]").forEach(x => x.setAttribute("aria-current", x.dataset.nav === (KIND[p] ? p : fixed) ? "page" : "false"));
}
$("#app").addEventListener("click", e => { const el = e.target.closest("[data-mock]"); if (el) { e.preventDefault(); quiz(mocks[el.dataset.mock]); } });
addEventListener("hashchange", () => { render(); scrollTo(0,0); });
render();
// Subjects/streams ko catalog.json se badla ja sakta hai (app bhi yahi file padhti hai).
fetch("catalog.json", { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(c => { if (c) { Object.assign(SUBJECTS, c.subjects); Object.assign(STREAMS, c.streams); render(); } }).catch(() => {});
const shrink = file => new Promise((ok, bad) => {
  const img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = img.width * k; c.height = img.height * k;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url); ok(c.toDataURL("image/jpeg", 0.8).split(",")[1]);
  };
  img.onerror = bad; img.src = url;
});
$("#dSend").addEventListener("click", async () => {
  const say = m => $("#dStatus").textContent = m, text = $("#dText").value.trim(), file = $("#dPhoto").files[0];
  if (!text && !file) return say("Write your doubt or choose a photo.");
  if (typeof DOUBT_URL === "undefined" || !DOUBT_URL) return say("Please use Telegram.");
  $("#dSend").disabled = true; say("Sending…");
  try {
    const body = JSON.stringify({ name: $("#dName").value.trim(), contact: $("#dContact").value.trim(), cls: $("#dClass").value.trim(), text, photo: file ? await shrink(file) : "" });
    const res = await (await fetch(DOUBT_URL, { method: "POST", body })).json();
    if (!res.ok) throw 0;
    say("Your doubt has been sent."); $("#dText").value = ""; $("#dPhoto").value = "";
  } catch (e) { say("Could not send. Please try again."); }
  $("#dSend").disabled = false;
});

if (typeof DOUBT_URL !== "undefined" && DOUBT_URL) { $("#dForm").hidden = false; $("#dTg").hidden = true; }
$("#contactForm").addEventListener("submit", e => { e.preventDefault(); location.href = `mailto:pk481821@gmail.com?subject=${encodeURIComponent("Message from " + $("#name").value)}&body=${encodeURIComponent($("#message").value + "\n\nReply to: " + $("#email").value)}`; });
if (SHEET_CSV) fetch(SHEET_CSV).then(r => { if (!r.ok) throw 0; return r.text(); }).then(t => { rows = parseCSV(t); }).catch(() => {}).finally(() => { loading = false; render(); });
