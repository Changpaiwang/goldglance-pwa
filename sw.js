const prefix = "goldglance-pwa-";
const version = prefix + "11";
const root = new URL("./", self.location);
const live = ["./", "./index.html", "./style.css", "./app.js", "./history.js", "./videos.js", "./videos.json", "./baseline.js"];
const shell = [...live, "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png", "./spot-gold.png", "./spot-silver.png"];
const absolute = paths => new Set(paths.map(path => new URL(path, root).href));
const shellURLs = absolute(shell);
const liveURLs = absolute(live);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(shell.map(path => new Request(new URL(path, root), { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== version).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const requestURL = new URL(event.request.url);
  const entry = requestURL.pathname === root.pathname &&
    [...requestURL.searchParams.keys()].every(key => key === "preview" || key === "lang");
  const url = entry ? root.href : requestURL.href;
  if (event.request.method !== "GET" || !shellURLs.has(url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    if (!liveURLs.has(url)) return (await cache.match(url)) ?? fetch(event.request);

    try {
      const response = await fetch(event.request, { cache: "no-cache" });
      if (response.ok) {
        await cache.put(url, response.clone());
        return response;
      }
      return (await cache.match(url)) ?? response;
    } catch (error) {
      const cached = await cache.match(url);
      if (cached) return cached;
      throw error;
    }
  })());
});
