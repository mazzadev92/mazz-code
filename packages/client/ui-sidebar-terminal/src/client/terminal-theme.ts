/** DSH defaults, MAZZ ANSI palettes, and application OSC colors for one xterm screen. */
import type { IDisposable, ITheme, Terminal } from '@xterm/xterm'

/* oxlint-disable typescript/no-non-null-assertion -- OSC widths/indices are checked; DSH defaults precede cursor reads. */
const ansiKeys = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white', 'brightBlack', 'brightRed', 'brightGreen', 'brightYellow', 'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite'] as const
const specialKeys = ['foreground', 'background', 'cursor'] as const

/** Sixteen-color ANSI palette keyed by xterm's standard slots. */
export type AnsiPalette = Readonly<Record<(typeof ansiKeys)[number], string>>

/** Default MAZZ Obsidian (dark) ANSI palette: copper, sage, champagne, and eucalyptus tones. */
export const MAZZ_ANSI_DARK: AnsiPalette = Object.freeze({
  black: '#0D1310',
  red: '#C98A62',
  green: '#94B89A',
  yellow: '#C9A57A',
  blue: '#6B8F7A',
  magenta: '#B89578',
  cyan: '#8FAEA0',
  white: '#D8CAB7',
  brightBlack: '#6B786F',
  brightRed: '#DCA078',
  brightGreen: '#AECFB3',
  brightYellow: '#DEC096',
  brightBlue: '#84A894',
  brightMagenta: '#D0AE90',
  brightCyan: '#A8C7B9',
  brightWhite: '#EBE5D8',
})

/** Default MAZZ Ivory (light) ANSI palette: deep copper, living green, ochre, and forest tones. */
export const MAZZ_ANSI_LIGHT: AnsiPalette = Object.freeze({
  black: '#121714',
  red: '#A87D54',
  green: '#2F674A',
  yellow: '#9A7449',
  blue: '#123C2C',
  magenta: '#7A5B43',
  cyan: '#3B6E5C',
  white: '#6E7A72',
  brightBlack: '#4A554E',
  brightRed: '#BF9066',
  brightGreen: '#428060',
  brightYellow: '#B28A5B',
  brightBlue: '#1C543E',
  brightMagenta: '#947258',
  brightCyan: '#508573',
  brightWhite: '#26302A',
})

/** Keep program color overrides separate from the DSH defaults used by OSC resets. */
export class TerminalTheme implements IDisposable {
  private defaults: ITheme = {}
  private readonly indexed = new Map<number, string>()
  private readonly special = new Map<(typeof specialKeys)[number], string>()
  private readonly subscriptions: IDisposable[]

  /**
   * Observe complete OSC commands without consuming xterm's queries or color handling.
   * @param terminal - opened emulator owned by the mounted screen.
   */
  constructor(private readonly terminal: Terminal) {
    const observe = (code: number, change: (data: string) => void): IDisposable =>
      terminal.parser.registerOscHandler(code, (data) => { change(data); return false })
    this.subscriptions = [
      observe(4, (data) => {
        const parts = data.split(';')
        for (let i = 0; i + 1 < parts.length; i += 2) {
          const index = colorIndex(parts[i]!)
          const color = oscColor(parts[i + 1]!)
          if (index !== undefined && color !== undefined) this.indexed.set(index, color)
        }
      }),
      observe(104, (data) => {
        if (data === '') this.indexed.clear()
        else for (const part of data.split(';')) {
          const index = colorIndex(part)
          if (index !== undefined) this.indexed.delete(index)
        }
        this.apply()
      }),
      ...specialKeys.flatMap((key, offset) => [
        observe(10 + offset, (data) => {
          for (const [i, part] of data.split(';').entries()) {
            const target = specialKeys[offset + i]
            const color = oscColor(part)
            if (target !== undefined && color !== undefined) this.special.set(target, color)
          }
        }),
        observe(110 + offset, () => { this.special.delete(key); this.apply() }),
      ]),
    ]
  }

  /**
   * Apply changed DSH colors without replacing application-defined palette entries.
   * @param background - resolved opaque DSH background.
   * @param foreground - resolved DSH text color.
   */
  update(background: string, foreground: string): void {
    if (this.defaults.background === background && this.defaults.foreground === foreground) return
    this.defaults = {
      ...(isDarkSurface(background) ? MAZZ_ANSI_DARK : MAZZ_ANSI_LIGHT),
      background, foreground, cursor: foreground, cursorAccent: background,
      selectionBackground: foreground, selectionForeground: background, selectionInactiveBackground: foreground,
    }
    this.apply()
  }

  /** Preferred cursor color after the initial DSH update, including OSC 12 overrides. */
  get cursor(): string { return this.special.get('cursor') ?? this.defaults.cursor! }

  /** Remove parser observers before the emulator is disposed. */
  dispose(): void { for (const subscription of this.subscriptions) subscription.dispose() }

  private apply(): void {
    const theme: ITheme = { ...this.defaults, ...Object.fromEntries(this.special) }
    for (const [index, color] of this.indexed) {
      if (index < ansiKeys.length) theme[ansiKeys[index]!] = color
      else (theme.extendedAnsi ??= [])[index - ansiKeys.length] = color
    }
    this.terminal.options.theme = theme
  }
}

/** Pick dark or light ANSI defaults from a resolved CSS `#hex` or `rgb()` background color. */
function isDarkSurface(value: string): boolean {
  const rgb = /^rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/iu.exec(value.trim())
  if (rgb !== null) {
    const luma = (0.2126 * Number(rgb[1]) + 0.7152 * Number(rgb[2]) + 0.0722 * Number(rgb[3])) / 255
    return luma < 0.5
  }
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/iu.exec(value.trim())
  if (hex !== null) {
    const raw = hex[1]!
    const full = raw.length === 3 ? raw.split('').map(c => c + c).join('') : raw
    const r = Number.parseInt(full.slice(0, 2), 16)
    const g = Number.parseInt(full.slice(2, 4), 16)
    const b = Number.parseInt(full.slice(4, 6), 16)
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5
  }
  return true
}

function colorIndex(value: string): number | undefined {
  return /^\d+$/u.test(value) && Number(value) < 256 ? Number(value) : undefined
}

// XParseColor hashes truncate channels; rgb: channels scale. CSS #rgb has different semantics.
function oscColor(value: string): string | undefined {
  const rgb = /^rgb:([\da-f]{1,4})\/([\da-f]{1,4})\/([\da-f]{1,4})$/iu.exec(value)
  let channels: string[]
  if (rgb !== null) {
    channels = rgb.slice(1)
    if (!channels.every(channel => channel.length === channels[0]!.length)) return
  } else {
    if (!/^#(?:[\da-f]{3}){1,4}$/iu.test(value)) return
    const width = (value.length - 1) / 3
    channels = [value.slice(1, width + 1), value.slice(width + 1, 2 * width + 1), value.slice(2 * width + 1)]
  }
  return `#${channels.map((channel) => {
    const n = rgb === null
      ? Number.parseInt(channel.padEnd(2, '0').slice(0, 2), 16)
      : Math.round(Number.parseInt(channel, 16) * 255 / (16 ** channel.length - 1))
    return n.toString(16).padStart(2, '0')
  }).join('')}`
}
