"use client";

import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { useState } from "react";
import { faqItems } from "@/data/faq";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <LayoutGroup>
      <div className="faq-list">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;

          return (
            <m.article className="faq-item" layout key={item.question}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={isOpen ? answerId : undefined}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  <m.span className="faq-symbol" aria-hidden="true" animate={{ rotate: isOpen ? 45 : 0 }}>
                    +
                  </m.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <m.div
                    className="faq-answer"
                    id={answerId}
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ height: { duration: 0.45 }, opacity: { duration: 0.25 } }}
                  >
                    <p>{item.answer}</p>
                  </m.div>
                ) : null}
              </AnimatePresence>
            </m.article>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
