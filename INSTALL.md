# 📱 Установка Capacitor для Eleganter

## 🚀 Быстрая установка (рекомендуется)

### Windows (PowerShell):
```powershell
cd apps/web
bun run cap:setup:win
```

### macOS/Linux (Bash):
```bash
cd apps/web
bun run cap:setup
```

## 📋 Что делает скрипт установки

1. ✅ Устанавливает Capacitor CLI и Core
2. ✅ Устанавливает все необходимые плагины
3. ✅ Собирает проект
4. ✅ Инициализирует Capacitor
5. ✅ Синхронизирует конфигурацию

## 📱 Добавление платформ

После установки добавьте нужные платформы:

### iOS:
```bash
bun add @capacitor/ios
bunx cap add ios
```

### Android:
```bash
bun add @capacitor/android
bunx cap add android
```

## 🎯 Запуск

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

## 🔧 Полезные команды

```bash
bunx cap doctor        # Проверка конфигурации
bunx cap sync          # Синхронизация изменений
bunx cap ls           # Список плагинов
bunx cap copy         # Копирование веб-файлов
```

## 🎮 Демо-страница

После установки перейдите на `/native-demo` для тестирования нативных функций.

## 📚 Документация

- [Быстрый старт](./QUICK_START.md)
- [Подробное руководство](./CAPACITOR_SETUP.md)
- [Решение проблем с SW](./SERVICE_WORKER_TROUBLESHOOTING.md)

## 🆘 Поддержка

При возникновении проблем:
1. Проверьте версию Bun: `bun --version`
2. Очистите кэш: `bun pm cache rm`
3. Переустановите зависимости: `rm -rf node_modules && bun install`
4. Запустите диагностику: `bunx cap doctor` 