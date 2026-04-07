import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { BubbleItem } from "../data/portfolio";

const categoryLabel: Record<BubbleItem["category"], string> = {
  project: "Project",
  place: "Place",
  photo: "Photo",
  milestone: "Milestone",
};

interface Props {
  item: BubbleItem | null;
  onClose: () => void;
}

export function BubbleModal({ item, onClose }: Props) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="bubble-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bubble-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.article
            className="bubble-modal-panel"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="bubble-modal-close" onClick={onClose} aria-label="Close">
              ×
            </button>
            <p className="bubble-modal-category">{categoryLabel[item.category]}</p>
            <h2 id="bubble-modal-title" className="bubble-modal-title">
              {item.title}
            </h2>
            {item.subtitle && <p className="bubble-modal-subtitle">{item.subtitle}</p>}
            {item.year && <p className="bubble-modal-year">{item.year}</p>}
            {item.image && (
              <div className="bubble-modal-image-wrap">
                <img src={item.image} alt="" />
              </div>
            )}
            <p className="bubble-modal-desc">{item.description}</p>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
