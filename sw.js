const prefix = "goldglance-pwa-";
const version = prefix + "2";
const root = new URL("./", self.location);
const shell = ["./", "./index.html", "./style.css", "./app.js", "./baseline.js", "./videos.js",
  "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png"];
const shellURLs = new Set(shell.map(path => new URL(path, root).href));

self.addEventListener("install", event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(
    shell.map(path => new Request(new URL(path, root), { cache: "reload" }))
  )));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== version).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || !shellURLs.has(event.request.url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    return (await cache.match(event.request)) ?? fetch(event.request);
  })());
});
