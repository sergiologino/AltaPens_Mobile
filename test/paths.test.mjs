import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, describe, expect, it } from 'vitest'
import { resolveAltaPensRoot, resolveWebDistDir, mobileRepoRoot } from '../lib/paths.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

describe('paths', () => {
  afterEach(() => {
    delete process.env.ALTA_PENS_ROOT
  })

  it('resolveWebDistDir joins apps/web/dist', () => {
    const fakeRoot = path.resolve('/x', 'AltaPens')
    const d = resolveWebDistDir(fakeRoot)
    expect(d.replace(/\\/g, '/')).toMatch(/apps\/web\/dist$/)
  })

  it('ALTA_PENS_ROOT overrides default', () => {
    const custom = path.resolve(path.sep === '\\' ? 'D:\\tmp\\alta' : '/tmp/custom-alta')
    process.env.ALTA_PENS_ROOT = custom
    expect(resolveAltaPensRoot()).toBe(custom)
  })

  it('mobileRepoRoot is parent of test/', () => {
    const root = mobileRepoRoot()
    expect(path.join(root, 'test', 'paths.test.mjs')).toBe(
      path.resolve(__dirname, 'paths.test.mjs'),
    )
  })
})
