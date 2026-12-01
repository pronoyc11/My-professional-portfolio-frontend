import { cn } from "@/app/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]",
        className
      )}
    >
      {children}
    </span>
  );
}
