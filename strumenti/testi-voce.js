// Elenca i testi di «Ascolta la lezione» divisi in frasi come fa l'app, con la chiave del file audio. Usato da genera-voce.py.
const fs = require("fs"), path = require("path"), R = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const src = R("subject.js"), fn = n => { const i = src.indexOf("function " + n + "("); return src.slice(i, src.indexOf("\n}", i) + 2); };
const { audKey, audSplit, A } = new Function(fn("audKey") + fn("audSplit") + R("biologia-audio.js") + "; return { audKey, audSplit, A: BIO_AUDIO };")();
const out = [];
for (const L in A) A[L].forEach((p, i) => ["de", "it"].forEach(lg => out.push({ L: +L, i, lg, k: audKey(lg, p[lg]), s: audSplit(p[lg]) })));
console.log(JSON.stringify(out));
