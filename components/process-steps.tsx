"use client";

import { m, stagger } from "motion/react";

const steps = [
  ["01", "Lorem ipsum", "Lorem ipsum dolor sit amet, consectetur adipiscing elit."],
  ["02", "Dolor sit amet", "Aenean lacinia bibendum nulla sed consectetur."],
  ["03", "Consectetur", "Maecenas faucibus mollis interdum, donec sed odio dui."],
  ["04", "Adipiscing elit", "Cras justo odio, dapibus ac facilisis in, egestas eget quam."],
] as const;

const listVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: stagger(0.16),
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function ProcessSteps() {
  return (
    <m.ol
      className="process-list"
      variants={listVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {steps.map(([number, title, description]) => (
        <m.li className="process-item" variants={itemVariants} key={number}>
          <span>{number}</span>
          <div><h3>{title}</h3><p>{description}</p></div>
        </m.li>
      ))}
    </m.ol>
  );
}
