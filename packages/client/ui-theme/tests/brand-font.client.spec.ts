/** The brand and code fonts remain 100% self-contained in the packaged Web application. */
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('offline brand font', () => {
  it('ships local Sora, IBM Plex Mono and JetBrains Mono WOFF2 faces with no remote imports', () => {
    const css = readFileSync(new URL('../src/styles/brand-font.css', import.meta.url), 'utf8')
    const fontPaths = [...css.matchAll(/url\(\.\/([^)]*\.woff2)\)/g)].map(match => match[1]!)
    expect(fontPaths).toEqual([
      'sora-latin-ext.woff2',
      'sora-latin.woff2',
      'jetbrains-mono-latin-ext.woff2',
      'jetbrains-mono-latin.woff2',
      'ibm-plex-mono-latin-400-normal.woff2',
      'ibm-plex-mono-latin-ext-400-normal.woff2',
      'ibm-plex-mono-latin-500-normal.woff2',
      'ibm-plex-mono-latin-ext-500-normal.woff2',
    ])
    for (const fontPath of fontPaths) {
      const font = readFileSync(new URL(`../src/styles/${fontPath}`, import.meta.url))
      expect(font.readUInt32BE(0), fontPath).toBe(0x774f4632)
    }
    expect(css).toContain("font-family: 'Sora'")
    expect(css).toContain('font-weight: 300 700')
    expect(css).toContain("font-family: 'JetBrains Mono'")
    expect(css).toContain("font-family: 'IBM Plex Mono'")
    expect(css).toContain('font-weight: 400 700')
    expect(css).toContain('font-style: normal')
    expect(css).not.toMatch(/url\(https?:/)
    expect(css).not.toContain('@import')
    expect(css).not.toContain('!important')
    const license = readFileSync(new URL('../src/styles/Montserrat-OFL.txt', import.meta.url), 'utf8')
    expect(license).toContain('SIL OPEN FONT LICENSE Version 1.1')
    const ibmLicense = readFileSync(new URL('../src/styles/IBM-Plex-Mono-OFL.txt', import.meta.url), 'utf8')
    expect(ibmLicense).toContain('SIL Open Font License, Version 1.1')
    const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')) as {
      files: string[]
      exports: Record<string, unknown>
    }
    expect(manifest.files).toContain('lib/styles')
    expect(manifest.exports['./brand-font.css']).toBe('./lib/styles/brand-font.css')
  })
})
