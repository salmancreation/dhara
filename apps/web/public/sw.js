// খোলা পাতা ও জরুরি পথ offline-এ রাখে। Network আগে, না পেলে cache।
const CACHE = "dhara-v2";
const ROOT = new URL("./", self.location).pathname;
const CORE = ["", "sahajjo/", "songrokkhito/", "favicon.svg", "manifest.webmanifest"].map((p) => ROOT + p);
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return res; })
      .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) ?? (await caches.match(ROOT))),
  );
});
