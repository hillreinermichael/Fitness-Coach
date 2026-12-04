const CACHE_NAME = "u11-coach-v1.269";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./bilder/u11-coach-logo-header.png",
  "./U11-Coach-Versionshistory.md",
  "./u11-parcours-aufbau.png",
  "./bilder/u11-parcours-foto.jpg",
  "./u11-beschleunigen-abbremser.png",
  "./u11-shoot-defense.png",
  "./bilder/2.5-ballannahme-am-huetchen.png",
  "./bilder/2.7-warmup-drill.png",
  "./bilder/2.9-passing-drill.png",
  "./bilder/2.10-warmup-passing-drill.png",
  "./bilder/station-4-wahrnehmen.png",
  "./bilder/station-4-ballannahme-hohes-tempo.png",
  "./bilder/aktivierung-passfolge-torschuss.jpeg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Externe Live-Datenquellen wie myTMAN werden direkt vom Browser angefragt.
  // Der Service Worker darf fremde Antworten weder zwischenspeichern noch durch
  // die lokale App-Seite ersetzen, wenn der Fremdabruf fehlschlägt.
  if (url.origin !== self.location.origin) return;

  // Die Versionsdatei wird niemals aus dem Service-Worker-Cache bedient.
  // Der Zeitstempel in der URL und cache:no-store verhindern veraltete Versionsstände.
  if (url.pathname.endsWith("/version.json")) {
    event.respondWith(fetch(new Request(request, { cache: "no-store" })));
    return;
  }

  // Spielerwerte.xlsx ist veränderliche Datenquelle und wird niemals
  // vom Service Worker zwischengespeichert.
  if (url.pathname.endsWith("/Spielerwerte.xlsx")) {
    event.respondWith(
      fetch(new Request(request, { cache: "no-store" }))
    );
    return;
  }

  // HTML-Navigation: immer zuerst Netzwerk, Cache nur als Fallback.
  if (request.mode === "navigate" ||
      request.destination === "document" ||
      url.pathname.endsWith("/index.html") ||
      url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(new Request(request, { cache: "no-store" }))
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Statische Ressourcen: Cache bevorzugen, Netzwerk als Fallback.
  event.respondWith(
    caches.match(request)
      .then(cached => cached || fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
        return response;
      }))
      .catch(() => caches.match("./index.html"))
  );
});
