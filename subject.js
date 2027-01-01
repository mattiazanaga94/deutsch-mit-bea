// ===== Motore comune per le materie d'esame orale (Biologia, Bewegung…) =====
// C: { key, store, title, color, icon, course, exam, VOC, LESSONS, CLOZE, QUIZ, ORAL, ORDER }
// Materia in italiano (Fisica): mono: true → niente tedesco. VOC = [termine, "", definizione, lezione]; ORAL e ORDER senza «it»; in ORAL d = risposta da esporre a voce, r = collegamento;
//   AUDIO = [{ t, it }]; SUM = { lezione: [{ t: "titolo", p: ["paragrafo con **grassetto**"], f: ["formula · significato"] }] }
// LESSONS: { n: "descrizione" } oppure { n: { n: "nome", d: "descrizione" } }
function makeSubject(C) {
const BIO_VOC = C.VOC, BIO_LESSONS = C.LESSONS, BIO_CLOZE = C.CLOZE, BIO_QUIZ = C.QUIZ, BIO_ORAL = C.ORAL, BIO_ORDER = C.ORDER, M = !!C.mono;
const LS = () => Object.keys(BIO_LESSONS).map(Number);
const LN = l => (BIO_LESSONS[l] && BIO_LESSONS[l].n) || "Lezione " + l;
const LD = l => { const x = BIO_LESSONS[l]; return x && typeof x === "object" ? x.d : x || ""; };
const BIO_GAPS_DAYS = [1, 1, 3, 7, 14, 30];
const bioSt = de => (S[C.store] || {})[de];
function bioMark(de, ok) {
  S[C.store] = S[C.store] || {}; const s = S[C.store][de] || { box: 0, due: today(), ok: 0, ko: 0 };
  if (ok) { s.ok++; s.box = Math.min(5, s.box + 1); s.due = dstr(new Date(Date.now() + BIO_GAPS_DAYS[s.box] * 864e5)); }
  else { s.ko++; s.box = 0; s.due = today(); }
  S[C.store][de] = s; save();
}
let bioL = 1;
const bioOf = x => (x.L || 1) === bioL;
const pastQ = () => BIO_ORAL.filter(o => o.x).sort((a, b) => (a.L || 1) - (b.L || 1)), bioExtra = () => !!(BIO_LESSONS[bioL] || {}).extra;
const bioBase = () => C.key + "/" + bioL;
const bioPool = () => BIO_VOC.filter(v => v[3] === bioL);
const bioHasSlides = l => BIO_ORAL.some(o => (o.L || 1) === l);
const bioKnown = pool => pool.filter(v => (bioSt(v[0]) || {}).box >= 3).length;
const bioWeak = () => bioPool().filter(v => { const s = bioSt(v[0]); return s && s.ko && s.box < 2; });
const bioDue = pool => pool.filter(v => { const s = bioSt(v[0]); return s && s.due <= today(); });
const ART_RE = /^(der|die|das) (.+)$/;
const isNoun = v => ART_RE.test(v[0]) && !v[0].includes(" / ") && !/\(Pl\.\)/.test(v[0]);
// Plurale completo a partire dalla notazione del PDF (-e, -, -räume, Schäden…)
function bioPlural(v) {
  const m = v[0].match(ART_RE); if (!m) return "";
  const pl = v[1]; let noun = m[2].replace(/\s*\(.*\)$/, "");
  if (!pl || pl === "–" || pl.includes("/") || noun.includes(" ")) return "";
  if (pl === "-") return noun;
  if (!pl.startsWith("-")) return pl;
  const tail = pl.slice(1);
  if (tail.length <= 2) return noun + tail;
  const base = tail.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").slice(0, 3);
  const k = noun.toLowerCase().lastIndexOf(base);
  return k < 0 ? "" : noun.slice(0, k) + (k === 0 ? tail[0].toUpperCase() + tail.slice(1) : tail);
}
const bioPlLabel = v => { const p = bioPlural(v); return p ? "die " + p : v[1] && v[1] !== "–" ? v[1] : ""; };
// Voce → frase da completare «articolo + parola»
function bioWriteItem(v) {
  const m = v[0].match(ART_RE);
  let s;
  if (m) { const main = m[2].replace(/\s*\(.*\)$/, ""), rest = m[2].slice(main.length); s = `{${m[1]}} {${main}}${rest}`; }
  else s = `{${v[0].replace(/\s*\(.*\)$/, "")}}${(v[0].match(/\s*\(.*\)$/) || [""])[0]}`;
  return { s, it: LN(v[3]), hint: v[2], task: m ? "SCRIVI ARTICOLO E PAROLA IN TEDESCO" : "SCRIVI IN TEDESCO", x: `${v[0]}${bioPlLabel(v) ? " · Pl. " + bioPlLabel(v) : ""} = ${v[2]}`, mark: ok => bioMark(v[0], ok) };
}
const bioWritable = v => !v[0].includes(" / ") && !v[0].includes("/") && !/\(Pl\.\)/.test(v[0]);
function bioPlItem(v) {
  const p = bioPlural(v);
  return { s: `${v[0]} → die {${p}}`, it: v[2], hint: LN(v[3]), task: "SCRIVI IL PLURALE", x: `${v[0]} · Pl. die ${p}`, mark: ok => bioMark(v[0], ok) };
}
const bioSlideItem = c => Object.assign({}, c, { s: bioGaps(c.s), hint: (bioExtra() ? "" : "Slide · ") + c.t, task: bioExtra() ? "COMPLETA LA FRASE" : "COMPLETA LA FRASE DELLA SLIDE" });
// Definizione → termine (materie in italiano)
// In italiano si accetta anche la risposta senza accenti
const noAcc = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const bioGaps = s => M ? s.replace(/\{([^}]+)\}/g, (_, g) => { const p = noAcc(g); return p === g ? `{${g}}` : `{${g}|${p}}`; }) : s;
const bioTermItem = v => ({ s: bioGaps(`{${v[0]}}`), it: v[2], hint: LN(v[3]), task: "SCRIVI IL TERMINE", x: `${v[0]} = ${v[2]}`, mark: ok => bioMark(v[0], ok) });
const bioSum = l => (C.SUM && C.SUM[l]) || [];
const BIO_OPT = (again, task) => ({ again: bioBase() + "/" + again, crumb: C.title + " · " + LN(bioL), back: bioBase(), nav: C.key, task });

