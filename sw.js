const C = "deutsch-bea-v48", V = "deutsch-bea-voce";
const F = ["./", "index.html", "style.css", "data.js", "vocab.js", "content.js", "prep.js", "verbs-b2.js", "partizip.js", "casi.js", "dativ.js", "preposizioni.js", "connettori.js", "scrittura.js", "subject.js", "biologia.js", "biologia-l2.js", "biologia-l3.js", "biologia-l4.js", "biologia-l5.js", "biologia-l6.js", "biologia-l7.js", "biologia-audio.js", "voce/indice.js", "bewegung.js", "bewegung-l5.js", "bewegung-l9.js", "fisica.js", "fisica-l7.js", "fisica-l13.js", "fisica-vento.js", "fisica-sintesi.js", "fisica-sintesi2.js", "fisica-sintesi3.js", "fisica-x-esami.js", "unibz.js", "unibz-piano.js", "app.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F.map(u => new Request(u, { cache: "reload" }))))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Audio registrato: una volta ascoltato resta disponibile offline. Safari chiede il file a pezzi (Range), quindi si risponde 206 dalla copia intera.
async function voce(req) {
  const url = req.url.split("#")[0], c = await caches.open(V);
  let r = await c.match(url);
  if (!r) { r = await fetch(url); if (!r.ok) return r; await c.put(url, r.clone()); }
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get("range") || "");
  if (!m) return r;
  const b = await r.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : b.byteLength - 1, b.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${b.byteLength}` } });
  return new Response(b.slice(from, to + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Content-Length": String(to - from + 1), "Content-Range": `bytes ${from}-${to}/${b.byteLength}` } });
}
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.includes("googleapis.com") && !u.hostname.startsWith("fonts")) return; // Gemini: mai in cache
  if (u.origin === location.origin && u.pathname.endsWith(".mp3")) { e.respondWith(voce(e.request)); return; }
  const font = u.hostname.startsWith("fonts.");
  if (font) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(n => { const cp = n.clone(); caches.open(C).then(c => c.put(e.request, cp)); return n; }))); return; }
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
