/* ae-guide 전용 Service Worker — 이 폴더(스코프)만 다룬다.
   network-first : 최신 페이지를 먼저 받고, 오프라인일 때만 캐시로 연다.
   공용 선생님 노트(shared-teacher-notes.json, shared-photos/)도 항상 네트워크를 먼저 확인해
   나중에 노트를 업데이트·푸시하면 바로 최신 내용이 보이게 한다. */
const CACHE = 'ae-guide-v30';
const CORE = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

function isSharedAsset(url){
  try{
    const u = new URL(url);
    const scope = new URL(self.registration.scope);
    if(u.origin !== scope.origin) return false;
    const rel = decodeURIComponent(u.pathname.slice(scope.pathname.length));
    return rel === 'shared-teacher-notes.json' || rel.indexOf('shared-photos/') === 0;
  }catch(e){ return false; }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(CORE).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ae-guide-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (!req.url.startsWith(self.registration.scope)) return;
  const shared = isSharedAsset(req.url);
  event.respondWith(
    // network-first: 공용 노트·사진도 네트워크를 먼저 확인하고, 받은 성공 응답만 캐시에 갱신해 둔다.
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then((hit) => {
          if (hit) return hit;
          if (shared) return Response.error();
          return req.mode === 'navigate' ? caches.match('./') : undefined;
        })
      )
  );
});
