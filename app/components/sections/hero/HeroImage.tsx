"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { heroData } from "@/data/hero";

const tagPositions = [
  "left-[8%] top-[8%]",
  "right-[8%] top-[8%]",
  "right-[-12%] top-[43%]",
  "right-[7%] bottom-[8%]",
  "bottom-[-1%] left-1/2 -translate-x-1/2",
  "left-[-12%] top-[43%]",
];

export default function HeroImage() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[var(--primary)]/20 via-transparent to-[var(--accent)]/20 blur-2xl" />

      <div className="absolute left-1/2 top-1/2 z-10 aspect-square w-[min(78vw,420px)] -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="aspect-square h-full w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_30px_80px_-45px_var(--shadow)]"
        >
          <Image
            src={heroData.profileImage}
            alt={heroData.name}
            width={340}
            height={340}
            priority
            className="block aspect-square h-full w-full rounded-full object-cover object-[center_22%]"
          />
        </motion.div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 max-sm:hidden">
        {heroData.floatingTech.map((tech, index) => (
          <div key={tech} className={`absolute ${tagPositions[index]}`}>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: [0, index % 2 === 0 ? 5 : -5, 0],
                y: [0, index % 3 === 0 ? -7 : 7, 0],
              }}
              transition={{
                delay: index * 0.18,
                duration: 4.6 + index * 0.25,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="whitespace-nowrap rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--foreground)] shadow-[0_16px_40px_-24px_var(--shadow)]"
            >
              {tech}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
}
