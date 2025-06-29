# 🚀 Быстрый старт Capacitor с Bun

## Автоматическая установка

### Для Windows (PowerShell):
```powershell
cd apps/web
bun run cap:setup:win
```

### Для macOS/Linux (Bash):
```bash
cd apps/web
bun run cap:setup
```

### Пропустить сборку (если проект уже собран):
```powershell
# Windows
bun run cap:setup:skip-build

# macOS/Linux
bun run cap:setup
```

## Ручная установка

### 1. Установка зависимостей
```bash
cd apps/web
bun add @capacitor/cli @capacitor/core
bun add @capacitor/app @capacitor/haptics @capacitor/keyboard @capacitor/status-bar @capacitor/splash-screen @capacitor/device
bun add @capacitor/push-notifications @capacitor/camera @capacitor/photos @capacitor/geolocation @capacitor/filesystem
```

### 2. Сборка проекта
```bash
bun run build
```

### 3. Инициализация Capacitor
```bash
bunx cap init Eleganter com.eleganter.shop
bunx cap sync
```

### 4. Добавление платформ
```bash
# iOS
bun add @capacitor/ios
bunx cap add ios

# Android
bun add @capacitor/android
bunx cap add android
```

## Запуск

### Открыть в IDE:
```bash
bunx cap open ios      # Xcode
bunx cap open android  # Android Studio
```

### Запуск на устройстве:
```bash
bunx cap run ios       # iOS Simulator/Device
bunx cap run android   # Android Emulator/Device
```

## Полезные команды

```bash
bunx cap doctor        # Проверка конфигурации
bunx cap ls           # Список плагинов
bunx cap sync         # Синхронизация изменений
bunx cap copy         # Копирование веб-файлов
```

## Демо-страница

После установки перейдите на `/native-demo` для тестирования нативных функций.

## Troubleshooting

### Проблемы с Bun:
```bash
bun --version          # Проверить версию
bun pm cache rm        # Очистить кэш
rm -rf node_modules && bun install  # Переустановить зависимости
```

### Проблемы с Capacitor:
```bash
bunx cap doctor        # Диагностика
bunx cap sync          # Синхронизация
```

## Следующие шаги

1. Настройте подписание для iOS/Android
2. Добавьте push-уведомления
3. Настройте иконки и splash screen
4. Протестируйте на устройствах

Подробная документация: [CAPACITOR_SETUP.md](./CAPACITOR_SETUP.md) 