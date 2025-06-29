# Настройка PWA для Eleganter

## 1. Генерация VAPID ключей

Для работы push-уведомлений необходимо сгенерировать VAPID ключи:

```bash
# Установите web-push глобально
npm install -g web-push

# Сгенерируйте ключи
web-push generate-vapid-keys
```

## 2. Настройка переменных окружения

Добавьте следующие переменные в файл `.env`:

```env
NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_public_key_here
VAPID_PRIVATE_KEY=your_private_key_here
```

## 3. Создание иконок

Создайте иконки для PWA в папке `public/`:

- `icon-192x192.png` - иконка 192x192 пикселей
- `icon-512x512.png` - иконка 512x512 пикселей

## 4. Установка зависимостей

```bash
bun install
```

## 5. Тестирование

Для тестирования PWA локально:

```bash
# Запуск с HTTPS (необходимо для service worker)
bun dev --experimental-https
```

## 6. Проверка PWA

1. Откройте DevTools (F12)
2. Перейдите на вкладку "Application"
3. Проверьте разделы:
   - Manifest
   - Service Workers
   - Storage

## 7. Функции PWA

- ✅ Манифест приложения
- ✅ Service Worker с кэшированием
- ✅ Push-уведомления
- ✅ Установка на главный экран
- ✅ Офлайн поддержка (базовая)
- ✅ Безопасность (CSP, заголовки)

## 8. Продакшн настройки

В продакшене необходимо:

1. Сохранять подписки пользователей в базу данных
2. Настроить HTTPS
3. Обновить URL в service worker
4. Настроить мониторинг ошибок 