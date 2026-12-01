"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationData, educationSection } from "@/data/education";
import { Container } from "@/app/components/ui/container";
import { GlassCard } from "@/app/components/ui/glass-card";
import { SectionTitle } from "@/app/components/ui/section-title";

export default function Education() {
  return (
    <section id="education" className="py-28">
      <Container>
        <SectionTitle
          eyebrow={educationSection.eyebrow}
          title={educationSection.title}
          description={educationSection.description}
        />
        <div className="relative mx-auto max-w-3xl space-y-6 before:absolute before:left-5 before:top-2 before:h-full before:w-px before:bg-[var(--border)]">
          {educationData.map((item, index) => (
            <motion.div
              key={`${item.institution}-${item.duration}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              className="relative pl-14"
            >
              <span className="absolute left-0 top-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                <GraduationCap size={18} />
              </span>
              <GlassCard className="p-6">
                <p className="text-sm font-medium text-[var(--accent)]">{item.duration}</p>
                <h3 className="mt-2 font-heading text-xl font-bold text-[var(--foreground)]">{item.degree}</h3>
                <p className="mt-1 text-[var(--muted)]">{item.institution}</p>
                <p className="mt-4 leading-7 text-[var(--muted)]">{item.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
