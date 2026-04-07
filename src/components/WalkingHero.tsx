import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { bubbleItems, type BubbleItem } from "../data/portfolio";
import { PortfolioBubble } from "./PortfolioBubble";
import { BubbleModal } from "./BubbleModal";

type Phase = "intro" | "walking" | "interactive";

interface SpawnedBubble {
  item: BubbleItem;
  originXPct: number;
  originYPct: number;
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function WalkingHero() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [charXPct, setCharXPct] = useState(-14);
  const [bubbles, setBubbles] = useState<SpawnedBubble[]>([]);
  const [modalItem, setModalItem] = useState<BubbleItem | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const spawnedStep = useRef(0);
  const walkStart = useRef<number>(0);
  const rafWalk = useRef<number>(0);

  const items = bubbleItems;
  const walkDurationMs = Math.min(11000, 5200 + items.length * 650);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    pointerRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const onPointerLeave = useCallback(() => {
    pointerRef.current = null;
  }, []);

  const beginWalk = useCallback(() => {
    setPhase("walking");
    spawnedStep.current = 0;
    walkStart.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - walkStart.current;
      const t = Math.min(1, elapsed / walkDurationMs);
      const e = easeOutCubic(t);
      const x = lerp(-14, 112, e);
      setCharXPct(x);

      const n = items.length;
      const shouldHave = Math.min(n, Math.ceil(t * n));
      while (spawnedStep.current < shouldHave) {
        const item = items[spawnedStep.current];
        /** Trail from left side of figure: slightly behind current position */
        const bodyHalfPct = 3.2;
        const originXPct = x - bodyHalfPct - 1.2 - Math.random() * 1.5;
        const originYPct = 38 + Math.random() * 16;
        setBubbles((prev) => [...prev, { item, originXPct, originYPct }]);
        spawnedStep.current += 1;
      }

      if (t < 1) {
        rafWalk.current = requestAnimationFrame(step);
      } else {
        setPhase("interactive");
      }
    };

    rafWalk.current = requestAnimationFrame(step);
  }, [items, walkDurationMs]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafWalk.current);
  }, []);

  const skipToInteractive = useCallback(() => {
    cancelAnimationFrame(rafWalk.current);
    setCharXPct(112);
    setBubbles(
      items.map((item, i) => ({
        item,
        originXPct: 8 + ((i + 0.5) / items.length) * 84,
        originYPct: 32 + (i % 4) * 12 + Math.random() * 6,
      }))
    );
    setPhase("interactive");
  }, [items]);

  return (
    <section
      ref={heroRef}
      className="walking-hero"
      aria-labelledby="hero-heading"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="walking-hero-vignette" aria-hidden />

      <div className="walking-hero-copy">
        <h1 id="hero-heading" className="walking-hero-title">
          Walking through my work, places, and projects
        </h1>
        <p className="walking-hero-sub">
          Each bubble is a piece of my journey. Explore my work, experiences, and creative story.
        </p>
        {phase === "intro" && (
          <button type="button" className="walking-hero-cta" onClick={beginWalk}>
            Explore the bubbles
          </button>
        )}
        {phase !== "intro" && (
          <p className="walking-hero-hint">
            {phase === "walking"
              ? "Watch the trail form…"
              : "Bubbles are interactive — hover, nudge, and click to explore."}
          </p>
        )}
      </div>

      <div className="walking-hero-ground" aria-hidden />

      {/* Stylized figure — silhouette walking */}
      <motion.div
        className="walking-hero-figure-wrap"
        style={{ left: `${charXPct}%` }}
        animate={
          phase === "walking"
            ? { y: [0, -6, 0] }
            : phase === "intro"
              ? { y: 0 }
              : { y: 0 }
        }
        transition={
          phase === "walking"
            ? { repeat: Infinity, duration: 0.45, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      >
        <svg
          className="walking-hero-figure"
          viewBox="0 0 80 200"
          width="72"
          height="180"
          aria-hidden
        >
          <defs>
            <linearGradient id="fig-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(200, 220, 255, 0.95)" />
              <stop offset="100%" stopColor="rgba(120, 160, 220, 0.5)" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="28" rx="22" ry="24" fill="url(#fig-grad)" />
          <path
            d="M40 52 L40 118 M22 78 L58 78 M40 118 L28 188 M40 118 L52 188 M28 188 L18 198 M52 188 L62 198"
            stroke="url(#fig-grad)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </motion.div>

      <div className="walking-hero-bubbles" aria-live="polite">
        {bubbles.map((b, idx) => (
          <PortfolioBubble
            key={`${b.item.id}-${idx}`}
            item={b.item}
            originXPct={b.originXPct}
            originYPct={b.originYPct}
            interactive={phase === "interactive"}
            floating={phase === "interactive"}
            floatStaggerIndex={idx}
            onOpen={setModalItem}
            pointerRef={pointerRef}
          />
        ))}
      </div>

      <BubbleModal item={modalItem} onClose={() => setModalItem(null)} />

      <button type="button" className="walking-hero-skip" onClick={skipToInteractive}>
        Skip animation
      </button>
    </section>
  );
}
