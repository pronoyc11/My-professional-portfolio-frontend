import { cn } from "@/app/lib/utils";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function GlassCard({ children, className, id }: GlassCardProps) {
  return (
    <div
      id={id}
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--card)] shadow-[var(--shadow-raised)]",
        className
      )}
    >
      {children}
    </div>
  );
}
