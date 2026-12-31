// Elenca i testi di «Ascolta la lezione» divisi in frasi come fa l'app, con la chiave del file audio. Usato da genera-voce.py.
const fs = require("fs"), path = require("path"), R = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const src = R("subject.js"), fn = n => { const i = src.indexOf("function " + n + "("); return src.slice(i, src.indexOf("\n}", i) + 2); };
const fisica = fs.readdirSync(path.join(__dirname, "..")).filter(f => /^fisica.*\.js$/.test(f)).sort((a, b) => (b === "fisica.js") - (a === "fisica.js") || a.localeCompare(b)).map(R).join("\n");
const { audKey, audSplit, A } = new Function("makeSubject", fn("audKey") + fn("audSplit") + R("biologia-audio.js") + fisica + "; return { audKey, audSplit, A: [BIO_AUDIO, FIS_AUDIO] };")(() => 0);
const out = [];
for (const M of A) for (const L in M) M[L].forEach((p, i) => ["de", "it"].filter(lg => p[lg]).forEach(lg => out.push({ L: +L, i, lg, k: audKey(lg, p[lg]), s: audSplit(p[lg]) })));
console.log(JSON.stringify(out));
