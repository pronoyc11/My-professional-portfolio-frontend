import Link from "next/link";
import { cn } from "../../../lib/utils";
import type { NavItem } from "./types";

interface NavLinksProps {
  items: NavItem[];
  activeSection?: string;
  onClick?: () => void;
}

export default function NavLinks({
  items,
  activeSection,
  onClick,
}: NavLinksProps) {
  return (
    <>
      {items.map((item) => {
        const isActive = activeSection === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClick}
            className={cn(
              "relative py-2 text-sm transition duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[var(--primary)] after:transition-transform after:duration-300 hover:text-[var(--foreground)] hover:after:scale-x-100",
              isActive
                ? "font-semibold text-[var(--foreground)] after:scale-x-100"
                : "text-[var(--muted)]"
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
