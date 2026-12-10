type Phase = 'idle' | 'near' | 'click' | 'click2'

type Trigger = Exclude<Phase, 'idle'>

export type Caption = {
  id: string
  trigger: Trigger
  at: number // ms after the trigger fires
  text: string
  x: number // % of the strip width (left edge)
  y: number // % of the strip height (top edge)
  w: number // px at the 768px reference width (scales with the strip)
  h: number // px at the 768px reference width (box height; capped so it stays in the black tear)
  z: number // stacking order within the strip; higher sits in front
  rotate: number // deg
  color: string
}

export type Expr = {
  sx: number
  sy: number
  top: number
  slant: number
  bot: number
  curve: number
}

const CAPTION_COLORS = {
  yellow: '#FFD93D',
  amber: '#FFB938',
  orange: '#FF9F45',
  pink: '#FF8FAB',
  mint: '#7FE5C4',
  sky: '#7CC8F5',
  lime: '#C2ED7F',
  cream: '#FFF3B0'
} as const

const C = CAPTION_COLORS

export const T = {
  W: 856,
  H: 826,
  head: '/assets/spider-sense/sense-0.webp',
  outline: '/assets/spider-sense/sense-1.png',
  eyes: [
    {
      cx: 355.0191250824357,
      cy: 336.15717740162677,
      rx: 49.558811394506456,
      ry: 29.950762653110097,
      ang: 43.894469756830915,
      sock: 'M306 263L301 297L293 297L293 278L289 296L289 330L297 359L294 346L294 323L301 324L307 354L316 370L329 382L341 389L357 394L370 394L383 390L401 375L415 353L415 347L410 336L400 321L384 305L349 278L331 261L321 259Z'
    },
    {
      cx: 500.657993384785,
      cy: 336.1753031973539,
      rx: 49.46472233877803,
      ry: 29.918299745294963,
      ang: -43.896895786232534,
      sock: 'M550 263L535 259L524 261L507 278L475 302L453 325L443 341L441 353L448 366L465 385L486 394L504 393L519 387L533 377L542 367L551 348L555 329L562 330L562 345L559 359L566 335L566 289L562 275L562 289L554 289Z'
    }
  ],
  bolts: [
    {
      src: '/assets/spider-sense/sense-2.png',
      width: 76,
      height: 171,
      x: 0.46448598130841123,
      y: -0.005326876513317198,
      w: 0.07102803738317758,
      cx: 0.5,
      cy: 0.0774818401937046
    },
    {
      src: '/assets/spider-sense/sense-3.png',
      width: 128,
      height: 158,
      x: 0.644626168224299,
      y: 0.056658595641646485,
      w: 0.11962616822429907,
      cx: 0.7044392523364486,
      cy: 0.13317191283292978
    },
    {
      src: '/assets/spider-sense/sense-4.png',
      width: 126,
      height: 125,
      x: 0.2366822429906542,
      y: 0.07869249394673124,
      w: 0.1177570093457944,
      cx: 0.2955607476635514,
      cy: 0.13922518159806296
    },
    {
      src: '/assets/spider-sense/sense-5.png',
      width: 155,
      height: 78,
      x: 0.7254672897196262,
      y: 0.23462469733656174,
      w: 0.14485981308411214,
      cx: 0.7978971962616822,
      cy: 0.27239709443099275
    },
    {
      src: '/assets/spider-sense/sense-6.png',
      width: 142,
      height: 77,
      x: 0.13574766355140186,
      y: 0.2532687651331719,
      w: 0.13271028037383178,
      cx: 0.20210280373831777,
      cy: 0.29055690072639223
    },
    {
      src: '/assets/spider-sense/sense-7.png',
      width: 145,
      height: 98,
      x: 0.7827102803738317,
      y: 0.3581113801452785,
      w: 0.13551401869158877,
      cx: 0.8504672897196262,
      cy: 0.40556900726392253
    },
    {
      src: '/assets/spider-sense/sense-8.png',
      width: 133,
      height: 120,
      x: 0.07570093457943924,
      y: 0.36561743341404357,
      w: 0.12429906542056075,
      cx: 0.1378504672897196,
      cy: 0.423728813559322
    }
  ],
  face: [
    0.5, 0.4043583535108959, 0.169392523364486, 0.2566585956416465
  ] as const
}

const SPIDEY_COMMENTS: Caption[] = [
  // PHASE 1: cursor enters the zone
  { id: 'n1', trigger: 'near', at: 0, text: 'uh... hello?', x: 1, y:32.5, w: 140, h: 34, z: 1, rotate: -3, color: C.yellow },
  { id: 'n2', trigger: 'near', at: 700, text: 'WAIT!', x: 65.6, y: 18.9, w: 90, h: 34, z: 2, rotate: 2, color: C.amber },
  { id: 'n3', trigger: 'near', at: 1400, text: 'is that... a cursor?', x: 70.1, y: 40.4, w: 170, h: 36, z: 3, rotate: -2, color: C.yellow },
  { id: 'n4', trigger: 'near', at: 2200, text: "getting closer", x: 5.7, y: 66.8, w: 180, h: 36, z: 4, rotate: 3, color: C.cream },
  { id: 'n5', trigger: 'near', at: 3000, text: 'Mann JUST relaxing here', x: 59.9, y: 66.9, w: 200, h: 40, z: 6, rotate: -1, color: C.lime },
  { id: 'n6', trigger: 'near', at: 3900, text: 'spidey-sense: tingling', x: 18.1, y: 21.1, w: 190, h: 36, z: 7, rotate: 2, color: C.sky },
  { id: 'n7', trigger: 'near', at: 4800, text: 'please. personal space.', x: 73, y: 20.1, w: 200, h: 40, z: 6, rotate: -2, color: C.mint },
  { id: 'n8', trigger: 'near', at: 5100, text: 'OK just dont click over my face', x: 38, y: 72.5, w: 200, h: 34, z: 7, rotate: 3, color: C.sky },

  // PHASE 2: first click on the face
  { id: 'c1', trigger: 'click', at: 0, text: 'DID YOU JUST CLICK MY FACE?!', x: 26, y: 6, w: 280, h: 40, z: 7, rotate: -2, color: C.orange },
  { id: 'c2', trigger: 'click', at: 900, text: 'ow?', x: 8, y: 60, w: 70, h: 32, z: 1, rotate: 3, color: C.pink },
  { id: 'c3', trigger: 'click', at: 1700, text: 'boundaries, buddy', x: 68, y: 56, w: 170, h: 36, z: 4, rotate: -2, color: C.mint },
  { id: 'c4', trigger: 'click', at: 2600, text: "...fine. Hi. I\'m Dhruv.", x: 5, y: 24, w: 210, h: 36, z: 3, rotate: -3, color: C.cream },
  { id: 'c5', trigger: 'click', at: 4700, text: 'relaxxx buddy', x: 20, y: 62, w: 210, h: 36, z: 5, rotate: 2, color: C.sky },
  { id: 'c6', trigger: 'click', at: 5800, text: 'you can stay. NO MORE CLICKS.', x: 65.6, y: 18.9, w: 200, h: 34,z: 7, rotate: -1, color: C.lime },

  // PHASE 3: second click (and every click after)
  { id: 'r1', trigger: 'click2', at: 0, text: "I'm just a friendly neighbourhood dev.", x: 30, y: 72.5, w: 300, h: 34, z: 1, rotate: -2, color: C.yellow }
]

export default SPIDEY_COMMENTS;
