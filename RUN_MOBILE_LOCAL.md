# Локальный запуск мобильной версии (Android Studio + эмулятор)

Проект: **Capacitor** в этой папке (`Mobile_version`), веб-сборка берётся из монорепозитория **AltaPens** (`npm run prepare:www`).

---

## Что установить

| Компонент | Назначение |
|-----------|------------|
| **Node.js** (LTS) + **npm** | сборка web и `cap sync` |
| **Android Studio** | SDK, эмулятор, Gradle |
| **JDK 17+** | встроенный JDK студии обычно достаточен (Gradle) |
| **AltaPens** рядом с `Mobile_version` или переменная **`ALTA_PENS_ROOT`** | исходники фронта для `prepare:www` |

---

## 1. Собрать веб и синхронизировать с Android

В **PowerShell** из каталога **`Mobile_version`**:

```powershell
cd E:\1_MyProjects\AltaCare\Mobile_version
npm install
npm run prepare:www
npx cap sync
```

- **`prepare:www`** — в корне AltaPens выполняется `build:web:mobile` (`vite` с `--base ./`), результат копируется в `www/`.
- Если AltaPens в другом месте:

  ```powershell
  $env:ALTA_PENS_ROOT="E:\путь\к\AltaPens"
  npm run prepare:www
  npx cap sync
  ```

После изменений во фронте снова: **`prepare:www`** → **`npx cap sync`**.

**Минимальная версия Android:** в проекте задано **minSdk 31** (Android 12 и новее). Образ эмулятора и устройство должны быть не ниже API 31.

---

## 2. Открыть проект в Android Studio

1. Запустите **Android Studio**.
2. **File → Open** → выберите папку **`android`** внутри **`Mobile_version`**  
   (путь вида `...\Mobile_version\android`, не корень `Mobile_version`).
3. Дождитесь **Gradle Sync** (первый раз — загрузка зависимостей). Пока идёт синхронизация или есть ошибки Gradle, кнопка **Run** часто **неактивна**.

Альтернатива из терминала (откроет Studio):

```powershell
cd E:\1_MyProjects\AltaCare\Mobile_version
npm run cap:open:android
```

### 2.1. Конфигурация приложения (чтобы была доступна кнопка Run)

Без выбранной **конфигурации запуска** и **модуля `app`** Android Studio не запускает приложение: зелёный треугольник серый или недоступен.

1. **Дождитесь успешного Gradle Sync**  
   Внизу окна: *Gradle sync finished* / в тулбаре нет красной ошибки. При сбое: **File → Sync Project with Gradle Files**, проверьте **JDK 17+** (**Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK**).

2. **Проверьте, что открыт именно проект `android`**  
   В окне проекта должен быть модуль **`app`** (не только папки без Gradle).

3. **Создайте или проверьте Run Configuration**  
   - Меню **Run → Edit Configurations…**  
   - Слева **Android App**: должна быть конфигурация (часто создаётся автоматически после sync).  
   - Если списка нет: **+ → Android App**, имя например **`app`**.  
   - Поле **Module:** выберите **`app`** (не `capacitor-android` и не пусто).  
   - **Launch:** *Default Activity* (или оставьте по умолчанию).  
   - **Apply** → **OK**.

4. **Выберите конфигурацию в тулбаре**  
   Слева от кнопки Run в выпадающем списке должно быть **`app`** (или имя, которое вы задали), не *Unnamed* и не пусто.

5. **Выберите устройство**  
   Справа от конфигурации — эмулятор (**Pixel API …**) или физическое устройство по USB (включите отладку по USB). Без устройства Run может быть недоступен.

После этого **Run** (▶) или **Shift+F10** должны работать.

### 2.2. В конфигурации пустое поле «Module» / в списке нет вариантов

Список модулей заполняется **только после успешной индексации Gradle-проекта**. Если **Module** пустой, IDE не видит модуль **`app`** — сначала нужно устранить это, а не подбирать конфигурацию вслепую.

**Проверьте по шагам:**

1. **Открыта правильная папка**  
   В Проводнике должны лежать рядом: `android\settings.gradle`, `android\app\build.gradle`, `android\app\src\...`.  
   Если вы открыли **`Mobile_version`** (без `android`) или только **`www`** — закройте проект (**File → Close Project**) и снова **File → Open** → укажите именно **`...\Mobile_version\android`**.

2. **Доверие проекту**  
   Если Studio спрашивала **Trust Project** — нажмите **Trust**, иначе Gradle может не запускаться.

3. **Gradle Sync без ошибок**  
   - Меню **File → Sync Project with Gradle Files** и дождитесь окончания.  
   - Вкладка **Build** внизу: не должно быть красных ошибок по Gradle.  
   - Окно **Build → Sync**: должно быть сообщение вроде *BUILD SUCCESSFUL* / *sync finished*.

4. **JDK для Gradle**  
   **File → Settings** (или **Android Studio → Settings** на macOS) → **Build, Execution, Deployment → Build Tools → Gradle** → **Gradle JDK:** выберите **JDK 17** или **Embedded JDK** (не «Project JDK» с пустым путём). Снова **Sync Project with Gradle Files**.

5. **Убедиться, что модуль виден в IDE**  
   Откройте **View → Tool Windows → Gradle** (или слоник слева). В дереве должны быть задачи вроде **`app`** → **Tasks** → **install**. Если дерева нет или оно пустое — sync всё ещё не прошёл (см. пункты 3–4).

6. **Кэш**  
   **File → Invalidate Caches… → Invalidate and Restart**. После перезапуска снова откройте папку **`android`** и дождитесь sync.

