"use client";

import { Piece, PIECES } from "@/data/Writing";
import { Eye, Heart } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useState } from "react";

const NOTE_SNAP = { type: "spring" as const, stiffness: 380, damping: 34 };

const NOTE_CONTENT_EXIT_MS = 0.09;
const NOTE_CONTENT_ENTER_MS = 0.18;
const NOTE_CONTENT_STAGGER_MS = 20;
const NOTE_CONTENT_EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** 0 = title line; 1 = body (and meta rows), +20ms fade-in delay */
type NoteContentStagger = 0 | 1;

function noteContentShellVariants(reduced: boolean): Variants {
  if (reduced) {
    return {
      enter: { y: 0 },
      visible: { y: 0 },
      exit: { opacity: 1, y: 0 },
    };
  }
  return {
    enter: { y: 4 },
    visible: {
      y: 0,
      transition: { duration: NOTE_CONTENT_ENTER_MS, ease: NOTE_CONTENT_EASE_OUT },
    },
    exit: {
      opacity: 0,
      y: -4,
      transition: { duration: NOTE_CONTENT_EXIT_MS, ease: "easeIn" },
    },
  };
}

function noteContentLineVariants(reduced: boolean): Variants {
  if (reduced) {
    return {
      enter: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }
  return {
    enter: { opacity: 0 },
    visible: (tier: NoteContentStagger) => ({
      opacity: 1,
      transition: {
        delay: (tier * NOTE_CONTENT_STAGGER_MS) / 1000,
        duration: NOTE_CONTENT_ENTER_MS,
        ease: NOTE_CONTENT_EASE_OUT,
      },
    }),
  };
}

type Kind = "post" | "blog";

const rowGrid =
  "grid grid-cols-[minmax(0,1fr)_3.4rem_1.15rem] items-center gap-x-3 sm:grid-cols-[5.4rem_minmax(0,1fr)_3.4rem_1.15rem]";

export function Writing() {
  const [active, setActive] = useState<number | null>(null);
  const piece = active === null ? null : PIECES[active];

  return (
    <section className="mt-10 relative mb-32 " aria-labelledby="writing-heading">
      <h2 id="writing-heading" className="type-h2 relative text-ink-dark">
        <span className="hidden sm:absolute -left-10 " aria-hidden>
          ➜
        </span>
        <span className="underline underline-offset-2">Writing & posts</span>
        <span className="type-caption ml-2 text-ink">({PIECES.length})</span>
      </h2>

      <div className="heading-gap relative">
        <StickyNote piece={piece} />

        <div className={`${rowGrid} type-micro px-1 text-ink/70`}>
          <span className="hidden sm:block">/ date</span>
          <span>/ headline</span>
          <span className="text-center">/ type</span>
          <span />
        </div>

        <div>
          {PIECES.map((item, index) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              className={`${rowGrid} group relative top-1 min-h-[var(--line)] px-1 leading-line text-ink no-underline outline-none [.is-mono_&]:border-b [.is-mono_&]:border-ink/40`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-[-5px] inset-y-[3px] z-0 origin-left scale-x-0 bg-[linear-gradient(180deg,oklch(0.92_0.14_125),oklch(0.86_0.15_128))] transition-transform duration-[440ms] ease-in-out [clip-path:polygon(0_14%,1.5%_2%,40%_6%,98%_0,100%_18%,99%_62%,100%_94%,60%_100%,3%_92%,0_70%)] group-hover:scale-x-100 group-hover:-rotate-[0.3deg] group-focus-visible:scale-x-100 motion-reduce:transition-none"
              />
              <span className="relative z-[1] hidden items-center text-micro whitespace-nowrap text-ink transition-colors duration-150 group-hover:text-zinc-800 group-focus-visible:text-ink-dark sm:flex">
                <span className="mr-1.5 inline-block size-[5px] shrink-0 rounded-[1px] bg-current" />
                {item.date}
              </span>
              <span className="relative z-[1] truncate text-ink-dark group-hover:text-zinc-900 transition-all ease-in">{item.title}</span>
              <KindTag kind={item.kind} />
              <span className="relative z-[1] text-right text-ink transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-zinc-950 motion-reduce:transition-none">
                ↗
              </span>
            </a>
          ))}
        </div>

        {/* <p className="type-caption relative mt-(--line)">
          <a className="dotted-underline text-ink-dark " href="">
            View all writing →
          </a>
        </p> */}
      </div>
    </section>
  );
}

function KindTag({ kind }: { kind: Kind }) {
  const blog = kind === "blog";
  return (
    <span
      className={`relative z-[1] rounded px-1 text-center text-sm transition-colors duration-150 ${
        blog
          ? "border border-ink bg-ink text-paper group-hover:border-ink-dark group-hover:bg-ink-dark"
          : "border border-dashed border-ink text-ink group-hover:border-zinc-900 group-hover:text-zinc-800"
      }`}
    >
      {blog ? "Blog" : "Post"}
    </span>
  );
}

function NoteSparkle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden
    >
      <path
        d="M11 2v4M11 16v4M2 11h4M16 11h4M4.5 4.5l2.8 2.8M14.7 14.7l2.8 2.8M17.5 4.5l-2.8 2.8M7.3 14.7l-2.8 2.8"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StickyNotePreview({ piece, reduced }: { piece: Piece; reduced: boolean }) {
  const line = noteContentLineVariants(reduced);

  return (
    <>
      <motion.div variants={line} custom={0} className="flex items-start justify-between gap-2 pr-7">
        <StickyNoteBadge kind={piece.kind} />
        <time className="shrink-0 pt-0.5 text-[12px] leading-none text-[oklch(0.42_0.03_85)]">
          {piece.longDate}
        </time>
      </motion.div>

      <motion.p
        variants={line}
        custom={0}
        className="mt-3 line-clamp-2 text-[15px] leading-snug font-bold text-[oklch(0.28_0.03_85)]"
      >
        {piece.title}
      </motion.p>
      <motion.p
        variants={line}
        custom={1}
        className="mt-2.5 line-clamp-3 text-[13px] leading-normal text-[oklch(0.44_0.03_85)]"
      >
        {piece.excerpt}
      </motion.p>

      <motion.footer
        variants={line}
        custom={1}
        className="mt-auto relative flex shrink-0 items-center justify-between border-t border-[oklch(0.32_0.03_85/0.12)] text-[12px] text-[oklch(0.4_0.03_85)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Eye className="size-3.5 stroke-[1.75]" aria-hidden />
          {piece.meta}
        </span>
        <Heart className="size-3.5 stroke-[1.75] fill-red-400 absolute right-6" aria-hidden />
        <span className="inline-flex items-center gap-1.5">{piece.likes}</span>
      </motion.footer>
    </>
  );
}

function StickyNotePlaceholder({ reduced }: { reduced: boolean }) {
  const line = noteContentLineVariants(reduced);

  return (
    <>
      <motion.div variants={line} custom={0} className="flex items-start justify-between gap-2 pr-7">
        <span className="inline-block rounded-md bg-[oklch(0.32_0.03_85/0.35)] px-2 py-0.5 text-[13px] text-[oklch(0.5_0.03_85)]">
          Post
        </span>
        <span className="text-[12px] text-[oklch(0.48_0.03_85)]">—</span>
      </motion.div>
      <motion.p variants={line} custom={0} className="mt-3 line-clamp-2 text-[15px] leading-snug font-bold">
        Hover a headline to peek inside
      </motion.p>
      <motion.p
        variants={line}
        custom={1}
        className="mt-2.5 line-clamp-3 text-[13px] leading-normal text-[oklch(0.44_0.03_85)]"
      >
        A quick preview shows up here before you click.
      </motion.p>
      <motion.footer
        variants={line}
        custom={1}
        className="mt-auto flex shrink-0 items-center justify-between border-t border-[oklch(0.32_0.03_85/0.12)] pt-3 text-[12px] text-[oklch(0.48_0.03_85)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Eye className="size-3.5 stroke-[1.75]" aria-hidden />
          —
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Heart className="size-3.5 stroke-[1.75] fill-red-400" aria-hidden />
          —
        </span>
      </motion.footer>
    </>
  );
}

function StickyNoteBadge({ kind }: { kind: Kind }) {
  const blog = kind === "blog";
  return (
    <span
      className={`inline-block rounded-sm px-2 py-0.5 text-[13px] leading-tight ${
        blog
          ? "bg-[oklch(0.32_0.03_85)] text-[oklch(0.93_0.09_98)]"
          : "bg-[oklch(0.32_0.03_85)] text-[oklch(0.93_0.09_98)]"
      }`}
    >
      {blog ? "Blog" : "Post"}
    </span>
  );
}

function StickyNote({ piece }: { piece: Piece | null }) {
  const dragControls = useDragControls();
  const reducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [dragging, setDragging] = useState(false);
  const draggable = !reducedMotion;

  const snapBack = () => {
    animate(x, 0, NOTE_SNAP);
    animate(y, 0, NOTE_SNAP);
  };

  return (
    <aside
      className="absolute top-16 z-20 right-[calc(100%+var(--paper-margin)-0.5rem)] hidden w-[17.75rem] min-[1100px]:block"
      aria-hidden
    >
      <motion.div
        className="sticky-note relative flex h-[15.75rem] flex-col overflow-hidden rounded-2xl bg-[oklch(0.93_0.09_98)] px-5 pt-7 pb-5 text-[oklch(0.32_0.03_85)] shadow-[2px_8px_18px_oklch(0_0_0/0.18)] [border-bottom-right-radius:28px_10px]"
        style={{
          x,
          y,
          rotate: dragging ? 7 : 3,
          zIndex: dragging ? 40 : 20,
        }}
        transition={NOTE_SNAP}
        drag={draggable}
        dragControls={dragControls}
        dragListener={false}
        dragMomentum={false}
        dragElastic={0.12}
        onDragStart={() => setDragging(true)}
        onDragEnd={() => {
          setDragging(false);
          snapBack();
        }}
        whileDrag={{
          scale: 1.03,
          boxShadow: "4px 14px 26px oklch(0 0 0 / 0.22)",
        }}
      >
        <NoteSparkle className="relative -top-4 left-[94%] text-[oklch(0.38_0.03_85)] opacity-90" />
        <span
          className={`absolute -top-3 left-1/2 z-30 -translate-x-1/2 touch-none select-none ${draggable ? "cursor-grab active:cursor-grabbing" : ""}`}
          onPointerDown={(event) => {
            if (!draggable) return;
            event.preventDefault();
            dragControls.start(event);
          }}
        >
          <span
            className="block h-5 w-[4.5rem] rotate-[-2deg] bg-white/50 shadow-[0_1px_2px_oklch(0_0_0/0.14)]"
            aria-hidden
          />
        </span>
        <span
          className="absolute right-0 bottom-0 size-8 bg-[linear-gradient(135deg,oklch(0_0_0/0.14)_48%,transparent_49%)]"
          aria-hidden
        />

        <div className="relative z-10 flex min-h-0 flex-1 flex-col">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={piece?.title ?? "__placeholder__"}
              className="flex min-h-0 flex-1 flex-col"
              variants={noteContentShellVariants(!!reducedMotion)}
              initial="enter"
              animate="visible"
              exit="exit"
            >
              {piece ? (
                <StickyNotePreview piece={piece} reduced={!!reducedMotion} />
              ) : (
                <StickyNotePlaceholder reduced={!!reducedMotion} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </aside>
  );
}