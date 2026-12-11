import { TH_BG, TH_FG, TH_HL, TH_INK, pal, sm } from '@/lib/fall-palette'
import { themeCursor } from '@/lib/cursor'

export function applySiteTheme(time: number) {
  const t = time / 100
  const bg = pal(t, TH_BG)
  const fg = pal(t, TH_FG)
  const style = document.documentElement.style
  const properties = {
    '--desk': bg,
    '--paper': t < 0.36 ? `color-mix(in srgb, ${bg} 60%, #fff)` : `color-mix(in srgb, ${bg} 93%, ${fg})`,
    '--ink-dark': fg,
    '--ink': pal(t, TH_INK),
    '--highlight': pal(t, TH_HL),
    '--rule': `color-mix(in srgb, ${fg} 22%, transparent)`,
    '--paper-shadow': `rgb(0 0 0 / ${0.12 + sm(0.15, 0.75, t) * 0.3})`,
    '--site-cursor': themeCursor(fg, t < 0.36 ? 'oklch(1 0 0)' : 'oklch(0.18 0 0)'),
  }
  for (const [name, value] of Object.entries(properties)) style.setProperty(name, value)
}
