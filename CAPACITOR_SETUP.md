# Capacitor Setup Guide для Eleganter (Bun)

## Обзор

Capacitor позволяет превратить веб-приложение Eleganter в нативные iOS и Android приложения. Данное руководство адаптировано для работы с Bun.

## Предварительные требования

### Для iOS разработки:
- macOS с Xcode 14+
- Xcode Command Line Tools
- iOS Simulator или физическое устройство

### Для Android разработки:
- Android Studio
- Android SDK
- Android Emulator или физическое устройство

### Для Bun:
- Установленный Bun (рекомендуется версия 1.0+)

## Установка

### 1. Установка Capacitor CLI и Core

```bash
cd apps/web
bun add @capacitor/cli @capacitor/core
```

### 2. Инициализация Capacitor

```bash
bunx cap init Eleganter com.eleganter.shop
```

### 3. Установка платформ

```bash
# Для iOS
bun add @capacitor/ios
bunx cap add ios

# Для Android
bun add @capacitor/android
bunx cap add android
```

### 4. Установка дополнительных плагинов

```bash
# Основные плагины
bun add @capacitor/app @capacitor/haptics @capacitor/keyboard @capacitor/status-bar @capacitor/splash-screen @capacitor/device

# Для push-уведомлений
bun add @capacitor/push-notifications

# Для камеры и галереи
bun add @capacitor/camera @capacitor/photos

# Для геолокации
bun add @capacitor/geolocation

# Для файловой системы
bun add @capacitor/filesystem
```

## Сборка и запуск

### 1. Сборка веб-приложения

```bash
bun run build
```

### 2. Синхронизация с нативными проектами

```bash
bunx cap sync
```

### 3. Открытие в IDE

```bash
# Для iOS (откроет Xcode)
bunx cap open ios

# Для Android (откроет Android Studio)
bunx cap open android
```

### 4. Запуск на устройстве/эмуляторе

```bash
# Для iOS
bunx cap run ios

# Для Android
bunx cap run android
```

## Конфигурация

### Файл конфигурации
Основная конфигурация находится в `capacitor.config.json`:

- `appId`: уникальный идентификатор приложения
- `appName`: название приложения
- `webDir`: директория со статическими файлами
- `server`: настройки сервера для разработки
- `plugins`: конфигурация плагинов

### Иконки и Splash Screen
- Иконки: `resources/icon.svg`
- Splash Screen: `resources/splash.svg`
- После изменения выполните: `bunx cap sync`

## Разработка

### Структура файлов
```
apps/web/
├── capacitor.config.json     # Конфигурация Capacitor
├── resources/               # Ресурсы для нативных приложений
│   ├── icon.svg
│   └── splash.svg
├── src/
│   └── components/
│       └── capacitor/
│           └── capacitor-provider.tsx  # Провайдер для нативной функциональности
├── ios/                     # iOS проект (создается автоматически)
└── android/                 # Android проект (создается автоматически)
```

### Использование нативных функций

```typescript
// Haptic feedback
if (typeof window !== 'undefined' && (window as any).triggerHaptic) {
  (window as any).triggerHaptic('light')
}

// Проверка нативной среды
const isNative = document.querySelector('.capacitor-app.native') !== null
```

## Публикация

### iOS App Store
1. Откройте проект в Xcode: `bunx cap open ios`
2. Настройте signing и capabilities
3. Archive и upload через Xcode

### Google Play Store
1. Откройте проект в Android Studio: `bunx cap open android`
2. Настройте signing
3. Build APK/AAB и upload в Google Play Console

## Отладка

### Веб-отладка
```bash
bun run dev
bunx cap run ios --livereload --external
bunx cap run android --livereload --external
```

### Нативная отладка
- iOS: используйте Safari Web Inspector
- Android: используйте Chrome DevTools

## Полезные команды

```bash
# Обновление веб-кода в нативных проектах
bunx cap copy

# Синхронизация всех изменений
bunx cap sync

# Список установленных плагинов
bunx cap ls

# Проверка конфигурации
bunx cap doctor

# Инициализация нового проекта
bunx cap init

# Добавление платформы
bunx cap add ios
bunx cap add android
```

## Bun-специфичные особенности

### Установка зависимостей
```bash
# Установка всех зависимостей
bun install

# Установка конкретного пакета
bun add @capacitor/core

# Установка dev-зависимости
bun add -d @capacitor/cli
```

### Скрипты в package.json
Все Capacitor команды используют `bunx` вместо `npx`:

```json
{
  "scripts": {
    "cap:add": "bunx cap add",
    "cap:sync": "bunx cap sync",
    "cap:open:ios": "bunx cap open ios",
    "cap:open:android": "bunx cap open android"
  }
}
```

### Кэширование
Bun имеет встроенное кэширование, что ускоряет повторные установки зависимостей.

## Troubleshooting

### Частые проблемы

1. **Ошибки сборки**: убедитесь, что все зависимости установлены через `bun install`
2. **Проблемы с иконками**: проверьте формат и размеры файлов
3. **Ошибки плагинов**: проверьте совместимость версий
4. **Проблемы с Bun**: убедитесь, что используется актуальная версия Bun

### Логи
- iOS: Xcode Console
- Android: Android Studio Logcat
- Bun: `bun --version` для проверки версии

### Очистка кэша
```bash
# Очистка кэша Bun
bun pm cache rm

# Очистка node_modules
rm -rf node_modules
bun install
```

## Контакты

При возникновении проблем обратитесь к команде разработки. 