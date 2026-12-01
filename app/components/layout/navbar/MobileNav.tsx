"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navigationLinks } from "./navigation";
import { cn } from "../../../lib/utils";
import { siteData } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

interface MobileNavProps {
  isOpen: boolean;
  activeSection: string;
  onClose: () => void;
}

export default function MobileNav({
  isOpen,
  activeSection,
  onClose,
}: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-[#050818]/65 md:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex h-screen w-full flex-col border border-[var(--border)] bg-[var(--background)] p-7 shadow-[-24px_0_70px_-45px_var(--shadow)] md:hidden"
          >
            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="mb-8 ml-auto rounded-full p-2 text-[var(--muted)] transition hover:bg-[var(--surface-strong)] hover:text-[var(--foreground)]"
            >
              <X size={28} />
            </button>

            <div className="flex flex-col gap-6">
              {navigationLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "text-lg transition duration-300",
                    activeSection === item.href
                      ? "font-semibold text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  )}
                >
                  {item.label}
                </Link>
              ))}

              <a
                href={siteData.resumePath}
                className="mt-6 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] px-5 py-3 text-center text-sm font-bold text-[#24142a] transition hover:scale-[1.03]"
              >
                {siteData.resumeDownloadLabel}
              </a>
              <ThemeToggle />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
