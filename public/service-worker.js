const CACHE_NAME = "notes-app-cache-v1";
const ASSETS = ["/", "/index.html", "/manifest.json"];

// Cài đặt cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Kích hoạt SW
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Xử lý fetch
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request).then((res) => {
          return caches.open(CACHE_NAME).then((cache) => {
            if (res && res.status === 200 && res.type === "basic") {
              cache.put(event.request, res.clone());
            }
            return res;
          });
        })
      );
    })
  );
});
