"use client";

import { motion } from "framer-motion";

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mx-auto mb-16 max-w-3xl text-center"
    >
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2 className="font-heading text-[clamp(2.5rem,4vw,4rem)] font-bold leading-[1.05] tracking-[-0.04em] text-[var(--foreground)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-6 text-base leading-7 text-[var(--muted)] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
