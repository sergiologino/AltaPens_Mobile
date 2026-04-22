import fs from 'node:fs'
import path from 'node:path'

/**
 * Очищает `wwwDir` (кроме `.gitkeep`) и копирует содержимое `distDir`.
 * @throws {Error} если нет `distDir/index.html`
 */
export function copyDistToWww(distDir, wwwDir) {
  const index = path.join(distDir, 'index.html')
  if (!fs.existsSync(index)) {
    throw new Error(`Нет сборки: ${index}`)
  }

  fs.mkdirSync(wwwDir, { recursive: true })

  for (const name of fs.readdirSync(wwwDir)) {
    if (name === '.gitkeep') continue
    fs.rmSync(path.join(wwwDir, name), { recursive: true, force: true })
  }

  for (const name of fs.readdirSync(distDir)) {
    const from = path.join(distDir, name)
    const to = path.join(wwwDir, name)
    fs.cpSync(from, to, { recursive: true })
  }
}