function bioHub(a, b, c) {
  bioRec();
  if (a === "ia") return bioAIView();
  if (a === "esami") return bioOral(b, pastQ(), C.key + "/esami");
  if (BIO_LESSONS[a]) { bioL = +a; return bioLesson(b, c); }
  const cards = LS().map(l => {
    const pool = BIO_VOC.filter(v => v[3] === l), known = pool.filter(v => (bioSt(v[0]) || {}).box >= 3).length, sl = bioHasSlides(l);
    return `<button class="mod" data-go="${C.key}/${l}"><span class="chip" style="--c:${sl ? C.color : "#8e8e93"}">${ic(sl ? "book" : "library")}</span><b>${LN(l)}</b><small>${esc(LD(l))}<br>${pool.length} ${M ? "termini" : "parole"} · ${known} ${M ? "consolidati" : "consolidate"}${M ? "" : sl ? " · slide" : " · solo vocabolario"}</small><span class="go">${ic("right")}</span></button>`;
  }).join("");
  view(C.title, `
    <div class="card"><div class="row"><span class="chip lg" style="--c:${C.color}">${ic(C.icon)}</span><div style="flex:1"><h2 style="margin:0">${C.title} · esame orale</h2>
      <small class="muted">${C.course}</small></div></div>
      <p class="muted" style="margin:14px 0 0">${M ? "Studia una lezione alla volta: ascolta la spiegazione, leggi il riassunto, poi allenati con frasi da completare, quiz e domande d'esame." : "Studia una lezione alla volta: ogni lezione ha flashcard, esercizi e, dove ci sono le slide, domande d'esame, quiz e frasi da completare."}</p></div>
    <div class="sec"><h3>Lezioni</h3></div>
    <div class="mods">${cards}</div>
    <div class="sec"><h3>Simulazione d'esame</h3></div>
    <div class="mods">${pastQ().length ? mod(C.key + "/esami", "mic", "Domande degli anni scorsi", pastQ().length + " domande già chieste all'esame, in ordine di lezione", "#ff375f") : ""}${mod(C.key + "/ia", "sparkles", "Esame orale con l'IA", "Il professore ti interroga e ti corregge", "#d6336c")}</div>`, { nav: C.key });
}
// Scrivi in tedesco a blocchi di 15 (ordine del PDF: prima le principali), si sblocca il blocco successivo
function bioScrivi(pickB) {
  const L = bioL, words = BIO_VOC.filter(v => v[3] === L).map(v => ({ de: v[0], it: v[2] })), blocks = [];
  for (let k = 0; k < words.length; k += SCR_N) blocks.push(words.slice(k, k + SCR_N));
  if (blocks.length > 1 && blocks[blocks.length - 1].length < 8) blocks[blocks.length - 2].push(...blocks.pop());
  scrBlocksView({ key: C.key + "|" + L, blocks, name: C.title + " · " + LN(L), unit: "lezione", crumb: C.title + " · " + LN(L), nav: C.key,
    self: b => { bioL = L; bioScrivi(b); }, mark: bioMark }, pickB);
}
function bioLesson(a, b) {
  const aud = C.AUDIO && C.AUDIO[bioL], B = bioBase(), cloze = BIO_CLOZE.filter(bioOf), quiz = BIO_QUIZ.filter(bioOf), oral = BIO_ORAL.filter(bioOf), order = BIO_ORDER.filter(bioOf), slides = oral.length > 0;
  if (a === "ascolta" && aud) return bioListen();
  if (a === "riassunto" && bioSum(bioL).length) return bioSummary();
  if (a === "lista") return bioList();
  if (a === "card") return bioCards(b);
  if (a === "articolo") return bioArticle();
  if (a === "scrivi" && b === "errori") return runCloze("Scrivi in tedesco", shuffle(bioWeak()).filter(bioWritable).slice(0, 12).map(bioWriteItem), BIO_OPT("scrivi/errori"));
  if (a === "scrivi") return bioScrivi(b === undefined || b === "" ? undefined : +b);
  if (a === "plurale") return runCloze("Il plurale", shuffle(bioPool().filter(v => isNoun(v) && bioPlural(v))).slice(0, 12).map(bioPlItem), BIO_OPT("plurale"));
  if (a === "slide") return runCloze("Completa le slide", shuffle(cloze).slice(0, 12).map(bioSlideItem), BIO_OPT("slide"));
  if (a === "quiz") return bioQuiz(quiz);
  if (a === "orale") return bioOral(b, oral);
  if (a === "ordine") return bioOrder(order);
  if (M && a === "termini") return runCloze("Scrivi il termine", shuffle(bioPool()).slice(0, 12).map(bioTermItem), BIO_OPT("termini"));
  if (M && a === "errori") return runCloze("Ripassa gli errori", shuffle(bioWeak()).slice(0, 12).map(bioTermItem), BIO_OPT("errori"));
  if (M && a === "test") return runCloze("Test misto · " + LN(bioL), shuffle(shuffle(bioPool()).slice(0, 6).map(bioTermItem).concat(shuffle(cloze).slice(0, 10).map(bioSlideItem))), BIO_OPT("test"));
  if (a === "test") {
    const items = shuffle(shuffle(bioPool().filter(bioWritable)).slice(0, slides ? 6 : 10).map(bioWriteItem)
      .concat(shuffle(bioPool().filter(v => isNoun(v) && bioPlural(v))).slice(0, slides ? 4 : 6).map(bioPlItem))
      .concat(shuffle(cloze).slice(0, 6).map(bioSlideItem)));
    return runCloze("Test misto · " + LN(bioL), items, BIO_OPT("test"));
  }
  const pool = bioPool(), known = bioKnown(pool), due = bioDue(pool).length, weak = bioWeak().length;
  if (M) return view(LN(bioL), `
    <div class="card"><div class="row"><span class="chip lg" style="--c:${C.color}">${ic("book")}</span><div style="flex:1"><h2 style="margin:0">${LN(bioL)}</h2>
      <small class="muted">${esc(LD(bioL))}</small></div></div>
      <p class="muted" style="margin:12px 0 0">${pool.length} termini · ${known} consolidati${due ? ` · ${due} da ripassare` : ""} · ${oral.length} domande d'esame</p>
      <div class="progress thin" style="margin-top:10px"><i style="width:${pool.length ? known / pool.length * 100 : 0}%"></i></div></div>
    <div class="sec"><h3>Studia</h3></div>
    <div class="mods">
      ${aud ? mod(B + "/ascolta", "headphones", "Ascolta la lezione", `Spiegazione a voce · ${aud.length} parti · circa ${bioAudMin(aud)} min`, "#5e5ce6") : ""}
      ${bioSum(bioL).length ? mod(B + "/riassunto", "book", "Riassunto", "I punti chiave della lezione", C.color) : ""}
    </div>
    <div class="sec"><h3>Esercizi</h3></div>
    <div class="mods">
      ${cloze.length ? mod(B + "/slide", "edit", "Completa le frasi", cloze.length + (bioExtra() ? " frasi con lacune" : " frasi delle slide con lacune"), "#30b06a") : ""}
      ${quiz.length ? mod(B + "/quiz", "checksq", "Quiz", quiz.length + " domande a scelta multipla", "#0071e3") : ""}
      ${oral.length ? mod(B + "/orale", "mic", "Domande d'esame", oral.length + (bioExtra() ? " domande degli anni scorsi" : " domande con risposta" + (oral.some(o => o.x) ? ` · ${oral.filter(o => o.x).length} già chieste all'esame` : " dalle slide")), "#ff375f") : ""}
      ${order.length ? mod(B + "/ordine", "grid", "Metti in ordine", order.map(o => o.t).join(" · "), "#e8590c") : ""}
    </div>
    ${pool.length ? `<div class="sec"><h3>Termini</h3></div>
    <div class="mods">
      ${mod(B + "/lista", "library", "Glossario", "Tutti i termini con la definizione", "#5e5ce6")}
      ${mod(B + "/card/de", "layers", "Flashcard termine → definizione", "Leggi il termine, spiegalo a voce", "#0071e3")}
      ${mod(B + "/card/it", "layers", "Flashcard definizione → termine", "Leggi la definizione, di' il termine", "#bf5af2")}
      ${mod(B + "/termini", "pen", "Scrivi il termine", "Dalla definizione al termine giusto", "#0d9488")}
      ${weak ? mod(B + "/errori", "refresh", "Ripassa gli errori", weak + " termini sbagliati di recente", "#ff375f") : ""}
    </div>` : ""}
    <div class="sec"><h3>Verifica</h3></div>
    <div class="mods">${mod(B + "/test", "grad", "Test misto", "Frasi e termini", "#b8860b")}${mod(C.key + "/ia", "sparkles", "Esame orale con l'IA", "Il professore ti interroga", "#d6336c")}</div>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
  view(LN(bioL), `
    <div class="card"><div class="row"><span class="chip lg" style="--c:${C.color}">${ic("book")}</span><div style="flex:1"><h2 style="margin:0">${LN(bioL)}</h2>
      <small class="muted">${esc(LD(bioL))}</small></div></div>
      <p class="muted" style="margin:12px 0 0">${pool.length} parole · ${known} consolidate${due ? ` · ${due} da ripassare` : ""}${slides ? ` · ${oral.length} domande d'esame` : " · slide non ancora caricate"}</p>
      <div class="progress thin" style="margin-top:10px"><i style="width:${pool.length ? known / pool.length * 100 : 0}%"></i></div></div>
    ${aud ? `<div class="sec"><h3>Ascolta</h3></div>
    <div class="mods">${mod(B + "/ascolta", "headphones", "Ascolta la lezione", `Spiegazione in tedesco e in italiano · ${aud.length} parti · circa ${bioAudMin(aud)} min`, "#5e5ce6")}</div>` : ""}
    ${slides ? `<div class="sec"><h3>Slide</h3></div>
    <div class="mods">
      ${mod(B + "/orale", "mic", "Domande d'esame", oral.length + " domande con risposta dalle slide", "#ff375f")}
      ${mod(B + "/quiz", "checksq", "Quiz sulle slide", quiz.length + " domande a scelta multipla", "#0071e3")}
      ${mod(B + "/slide", "edit", "Completa le slide", cloze.length + " frasi delle slide con lacune", "#30b06a")}
      ${order.length ? mod(B + "/ordine", "grid", "Metti in ordine", order.map(o => o.t).join(" · "), "#e8590c") : ""}
    </div>` : ""}
    <div class="sec"><h3>Vocabolario</h3></div>
    <div class="mods">
      ${mod(B + "/lista", "library", "Elenco parole", "Tedesco, plurale, italiano · con voce", "#5e5ce6")}
      ${mod(B + "/card/de", "layers", "Flashcard tedesco → italiano", "Leggi il tedesco, ricorda l'italiano", "#0071e3")}
      ${mod(B + "/card/it", "layers", "Flashcard italiano → tedesco", "Di' la parola con l'articolo", "#bf5af2")}
      ${mod(B + "/articolo", "checksq", "der, die o das?", "L'articolo giusto per ogni sostantivo", "#e8590c")}
      ${mod(B + "/scrivi", "pen", "Scrivi in tedesco", "15 parole alla volta, poi si sbloccano le altre", "#30b06a")}
      ${mod(B + "/plurale", "pen", "Il plurale", "Scrivi la forma plurale", "#0d9488")}
      ${weak ? mod(B + "/scrivi/errori", "refresh", "Ripassa gli errori", weak + " parole sbagliate di recente", "#ff375f") : ""}
    </div>
    <div class="sec"><h3>Verifica</h3></div>
    <div class="mods">${mod(B + "/test", "grad", "Test misto", slides ? "Vocabolario + slide, 16 frasi" : "Vocabolario, 16 frasi", "#b8860b")}${mod(C.key + "/ia", "sparkles", "Esame orale con l'IA", "Il professore ti interroga", "#d6336c")}</div>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
}

// ===== Riassunto della lezione =====
function bioSummary() {
  view("Riassunto · " + LN(bioL), bioSum(bioL).map(x => `<div class="card"><div class="row"><h3 style="margin:0;flex:1">${esc(x.t)}</h3>${sayBtn(x.p.join(" ").replace(/\*\*/g, ""))}</div>
      <div class="theory" style="margin-top:10px">${x.p.map(p => `<p>${md(p)}</p>`).join("")}</div>
      ${(x.f || []).map(f => `<div class="formula">${md(f)}</div>`).join("")}</div>`).join("") +
    `<div class="row"><button class="btn" data-go="${bioBase()}/slide">${ic("edit")} Completa le frasi</button><button class="btn ghost" data-go="${bioBase()}">Torna alla lezione</button></div>`,
    { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
}

// ===== Ascolta la lezione: spiegazione letta in tedesco e/o in italiano (audio registrato; se manca, voce del dispositivo) =====
const bioAudMin = parts => Math.max(1, Math.round(parts.reduce((n, p) => n + (p.de ? p.de.split(" ").length : 0) + p.it.split(" ").length, 0) / 140));
const AUD_MODES = ["Entrambe", "Tedesco", "Italiano"], AUD_RATES = ["0.8×", "1×", "1.2×"];
// Frasi brevi: su Chrome le frasi lunghe si interrompono, e la pausa riprende dalla frase corrente
function audSplit(t) {
  const out = [];
  (t.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || [t]).map(x => x.trim()).filter(Boolean).forEach(f => {
    if (f.length <= 200) return out.push(f);
    let cur = "";
    f.split(/(?<=[,:;])\s+/).forEach(w => { if (cur && (cur + " " + w).length > 200) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w; });
    if (cur) out.push(cur);
  });
  return out;
}
// Voce registrata: voce/<chiave>.mp3, con l'inizio (in secondi) di ogni frase in AUD_VOCE (voce/indice.js).
// La chiave dipende dal testo: se un testo cambia, quella parte torna alla voce del dispositivo finché l'audio non viene rigenerato.
function audKey(lg, t) {
  let a = 0x811c9dc5, b = 0x1505;
  for (const ch of lg + ":" + t) { const c = ch.codePointAt(0); a = Math.imul(a ^ c, 0x01000193) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; }
  return lg + "-" + a.toString(16).padStart(8, "0") + b.toString(16).padStart(8, "0");
}
// Testi dei pulsanti «Ascolta» di riassunti e domande orali: un file per domanda (domanda, scaletta, discorso) e uno per scheda del riassunto
function audLetture(ORAL, SUM) {
  const out = ORAL.map((o, i) => ({ L: o.L || 1, i, p: [o.q, ...o.a].concat(o.d || []) }));
  for (const L in SUM) SUM[L].forEach((x, i) => out.push({ L: +L, i, p: [x.p.join(" ").replace(/\*\*/g, "")] }));
  return out;
}
// Al primo uso, non subito: le altre lezioni si caricano dopo questo file
let bioRecOk = !C.voce || typeof AUD_VOCE !== "object";
const bioRec = () => bioRecOk || (bioRecOk = true, audLetture(BIO_ORAL, C.SUM || {}).forEach(({ p }) => {
  const k = C.voce + "-" + audKey("it", p.join("\n")), t = AUD_VOCE[k], n = p.map(x => audSplit(x).length);
  if (!t || t.length !== n.reduce((a, b) => a + b, 0)) return;
  p.reduce((from, x, i) => { REC_SAY.set(x, { k, from: t[from], to: t[from + n[i]] }); return from + n[i]; }, 0);
}));
function bioListen() {
  const L = bioL, parts = C.AUDIO[L], has = "speechSynthesis" in window;
  const P = S.audioPref = Object.assign({ mode: AUD_MODES[0], rate: AUD_RATES[1] }, S.audioPref || {});
  const sents = parts.map(p => ({ de: M ? [] : audSplit(p.de), it: audSplit(p.it) }));
  const VO = typeof AUD_VOCE === "object" ? AUD_VOCE : {}, player = new Audio(), broken = new Set();
  const rec = c => { const k = (C.voce ? C.voce + "-" : "") + audKey(c.lg, parts[c.i][c.lg]); return VO[k] && VO[k].length === sents[c.i][c.lg].length && !broken.has(k) ? k : null; };
  player.preload = "auto"; player.preservesPitch = true;
  let list = [], idx = 0, playing = false, gen = 0, lock = null, tm = null;
  const build = () => {
    const langs = M ? ["it"] : P.mode === AUD_MODES[1] ? ["de"] : P.mode === AUD_MODES[2] ? ["it"] : ["de", "it"];
    list = []; sents.forEach((x, i) => langs.forEach(lg => x[lg].forEach((s, j) => list.push({ i, lg, j, s }))));
  };
  const firstOf = i => Math.max(0, list.findIndex(c => c.i === i));
  const span = (i, lg) => sents[i][lg].map((s, j) => `<span class="aud-s" id="as-${i}-${lg}-${j}">${esc(s)}</span>`).join(" ");
  view("Ascolta · " + LN(L), `
    <div class="card"><div class="row"><span class="chip lg" style="--c:#5e5ce6">${ic("headphones")}</span><div style="flex:1"><h2 style="margin:0">Ascolta la lezione</h2>
      <small class="muted">${esc(LN(L))} · ${esc(LD(L))}</small></div></div>
      <p class="muted" style="margin:12px 0 0">${M ? `La lezione spiegata a voce, ${bioExtra() ? "con gli argomenti chiesti negli anni scorsi" : "solo con i contenuti delle slide"}.` : "Ogni parte viene spiegata prima in tedesco e poi in italiano, solo con i contenuti delle slide."} Tocca il titolo di una parte per ascoltarla da lì. Tieni lo schermo acceso: a schermo bloccato la voce può fermarsi.</p>
      <div class="aud-opts">${M ? "" : `<div><span class="tag">LINGUA</span>${seg("amode", AUD_MODES, P.mode)}</div>`}<div><span class="tag">VELOCITÀ</span>${seg("arate", AUD_RATES, P.rate)}</div></div>
      <p class="muted" id="anote" style="margin:10px 0 0" hidden></p></div>
    ${parts.map((p, i) => `<div class="card aud-part" id="ap-${i}">
      <button class="aud-h" data-ai="${i}"><span class="aud-n">${i + 1}</span><span style="flex:1;text-align:left"><b>${esc(M ? p.t : p.tde)}</b>${M ? "" : `<br><small class="muted">${esc(p.t)}</small>`}</span>${ic("play")}</button>
      ${M ? `<p class="aud-de">${span(i, "it")}</p>` : `<p class="aud-de">${span(i, "de")}</p><p class="aud-it muted">${span(i, "it")}</p>`}</div>`).join("")}
    <div class="aud-ctl">
      <div style="flex:1;min-width:0"><small class="muted aud-pos" id="apos"></small><div class="progress thin" style="margin-top:6px"><i id="abar" style="width:0"></i></div></div>
      <button class="iconbtn" id="aprev" aria-label="Parte precedente" title="Parte precedente">${ic("skipb")}</button>
      <button class="btn aud-play" id="aplay" aria-label="Riproduci">${ic("play")}</button>
      <button class="iconbtn" id="anext" aria-label="Parte successiva" title="Parte successiva">${ic("skipf")}</button>
      <button class="iconbtn" id="astop" aria-label="Stop" title="Stop">${ic("stop")}</button>
    </div>`, { crumb: C.title + " · " + LN(L), back: bioBase(), nav: C.key });
  const note = t => { const n = $("anote"); n.hidden = !t; n.textContent = t || ""; };
  if (!has && !parts.every((p, i) => (M ? ["it"] : ["de", "it"]).every(lg => rec({ i, lg })))) note("Questo browser non supporta la lettura ad alta voce. Usa Safari su iPhone o Chrome/Edge su PC.");
  const wake = async on => {
    try { if (on && !lock && navigator.wakeLock) lock = await navigator.wakeLock.request("screen"); else if (!on && lock) { lock.release(); lock = null; } } catch { lock = null; }
  };
  const ui = () => {
    const c = list[idx], cur = c ? c.i : 0;
    $("aplay").innerHTML = ic(playing ? "pause" : "play"); $("aplay").setAttribute("aria-label", playing ? "Pausa" : "Riproduci");
    $("apos").textContent = `Parte ${cur + 1} di ${parts.length} · ${parts[cur].t}`;
    $("abar").style.width = (list.length ? idx / list.length * 100 : 0) + "%";
    document.querySelectorAll(".aud-s.now").forEach(e => e.classList.remove("now"));
    document.querySelectorAll(".aud-part.on").forEach(e => e.classList.remove("on"));
    if (c && (playing || idx > 0)) {
      $("ap-" + c.i).classList.add("on");
      const el = $(`as-${c.i}-${c.lg}-${c.j}`); el.classList.add("now");
      if (playing) { const r = el.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 170) el.scrollIntoView({ block: "center", behavior: "smooth" }); }
    }
  };
  const halt = () => { gen++; clearTimeout(tm); player.pause(); if (has) speechSynthesis.cancel(); };
  function playRec(c, k) {
    const g = gen, starts = VO[k], src = "voce/" + k + ".mp3", first = idx - c.j;
    const ok = () => g === gen && player.dataset.k === k;
    const fail = () => { if (!ok()) return; gen++; player.pause(); broken.add(k); next(); }; // file mancante o offline: voce del dispositivo
    const seek = () => { if (ok()) player.currentTime = starts[c.j]; };
    if (player.dataset.k !== k) { player.dataset.k = k; player.src = src; }
    player.ontimeupdate = () => {
      if (!ok() || player.seeking) return;
      let j = 0; while (j + 1 < starts.length && player.currentTime >= starts[j + 1]) j++;
      if (first + j > idx) { idx = first + j; ui(); }
    };
    player.onended = () => { if (ok()) { idx = first + starts.length; next(); } }; // la pausa tra le parti è già nel file
    player.onerror = fail;
    player.onloadedmetadata = () => { player.playbackRate = parseFloat(P.rate) || 1; if (c.j) seek(); };
    if (player.readyState >= 1) seek();
    player.playbackRate = parseFloat(P.rate) || 1;
    player.play().catch(e => { if (!ok()) return; if (e.name === "NotAllowedError") { halt(); playing = false; wake(false); ui(); } else if (e.name !== "AbortError") fail(); });
  }
  function next() {
    const c = list[idx];
    if (!c) { playing = false; idx = 0; wake(false); ui(); toast("Lezione finita"); return; }
    ui();
    const k = rec(c); if (k) return playRec(c, k);
    if (!has) { idx++; return next(); }
    const g = gen, u = new SpeechSynthesisUtterance(c.s), v = audVoice(c.lg);
    u.lang = c.lg === "de" ? "de-DE" : "it-IT"; u.rate = parseFloat(P.rate) || 1; if (v) u.voice = v;
    if (c.lg === "it" && !v && (M || P.mode !== AUD_MODES[1])) note("Sul dispositivo non c'è una voce italiana: l'italiano potrebbe essere letto con un'altra voce. Su iPhone: Impostazioni › Accessibilità › Contenuto letto › Voci › Italiano.");
    const go = () => {
      if (g !== gen) return;
      const n = list[idx + 1]; idx++;
      // pausa più lunga quando cambia lingua o parte
      tm = setTimeout(() => { if (g === gen) next(); }, !n ? 0 : n.i !== c.i ? 900 : n.lg !== c.lg ? 650 : 120);
    };
    u.onend = go;
    u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") go(); };
    speechSynthesis.speak(u);
  }
  const play = () => { if (!has && !list.some(rec)) return; halt(); playing = true; wake(true); next(); };
  const pause = () => { halt(); playing = false; wake(false); ui(); };
  const jump = i => { idx = firstOf(Math.max(0, Math.min(parts.length - 1, i))); if (playing) play(); else ui(); };
  build(); ui();
  $("aplay").onclick = () => (playing ? pause() : play());
  $("astop").onclick = () => { pause(); idx = 0; ui(); };
  $("aprev").onclick = () => { const c = list[idx]; jump(c ? (idx - firstOf(c.i) > 2 ? c.i : c.i - 1) : 0); };
  $("anext").onclick = () => { const c = list[idx]; jump(c ? c.i + 1 : 0); };
  document.querySelectorAll("[data-ai]").forEach(b => b.onclick = () => { idx = firstOf(+b.dataset.ai); play(); });
  if (!M) bindSeg("amode", v => { const c = list[idx]; P.mode = v; save(); build(); idx = firstOf(c ? c.i : 0); $("amode").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === v)); playing ? play() : ui(); });
  bindSeg("arate", v => { P.rate = v; save(); $("arate").querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.v === v)); if (playing) play(); });
  cleanup.push(() => { halt(); wake(false); player.removeAttribute("src"); });
}

