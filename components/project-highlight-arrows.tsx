"use client";

import { Left, Right, Top, Bottom, type ProjectHighlight } from "@/data/Project";
import { Caveat } from "next/font/google";
import { useEffect, useRef, useState, type RefObject } from "react";

const caveat = Caveat({ subsets: ["latin"], weight: ["500", "600"] });

const PAD = 110;
const OUT = 72; // arrow length for left / right / bottom
const OUT_TOP = 40; // shorter arrow for the top
const GAP = 4; // space between arrow tip and text
const LABEL_H = 24;
const STAGGER = 100;
const DRAW = 520;
const FADE = 280;

type Layout = { text: string; path: string; x: number; y: number };

function arrowPath(sx: number, sy: number, ex: number, ey: number) {
  const len = Math.hypot(ex - sx, ey - sy) || 1;
  const cx = (sx + ex) / 2 - ((ey - sy) / len) * 22;
  const cy = (sy + ey) / 2 + ((ex - sx) / len) * 22;
  const a = Math.atan2(ey - cy, ex - cx);
  const head = (d: number) => `M ${ex} ${ey} L ${ex - 9 * Math.cos(a + d)} ${ey - 9 * Math.sin(a + d)}`;
  return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey} ${head(-0.55)} ${head(0.55)}`;
}

function buildLayouts(highlights: ProjectHighlight[], w: number, h: number, svgLeft: number) {
  const scale = Math.min(1, w / 320);
  const out = OUT * scale;
  const compact = window.matchMedia('(width < 640px)').matches;
  const positioned = highlights.map(highlight => ({
    ...highlight,
    position: compact
      ? highlight.position === Left ? Top : highlight.position === Right ? Bottom : highlight.position
      : highlight.position,
    inward: highlight.position === Right,
  }));
  const totals: Record<string, number> = {};
  const seen: Record<string, number> = {};
  positioned.forEach((p) => (totals[p.position] = (totals[p.position] ?? 0) + 1));

  return positioned.map(({ text, position, inward }): Layout => {
    const i = (seen[position] = (seen[position] ?? -1) + 1);
    const along = (i + 1) / (totals[position]! + 1);
    const lw = Math.max(52, text.length * 7.2);
    const horiz = position === Left || position === Right;

    const sx = horiz ? (position === Left ? PAD : PAD + w) : PAD + w * along;
    const sy = horiz ? PAD + h * along : position === Top ? PAD : PAD + h;

    // label box position (text is always centered in it)
    let lx: number, ly: number;
    if (position === Top) [lx, ly] = [sx - lw / 2, PAD - OUT_TOP - LABEL_H];
    else if (position === Bottom) [lx, ly] = [sx - lw / 2, PAD + h + out];
    else if (position === Left) [lx, ly] = [PAD - out - lw / 2, sy + GAP]; // text below the tip
    else [lx, ly] = [PAD + w + out - lw / 2, sy - GAP - LABEL_H]; // text above the tail

    // Keep labels visible on narrow screens, including desktop windows.
    lx = Math.min(Math.max(svgLeft + lx, 12), document.documentElement.clientWidth - 12 - lw) - svgLeft;

    // arrow tip: top-middle of text (left), bottom-middle of text (right)
    const ex = lx + lw / 2;
    const ey =
      position === Top ? ly + LABEL_H + GAP // tip just below the text
      : position === Bottom ? ly - GAP // tip just above the text
      : position === Left ? ly - GAP
      : ly + LABEL_H + GAP;
    // Leave room for an inward-pointing tip when the right label is clamped.
    const rightTip = Math.min(sx, ex - 32 * scale);
    const path = position === Right
      ? arrowPath(ex, ey, rightTip, sy)
      : inward ? arrowPath(ex, ey, sx, sy)
      : arrowPath(sx, sy, ex, ey);
    return { text, path, x: ex, y: ly + LABEL_H * 0.78 };
  });
}

function Overlay({ layouts, size, fading }: { layouts: Layout[]; size: { w: number; h: number }; fading: boolean }) {
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setDrawn(true), 30);
    return () => clearTimeout(id);
  }, []);

  const fadeOut = `opacity ${FADE}ms ease`;

  return (
    <svg
      className="pointer-events-none absolute z-50 overflow-visible"
      aria-hidden
      style={{ left: 0, top: 0, width: size.w, height: size.h }}
      viewBox={`${PAD} ${PAD} ${size.w} ${size.h}`}
    >
      {layouts.map((l, i) => (
        <g key={i}>
          <path
            d={l.path}
            fill="none"
            stroke="var(--ink-dark)"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: drawn ? 0 : 1,
              opacity: fading || !drawn ? 0 : 0.88,
              transition: fading
                ? fadeOut
                : `stroke-dashoffset ${DRAW}ms cubic-bezier(0.4,0,0.2,1) ${i * STAGGER}ms, opacity 180ms ease ${i * STAGGER}ms`,
            }}
          />
          <text
            className={caveat.className}
            x={l.x}
            y={l.y}
            textAnchor="middle"
            fill="var(--ink-dark)"
            fontSize={21}
            style={{
              opacity: fading || !drawn ? 0 : 1,
              transition: fading ? fadeOut : `opacity 200ms ease ${i * STAGGER + DRAW - 80}ms`,
            }}
          >
            {l.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function useProjectHighlightArrows(highlights: ProjectHighlight[], cardRef: RefObject<HTMLElement | null>) {
  const [state, setState] = useState<{ layouts: Layout[]; size: { w: number; h: number } } | null>(null);
  const [fading, setFading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const visible = state !== null;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !visible) return;
    const update = () => {
      const { width, height, left } = el.getBoundingClientRect();
      setState({ layouts: buildLayouts(highlights, width, height, left - PAD), size: { w: width, h: height } });
    };
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [cardRef, highlights, visible]);

  const show = () => {
    const el = cardRef.current;
    if (!el || !highlights.length) return;
    if (timer.current) clearTimeout(timer.current);

    const { width, height, left } = el.getBoundingClientRect();
    setState({ layouts: buildLayouts(highlights, width, height, left - PAD), size: { w: width, h: height } });
    setFading(false);
  };

  const hide = () => {
    setFading(true);
    timer.current = setTimeout(() => setState(null), FADE + 40);
  };

  const overlay = state && <Overlay layouts={state.layouts} size={state.size} fading={fading} />;

  return { show, hide, overlay };
}
