const CACHE = "harrylingo-v10-full-1";
const CORE = [
  "./",
  "./index.html",
  "./app.js",
  "./styles.css",
  "./audio-engine.js",
  "./audio-map.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const c = await caches.open(CACHE);
      const text = await (await fetch("./audio-map.js")).text();
      const files = [...new Set(text.match(/audio\/[a-f0-9]{12}\.mp3/g) || [])];
      await c.addAll([...CORE, ...files.map((x) => "./" + x)]);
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
  if (e.request.method !== "GET") return;
  e.respondWith(
    (async () => {
      const c = await caches.match(e.request);
      if (c) return c;
      try {
        return await fetch(e.request);
      } catch {
        return e.request.mode === "navigate"
          ? await caches.match("./index.html")
          : Response.error();
      }
    })(),
  );
});
