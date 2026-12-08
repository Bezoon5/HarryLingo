// HarryLingo service worker v12
// Network-first for app files (so updates arrive as soon as you're online),
// cache fallback when offline. Bump CACHE with every release.
const CACHE = "harrylingo-14.0.0";
const CORE = [
  "./",
  "./index.html",
  "./app.js",
  "./styles.css",
  "./audio-engine.js",
  "./lang-es.js",
  "./lang-fr.js",
  "./graphics.js",
  "./content-es.js",
  "./content-fr.js",
  "./audio-map.js",
  "./manifest.webmanifest",
  "./version.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      await c.addAll(CORE);
      try {
        const text = await (await fetch("./audio-map.js")).text();
        const files = [...new Set(text.match(/audio\/[\w-]+\.mp3/g) || [])];
        await Promise.allSettled(files.map((f) => c.add("./" + f)));
      } catch {}
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith("harrylingo-") && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin)
    return;
  const url = new URL(req.url);
  if (url.pathname.includes("/audio/")) {
    e.respondWith(caches.match(req).then((r) => r || fetch(req)));
    return;
  }
  e.respondWith(
    (async () => {
      try {
        const res = await fetch(req, { cache: "no-cache" });
        if (res.ok && !url.search)
          (await caches.open(CACHE)).put(req, res.clone());
        return res;
      } catch {
        const hit = await caches.match(req, {
          ignoreSearch: url.pathname.endsWith("version.json"),
        });
        if (hit) return hit;
        if (req.mode === "navigate")
          return (await caches.match("./index.html")) || Response.error();
        return Response.error();
      }
    })(),
  );
});
