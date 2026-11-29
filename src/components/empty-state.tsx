import { cn } from "@/lib/cn";

export function EmptyState({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-dashed border-border px-6 py-10 text-center",
        className
      )}
    >
      <p className="font-mono text-sm text-muted">{children}</p>
    </div>
  );
}
