// Elenca i testi di «Ascolta la lezione», e per Fisica anche riassunti e domande orali, divisi in frasi come fa l'app, con la chiave del file audio. Usato da genera-voce.py.
// v = voce della materia: "" è Supertonic, un nome è una voce di Pocket TTS (lo stesso nome sta in «voce» della materia, es. fisHub, e apre il nome del file).
const fs = require("fs"), path = require("path"), R = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const src = R("subject.js"), fn = n => { const i = src.indexOf("function " + n + "("); return src.slice(i, src.indexOf("\n}", i) + 2); };
const fisica = fs.readdirSync(path.join(__dirname, "..")).filter(f => /^fisica.*\.js$/.test(f)).sort((a, b) => (b === "fisica.js") - (a === "fisica.js") || a.localeCompare(b)).map(R).join("\n");
const { audKey, audSplit, audLetture, A, F } = new Function("makeSubject", fn("audKey") + fn("audSplit") + fn("audLetture") + R("biologia-audio.js") + fisica + "; return { audKey, audSplit, audLetture, F: [FIS_ORAL, FIS_SUM], A: [['', BIO_AUDIO], ['giovanni', FIS_AUDIO]] };")(() => 0);
const out = [];
for (const [v, M] of A) for (const L in M) M[L].forEach((p, i) => ["de", "it"].filter(lg => p[lg]).forEach(lg => out.push({ L: +L, i, lg, v, k: (v && v + "-") + audKey(lg, p[lg]), s: audSplit(p[lg]) })));
for (const { L, i, p } of audLetture(...F)) out.push({ L, i, lg: "it", v: "giovanni", k: "giovanni-" + audKey("it", p.join("\n")), s: p.flatMap(audSplit) });
console.log(JSON.stringify(out));
