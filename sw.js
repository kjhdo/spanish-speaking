/* HablaLab 서비스 워커 — 네트워크 우선, 오프라인 폴백 */
const CACHE = "habla-v28";
const SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=28",
  "./data.js?v=28",
  "./basics.js?v=28",
  "./videos.js?v=28",
  "./packs.js?v=28",
  "./stories.js?v=28",
  "./i18n.js?v=28",
  "./app.js?v=28",
  "./manifest.json?v=28",
  "./icons/icon-192.png?v=2",
  "./icons/icon-512.png?v=2"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")))
  );
});
