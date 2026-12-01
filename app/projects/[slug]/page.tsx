import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projectService } from "@/services/project.service";
import { projectsSection } from "@/data/projects";
import { siteData } from "@/data/site";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Container } from "@/app/components/ui/container";
import { GlassCard } from "@/app/components/ui/glass-card";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectService.getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectService.getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      url: `${siteData.url}/projects/${project.slug}`,
      images: [project.image],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projectService.getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="pt-32">
      <Container className="pb-28">
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition duration-300 hover:text-[var(--foreground)]"
        >
          <ArrowLeft size={16} /> {projectsSection.backLinkText}
        </Link>

        <div className="grid gap-12 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-16">
          <aside className="hidden lg:block">
            <nav className="sticky top-32 border-l border-[var(--border)] pl-5" aria-label="Case study sections">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">On this page</p>
              <div className="grid gap-3 text-sm text-[var(--muted)]">
                <a href="#overview" className="transition duration-300 hover:text-[var(--foreground)]">Overview</a>
                <a href="#challenges" className="transition duration-300 hover:text-[var(--foreground)]">{projectsSection.challengesTitle}</a>
                <a href="#future-plans" className="transition duration-300 hover:text-[var(--foreground)]">{projectsSection.futurePlansTitle}</a>
              </div>
            </nav>
          </aside>

          <article className="min-w-0">
            <section id="overview" className="scroll-mt-28">
              <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_65px_-40px_var(--shadow)] sm:aspect-[16/7]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
              </div>

              <div className="mt-10 max-w-4xl">
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.technology.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
                <h1 className="max-w-4xl font-heading text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.05em] text-[var(--foreground)]">
                  {project.title}
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--muted)]">{project.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={project.live} target="_blank">
                    {projectsSection.liveButtonText} <ExternalLink size={16} />
                  </Button>
                  <Button href={project.github} target="_blank" variant="secondary">
                    {projectsSection.sourceButtonText} <FaGithub size={16} />
                  </Button>
                  {project.serverGithub && (
                    <Button href={project.serverGithub} target="_blank" variant="secondary">
                      {projectsSection.serverButtonText} <FaGithub size={16} />
                    </Button>
                  )}
                </div>
              </div>
            </section>

            <div className="mt-20 grid gap-6 lg:grid-cols-2">
              <GlassCard id="challenges" className="scroll-mt-28 p-7 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-[var(--foreground)]">
                  {projectsSection.challengesTitle}
                </h2>
                <ul className="mt-6 space-y-3 text-[var(--muted)]">
                  {project.challenges.map((item) => (
                    <li key={item} className="flex gap-3 leading-7">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
              <GlassCard id="future-plans" className="scroll-mt-28 p-7 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-[var(--foreground)]">
                  {projectsSection.futurePlansTitle}
                </h2>
                <ul className="mt-6 space-y-3 text-[var(--muted)]">
                  {project.futurePlans.map((item) => (
                    <li key={item} className="flex gap-3 leading-7">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          </article>
        </div>
      </Container>
    </main>
  );
}
