import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** Корень репозитория Mobile_version. */
export function mobileRepoRoot() {
  return path.resolve(__dirname, '..')
}

/**
 * Корень монорепозитория AltaPens.
 * `ALTA_PENS_ROOT` — абсолютный путь, если AltaPens не в `../AltaPens`.
 */
export function resolveAltaPensRoot() {
  const env = process.env.ALTA_PENS_ROOT
  if (env?.trim()) {
    return path.resolve(env.trim())
  }
  return path.resolve(mobileRepoRoot(), '..', 'AltaPens')
}

export function resolveWebDistDir(altaRoot = resolveAltaPensRoot()) {
  return path.join(altaRoot, 'apps', 'web', 'dist')
}

export function resolveWwwDir(root = mobileRepoRoot()) {
  return path.join(root, 'www')
}
