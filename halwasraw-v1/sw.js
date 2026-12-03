// ئەپی پەرگۆلای حەوشە: پەڕەکە هەمیشە نوێترین وەشان لە ئینتەرنێتەوە وەردەگرێت،
// و ئەگەر ئینتەرنێت نەبوو، دوایین وەشانی پاشەکەوتکراو دەکرێتەوە.
const CACHE = "wlat-halwasraw-v1-v1";
const ASSETS = ["./", "NRT-Reg.ttf", "NRT-Bd.ttf", "icons/icon-192.png", "icons/apple-180.png"];

// سەفاری (ئایفۆن) پەڕەیەکی سپی پیشان دەدات ئەگەر service worker وەڵامێکی
// گوازراوە (redirect) بداتەوە، بۆیە هەر وەڵامێکی وا دەکەینەوە بە وەڵامێکی ئاسایی.
async function clean(res) {
  if (!res || !res.redirected) return res;
  const body = await res.blob();
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers });
}
async function put(req, res) {
  if (res && res.ok) { const c = await caches.open(CACHE); await c.put(req, res.clone()); }
  return res;
}

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(ASSETS.map((u) =>
    fetch(u, { cache: "reload" }).then(clean).then((r) => r.ok && c.put(u, r)).catch(() => {})))));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith("wlat-halwasraw-v1-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try { return await put(req.url, await clean(await fetch(req.url, { credentials: "same-origin" }))); }
      catch (err) {
        const hit = await caches.match(req, { ignoreSearch: true }) || await caches.match(new URL("./", self.registration.scope).href);
        return hit || Response.error();
      }
    })());
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(clean).then((r) => put(req, r))));
});
