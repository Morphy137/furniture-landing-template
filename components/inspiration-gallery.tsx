"use client";

import Image from "next/image";
import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Inspiration = {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

const inspirations: Inspiration[] = [
  {
    id: "alpha",
    title: "Lorem ipsum alpha",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.",
    image: "/visuals/study-alpha.svg",
    alt: "Estudio abstracto en tonos claros",
  },
  {
    id: "beta",
    title: "Lorem ipsum beta",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eu leo quam pellentesque ornare sem.",
    image: "/visuals/study-beta.svg",
    alt: "Estudio abstracto en tonos cálidos",
  },
  {
    id: "gamma",
    title: "Lorem ipsum gamma",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam quis risus eget urna mollis ornare vel eu leo.",
    image: "/visuals/study-gamma.svg",
    alt: "Estudio abstracto en tonos oscuros",
  },
];

export function InspirationGallery() {
  const [selected, setSelected] = useState<Inspiration | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;

    const opener = openerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      opener?.focus();
    };
  }, [selected]);

  return (
    <LayoutGroup id="inspiration-gallery">
      <div className="inspiration-grid">
        {inspirations.map((item) => (
          <m.button
            className="inspiration-card"
            type="button"
            key={item.id}
            layoutId={`card-${item.id}`}
            aria-haspopup="dialog"
            onClick={(event) => {
              openerRef.current = event.currentTarget;
              setSelected(item);
            }}
          >
            <m.span className="inspiration-card-image" layoutId={`image-${item.id}`}>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={
                  item.id === "alpha"
                    ? "(max-width: 768px) 110vw, (max-width: 1600px) 80vw, 88rem"
                    : "(max-width: 768px) 110vw, (max-width: 1600px) 40vw, 35rem"
                }
              />
            </m.span>
            <m.span className="inspiration-card-copy" layoutId={`copy-${item.id}`}>
              <strong>{item.title}</strong>
              <span>Lorem detail</span>
            </m.span>
          </m.button>
        ))}
      </div>

      <AnimatePresence>
        {selected ? (
          <m.div
            className="inspiration-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelected(null);
            }}
          >
            <m.article
              className="inspiration-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`inspiration-title-${selected.id}`}
              layoutId={`card-${selected.id}`}
            >
              <m.div className="inspiration-dialog-image" layoutId={`image-${selected.id}`}>
                <Image src={selected.image} alt={selected.alt} fill sizes="(max-width: 768px) 96vw, 68vw" />
              </m.div>
              <m.div className="inspiration-dialog-copy" layoutId={`copy-${selected.id}`}>
                <div>
                  <h3 id={`inspiration-title-${selected.id}`}>{selected.title}</h3>
                  <p>{selected.description}</p>
                </div>
                <button ref={closeButtonRef} type="button" onClick={() => setSelected(null)}>
                  Lorem close
                </button>
              </m.div>
            </m.article>
          </m.div>
        ) : null}
      </AnimatePresence>
    </LayoutGroup>
  );
}