7. **Повторное открытие через `settings.gradle`**  
   **File → Open** → выберите файл **`android\settings.gradle`** (не только папку). Studio часто корректнее подхватывает многомодульный проект.

После того как в окне **Gradle** появился модуль **`app`**, снова зайдите в **Run → Edit Configurations → Android App** — в **Module** должен появиться пункт **`app`**.

**Запуск из командной строки (когда в Studio уже успешный sync):** в каталоге `android` после первой нормальной сборки обычно появляются **`gradlew`** / **`gradlew.bat`**. Тогда можно установить debug-сборку на подключённый эмулятор или устройство:

```powershell
cd E:\1_MyProjects\AltaCare\Mobile_version\android
.\gradlew.bat :app:installDebug
```

Если **`gradlew.bat` отсутствует**, не копируйте его вручную — сначала добейтесь **успешного Gradle Sync** в Android Studio для папки `android`; wrapper подтянется или создастся вместе с проектом. При необходимости снова **`npx cap sync`** из `Mobile_version` и повторное открытие проекта.

---

## 3. Эмулятор смартфона

1. **Tools → Device Manager** (или иконка телефона).
2. **Create Device** → модель (например Pixel) → **System Image** (API 34/35) → **Finish**.
3. В панели запуска сверху выберите этот **Virtual Device**.

---

## 4. Запуск приложения

1. Убедитесь, что выбран нужный эмулятор.
2. Нажмите **Run** (зелёный треугольник) или **Shift+F10**.

Приложение установится на эмулятор и откроется.

---

## 5. Backend на эмуляторе (опционально)

Эмулятор Android **не использует** `http://localhost:8080` хоста ПК. Чтобы ходить в API на машине, в **сборке web** задайте, например:

```env
VITE_API_BASE_URL=http://10.0.2.2:8080
```

(`10.0.2.2` — специальный адрес из эмулятора к `localhost` ПК.)

Задайте это в **`AltaPens/apps/web/.env.production`** или через переменные окружения на этапе `npm run build` / `prepare:www`, затем снова **`npm run prepare:www`** и **`npx cap sync`** в `Mobile_version`.

На **реальном устройстве** по Wi‑Fi используйте IP компьютера в локальной сети, например `http://192.168.1.10:8080` (и разрешите доступ в firewall).

---

## 6. Переменные окружения (справочно)

| Где | Переменная | Пример | Назначение |
|-----|------------|--------|------------|
| Перед `prepare:www` (Windows) | `ALTA_PENS_ROOT` | `E:\1_MyProjects\AltaCare\AltaPens` | корень монорепозитория AltaPens, если не рядом с `Mobile_version` |
| Сборка web в AltaPens | `VITE_API_BASE_URL` | `http://10.0.2.2:8080` для эмулятора | URL backend в бандле |
| Backend (на ПК) | `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `SERVER_PORT` | см. **`AltaPens/RUN_LOCAL.md`** | PostgreSQL и JWT |

---

## 7. Частые проблемы

| Симптом | Действие |
|---------|----------|
| В **Run Configuration** пустое **Module** / нет пунктов в списке | Раздел **2.2**: успешный **Gradle Sync**, JDK 17 для Gradle, открыт каталог **`android`**, окно **Gradle** должно показывать **`app`**. |
| Кнопка **Run** серая / недоступна | Дождаться **Gradle Sync**; **Run → Edit Configurations** → Android App → **Module: app**; в тулбаре выбрать эмулятор или устройство (раздел **2.1**). |
| Открыли `Mobile_version`, а не `android` | **File → Close Project** → **Open** папку **`...\Mobile_version\android`**. |
| Старый интерфейс в приложении | Снова `npm run prepare:www`, затем `npx cap sync`, затем Run. |
| На экране **логотип Capacitor** или «пустое» приложение | В `www/` ещё **нет** сборки из AltaPens (только заглушка). Выполните **`npm run prepare:www`** из `Mobile_version` (рядом должен быть `..\AltaPens` или задайте `ALTA_PENS_ROOT`), затем **`npx cap sync`** и снова **Run** в Studio. |
| В **`www/index.html`** ~1 КБ, нет папки **`assets`** | Сборка веба из AltaPens **не выполнилась** (на Windows это было из‑за вызова `npm` без `shell`). Обновите репозиторий `Mobile_version` или вручную: в **AltaPens** `npm run build:web:mobile`, затем в **Mobile_version** `npm run sync` и `npx cap sync`. После успешного шага `www/index.html` ≈ **2,5 КБ** и рядом **`assets/*.js`**. |
| **Duplicate class** `kotlin.*` в `kotlin-stdlib` и `kotlin-stdlib-jdk7/jdk8` | Разные версии артефактов Kotlin в зависимостях. В проекте задано выравнивание на **`kotlin_version` 1.9.25** в `android/variables.gradle` и `resolutionStrategy` в `android/build.gradle`. После обновления файлов — **Sync Gradle** и сборка снова. |
| Gradle / JDK | **Settings → Build → Gradle → Gradle JDK** — JDK 17+. |
| `invalid source release: 21` при сборке `:capacitor-android` | В корневом `android/build.gradle` задано принудительное **Java 17** для всех модулей (Capacitor 7 по умолчанию просит 21). Либо оставьте JDK 17 и этот фикс, либо поставьте **JDK 21** как Gradle JDK в Studio. |
| Нет папки `android/` | В `Mobile_version`: `npx cap add android`, затем `npx cap sync`. |

Больше контекста по монорепозиторию и БД: **`AltaPens/RUN_LOCAL.md`**.
