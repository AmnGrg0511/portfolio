// Brand icon rendered from a simple-icons slug (path is 24x24).
// Resolved via src/lib/brand-icons.ts; unknown slugs render nothing.
import { brandIcons } from "@/lib/brand-icons";
import { cn } from "@/lib/cn";

// BrandIcon renders the brand mark when one exists; BrandMark falls back to
// a monogram badge (first letter) for items without an official icon, so
// nothing renders as a bare text chip.
export function BrandIcon({
  slug,
  size = 16,
  className,
}: {
  slug: string;
  size?: number;
  className?: string;
}) {
  const path = brandIcons[slug];
  if (!path) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}

export function BrandMark({
  slug,
  label,
  size = 13,
  className,
}: {
  slug?: string;
  label?: string;
  size?: number;
  className?: string;
}) {
  if (slug && brandIcons[slug]) return <BrandIcon slug={slug} size={size} className={className} />;
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[3px] border border-current font-mono leading-none",
        className
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.62) }}
    >
      {(label ?? slug ?? "?").charAt(0).toUpperCase()}
    </span>
  );
}
