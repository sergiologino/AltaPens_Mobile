# AltaPens Mobile (Capacitor)

Оболочка **Capacitor 7** для веб-клиента из монорепозитория [AltaPens](../AltaPens): в `www/` попадает production-сборка `apps/web/dist` с **`base: ./`**, затем `cap sync` обновляет Android/iOS.

Память для ИИ и статус продукта по мобильному контуру ведётся в монорепозитории: [docs/ai/domains/mobile-app.md](../AltaPens/docs/ai/domains/mobile-app.md).

**FCM:** в `apps/web` после входа запрашивается разрешение на push и токен отправляется на backend (`POST /api/v1/notifications/devices`). Для реальной доставки на Android добавьте проект Firebase и `android/app/google-services.json` (см. [документ push в AltaPens](../AltaPens/docs/push-notifications.md)).

**Локальный запуск в Android Studio и эмуляторе** (в т.ч. конфигурация **Run** и модуль **`app`**): [RUN_MOBILE_LOCAL.md](./RUN_MOBILE_LOCAL.md).

## Требования

- Node.js 20+
- Рядом с этой папкой (на уровень выше) лежит **`AltaPens`**, **или** задайте `ALTA_PENS_ROOT`
- Android Studio + JDK 17+ для сборки Android; для iOS — macOS и Xcode

## Быстрый старт

```powershell
cd E:\1_MyProjects\AltaCare\Mobile_version
npm install
```

После **любых правок в веб-клиенте AltaPens** (`apps/web`, тема, обзор опекуна, лента событий и т.д.) зафиксируйте их в мобильной оболочке одной командой — она пересоберёт `build:web:mobile` и скопирует `dist` в `www/`:

```powershell
npm run prepare:www
```

Затем при необходимости `npx cap sync` (см. ниже).

Сборка фронта в AltaPens и копирование в `www/`:

```powershell
npm run prepare:www
```

Если AltaPens в другом месте:

```powershell
$env:ALTA_PENS_ROOT="E:\path\to\AltaPens"
npm run prepare:www
```

В репозитории уже добавлен **Android**. После `prepare:www` обновите нативный проект:

```powershell
npx cap sync
npm run cap:open:android
```

Если папки `android/` нет (новый клон):

```powershell
npx cap add android
npx cap sync
```

iOS (на Mac):

```powershell
npx cap add ios
npx cap sync
npm run cap:open:ios
```

## API с backend

Задайте URL при **сборке** веба в AltaPens (`apps/web/.env.production` или `VITE_API_BASE_URL` в CI), затем снова `npm run prepare:www`.

## Автотесты

```powershell
npm test
```

## Структура

| Путь | Назначение |
|------|------------|
| `lib/paths.mjs` | Разрешение путей к AltaPens и `dist` |
| `lib/sync.mjs` | Копирование `dist` → `www` |
| `scripts/run-web-build.mjs` | `npm run build:web:mobile` в корне AltaPens |
| `scripts/sync-web.mjs` | CLI синхронизации |
| `test/` | Vitest |

В корне **AltaPens** должен быть скрипт `build:web:mobile` (`vite build --base ./`).
