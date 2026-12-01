"use client";

import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden py-28 sm:pt-36 sm:pb-32">
      <div className="hero-glow pointer-events-none absolute -left-24 top-12 -z-10 h-96 w-96 animate-pulse rounded-full bg-[var(--primary)]/10 blur-3xl" />
      <div className="hero-glow-secondary pointer-events-none absolute right-0 top-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-[var(--accent)]/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -48 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <HeroContent />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <HeroImage />
        </motion.div>
      </div>
    </section>
  );
}
