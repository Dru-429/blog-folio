"use client";

import {
  Bottom,
  Left,
  Right,
  Top,
  type HighlightPosition,
  type ProjectHighlight,
} from "@/data/Project";
import { Caveat } from "next/font/google";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
});

const PAD = 110;
const LABEL_CHAR_W = 7.2;
const LABEL_H = 24;
const ARROW_OUTWARD = 72;
const CURVE_BULGE = 22;
const STAGGER_MS = 100;
const DRAW_MS = 520;
const FADE_MS = 280;

type Rect = { x: number; y: number; width: number; height: number };

type HighlightArrowLayout = {
  text: string;
  path: string;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "middle" | "end";
};

function alongSlot(indexOnSide: number, totalOnSide: number) {
  if (totalOnSide <= 1) return 0.5;
  return (indexOnSide + 1) / (totalOnSide + 1);
}

function clampLabelToViewport(
  label: Rect,
  svgLeft: number,
  svgTop: number,
  margin = 12,
): Rect {
  const clientX = svgLeft + label.x;
  const clientY = svgTop + label.y;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let dx = 0;
  let dy = 0;
  if (clientX < margin) dx = margin - clientX;
  if (clientX + label.width > vw - margin) dx = vw - margin - (clientX + label.width);
  if (clientY < margin) dy = margin - clientY;
  if (clientY + label.height > vh - margin) dy = vh - margin - (clientY + label.height);
  return { ...label, x: label.x + dx, y: label.y + dy };
}

