import Link from "next/link";
import { cn } from "@/app/lib/utils";

type SocialButtonProps = {
  href: string;
  label: string;
  children: React.ReactNode;
  className?: string;
};

export function SocialButton({ href, label, children, className }: SocialButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-[var(--muted)] transition duration-300 hover:scale-[1.03] hover:border-[var(--accent)] hover:bg-[var(--surface-strong)] hover:text-[var(--foreground)]",
        className
      )}
    >
      {children}
    </Link>
  );
}
