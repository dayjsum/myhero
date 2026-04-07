import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { BubbleItem } from "../data/portfolio";

const sizeMap = { sm: 56, md: 72, lg: 96 } as const;

interface Props {
  item: BubbleItem;
  originXPct: number;
  originYPct: number;
  interactive: boolean;
  /** Subtle drift when the scene is in explore mode */
  floating?: boolean;
  floatStaggerIndex?: number;
  onOpen: (item: BubbleItem) => void;
  pointerRef: React.MutableRefObject<{ x: number; y: number } | null>;
}

export function PortfolioBubble({
  item,
  originXPct,
  originYPct,
  interactive,
  floating = false,
  floatStaggerIndex = 0,
  onOpen,
  pointerRef,
}: Props) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const nudgeX = useRef(0);
  const nudgeY = useRef(0);
  const velX = useRef(0);
  const velY = useRef(0);
  const rafRef = useRef<number>(0);

  const size = sizeMap[item.importance ?? "md"];

  const tick = useCallback(() => {
    if (!interactive) return;

    const el = rootRef.current;
    const ptr = pointerRef.current;
    if (!el || !ptr) {
      rafRef.current = requestAnimationFrame(tick);
      return;
    }

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = ptr.x - cx;
    const dy = ptr.y - cy;
    const dist = Math.hypot(dx, dy);
    const influence = 200;

    if (dist < influence && dist > 1) {
      const strength = ((influence - dist) / influence) * 0.08;
      velX.current -= (dx / dist) * strength;
      velY.current -= (dy / dist) * strength;
    }

    velX.current *= 0.92;
    velY.current *= 0.92;
    nudgeX.current += velX.current;
    nudgeY.current += velY.current;
    nudgeX.current *= 0.94;
    nudgeY.current *= 0.94;

    el.style.setProperty("--nx", `${nudgeX.current}px`);
    el.style.setProperty("--ny", `${nudgeY.current}px`);

    rafRef.current = requestAnimationFrame(tick);
  }, [interactive, pointerRef]);

  useEffect(() => {
    if (!interactive) {
      nudgeX.current = 0;
      nudgeY.current = 0;
      velX.current = 0;
      velY.current = 0;
      rootRef.current?.style.setProperty("--nx", "0px");
      rootRef.current?.style.setProperty("--ny", "0px");
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [interactive, tick]);

  return (
    <motion.div
      className={`portfolio-bubble-anchor${floating ? " portfolio-bubble-anchor--float" : ""}`}
      style={
        {
          left: `${originXPct}%`,
          top: `${originYPct}%`,
          "--float-delay": floatStaggerIndex,
        } as React.CSSProperties
      }
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
    >
      <button
        type="button"
        ref={rootRef}
        className={`portfolio-bubble portfolio-bubble--${item.category}`}
        style={{
          width: size,
          height: size,
          "--nx": "0px",
          "--ny": "0px",
        } as React.CSSProperties}
        onClick={() => onOpen(item)}
        aria-label={`Open: ${item.title}`}
      >
        <span className="portfolio-bubble-glass" aria-hidden />
        {item.image ? (
          <img className="portfolio-bubble-img" src={item.image} alt="" />
        ) : (
          <span className="portfolio-bubble-icon">{item.icon ?? defaultIcon(item.category)}</span>
        )}
        <span className="portfolio-bubble-title">{item.title}</span>
      </button>
    </motion.div>
  );
}

function defaultIcon(cat: BubbleItem["category"]): string {
  switch (cat) {
    case "project":
      return "◆";
    case "place":
      return "◎";
    case "photo":
      return "◇";
    case "milestone":
      return "✦";
    default:
      return "○";
  }
}
