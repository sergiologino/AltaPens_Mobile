import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { resolveAltaPensRoot } from '../lib/paths.mjs'

const root = resolveAltaPensRoot()
const pkg = path.join(root, 'package.json')

if (!fs.existsSync(pkg)) {
  console.error(
    `AltaPens не найден: ${root}\n` +
      'Задайте переменную окружения ALTA_PENS_ROOT на корень монорепозитория AltaPens.',
  )
  process.exit(1)
}

console.log(`[build:web] AltaPens root: ${root}`)

/**
 * URL API внутри APK: localhost/127.0.0.1 из .env.local — это устройство, не ПК → fetch падает.
 * Переопределение: ALTA_MOBILE_API_URL, иначе берём VITE_API_BASE_URL если не «локальный» хост.
 */
function resolveMobileApiBaseUrl() {
  const explicit = process.env.ALTA_MOBILE_API_URL?.trim()
  if (explicit) {
    return explicit
  }
  const vite = process.env.VITE_API_BASE_URL?.trim()
  if (vite) {
    const lower = vite.toLowerCase()
    if (
      lower.includes('localhost') ||
      lower.includes('127.0.0.1') ||
      lower.includes('0.0.0.0')
    ) {
      console.warn(
        `[build:web] VITE_API_BASE_URL=${vite} с телефона/эмулятора недоступен; подставляем публичный API.\n` +
          'Свой сервер: перед сборкой задайте ALTA_MOBILE_API_URL (например https://api... или http://10.0.2.2:8080 для эмулятора).',
      )
      return 'https://api.altapens.ru'
    }
    return vite
  }
  return 'https://api.altapens.ru'
}

const mobileApiBaseUrl = resolveMobileApiBaseUrl()
console.log(`[build:web] В bundle пойдёт VITE_API_BASE_URL=${mobileApiBaseUrl}`)

// Windows: без shell: true вызов npm.cmd часто падает молча (spawn error / status null) — www остаётся заглушкой.
const useShell = process.platform === 'win32'
const r = spawnSync('npm', ['run', 'build:web:mobile'], {
  cwd: root,
  stdio: 'inherit',
  shell: useShell,
  env: {
    ...process.env,
    VITE_API_BASE_URL: mobileApiBaseUrl,
    // Push: без Firebase в проекте не включать (см. apps/web native-push.ts).
    VITE_ENABLE_NATIVE_PUSH: process.env.VITE_ENABLE_NATIVE_PUSH ?? '',
  },
})

const code = r.status
if (code === null) {
  console.error('[build:web] Ошибка запуска npm:', r.error?.message ?? 'unknown')
  process.exit(1)
}
if (code !== 0) {
  console.error(`[build:web] npm завершился с кодом ${code}`)
}
process.exit(code ?? 1)