let bioQ = "";
function bioList() {
  const draw = () => {
    const q = norm(bioQ), pool = bioPool().filter(v => !q || norm(v[0] + " " + v[2]).includes(q));
    const groups = LS().map(l => [l, pool.filter(v => v[3] === l)]).filter(g => g[1].length);
    $("bl").innerHTML = groups.map(([l, vs]) => `<div class="card"><h3 style="margin-top:0">${LN(l)} <small class="muted">· ${esc(LD(l))}</small></h3>
      ${vs.map(v => { const st = bioSt(v[0]), pl = bioPlLabel(v); return `<div class="vocab"><div style="flex:1"><b>${esc(v[0])}</b>${pl ? ` <small class="muted">· Pl. ${esc(pl)}</small>` : ""}${st && st.box >= 3 ? ` <span class="badge ok">${ic("check")}</span>` : ""}<br><small>${esc(v[2])}</small></div>${sayBtn(v[0])}</div>`; }).join("")}</div>`).join("") || `<div class="card empty">${ic("search")}<p>${M ? "Nessun termine trovato." : "Nessuna parola trovata."}</p></div>`;
  };
  view((M ? "Glossario · " : "Vocabolario · ") + C.title, `<div class="card"><div class="search"><input class="answer" id="bq" placeholder="${M ? "Cerca un termine…" : "Cerca in tedesco o in italiano…"}" value="${esc(bioQ)}" autocomplete="off">${ic("search")}</div></div><div id="bl"></div>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
  $("bq").oninput = e => { bioQ = e.target.value; draw(); };
  draw();
}

function bioCards(dir) {
  const itde = dir === "it", pool = bioPool();
  const weak = shuffle(pool.filter(v => { const s = bioSt(v[0]); return s && s.box < 2; }));
  const fresh = shuffle(pool.filter(v => !bioSt(v[0])));
  const cards = weak.concat(fresh, shuffle(pool)).filter((v, i, a) => a.indexOf(v) === i).slice(0, 20);
  if (!cards.length) return emptyState("Flashcard", "Nessuna parola in questo mazzo.");
  const total = cards.length, missed = new Set(); let i = 0, known = 0;
  const draw = () => {
    if (i >= cards.length) { const xp = 6 + known * 2; addXP(xp); return finished("Mazzo completato", `${known} su ${total} giuste al primo colpo`, xp, bioBase() + "/card/" + (dir || "de")); }
    const v = cards[i], pl = bioPlLabel(v);
    const de = `${esc(v[0])}${pl ? `<br><small style="font-size:.9rem;opacity:.8">Pl. ${esc(pl)}</small>` : ""}`;
    view("Flashcard " + C.title, `${stepbar(i, cards.length)}
      <div class="flash" id="fc"><div class="inner"><div class="face"><span class="tag">${M ? (itde ? "QUAL È IL TERMINE?" : "CHE COS'È?") : itde ? "COME SI DICE IN TEDESCO?" : "CHE COSA SIGNIFICA?"}</span><div class="prompt" style="margin-top:10px;font-size:1.5rem">${itde ? esc(v[2]) : de}</div><small>${LN(v[3])}</small></div>
        <div class="face back"><span class="tag" style="color:#fff;opacity:.8">${M ? (itde ? "TERMINE" : "DEFINIZIONE") : itde ? "TEDESCO" : "ITALIANO"}</span><div class="prompt" style="margin-top:10px;font-size:1.5rem">${itde ? de : esc(v[2])}</div><small>${itde ? esc(v[2]) : esc(v[0])}</small></div></div></div>
      <div class="row" style="justify-content:center"><button class="btn ghost" data-say="${esc(v[0])}">${ic("volume")} Ascolta</button>
        <button class="btn danger" id="no">${ic("refresh")} Da ripassare</button><button class="btn" id="yes">${ic("check")} La so</button></div>
      <p class="muted" style="text-align:center;margin-top:14px">${M ? "Rispondi ad alta voce, poi gira la carta." : itde ? "Di' la parola ad alta voce con l'articolo, poi gira la carta." : "Pensa alla traduzione, poi gira la carta."}<br><span class="kbd">Spazio</span> gira · <span class="kbd">1</span> da ripassare · <span class="kbd">2</span> la so</p>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
    if (!itde) speak(v[0]);
    const fc = $("fc"); let flipped = false;
    const flip = () => { fc.classList.toggle("flip"); if (!flipped) { flipped = true; if (itde) speak(v[0]); } };
    fc.onclick = flip;
    const yes = () => { if (!missed.has(v)) { bioMark(v[0], true); known++; } i++; draw(); };
    const no = () => { if (!missed.has(v)) { bioMark(v[0], false); missed.add(v); cards.push(v); } i++; draw(); };
    $("yes").onclick = yes; $("no").onclick = no;
    const kh = e => { if (e.target.tagName === "INPUT") return; if (e.code === "Space") { e.preventDefault(); flip(); } if (e.key === "2") yes(); if (e.key === "1") no(); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

function bioArticle() {
  const qs = shuffle(bioPool().filter(isNoun)).slice(0, 15), arts = ["der", "die", "das"]; let i = 0, score = 0;
  if (!qs.length) return emptyState("der, die o das?", "Nessun sostantivo in questa lezione.");
  const draw = () => {
    if (i >= qs.length) { addXP(score * 2); return finished(`${score} su ${qs.length}`, score >= qs.length * .8 ? "Articoli sicuri." : "Ripassa l'elenco e riprova.", score * 2, bioBase() + "/articolo"); }
    const v = qs[i], [, art, noun] = v[0].match(ART_RE), pl = bioPlLabel(v);
    view("der, die o das?", `${stepbar(i, qs.length)}<div class="card"><span class="tag">QUALE ARTICOLO?</span>
      <div class="prompt" style="margin:12px 0 2px;font-size:1.6rem">___ ${esc(noun)}</div><p class="muted" style="margin:0">${esc(v[2])}</p>
      ${arts.map((k, j) => `<button class="opt" data-k="${k}"><span class="k">${j + 1}</span><span>${k}</span></button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
    const answer = k => {
      if ($app.querySelector(".opt:disabled")) return;
      const ok = k === art; if (ok) score++; bioMark(v[0], ok);
      $app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (x.dataset.k === art) x.classList.add("ok"); else if (x.dataset.k === k) x.classList.add("bad"); });
      const fb = $("fb"); fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = `${ok ? pick(PRAISE) : "No."} <b>${esc(v[0])}</b>${pl ? ` <span class="muted">· Pl. ${esc(pl)}</span>` : ""}`;
      speak(v[0]); later(() => { i++; draw(); }, ok ? 1600 : 3200);
    };
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => answer(b.dataset.k));
    const kh = e => { if (/^[1-3]$/.test(e.key)) answer(arts[+e.key - 1]); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

function bioQuiz(src) {
  const qs = shuffle(src).slice(0, 15); let i = 0, score = 0; const wrong = [];
  const draw = () => {
    if (i >= qs.length) {
      addXP(score * 3);
      view("Risultato", `<div class="card result"><div class="big-num">${score}/${qs.length}</div><h2 style="margin-top:8px">${score >= 13 ? "Eccellente" : score >= 10 ? "Buon lavoro" : "Continua così"}</h2><p class="muted">+${score * 3} punti</p></div>
        ${wrong.length ? `<div class="card"><h3>Da rivedere</h3>${wrong.map(q => `<div class="vocab"><div><b>${esc(q.q)}</b><br><small>${esc(q.o[0])}</small></div>${sayBtn(q.q + " " + q.o[0])}</div>`).join("")}</div>` : ""}
        <div class="row"><button class="btn" data-go="${bioBase()}/quiz">${ic("refresh")} Ancora</button><button class="btn ghost" data-go="${bioBase()}">Torna alla lezione</button></div>`, { back: true, nav: C.key });
      if (score >= 13) confetti(); return;
    }
    const q = qs[i], opts = shuffle(q.o);
    view("Quiz sulle slide", `${stepbar(i, qs.length)}<div class="card"><span class="tag">${LN(bioL).toUpperCase()} · SLIDE</span>
      <div class="prompt" style="margin:12px 0 10px;font-size:1.25rem">${esc(q.q)}</div>
      ${opts.map((o, j) => `<button class="opt" data-k="${j}"><span class="k">${j + 1}</span><span>${esc(o)}</span></button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
    const answer = j => {
      if ($app.querySelector(".opt:disabled") || !opts[j]) return;
      const ok = opts[j] === q.o[0]; if (ok) score++; else wrong.push(q);
      $app.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (opts[+x.dataset.k] === q.o[0]) x.classList.add("ok"); else if (+x.dataset.k === j) x.classList.add("bad"); });
      const fb = $("fb"); fb.className = "feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = `${ok ? pick(PRAISE) : "Risposta giusta:"} <b>${esc(q.o[0])}</b>`;
      speak(q.o[0]); later(() => { i++; draw(); }, ok ? 2000 : 4200);
    };
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => answer(+b.dataset.k));
    const kh = e => { if (/^[1-4]$/.test(e.key)) answer(+e.key - 1); };
    document.addEventListener("keydown", kh); cleanup.push(() => document.removeEventListener("keydown", kh));
  };
  draw();
}

// Risposta a una domanda d'esame: punti, e in italiano anche il discorso da fare a voce e il collegamento
const bioAnswer = o => `${o.d ? `<span class="tag" style="display:block;margin-top:14px">SCALETTA</span>` : ""}<div class="theory" style="margin-top:12px">${o.a.map(p => `<div class="vocab"><span style="flex:1">${esc(p)}</span>${sayBtn(p)}</div>`).join("")}</div>
  ${o.d ? `<div class="row" style="margin-top:16px"><span class="tag" style="flex:1">COME DIRLO A VOCE</span>${sayBtn(o.d)}</div><p class="theory" style="margin:6px 0 0">${esc(o.d)}</p>` : ""}
  ${o.r ? `<div class="formula"><b>Collegamento</b> · ${esc(o.r)}</div>` : ""}`;
const bioPastTag = o => o.x ? `<span class="tag" style="display:block;color:#ff375f">GIÀ CHIESTA NEGLI ANNI SCORSI</span>` : "";
function bioOral(mode, src, base) {
  const all = !!base, CR = all ? C.title : C.title + " · " + LN(bioL);
  base = base || bioBase();
  if (mode !== "card") {
    return view("Domande d'esame", `
      <p class="muted" style="margin:0 0 16px">${M ? "Ogni risposta ha una scaletta, il discorso da fare a voce e un collegamento a un altro tema, che all'esame alza il voto." + (all || bioExtra() ? " Sono domande fatte all'esame negli anni scorsi; gli argomenti fuori dalle slide di quest'anno sono nei «Temi extra»." : "") : `Risposte modello prese solo dalle slide della ${LN(bioL)}.`} Leggi la domanda, rispondi ad alta voce${M ? "" : " in tedesco"}, poi apri la risposta e confronta.</p>
      <div class="row" style="margin-bottom:16px"><button class="btn" data-go="${base}${all ? "" : "/orale"}/card">${ic("mic")} Allenati con le carte</button></div>
      ${src.map(o => `<details class="card acc"><summary><div style="flex:1">${all ? "" : bioPastTag(o)}<h3 style="margin:0">${esc(o.q)}</h3><small class="muted">${esc(all ? LN(o.L || 1) : o.it || "")}</small></div>${ic("right")}</summary>
        ${bioAnswer(o)}</details>`).join("")}`,
      { back: true, crumb: CR, nav: C.key });
  }
  const cards = shuffle(src); let i = 0, known = 0;
  const draw = () => {
    if (i >= cards.length) { const xp = 5 + known * 3; addXP(xp); return finished("Domande completate", `${known} su ${cards.length} sapute`, xp, base + (all ? "/card" : "/orale/card")); }
    const o = cards[i];
    view("Domande d'esame", `${stepbar(i, cards.length)}<div class="card"><span class="tag">RISPONDI AD ALTA VOCE${M ? "" : " IN TEDESCO"}</span>${all ? "" : bioPastTag(o)}
      <div class="prompt" style="margin:12px 0 4px;font-size:1.35rem">${esc(o.q)}</div><p class="muted" style="margin:0">${esc(o.it || "")}</p>
      <div class="row" style="margin-top:14px"><button class="btn ghost" data-say="${esc(o.q)}">${ic("volume")} Ascolta la domanda</button><button class="btn" id="show">${ic("eye")} Mostra la risposta</button></div>
      <div id="ans" hidden>${bioAnswer(o)}
      <div class="row" style="margin-top:14px"><button class="btn danger" id="no">${ic("refresh")} Da ripassare</button><button class="btn" id="yes">${ic("check")} La sapevo</button></div></div></div>`, { back: true, crumb: CR, nav: C.key });
    speak(o.q);
    $("show").onclick = () => { $("ans").hidden = false; $("show").remove(); };
    $("yes").onclick = () => { known++; i++; draw(); };
    $("no").onclick = () => { i++; draw(); };
  };
  draw();
}

function bioOrder(src) {
  const sets = shuffle(src); let si = 0, score = 0;
  const draw = () => {
    if (si >= sets.length) { addXP(score * 4); return finished(`${score} su ${sets.length}`, "Sequenze delle slide", score * 4, bioBase() + "/ordine"); }
    const set = sets[si], opts = shuffle(set.steps.map((s, k) => ({ s, k }))); let n = 0, errors = 0;
    view("Metti in ordine", `${stepbar(si, sets.length)}<div class="card"><span class="tag">TOCCA I PASSAGGI NELL'ORDINE GIUSTO</span>
      <h2 style="margin:10px 0 2px">${esc(set.t)}</h2><p class="muted" style="margin:0 0 12px">${esc(set.it || "")}</p>
      <ol id="done" class="theory" style="margin:0 0 12px"></ol>
      ${opts.map((o, j) => `<button class="opt" data-k="${o.k}"><span class="k">${j + 1}</span><span>${esc(o.s)}</span></button>`).join("")}
      <div id="fb" class="feedback"></div></div>`, { back: true, crumb: C.title + " · " + LN(bioL), nav: C.key });
    $app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (+b.dataset.k === n) {
        b.disabled = true; b.classList.add("ok"); $("done").insertAdjacentHTML("beforeend", `<li>${esc(set.steps[n])}</li>`); n++;
        if (n === set.steps.length) {
          if (!errors) score++;
          const fb = $("fb"); fb.className = "feedback " + (errors ? "bad" : "ok");
          fb.innerHTML = errors ? `Completato con ${errors} errori.` : pick(PRAISE);
          speak(set.steps.join(". ")); later(() => { si++; draw(); }, 3500);
        }
      } else { errors++; b.classList.add("bad"); setTimeout(() => b.classList.remove("bad"), 600); }
    });
  };
  draw();
}

