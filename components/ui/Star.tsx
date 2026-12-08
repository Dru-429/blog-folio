import { useId, useMemo } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { SVGMotionProps, Variants } from "motion/react";

/**
 * Hand-drawn star icon (drop-in replacement for lucide-react's <Star />).
 *
 *  - Scribble-hatched yellow fill + double navy sketch outline
 *  - On hover / focus: the yellow gets brighter, the star tilts 15°, and three
 *    glow sticks pop out at the top-left and bottom-right.
 *
 * Needs: tailwindcss + motion (`npm i motion`).
 * The sparkles sit OUTSIDE the 0–100 viewBox (overflow-visible) so the star
 * keeps the exact `size` you pass in. Don't clip overflow on the parent.
 */

export interface StarProps
  extends Omit<
    SVGMotionProps<SVGSVGElement>,
    "width" | "height" | "fill" | "stroke" | "variants" | "initial" | "animate"
  > {
  /** Width & height in px (or any CSS length). Default 24. */
  size?: number | string;
  /** Navy sketch outline. */
  strokeColor?: string;
  /** Base yellow under the hatching. */
  fillColor?: string;
  /** Scribble hatching colour. */
  hatchColor?: string;
  /** Brighter yellow used on hover. */
  fillHoverColor?: string;
  /** Brighter hatching colour used on hover. */
  hatchHoverColor?: string;
  /** Colour of the hover glow sticks. */
  sparkleColor?: string;
  /** Tilt (deg) applied on hover. Default 15. */
  hoverRotate?: number;
  /** Keep the hover state on all the time (e.g. "selected"). */
  active?: boolean;
  /** Accessible label. If omitted the icon is aria-hidden. */
  title?: string;
}

/* ---------- tiny deterministic PRNG so SSR + client always match ---------- */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CX = 50;
const CY = 53;
const R_OUT = 43;
const R_IN = 19;
const TILT = -5; // resting tilt, gives the sketched, slightly-off-balance look

/** Wobbly star outline. Different seeds give slightly different "passes". */
function starPath(seed: number, wobble = 1.3) {
  const rnd = mulberry32(seed);
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const outer = k % 2 === 0;
    const ang = ((-90 + TILT + k * 36 + (rnd() - 0.5) * 3) * Math.PI) / 180;
    const r = (outer ? R_OUT : R_IN) + (rnd() - 0.5) * 2 * wobble;
    pts.push(`${(CX + Math.cos(ang) * r).toFixed(2)} ${(CY + Math.sin(ang) * r).toFixed(2)}`);
  }
  return `M${pts.join(" L")} Z`;
}

/** Diagonal scribble strokes that get clipped to the star. */
function hatchLines() {
  const rnd = mulberry32(7);
  const lines: { d: string; w: number; o: number }[] = [];
  const N = 46;
  for (let i = 0; i < N; i++) {
    const x = -30 + i * (150 / N) + (rnd() - 0.5) * 1.6;
    const x1 = x + 52 + (rnd() - 0.5) * 6;
    const t0 = rnd() * 0.12;
    const t1 = 1 - rnd() * 0.12;
    const ax = x + (x1 - x) * t0;
    const ay = 108 - 116 * t0;
    const bx = x + (x1 - x) * t1;
    const by = 108 - 116 * t1;
    const mx = (ax + bx) / 2 + (rnd() - 0.5) * 3;
    const my = (ay + by) / 2 + (rnd() - 0.5) * 3;
    lines.push({
      d: `M${ax.toFixed(1)} ${ay.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,
      w: 0.5 + rnd() * 0.7,
      o: 0.45 + rnd() * 0.5,
    });
  }
  return lines;
}

/** Three short curved sticks fanned out radially around `angleDeg`. */
function sparkleSticks(angleDeg: number, seed: number) {
  const rnd = mulberry32(seed);
  const spread = [-20, 0, 20];
  const r1 = [56, 55, 56];
  const r2 = [66, 70, 66];
  return spread.map((s, i) => {
    const a = ((angleDeg + s) * Math.PI) / 180;
    const bend = ((angleDeg + s + 90 + (rnd() - 0.5) * 20) * Math.PI) / 180;
    const x1 = CX + Math.cos(a) * r1[i];
    const y1 = CY + Math.sin(a) * r1[i];
    const x2 = CX + Math.cos(a) * r2[i];
    const y2 = CY + Math.sin(a) * r2[i];
    const qx = (x1 + x2) / 2 + Math.cos(bend) * 0.8;
    const qy = (y1 + y2) / 2 + Math.sin(bend) * 0.8;
    return {
      d: `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      dx: Math.cos(a) * 3,
      dy: Math.sin(a) * 3,
    };
  });
}

