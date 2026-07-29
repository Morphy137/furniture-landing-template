"use client";

import { AnimatePresence, m, stagger } from "motion/react";
import { useEffect, useState } from "react";
import { ScrollLink } from "@/components/scroll-link";

const sections = [
  ["enfoque", "Lorem one"],
  ["inspiracion", "Lorem two"],
  ["materiales", "Lorem three"],
  ["proceso", "Lorem four"],
  ["preguntas", "Lorem five"],
] as const;

const menuVariants = {
  hidden: {
    clipPath: "inset(0 0 100% 0)",
    transition: {
      duration: 0.38,
      ease: [0.16, 1, 0.3, 1] as const,
      delayChildren: stagger(0.035, { from: "last" }),
    },
  },
  visible: {
    clipPath: "inset(0 0 0% 0)",
    transition: {
      duration: 0.42,
      ease: [0.16, 1, 0.3, 1] as const,
      delayChildren: stagger(0.08),
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14, ease: "easeOut" as const },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function SiteMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className={`site-menu${isOpen ? " is-open" : ""}`}>
      <button
        className="site-menu-trigger"
        type="button"
        aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
        aria-expanded={isOpen}
        aria-controls="site-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      <AnimatePresence>
        {isOpen ? (
          <m.nav
            id="site-navigation"
            key="site-navigation"
            aria-label="Navegación principal"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {sections.map(([targetId, label]) => (
              <m.div className="site-menu-item" variants={itemVariants} key={targetId}>
                <ScrollLink targetId={targetId} onClick={() => setIsOpen(false)}>
                  {label}
                </ScrollLink>
              </m.div>
            ))}
          </m.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