// ===== Simulazione d'esame orale con l'IA (Gemini) =====
// L'IA usa SOLO il materiale qui sotto (slide + vocabolario), mai conoscenze esterne.
function bioSource(mode, L) {
  const ls = L ? [L] : LS();
  const slides = ls.filter(bioHasSlides).map(l => `${M ? "SLIDE " + LN(l) : "FOLIEN LEKTION " + l}:\n` + BIO_ORAL.filter(o => (o.L || 1) === l).map(o => `${M ? "D" : "F"}: ${o.q}\n${M ? "R" : "A"}: ${o.a.join(" ")}${o.r ? " Collegamento: " + o.r : ""}`).join("\n\n") + "\n" + BIO_CLOZE.filter(c => (c.L || 1) === l).map(c => c.s.replace(/\{([^}|]+)[^}]*\}/g, "$1")).join("\n") + bioSum(l).map(x => `\n${x.t}: ${x.p.concat(x.f || []).join(" ").replace(/\*\*/g, "")}`).join("")).join("\n\n");
  const voc = ls.map(l => `${M ? "TERMINI " + LN(l) : "WORTSCHATZ Lektion " + l} (${LD(l)}):\n` + BIO_VOC.filter(v => v[3] === l).map(v => `${v[0]}${v[1] && v[1] !== "–" ? " (Pl. " + v[1] + ")" : ""} = ${v[2]}`).join("; ")).join("\n\n");
  return mode === "voc" || !slides ? voc : `${slides}\n\n${voc}`;
}
const BIO_AI_SYS = (mode, L) => M ? `Sei il professore che interroga all'esame orale ${C.exam}. L'esame è in italiano.
REGOLA RIGIDA: usa ESCLUSIVAMENTE il materiale del corso qui sotto. NON aggiungere fatti, esempi, formule, definizioni o termini che non ci sono. Valuta il contenuto solo in base al materiale.
${mode === "voc" ? "Fai domande solo sui termini del glossario: definizione di un termine, oppure termine a partire dalla definizione." : "Fai domande come in un vero esame orale sui contenuti delle slide (definizioni, leggi, formule, unità di misura, esempi, esperimenti, solo se presenti nel materiale)."}
Scrivi tutto in italiano. Rispondi solo con JSON valido, senza Markdown.
${C.rubric || ""}

${bioSource(mode, L)}` : `Du bist Prüfer in der mündlichen Prüfung ${C.exam}. Die Prüfung ist auf Deutsch; die Studentin ist Italienerin (Deutsch B1-B2).
STRENGE REGEL: Verwende AUSSCHLIESSLICH das folgende Kursmaterial. Füge KEINE Fakten, Beispiele, Definitionen oder Fachbegriffe hinzu, die nicht im Material stehen. Bewerte den Inhalt nur danach, was im Material steht.
${mode === "voc" ? "Stelle nur Fragen zum Wortschatz: deutsches Wort mit Artikel und Plural nennen, Übersetzung, Begriffe einer Lektion aufzählen oder in einem Satz verwenden. Keine inhaltlichen Erklärungen, die nicht im Material stehen." : "Stelle Fragen wie in einer echten mündlichen Prüfung zu den Inhalten der Folien (Definitionen, Ursachen, Folgen, Beispiele, Experiment, Methode) und nutze den Wortschatz."}
Erklärungen und Bewertungen für die Studentin auf Italienisch; Fragen, Musterantworten und Korrekturen auf Deutsch. Antworte nur mit gültigem JSON ohne Markdown.

${bioSource(mode, L)}`;

