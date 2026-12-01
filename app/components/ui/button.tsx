import Link from "next/link";
import { cn } from "@/app/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  target?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({
  children,
  href,
  className,
  variant = "primary",
  target,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all duration-300 ease-out hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--highlight)]",
    variant === "primary" &&
      "bg-gradient-to-r from-[var(--primary)] to-[var(--primary-strong)] text-[#24142a] shadow-[0_16px_34px_-20px_var(--primary)] hover:brightness-105",
    variant === "secondary" &&
      "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--accent)] hover:bg-[var(--surface-strong)]",
    variant === "ghost" &&
      "text-[var(--muted)] hover:text-[var(--foreground)]",
    className
  );

  if (href) {
    return (
      <Link href={href} target={target} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={cn(classes, disabled && "cursor-not-allowed opacity-60")}>
      {children}
    </button>
  );
}