function buildArrowPath(sx: number, sy: number, ex: number, ey: number): string {
  const mx = (sx + ex) / 2;
  const my = (sy + ey) / 2;
  const dx = ex - sx;
  const dy = ey - sy;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * CURVE_BULGE;
  const cy = my + ny * CURVE_BULGE;

  const angle = Math.atan2(ey - cy, ex - cx);
  const head = 9;
  const wing = 0.55;
  const hx1 = ex - head * Math.cos(angle - wing);
  const hy1 = ey - head * Math.sin(angle - wing);
  const hx2 = ex - head * Math.cos(angle + wing);
  const hy2 = ey - head * Math.sin(angle + wing);

  return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey} M ${ex} ${ey} L ${hx1} ${hy1} M ${ex} ${ey} L ${hx2} ${hy2}`;
}

function sideCounts(highlights: ProjectHighlight[]) {
  const counts: Record<HighlightPosition, number> = {
    [Left]: 0,
    [Right]: 0,
    [Top]: 0,
    [Bottom]: 0,
  };
  for (const h of highlights) counts[h.position] += 1;
  return counts;
}

function sideIndices(highlights: ProjectHighlight[]) {
  const totals = sideCounts(highlights);
  const seen: Record<HighlightPosition, number> = {
    [Left]: 0,
    [Right]: 0,
    [Top]: 0,
    [Bottom]: 0,
  };
  return highlights.map((h) => {
    const index = seen[h.position];
    seen[h.position] += 1;
    return { index, total: totals[h.position] };
  });
}

function layoutForHighlight(
  { text, position }: ProjectHighlight,
  slot: { index: number; total: number },
  width: number,
  height: number,
  clampViewport: boolean,
  svgLeft: number,
  svgTop: number,
): HighlightArrowLayout {
  const along = alongSlot(slot.index, slot.total);
  const labelW = Math.max(52, text.length * LABEL_CHAR_W);
  const outward = ARROW_OUTWARD;

  let sx: number;
  let sy: number;
  let lx: number;
  let ly: number;
  let textAnchor: "start" | "middle" | "end" = "middle";

  switch (position) {
    case Top:
      sx = PAD + width * along;
      sy = PAD;
      lx = sx - labelW / 2;
      ly = PAD - outward - LABEL_H;
      break;
    case Bottom:
      sx = PAD + width * along;
      sy = PAD + height;
      lx = sx - labelW / 2;
      ly = PAD + height + outward;
      break;
    case Left:
      sx = PAD;
      sy = PAD + height * along;
      lx = PAD - outward - labelW;
      ly = sy - LABEL_H / 2;
      textAnchor = "end";
      break;
    case Right:
      sx = PAD + width;
      sy = PAD + height * along;
      lx = PAD + width + outward;
      ly = sy - LABEL_H / 2;
      textAnchor = "start";
      break;
  }

  if (clampViewport) {
    const clamped = clampLabelToViewport({ x: lx, y: ly, width: labelW, height: LABEL_H }, svgLeft, svgTop);
    lx = clamped.x;
    ly = clamped.y;
  }

  const ex = textAnchor === "end" ? lx + labelW : textAnchor === "start" ? lx : lx + labelW / 2;
  const ey = ly + LABEL_H / 2;

  return {
    text,
    path: buildArrowPath(sx, sy, ex, ey),
    labelX: textAnchor === "middle" ? lx + labelW / 2 : textAnchor === "end" ? lx + labelW : lx,
    labelY: ly + LABEL_H * 0.78,
    textAnchor,
  };
}

function generateLayouts(
  highlights: ProjectHighlight[],
  width: number,
  height: number,
  cardEl: HTMLElement,
  clampViewport: boolean,
): HighlightArrowLayout[] {
  const cardRect = cardEl.getBoundingClientRect();
  const svgLeft = cardRect.left - PAD;
  const svgTop = cardRect.top - PAD;
  const slots = sideIndices(highlights);

  return highlights.map((h, i) =>
    layoutForHighlight(h, slots[i]!, width, height, clampViewport, svgLeft, svgTop),
  );
}

function HighlightArrowsOverlay({
  layouts,
  size,
  fading,
}: {
  layouts: HighlightArrowLayout[];
  size: { w: number; h: number };
  fading: boolean;
}) {
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    setDrawn(false);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setDrawn(true));
    });
    return () => cancelAnimationFrame(id);
  }, [layouts]);

  return (
    <svg
      className="pointer-events-none absolute z-50 overflow-visible"
      aria-hidden
      style={{
        left: -PAD,
        top: -PAD,
        width: size.w + PAD * 2,
        height: size.h + PAD * 2,
      }}
      viewBox={`0 0 ${size.w + PAD * 2} ${size.h + PAD * 2}`}
    >
      {layouts.map((item, i) => (
        <g key={`${item.text}-${i}`}>
          <path
            d={item.path}
            fill="none"
            stroke="var(--ink-dark)"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: drawn ? 0 : 1,
              opacity: fading ? 0 : drawn ? 0.88 : 0,
              transition: fading
                ? `opacity ${FADE_MS}ms ease`
                : `stroke-dashoffset ${DRAW_MS}ms cubic-bezier(0.4, 0, 0.2, 1) ${i * STAGGER_MS}ms, opacity 200ms ease ${i * STAGGER_MS}ms`,
            }}
          />
          <text
            className={caveat.className}
            x={item.labelX}
            y={item.labelY}
            textAnchor={item.textAnchor}
            fill="var(--ink-dark)"
            fontSize={17}
            style={{
              opacity: fading ? 0 : drawn ? 1 : 0,
              transition: fading
                ? `opacity ${FADE_MS}ms ease`
                : `opacity 320ms ease ${i * STAGGER_MS + DRAW_MS - 80}ms`,
            }}
          >
            {item.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function useProjectHighlightArrows(
  highlights: ProjectHighlight[],
  cardRef: RefObject<HTMLElement | null>,
) {
  const [active, setActive] = useState(false);
  const [fading, setFading] = useState(false);
  const [layouts, setLayouts] = useState<HighlightArrowLayout[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback(() => {
    if (highlights.length === 0) return;
    const el = cardRef.current;
    if (!el) return;
    if (fadeTimer.current) clearTimeout(fadeTimer.current);

    const { width, height } = el.getBoundingClientRect();
    const clampViewport = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const next = generateLayouts(highlights, width, height, el, clampViewport);

    setSize({ w: width, h: height });
    setLayouts(next);
    setFading(false);
    setActive(true);
  }, [cardRef, highlights]);

  const hide = useCallback(() => {
    setFading(true);
    fadeTimer.current = setTimeout(() => {
      setActive(false);
      setFading(false);
      setLayouts([]);
    }, FADE_MS + 40);
  }, []);

  const overlay =
    active && layouts.length > 0 && size.w > 0 ? (
      <HighlightArrowsOverlay layouts={layouts} size={size} fading={fading} />
    ) : null;

  return { show, hide, overlay };
}