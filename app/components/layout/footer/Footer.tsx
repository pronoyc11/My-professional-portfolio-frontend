"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { siteData } from "@/data/site";
import { Container } from "@/app/components/ui/container";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-[var(--muted)]">{siteData.copyright}</p>
        <Link
          href="/#home"
          aria-label={siteData.backToTopLabel}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition duration-300 hover:scale-[1.03] hover:border-[var(--accent)] hover:text-[var(--foreground)]"
        >
          <ArrowUp size={18} />
        </Link>
      </Container>
    </footer>
  );
}