export default function Star({
  size = 24,
  strokeColor = "#1d2a4a",
  fillColor = "#fcd34d",
  hatchColor = "#f2a900",
  fillHoverColor = "#ffe14d",
  hatchHoverColor = "#ffb700",
  sparkleColor = "#fbbf24",
  hoverRotate = 15,
  active = false,
  title,
  className = "",
  ...rest
}: StarProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `star-wobble-${uid}`;
  const clipId = `star-clip-${uid}`;
  const reduce = useReducedMotion();

  const geo = useMemo(
    () => ({
      fill: starPath(1, 0.6),
      outlineA: starPath(11, 1.4),
      outlineB: starPath(23, 1.8),
      hatch: hatchLines(),
      topLeft: sparkleSticks(-135, 5),
      bottomRight: sparkleSticks(45, 9),
    }),
    []
  );

  const sticks = [
    ...geo.topLeft.map((s, i) => ({ ...s, delay: i * 0.045 })),
    ...geo.bottomRight.map((s, i) => ({ ...s, delay: 0.12 + i * 0.045 })),
  ];

  const t = (duration: number, delay = 0) =>
    reduce ? { duration: 0 } : { duration, delay, ease: [0.2, 0.8, 0.3, 1] as const };

  /* ---- variants (hover state flows from <motion.svg> to every child) ---- */
  const bodyV: Variants = {
    rest: { rotate: 0, transition: reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 18 } },
    hover: { rotate: hoverRotate, transition: reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 14 } },
  };
  const fillV: Variants = {
    rest: { fill: fillColor, transition: t(0.25) },
    hover: { fill: fillHoverColor, transition: t(0.25) },
  };
  const hatchV: Variants = {
    rest: { stroke: hatchColor, transition: t(0.25) },
    hover: { stroke: hatchHoverColor, transition: t(0.25) },
  };
  const stickV: Variants = {
    rest: { pathLength: 0, opacity: 0, x: 0, y: 0, transition: t(0.15) },
    hover: (c: { dx: number; dy: number; delay: number }) => ({
      pathLength: 1,
      opacity: 1,
      x: c.dx,
      y: c.dy,
      transition: t(0.3, c.delay),
    }),
  };

  return (
    <motion.svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      className={`cursor-pointer overflow-visible ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      initial="rest"
      animate={active ? "hover" : "rest"}
      whileHover="hover"
      whileFocus="hover"
      {...rest}
    >
      {title ? <title>{title}</title> : null}

      <defs>
        {/* roughens every edge so nothing looks vector-perfect */}
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <clipPath id={clipId}>
          <path d={geo.fill} />
        </clipPath>
      </defs>

      {/* star body: tilts on hover */}
      <motion.g
        variants={bodyV}
        style={{ transformBox: "fill-box", transformOrigin: "center" } as CSSProperties}
      >
        <g filter={`url(#${filterId})`}>
          <motion.path d={geo.fill} variants={fillV} />

          <g clipPath={`url(#${clipId})`} fill="none" strokeLinecap="round">
            {geo.hatch.map((l, i) => (
              <motion.path key={i} d={l.d} strokeWidth={l.w} opacity={l.o} variants={hatchV} />
            ))}
          </g>

          {/* double sketch outline: two slightly different passes */}
          <path
            d={geo.outlineA}
            stroke={strokeColor}
            strokeWidth={1.9}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d={geo.outlineB}
            stroke={strokeColor}
            strokeWidth={0.9}
            strokeLinejoin="round"
            strokeLinecap="round"
            opacity={0.9}
          />
        </g>
      </motion.g>

      {/* hover glow sticks: top-left + bottom-right (don't rotate with the star) */}
      <g
        className="pointer-events-none"
        stroke={sparkleColor}
        strokeWidth={3.2}
        strokeLinecap="round"
        fill="none"
        style={{ filter: `drop-shadow(0 0 2.5px ${sparkleColor})` }}
      >
        {sticks.map((s, i) => (
          <motion.path
            key={i}
            d={s.d}
            variants={stickV}
            custom={{ dx: s.dx, dy: s.dy, delay: s.delay }}
          />
        ))}
      </g>
    </motion.svg>
  );
}