const BAM = M ? ["Slide + termini", "Solo termini"] : ["Slide + vocabolario", "Solo vocabolario"];
let bioAI = { mode: "slide", L: 0, turns: [], cur: null, busy: false };
async function bioAINext(follow) {
  const asked = bioAI.turns.map(t => t.q).join(" | ");
  bioAI.busy = true; bioAIView();
  try {
    if (follow) bioAI.cur = { q: follow, it: "" };
    else {
      const r = await gemini(M ? `Fai la prossima domanda d'esame. Non ripetere nessuna di queste domande già fatte: ${asked || "(nessuna)"}.
JSON: {"frage": "domanda in italiano", "thema": "argomento in breve"}` : `Stelle die nächste Prüfungsfrage. Wiederhole keine dieser bereits gestellten Fragen: ${asked || "(keine)"}.
JSON: {"frage": "Frage auf Deutsch", "frage_it": "traduzione italiana", "thema": "Thema kurz"}`, BIO_AI_SYS(bioAI.mode, bioAI.L), true, false, 1);
      bioAI.cur = { q: String(r.frage || ""), it: String(r.frage_it || ""), t: String(r.thema || "") };
    }
    bioAI.busy = false; bioAIView(); speak(bioAI.cur.q);
  } catch (e) { bioAI.busy = false; aiError("Esame orale con l'IA", e, () => bioAINext(follow)); }
}
async function bioAICheck(answer) {
  const q = bioAI.cur; bioAI.busy = true; bioAIView(answer);
  try {
    const r = await gemini(M ? `Domanda: ${q.q}
Risposta dello studente (forse dettata a voce, ignora la punteggiatura mancante): ${answer}
Valuta in modo severo ma giusto, solo in base al materiale del corso.
JSON: {"note": numero 0-10 (contenuto e chiarezza dell'esposizione), "inhalt_it": "cosa è giusto, cosa manca o è sbagliato rispetto alle slide, un consiglio su come esporlo meglio e un collegamento possibile (3-5 frasi)", "fehler": [{"falsch": "termine o affermazione imprecisa", "richtig": "versione corretta", "warum_it": "spiegazione breve"}], "musterantwort": "risposta modello in italiano, 3-5 frasi, solo con contenuti del materiale", "nachfrage": "una breve domanda di approfondimento sullo stesso argomento, oppure vuoto"}` : `Frage: ${q.q}
Antwort der Studentin (evtl. per Spracherkennung diktiert, ignoriere daher fehlende Satzzeichen): ${answer}
Bewerte streng, aber fair, nur anhand des Kursmaterials.
JSON: {"note": Zahl 0-10 (Inhalt und Sprache zusammen), "inhalt_it": "cosa è giusto, cosa manca o è sbagliato rispetto alle slide (in italiano, 2-4 frasi)", "fehler": [{"falsch": "...", "richtig": "...", "warum_it": "spiegazione breve"}], "musterantwort": "Musterantwort auf Deutsch, 3-5 Sätze, nur mit Inhalten aus dem Material", "nachfrage": "eine kurze Nachfrage des Prüfers auf Deutsch zum selben Thema oder leer"}`, BIO_AI_SYS(bioAI.mode, bioAI.L), true, true, 0.3);
    const ev = { note: Math.max(0, Math.min(10, +r.note || 0)), inhalt: String(r.inhalt_it || ""), fehler: arr(r.fehler).slice(0, 8), muster: String(r.musterantwort || ""), nach: String(r.nachfrage || "") };
    bioAI.turns.push({ q: q.q, it: q.it, a: answer, ev }); bioAI.cur = null; bioAI.busy = false;
    addXP(Math.round(ev.note)); bioAIView();
  } catch (e) { bioAI.busy = false; bioAIView(answer); toast(aiMsg(e)); }
}
function bioAIView(draft) {
  const turns = bioAI.turns, last = turns[turns.length - 1], avg = turns.length ? (turns.reduce((s, t) => s + t.ev.note, 0) / turns.length).toFixed(1) : null;
  const evHTML = t => `<div class="card"><span class="tag">DOMANDA</span><p style="margin:6px 0 2px"><b>${esc(t.q)}</b></p>${t.it ? `<small class="muted">${esc(t.it)}</small>` : ""}
    <p class="muted" style="margin:10px 0 0"><b>La tua risposta:</b> ${esc(t.a)}</p>
    <div class="row" style="margin-top:12px"><span class="badge ${t.ev.note >= 6 ? "ok" : ""}">Voto ${t.ev.note}/10</span></div>
    <p class="theory" style="margin:10px 0 0">${md(t.ev.inhalt)}</p>
    ${t.ev.fehler.length ? `<h4 style="margin:14px 0 6px">${M ? "Da correggere" : "Errori di lingua"}</h4>${t.ev.fehler.map(f => `<div class="vocab"><div style="flex:1"><s class="muted">${esc(f.falsch)}</s> → <b>${esc(f.richtig)}</b><br><small class="muted">${esc(f.warum_it)}</small></div></div>`).join("")}` : ""}
    ${t.ev.muster ? `<h4 style="margin:14px 0 6px">Risposta modello</h4><div class="vocab"><span style="flex:1">${esc(t.ev.muster)}</span>${sayBtn(t.ev.muster)}</div>` : ""}</div>`;
  let body;
  if (!bioAI.cur && !turns.length && !bioAI.busy) {
    body = `<div class="card"><h2 style="margin-top:0">Simulazione d'esame orale</h2>
      <p class="muted">L'IA fa la parte del professore: ti fa una domanda, ${M ? "tu rispondi a voce o per iscritto, e lei ti corregge contenuto ed esposizione. Il voto su 10 è il doppio dei punti del professore (da 1 a 5). Usa solo le slide del corso, niente di esterno. Scegli una lezione o tutte." : "tu rispondi a voce o per iscritto in tedesco, e lei ti corregge contenuto e lingua. Usa solo le slide e il vocabolario del corso, niente di esterno. Scegli una lezione o tutte; per le lezioni senza slide chiede solo il vocabolario."}</p>
      <div class="row" style="margin-top:8px">${seg("bal", ["Tutte"].concat(LS().map(l => "L" + l)), bioAI.L ? "L" + bioAI.L : "Tutte")}</div>
      <div class="row" style="margin-top:8px">${seg("bam", BAM, bioAI.mode === "voc" ? BAM[1] : BAM[0])}</div>
      <div class="row" style="margin-top:16px"><button class="btn lg" id="start">${ic("play")} Inizia l'esame</button></div></div>`;
  } else {
    body = `${avg ? `<div class="row" style="margin-bottom:12px"><span class="tag">${turns.length} domande · media ${avg}/10</span><span class="spacer"></span><button class="btn ghost" id="restart">${ic("refresh")} Ricomincia</button></div>` : ""}
      ${turns.slice(0, -1).length ? `<details class="card acc"><summary><h3 style="margin:0">Domande precedenti</h3>${ic("right")}</summary>${turns.slice(0, -1).map(evHTML).join("")}</details>` : ""}
      ${!bioAI.cur && last ? evHTML(last) : ""}
      ${bioAI.cur ? `<div class="card"><span class="tag">IL PROFESSORE CHIEDE${bioAI.cur.t ? " · " + esc(bioAI.cur.t.toUpperCase()) : ""}</span>
        <div class="prompt" style="margin:10px 0 4px;font-size:1.3rem">${esc(bioAI.cur.q)}</div>${bioAI.cur.it ? `<small class="muted">${esc(bioAI.cur.it)}</small>` : ""}
        <div class="row" style="margin-top:10px"><button class="btn ghost" data-say="${esc(bioAI.cur.q)}">${ic("volume")} Riascolta</button></div>
        <textarea class="answer" id="msg" rows="5" style="margin-top:12px" placeholder="Rispondi${M ? "" : " in tedesco"}, a voce o scrivendo…">${esc(draft || "")}</textarea>
        <div class="row" style="margin-top:10px"><button class="btn" id="mic">${ic("mic")} Parla</button><span class="spacer"></span><button class="btn ghost" id="skip">Salta</button><button class="btn" id="send" ${bioAI.busy ? "disabled" : ""}>${ic("send")} ${bioAI.busy ? "Correggo…" : "Invia la risposta"}</button></div><small class="muted" id="mhint"></small></div>`
      : bioAI.busy ? `<div class="card"><div class="skeleton"></div><div class="skeleton" style="width:70%"></div><small class="muted">Il professore sta pensando…</small></div>`
      : `<div class="row">${last && last.ev.nach ? `<button class="btn" id="follow">${ic("chat")} Rispondi alla domanda di approfondimento</button>` : ""}<button class="btn ${last && last.ev.nach ? "ghost" : ""}" id="next">${ic("right")} Nuova domanda</button></div>
        ${last && last.ev.nach ? `<p class="muted" style="margin-top:8px">Approfondimento: «${esc(last.ev.nach)}»</p>` : ""}`}`;
  }
  view("Esame orale con l'IA", body, { back: true, crumb: C.title, nav: C.key, keepScroll: !!bioAI.cur });
  bindSeg("bal", v => { bioAI.L = v === "Tutte" ? 0 : +v.slice(1); bioAIView(); });
  bindSeg("bam", v => { bioAI.mode = v === BAM[1] ? "voc" : "slide"; bioAIView(); });
  if ($("start")) $("start").onclick = () => bioAINext();
  if ($("restart")) $("restart").onclick = () => { bioAI = { mode: bioAI.mode, L: bioAI.L, turns: [], cur: null, busy: false }; bioAIView(); };
  if ($("next")) $("next").onclick = () => bioAINext();
  if ($("follow")) $("follow").onclick = () => bioAINext(last.ev.nach);
  if ($("skip")) $("skip").onclick = () => bioAINext();
  if ($("send")) {
    const dk = dictate($("mic"), $("msg"), { hint: "mhint" }); cleanup.push(() => dk.stop());
    $("send").onclick = () => { if (dk.active) dk.stop(); const t = $("msg").value.trim(); if (t.length < 3) return toast("Scrivi o di' la tua risposta."); if (!bioAI.busy) bioAICheck(t); };
  }
}
return bioHub;
}
