export type Stops = [number, string][];
const sm = (a: number, b: number, x: number) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16));
export function pal(t: number, S: Stops): string {
  for (let i = 1; i < S.length; i++) {
    if (t <= S[i]![0] || i === S.length - 1) {
      const [p0, c0] = S[i - 1]!, [p1, c1] = S[i]!;
      const k = Math.min(1, Math.max(0, (t - p0) / (p1 - p0)));
      const a = hex(c0), b = hex(c1);
      return "rgb(" + a.map((v, j) => Math.round(v + (b[j]! - v) * k)).join() + ")";
    }
  }
  return S[0]![1];
}
export { sm };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const TICK: Stops = [[0, "#6fb4e6"], [.3, "#f0a040"], [.5, "#e5505e"], [.7, "#8a3fb0"], [.88, "#2a2a8a"], [1, "#12153a"]];
export const TOP: Stops = [[0, "#2f7fd8"], [.28, "#5b8fe0"], [.5, "#6a4fa8"], [.72, "#1d2a86"], [1, "#1d2a86"]];
export const BOT: Stops = [[0, "#aee0fa"], [.28, "#ffc98c"], [.5, "#ff7c6a"], [.72, "#2e4ab8"], [1, "#2e4ab8"]];
export const SUNC: Stops = [[0, "#ffe27a"], [.3, "#ffc24d"], [.55, "#ff6a30"], [1, "#ff6a30"]];
// whole-page theme (paper/desk/ink), driven by the same 0..1 value as the sky
export const TH_BG: Stops = [
  [0.0, "#f2f1ec"],   // warm off-white desk behind the notebook
  [0.12, "#f1f3fb"], [.25, "#ffcf9e"], [.36, "#926797"], [.55, "#3f2a66"],
  [.72, "#142447"], [.82, "#0a1a30"],
  [1, "#121212"],     // neutral near-black
];

export const TH_FG: Stops = [
  [0.0, "#2a1a14"],   // dark brown-black headings (Dhruv Sahoo, Projects)
  [0.12, "#14204a"], [.25, "#3b2014"], [.355, "#3b2014"], [.365, "#fff4ea"],
  [.72, "#e0e8ff"], [.82, "#cfe3f4"],
  [1, "#e1e5ff"],     // soft white text
];

export const TH_INK: Stops = [
  [0.0, "#2b3a8f"],   // indigo handwritten body text
  [0.12, "#092676"], [.25, "#a8350f"], [.355, "#611f09"], [.365, "#ffc1a3"],
  [.72, "#ffd84a"], [.82, "#bfe0ff"],
  [1, "#f5f5f5"],
];

export const TH_HL: Stops = [
  [0.0, "#1f8a3b"],    // deep green on the light paper
  [0.12, "#1f8a3b"],
  [.25, "#1a7a34"],    // slightly deeper on the peach dawn bg
  [.355, "#0e4d1f"],   // darkest, just before the flip (mirrors TH_INK)
  [.365, "#C3ED80"],   // flip to the bright highlighter on dark backgrounds
  [.55, "#C3ED80"],
  [.72, "#C3ED80"],
  [.82, "#C3ED80"],
  [1, "#C3ED80"],
];