"use client";

import Image from "next/image";
import { m } from "motion/react";

const heroImage = "/visuals/study-hero.svg";

export function FocusHero() {
  return (
    <section className="focus-hero" id="inicio" aria-labelledby="hero-title">
      <div className="focus-hero-background" data-testid="hero-background">
        <Image
          src={heroImage}
          alt="Composición abstracta de planos arquitectónicos"
          fill
          priority
          loading="eager"
          sizes="100vw"
        />
      </div>

      <div className="focus-window-position">
        <m.figure
          className="focus-window"
          data-testid="hero-focus-window"
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        >
          <div className="focus-window-image">
            <Image
              src={heroImage}
              alt="Detalle ampliado de una composición abstracta"
              fill
              priority
              loading="eager"
              sizes="(max-width: 768px) 92vw, 84vw"
            />
          </div>
        </m.figure>
      </div>

      <m.div
        className="hero-message"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
      >
        <h1 id="hero-title">Lorem ipsum, dolor.</h1>
      </m.div>
    </section>
  );
}
