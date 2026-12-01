"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { siteData } from "@/data/site";

import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("/#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = document.querySelectorAll<HTMLElement>("section[id]");

      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;

        if (window.scrollY >= top && window.scrollY < bottom) {
          setActiveSection(`/#${section.id}`);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -70 }}
        animate={{ y: 0 }}
        className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "border-b border-[var(--border)] bg-[var(--background)] shadow-[0_18px_55px_-38px_var(--shadow)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-6 px-6">
          <Link href="/#home" className="font-heading text-2xl font-bold tracking-tight text-[var(--foreground)]">
            {siteData.logo}
          </Link>

          <DesktopNav activeSection={activeSection} />

          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <a
              href={siteData.resumePath}
              className="rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] px-5 py-2.5 text-sm font-bold text-[#24142a] shadow-[0_12px_30px_-18px_var(--primary)] transition duration-300 hover:scale-[1.03]"
            >
              {siteData.resumeLabel}
            </a>
          </div>

          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2 text-[var(--foreground)] transition duration-300 hover:scale-[1.03] hover:border-[var(--accent)] md:hidden"
          >
            <Menu size={28} />
          </button>
        </div>
      </motion.header>

      <MobileNav
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
