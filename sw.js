/* Bar Stuoie — Conti
   Cache solo della "scocca" (pagina, logo, icone) così l'app si apre
   anche con la rete debole. I dati dei conti NON vengono mai salvati
   qui: arrivano sempre dal server, o l'app dice che è offline. */
const CACHE = "bar-stuoie-conti-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "logo-white.png", "icon.png", "favicon.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // Dati e PIN: sempre rete, mai cache.
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  // Pagina: prima la rete (versione nuova subito), cache solo se offline.
  if (e.request.mode === "navigate" || url.pathname.endsWith("index.html")) {
    e.respondWith(fetch(e.request).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
