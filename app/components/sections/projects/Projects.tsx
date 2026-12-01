"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import { projectsSection } from "@/data/projects";
import { projectService } from "@/services/project.service";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Container } from "@/app/components/ui/container";
import { GlassCard } from "@/app/components/ui/glass-card";
import { SectionTitle } from "@/app/components/ui/section-title";

export default function Projects() {
  const projects = projectService.getAllProjects();
  const sliderRef = useRef<HTMLDivElement>(null);

  function scrollProjects(direction: "left" | "right") {
    sliderRef.current?.scrollBy({
      left: direction === "right" ? 424 : -424,
      behavior: "smooth",
    });
  }

  return (
    <section id="projects" className="py-28">
      <Container>
        <SectionTitle
          eyebrow={projectsSection.eyebrow}
          title={projectsSection.title}
          description={projectsSection.description}
        />

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollProjects("left")}
            aria-label="Show previous projects"
            className="absolute left-0 top-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--shadow-elevated)] transition duration-300 hover:scale-[1.03] hover:border-[var(--accent)] md:flex"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => scrollProjects("right")}
            aria-label="Show next projects"
            className="absolute right-0 top-1/2 z-10 hidden h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-[var(--shadow-elevated)] transition duration-300 hover:scale-[1.03] hover:border-[var(--accent)] md:flex"
          >
            <ChevronRight size={20} />
          </button>
          <div
            ref={sliderRef}
            aria-label="Project slider"
            className="project-slider -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-5 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          >
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
              className="w-[88vw] flex-shrink-0 snap-start sm:w-[420px] lg:w-[400px]"
            >
              <GlassCard className="project-card group flex h-full min-h-0 w-full flex-col overflow-hidden transition duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/45 hover:shadow-[0_24px_60px_-35px_var(--primary)]">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--border)]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex min-h-0 flex-1 flex-col gap-5 p-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technology.slice(0, 3).map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-[var(--foreground)]">{project.title}</h3>
                    <p className="text-base leading-7 text-[var(--muted)]">{project.shortDescription}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap items-end gap-2">
                    <Button href={`/projects/${project.slug}`} variant="primary" className="min-h-11 px-4 text-xs sm:text-sm">
                      {projectsSection.detailButtonText} <ArrowUpRight size={16} />
                    </Button>
                    <Button href={project.github} target="_blank" variant="secondary" className="min-h-11 px-4 text-xs sm:text-sm">
                      <FaGithub size={16} /> {projectsSection.codeButtonText}
                    </Button>
                    {project.serverGithub && (
                      <Button href={project.serverGithub} target="_blank" variant="secondary" className="min-h-11 px-4 text-xs sm:text-sm">
                        <FaGithub size={16} /> {projectsSection.serverButtonText}
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.article>
          ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
