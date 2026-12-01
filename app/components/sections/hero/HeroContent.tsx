"use client";

import { heroData } from "@/data/hero";
import HeroButtons from "./HeroButtons";
import SocialLinks from "./SocialLinks";

export default function HeroContent() {
  return (
    <div className="max-w-2xl">
      <p className="mb-6 text-sm font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
        {heroData.greeting}
      </p>

      <h1 className="text-balance mb-6 font-heading text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.06em] text-[var(--foreground)]">
        {heroData.name}
      </h1>

      <h2 className="mb-8 max-w-xl text-xl font-semibold leading-tight text-[var(--muted)] sm:text-2xl">
        {heroData.designation}
      </h2>

      <p className="max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
        {heroData.shortDescription}
      </p>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
        <HeroButtons />
      </div>
      <SocialLinks />
    </div>
  );
}
