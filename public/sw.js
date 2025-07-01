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
  "/manifest.json",
  "/icon-192x192.svg",
  "/icon-512x512.svg",
  "/placeholder.svg",
  "/placeholder.jpg",
];

// Функция для проверки, нужно ли кэшировать запрос
const shouldCache = (request) => {
  const url = new URL(request.url);

  // Не кэшируем POST, PUT, DELETE и другие не-GET запросы
  if (request.method !== "GET") {
    return false;
  }

  // Не кэшируем главную страницу
  if (url.pathname === "/") {
    return false;
  }

  // Не кэшируем JavaScript файлы Next.js
  if (
    url.pathname.includes("/_next/static/chunks/") ||
    url.pathname.includes("/_next/static/css/") ||
    url.pathname.includes("/_next/static/js/") ||
    url.pathname.includes("/_next/static/development/") ||
    url.pathname.includes("/_next/static/production/")
  ) {
    return false;
  }

  // Не кэшируем API запросы
  if (url.pathname.startsWith("/api/")) {
    return false;
  }

  // Не кэшируем HTML документы (кроме главной страницы)
  if (request.destination === "document" && url.pathname !== "/") {
    return false;
  }

  // Дополнительная проверка для безопасности - только GET запросы
  return request.method === "GET";
};

// Кэширование статических ресурсов
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(urlsToCache)),
  );
});

// Стратегия кэширования: Network First для изображений, Cache First для статики
self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Пропускаем запросы, которые не должны кэшироваться
  if (!shouldCache(request)) {
    return;
  }

  // Дополнительная проверка для безопасности - только GET запросы
  if (request.method !== "GET") {
    return;
  }

  // Дополнительная проверка для предотвращения кэширования неподдерживаемых запросов
  if (request.method !== "GET" || request.mode === "navigate") {
    return;
  }

  // Обработка изображений
  if (request.destination === "image") {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) => {
        return fetch(request)
          .then((response) => {
            // Кэшируем успешные ответы только для GET запросов
            if (response.status === 200 && request.method === "GET") {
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
      return fetch(request)
        .then((response) => {
          // Кэшируем успешные ответы для статических ресурсов
          if (response.status === 200 && shouldCache(request)) {
            const responseClone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Возвращаем fallback для статических ресурсов
          if (request.destination === "document") {
            return caches.match("/");
          }
          return new Response("", { status: 404 });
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
