"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Phase = "loading" | "revealing" | "done";

const STAGGER_MS = 140;
const REVEAL_MS = 580;

type SiteLoadContextValue = {
  phase: Phase;
  step: number;
  register: (index: number) => void;
};

const SiteLoadContext = createContext<SiteLoadContextValue | null>(null);

function useSiteLoad() {
  const ctx = useContext(SiteLoadContext);
  if (!ctx) {
    throw new Error("LoadRevealSection must be used within SiteLoadReveal");
  }
  return ctx;
}

export function SiteLoadReveal({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(() => (reducedMotion ? "done" : "loading"));
  const [step, setStep] = useState(() => (reducedMotion ? Number.MAX_SAFE_INTEGER : -1));
  const [maxIndex, setMaxIndex] = useState(0);

  const register = useCallback((index: number) => {
    setMaxIndex((prev) => Math.max(prev, index));
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let cancelled = false;

    const markReady = () => {
      void document.fonts?.ready?.finally(() => {
        if (cancelled) return;
        requestAnimationFrame(() => setPhase("revealing"));
      });
    };

    if (document.readyState === "complete") markReady();
    else window.addEventListener("load", markReady, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", markReady);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (phase !== "revealing") return;

    let i = 0;
    let staggerTimer: ReturnType<typeof setTimeout> | undefined;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const run = () => {
      setStep(i);
      if (i < maxIndex) {
        i += 1;
        staggerTimer = setTimeout(run, STAGGER_MS);
      } else {
        finishTimer = setTimeout(() => setPhase("done"), REVEAL_MS);
      }
    };

    run();

    return () => {
      if (staggerTimer) clearTimeout(staggerTimer);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [phase, maxIndex]);

  useEffect(() => {
    if (phase === "done") return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [phase]);

  const value = useMemo(
    () => ({ phase, step, register }),
    [phase, step, register],
  );

  return (
    <SiteLoadContext.Provider value={value}>
      {children}
      {phase !== "done" ? (
        <div
          className={cn(
            "site-load-blocker fixed inset-0 z-[10000] touch-none",
            phase === "loading" ? "bg-desk" : "bg-transparent",
          )}
          aria-busy={phase === "loading"}
          aria-label={phase === "loading" ? "Loading site" : "Preparing page"}
        />
      ) : null}
    </SiteLoadContext.Provider>
  );
}

export function LoadRevealSection({
  index,
  className,
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const { phase, step, register } = useSiteLoad();

  useLayoutEffect(() => {
    register(index);
  }, [index, register]);

  const revealed =
    phase === "done" || (phase === "revealing" && step >= index);

  return (
    <div
      className={cn("load-reveal-section", revealed && "load-reveal-section--in", className)}
      inert={!revealed ? true : undefined}
    >
      {children}
    </div>
  );
}
