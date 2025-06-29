self.addEventListener("push", (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: data.icon || "/icon-192x192.svg",
      badge: "/icon-192x192.svg",
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: "2",
      },
    };
    event.waitUntil(self.registration.showNotification(data.title, options));
  }
});

self.addEventListener("notificationclick", (event) => {
  console.log("Notification click received.");
  event.notification.close();
  event.waitUntil(clients.openWindow("/"));
});

// Улучшенное кэширование для PWA
const CACHE_NAME = "eleganter-v2";
const STATIC_CACHE = "eleganter-static-v2";
const IMAGE_CACHE = "eleganter-images-v2";

const urlsToCache = [
  "/",
  "/manifest.json",
  "/icon-192x192.svg",
  "/icon-512x512.svg",
  "/placeholder.svg",
  "/placeholder.jpg",
];

// Кэширование статических ресурсов
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(urlsToCache)),
  );
});

// Стратегия кэширования: Network First для изображений, Cache First для статики
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Обработка изображений
  if (request.destination === "image") {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) => {
        return fetch(request)
          .then((response) => {
            // Кэшируем успешные ответы
            if (response.status === 200) {
              cache.put(request, response.clone());
            }
            return response;
          })
          .catch(() => {
            // Возвращаем кэшированное изображение или placeholder
            return (
              cache.match(request) ||
              cache.match("/placeholder.svg") ||
              new Response("", { status: 404 })
            );
          });
      }),
    );
    return;
  }

  // Для остальных запросов используем Cache First
  event.respondWith(
    caches.match(request).then((response) => {
      if (response) {
        return response;
      }
      return fetch(request).then((response) => {
        // Кэшируем успешные ответы для статических ресурсов
        if (response.status === 200 && request.destination !== "document") {
          const responseClone = response.clone();
          caches.open(STATIC_CACHE).then((cache) => {
            cache.put(request, responseClone);
          });
        }
        return response;
      });
    }),
  );
});

// Очистка старых кэшей
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (
            cacheName !== CACHE_NAME &&
            cacheName !== STATIC_CACHE &&
            cacheName !== IMAGE_CACHE
          ) {
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
});
