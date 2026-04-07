import { useState } from "react";
import { bubbleItems, type BubbleItem } from "../data/portfolio";
import { BubbleModal } from "./BubbleModal";

/** Accessible alternative when prefers-reduced-motion is on */
export function StaticHeroFallback() {
  const [modalItem, setModalItem] = useState<BubbleItem | null>(null);

  return (
    <section className="static-hero" aria-labelledby="static-hero-heading">
      <h1 id="static-hero-heading" className="static-hero-title">
        Walking through my work, places, and projects
      </h1>
      <p className="static-hero-sub">
        Each bubble is a piece of my journey. Below is the same content in a calm list — no motion required.
      </p>
      <ul className="static-hero-grid">
        {bubbleItems.map((item) => (
          <li key={item.id}>
            <button type="button" className="static-hero-card" onClick={() => setModalItem(item)}>
              <span className="static-hero-card-cat">{item.category}</span>
              <span className="static-hero-card-title">{item.title}</span>
              {item.subtitle && <span className="static-hero-card-sub">{item.subtitle}</span>}
            </button>
          </li>
        ))}
      </ul>
      <BubbleModal item={modalItem} onClose={() => setModalItem(null)} />
    </section>
  );
}
