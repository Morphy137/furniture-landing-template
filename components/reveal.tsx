"use client";

import { m } from "motion/react";

export function Reveal({
  children,
  className,
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
    >
      {children}
    </m.div>
  );
}

export function RevealListItem({
  children,
  className,
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <m.li
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
    >
      {children}
    </m.li>
  );
}
