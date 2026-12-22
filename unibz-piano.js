// ============================================================ PIANO DI RIPASSO · esame B2 unibz del 12/01/2027
// Ogni giorno: attività da spuntare, ciascuna collegata alla parte dell'app che la fa svolgere.
// Prima ora: attività base. Seconda ora: facoltativa, "se hai tempo".
// Spunte salvate in S.uzPlan = { "AAAA-MM-GG|i": true } (base) e "AAAA-MM-GG|xi" (seconda ora).
const UZ_EXAM_DAY = "2027-01-12";
const UZP = {
  pg: ["unibz/parole", "Parole · guida", "10 min: rileggi il metodo e le tabelle della formazione di parole"],
  pp: ["unibz/parole/guidato", "Parole · passo passo", "10 min di formazione di parole guidata"],
  pv: ["unibz/parole/veloce", "Parole · veloce", "10 min di formazione di parole, ritmo d'esame"],
  lmc: ["unibz/lettura/mc", "Lettura", "1 testo di 600–700 parole · scelta multipla"],
  lma: ["unibz/lettura/match", "Lettura", "1 testo · abbinamento"],
  lgap: ["unibz/lettura/gap", "Lettura", "1 testo · completamento"],
  lwb: ["unibz/lettura/wb", "Lettura", "1 testo · formazione di parole"],
  hrfn: ["unibz/ascolto/rfn", "Ascolto", "1 brano di 5–6 min · vero/falso/non presente"],
  hmc: ["unibz/ascolto/mc", "Ascolto", "1 brano · scelta multipla"],
  hma: ["unibz/ascolto/match", "Ascolto", "1 brano · abbinamento"],
  w1: ["unibz/scrittura", "Scrittura", "1 testo da 280 parole, senza fretta"],
  w: ["unibz/scrittura", "Scrittura", "1 testo da 280 parole in 60 minuti, poi rileggi la correzione frase per frase"],
  o: ["unibz/monologo", "Orale", "2 monologhi: 3 min di preparazione + 2,5 min di parlato ciascuno"],
  o1: ["unibz/monologo", "Orale", "1 monologo, per non perdere il ritmo"],
  sim: ["unibz/completo", "Simulazione", "Simulazione completa con cronometro: Modulo I → II → III"],
  err: ["lab/fehler", "Errori", "Ripassa gli errori delle prove precedenti"],
  rw: ["unibz/scrittura", "Riscrittura", "Riscrivi le frasi sbagliate del testo precedente, guardando la correzione frase per frase"],
  rc: ["unibz/scrittura", "Correzioni", "Rileggi le correzioni frase per frase dei tuoi testi"],
};
const UZ_PLAN2 = {
  "2026-12-23": ["hma", "lgap"],
  "2026-12-24": ["w", "pv"],
  "2026-12-25": ["rw", "hmc", "lwb"],
  "2026-12-26": ["lgap", "hrfn"],
  "2026-12-27": ["rw", "hma", "lmc"],
  "2026-12-28": ["lmc", "hrfn"],
  "2026-12-29": ["rw", "lwb", "pp"],
  "2026-12-30": ["w", "hmc"],
  "2026-12-31": ["rw", "lma"],
  "2027-01-01": ["rw", "hma", "lgap"],
  "2027-01-02": ["lwb", "hrfn"],
  "2027-01-03": ["rw", "lmc", "pv"],
  "2027-01-04": ["rc"],
  "2027-01-05": ["w", "hmc"],
  "2027-01-06": ["rw", "lgap", "hma"],
  "2027-01-07": ["rc"],
  "2027-01-08": ["lwb", "lma"],
  "2027-01-09": ["rc"],
  "2027-01-10": ["pg", "lmc"],
};
const UZ_PLAN = [
  ["2026-12-23", 1, ["pg", "lmc"]],
  ["2026-12-24", 1, ["pp", "hrfn"]],
  ["2026-12-25", 1, ["pv", "lma"]],
  ["2026-12-26", 1, ["pp", "hmc", "w1"]],
  ["2026-12-27", 1, ["pv", "lwb"]],
  ["2026-12-28", 2, ["w", "pp"]],
  ["2026-12-29", 2, ["o", "hma"]],
  ["2026-12-30", 2, ["lgap", "pv"]],
  ["2026-12-31", 2, ["w", "hrfn"]],
  ["2027-01-01", 2, ["o", "lmc"]],
  ["2027-01-02", 2, ["w", "pp"]],
  ["2027-01-03", 2, ["o", "hmc"]],
  ["2027-01-04", 3, ["sim"]],
  ["2027-01-05", 3, ["err", "rc"]],
  ["2027-01-06", 3, ["err", "pv", "o1"]],
  ["2027-01-07", 3, ["sim"]],
  ["2027-01-08", 3, ["err", "rc"]],
  ["2027-01-09", 3, ["sim"]],
  ["2027-01-10", 3, ["err"]],
  ["2027-01-11", 4, ["pg", ["unibz/monologo", "Orale", "Ripasso leggero: rileggi le frasi utili per i monologhi"], [null, "Documento", "Prepara il documento d'identità per domani"]]],
];
const UZ_PHASES = { 1: "Basi del Modulo I", 2: "Scrittura e orale", 3: "Simulazioni", 4: "Vigilia" };
const uzpItem = x => Array.isArray(x) ? x : UZP[x];
const uzpDate = d => new Date(d + "T12:00:00").toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
const uzpDone = (d, n, x = "") => Array.from({ length: n }, (_, i) => !!(S.uzPlan || {})[d + "|" + x + i]).filter(Boolean).length;
const uzpX = d => UZ_PLAN2[d] || [];
const uzpXTot = () => UZ_PLAN.reduce((s, p) => s + uzpX(p[0]).length, 0), uzpXDone = () => UZ_PLAN.reduce((s, p) => s + uzpDone(p[0], uzpX(p[0]).length, "x"), 0);
function uzpRow(x, k, P) {
  const [h, tag, s] = uzpItem(x), st = P[k] ? "opacity:.55" : "", tl = `<b style="font-size:.78rem;color:var(--primary);letter-spacing:.03em">${esc(tag)}</b>`;
  return `<div class="row" style="margin-top:10px;gap:10px;align-items:center"><input type="checkbox" data-k="${k}" ${P[k] ? "checked" : ""} aria-label="Fatto" style="width:22px;height:22px;flex:none">
    ${h ? `<button class="li" style="flex:1;padding:12px 14px" data-go="${h}"><span class="t" style="${st}">${tl}<small style="color:var(--ink);${P[k] ? "text-decoration:line-through" : ""}">${esc(s)}</small></span><span class="end">${ic("right")}</span></button>`
      : `<div class="li" style="flex:1;padding:12px 14px;cursor:default"><span class="t" style="${st}">${tl}<small style="color:var(--ink)">${esc(s)}</small></span></div>`}</div>`;
}

