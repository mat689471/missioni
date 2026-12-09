// Vecchio service worker di «Missioni»: si toglie di mezzo, pulisce le cache del vecchio nome e porta le schede aperte su /rione/.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (/^missioni-/.test(k)) await caches.delete(k);
  await self.clients.claim();
  const cs = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
  await self.registration.unregister();
  for (const c of cs) { try { const u = new URL(c.url); if (u.pathname.indexOf('/missioni/') === 0) c.navigate('/rione/' + u.pathname.slice(10).replace(/^(index\.html|v1\/.*)$/, '') + u.search + u.hash); } catch (_) {} }
})()));
