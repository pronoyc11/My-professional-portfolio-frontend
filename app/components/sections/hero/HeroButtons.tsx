"use client";

import Link from "next/link";
import { FileDown, FolderKanban } from "lucide-react";
import { heroData } from "@/data/hero";
import { siteData } from "@/data/site";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">
      <a
        href={siteData.resumePath}
        className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] px-7 py-4 text-sm font-bold text-[#24142a] shadow-[0_16px_34px_-20px_var(--primary)] transition duration-300 hover:scale-[1.03]"
      >
        <FileDown size={18} />
        {heroData.resumeButtonText}
      </a>

      <Link
        href="/#projects"
        className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] px-7 py-4 text-sm font-bold text-[var(--foreground)] transition duration-300 hover:scale-[1.03] hover:border-[var(--accent)]"
      >
        <FolderKanban size={18} />
        {heroData.projectButtonText}
      </Link>
    </div>
  );
}