function uzPlanCard() {
  const t = today(), left = Math.round((new Date(UZ_EXAM_DAY + "T12:00:00") - new Date(t + "T12:00:00")) / 864e5);
  if (left < 0) return "";
  const day = UZ_PLAN.find(p => p[0] === t), tot = UZ_PLAN.reduce((s, p) => s + p[2].length, 0), done = UZ_PLAN.reduce((s, p) => s + uzpDone(p[0], p[2].length), 0);
  const sub = left === 0 ? "Oggi è il giorno dell'esame" : day ? `Oggi: ${uzpDone(t, day[2].length)} di ${day[2].length} attività fatte · mancano ${left} giorni` : `Inizia il 23 dicembre · mancano ${left} giorni all'esame`;
  return `<button class="li" style="margin-bottom:14px;border-color:#b8860b" data-go="unibz/piano"><span class="chip" style="--c:#b8860b">${ic("target")}</span><span class="t"><b>Piano di ripasso fino al 12 gennaio · 1–2 ore al giorno</b><small>${sub} · ${done}/${tot} in totale</small></span><span class="end">${ic("right")}</span></button>`;
}

function uzPlan(keep) {
  const P = (S.uzPlan ||= {}), t = today();
  const left = Math.round((new Date(UZ_EXAM_DAY + "T12:00:00") - new Date(t + "T12:00:00")) / 864e5);
  const tot = UZ_PLAN.reduce((s, p) => s + p[2].length, 0), done = UZ_PLAN.reduce((s, p) => s + uzpDone(p[0], p[2].length), 0);
  let ph = 0;
  const days = UZ_PLAN.map(([d, f, acts]) => {
    const head = f !== ph ? `<div class="sec"><h3>${UZ_PHASES[(ph = f)]}</h3></div>` : "";
    const isT = d === t, past = d < t, n = uzpDone(d, acts.length), all = n === acts.length, xs = uzpX(d);
    return head + `<div class="card" id="uzp-${d}" style="${isT ? "border:2px solid #b8860b" : ""}${past && !all ? ";opacity:.85" : ""}">
      <div class="row"><b style="text-transform:capitalize">${uzpDate(d)}</b>${isT ? `<span class="badge amber">Oggi</span>` : ""}<span class="spacer"></span>${all ? `<span class="badge ok">${ic("check")} Fatto</span>` : `<span class="badge">${n}/${acts.length}</span>`}</div>
      ${acts.map((x, i) => uzpRow(x, d + "|" + i, P)).join("")}
      ${xs.length ? `<div class="row" style="margin-top:16px"><small class="muted" style="font-weight:700;letter-spacing:.04em">SECONDA ORA · SE HAI TEMPO</small><span class="spacer"></span><small class="muted">${uzpDone(d, xs.length, "x")}/${xs.length}</small></div>${xs.map((x, i) => uzpRow(x, d + "|x" + i, P)).join("")}` : ""}
    </div>`;
  }).join("");
  view("Piano di ripasso", `
    <section class="hero"><small style="opacity:.8;font-weight:600;letter-spacing:.06em">ESAME B2 UNIBZ · MARTEDÌ 12 GENNAIO 2027</small><h2>${left > 0 ? `Mancano ${left} giorni` : left === 0 ? "Oggi è il giorno dell'esame" : "Esame passato"}</h2>
      <p>Ogni giorno un'ora di base e, se hai tempo, una seconda ora per i Moduli I e II: letture, ascolti, parole e un testo scritto ogni due giorni, con la riscrittura delle frasi sbagliate il giorno dopo. Tocca un'attività per aprirla nell'app e spunta la casella quando l'hai finita. Dai la precedenza al Modulo I: senza il 60% lì non si passa allo scritto e all'orale.</p>
      <div class="kpis"><div class="kpi"><b>${done}/${tot}</b><small>attività di base</small></div><div class="kpi"><b>${uzpXDone()}/${uzpXTot()}</b><small>seconda ora</small></div><div class="kpi"><b>${UZ_PLAN.filter(p => uzpDone(p[0], p[2].length) === p[2].length).length}/${UZ_PLAN.length}</b><small>giorni completati</small></div></div>
      <div class="progress" style="margin-top:12px"><i style="width:${Math.round(done / tot * 100)}%"></i></div></section>
    ${days}
    <div class="sec"><h3>Martedì 12 gennaio · esame</h3></div>
    <div class="card"><p style="margin:0">Arriva <b>15 minuti prima</b> con il documento d'identità. Al mattino il Modulo I (80 min) e il Modulo II (60 min), al pomeriggio il Modulo III, l'orale. In bocca al lupo!</p></div>`, uzCrumb);
  document.querySelectorAll("#app input[data-k]").forEach(c => c.onchange = () => {
    if (c.checked) { P[c.dataset.k] = true; addXP(5); } else delete P[c.dataset.k];
    save(); const y = scrollY; uzPlan(true); scrollTo(0, y);
  });
  const cur = document.getElementById("uzp-" + t);
  if (cur && !keep) setTimeout(() => cur.scrollIntoView({ block: "start", behavior: "smooth" }), 50);
}
