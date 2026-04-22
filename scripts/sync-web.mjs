import fs from 'node:fs'
import path from 'node:path'
import {
  mobileRepoRoot,
  resolveAltaPensRoot,
  resolveWebDistDir,
  resolveWwwDir,
} from '../lib/paths.mjs'
import { copyDistToWww } from '../lib/sync.mjs'

const dist = resolveWebDistDir()
const www = resolveWwwDir()

try {
  copyDistToWww(dist, www)
} catch (e) {
  console.error(String(e?.message ?? e))
  console.error(`AltaPens: ${resolveAltaPensRoot()}`)
  console.error('Сначала в корне AltaPens: npm run build:web:mobile')
  process.exit(1)
}

const indexPath = path.join(www, 'index.html')
const indexHtml = fs.readFileSync(indexPath, 'utf8')
if (!indexHtml.includes('assets/') && !indexHtml.includes('/assets/')) {
  console.warn(
    '[sync] В www/index.html нет ссылок на assets/ — похоже на заглушку, а не на Vite-сборку. Запустите снова: npm run build:web',
  )
}
console.log(`Скопировано: ${dist} → ${www} (${indexPath}, ${fs.statSync(indexPath).size} байт)`)

const root = mobileRepoRoot()
for (const dir of ['android', 'ios']) {
  if (!fs.existsSync(path.join(root, dir))) {
    console.warn(`Подсказка: нет папки ${dir}/ — выполните: npx cap add ${dir}`)
  }
}
