// Only handle the files in this app's own manifest, even on shared github.io origins.
const files = __FILES__;
const root = self.registration.scope;
const prefix = 'nightbreak:' + new URL(root).pathname + ':';
const version = '__BUILD__';
const name = prefix + version;
const appFiles = new Map(Object.keys(files).map((path) => [new URL(path, root).href, path]));
const entry = new URL('index.html', root).href;

async function tellClients(data) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  for (const client of clients) if (client.url.startsWith(root)) client.postMessage(data);
}

async function verifiedResponse(url, hash) {
  const res = await fetch(url, { cache: 'no-cache', redirect: 'error' });
  if (!res.ok) throw Error('Could not load ' + url);
  const bytes = await res.clone().arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const actual = Array.from(digest.slice(0, 8), (v) => v.toString(16).padStart(2, '0')).join('');
  if (actual !== hash) throw Error('Incomplete or mismatched ' + url);
  return res;
}

async function precache() {
  const cache = await caches.open(name);
  const old = (await caches.keys()).filter((n) => n.startsWith(prefix) && n !== name);
  const queue = [...appFiles];
  let done = 0;
  async function download() {
    while (queue.length) {
      const [url, path] = queue.shift();
      let res;
      // Only immutable asset URLs can be shared across releases.
      if (path.startsWith('assets/')) {
        for (const k of old) {
          res = await caches.match(url, { cacheName: k, ignoreVary: true });
          if (res) break;
        }
      }
      await cache.put(url, res || (await verifiedResponse(url, files[path])));
      done++;
      await tellClients({ type: 'progress', done, total: appFiles.size });
    }
  }
  try {
    const results = await Promise.allSettled(Array.from({ length: 5 }, download));
    const failed = results.find((r) => r.status === 'rejected');
    if (failed) throw failed.reason;
  } catch (e) {
    await caches.delete(name);
    throw e;
  }
}
self.addEventListener('install', (event) => event.waitUntil(precache()));
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k.startsWith(prefix) && k !== name).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('message', (event) => {
  if (event.data === 'apply') event.waitUntil(self.skipWaiting());
  if (event.data === 'check')
    event.waitUntil(
      (async () => {
        const cache = await caches.open(name);
        const saved = new Set((await cache.keys()).map((r) => r.url));
        event.source.postMessage({
          type: 'status',
          version,
          complete: [...appFiles.keys()].every((url) => saved.has(url)),
        });
      })(),
    );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  url.search = '';
  url.hash = '';
  const key = url.href === root ? entry : url.href;
  if (!appFiles.has(key)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(name);
      const saved = await cache.match(key, { ignoreVary: true });
      if (saved) return saved;
      const res = await verifiedResponse(key, files[appFiles.get(key)]);
      try {
        await cache.put(key, res.clone());
      } catch {}
      return res;
    })(),
  );
});
