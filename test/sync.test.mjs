import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { copyDistToWww } from '../lib/sync.mjs'

describe('copyDistToWww', () => {
  let tmpDist
  let tmpWww

  beforeEach(() => {
    tmpDist = fs.mkdtempSync(path.join(os.tmpdir(), 'ap-dist-'))
    tmpWww = fs.mkdtempSync(path.join(os.tmpdir(), 'ap-www-'))
    fs.writeFileSync(path.join(tmpDist, 'index.html'), '<html><body>t</body></html>', 'utf8')
    fs.mkdirSync(path.join(tmpDist, 'assets'), { recursive: true })
    fs.writeFileSync(path.join(tmpDist, 'assets', 'x.js'), 'void 0', 'utf8')
  })

  afterEach(() => {
    fs.rmSync(tmpDist, { recursive: true, force: true })
    fs.rmSync(tmpWww, { recursive: true, force: true })
  })

  it('copies dist into empty www', () => {
    copyDistToWww(tmpDist, tmpWww)
    expect(fs.readFileSync(path.join(tmpWww, 'index.html'), 'utf8')).toContain('t')
    expect(fs.existsSync(path.join(tmpWww, 'assets', 'x.js'))).toBe(true)
  })

  it('throws when index.html missing', () => {
    fs.rmSync(path.join(tmpDist, 'index.html'))
    expect(() => copyDistToWww(tmpDist, tmpWww)).toThrow(/index\.html/)
  })

  it('preserves .gitkeep in www when clearing', () => {
    fs.writeFileSync(path.join(tmpWww, '.gitkeep'), '', 'utf8')
    fs.writeFileSync(path.join(tmpWww, 'old.txt'), 'x', 'utf8')
    copyDistToWww(tmpDist, tmpWww)
    expect(fs.existsSync(path.join(tmpWww, '.gitkeep'))).toBe(true)
    expect(fs.existsSync(path.join(tmpWww, 'old.txt'))).toBe(false)
    expect(fs.existsSync(path.join(tmpWww, 'index.html'))).toBe(true)
  })
})
