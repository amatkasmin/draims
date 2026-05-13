import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export type ThemeLineNavAccent = "wellness" | "budget" | "premium" | "deals" | "sand";

type ThemeLineNavLinkProps = {
  href: string;
  label: string;
  Icon: LucideIcon;
  /** Zachte achtergrond + rand; default = wit. */
  accent?: ThemeLineNavAccent;
  /** Mini-indicator (rechtsboven), o.a. voor trending-blok. */
  trendDot?: boolean;
  /** `compact` = lagere pill, kleinere iconen (trending / inspiration). */
  density?: "default" | "compact";
};

const ACCENT: Record<
  ThemeLineNavAccent,
  { card: string; icon: string }
> = {
  wellness: {
    card: "border-[#d4e0cb] bg-[#f2f6ec] hover:border-[#b8c9ad] hover:bg-[#edf3e6]",
    icon: "text-[#5a6e52] group-hover:text-[#4a5c44]",
  },
  budget: {
    card: "border-[#e4e2dc] bg-[#f5f5f2] hover:border-[#cfccc4] hover:bg-[#f0f0ec]",
    icon: "text-[#5f665c] group-hover:text-[#4d534a]",
  },
  premium: {
    card: "border-[#ebe4d8] bg-[#faf7f0] hover:border-[#dcd2c2] hover:bg-[#f5f0e8]",
    icon: "text-[#7a6f58] group-hover:text-[#635945]",
  },
  deals: {
    card: "border-[#e8dfc9] bg-[#f9f5eb] hover:border-[#d4c9a8] hover:bg-[#f5efe3]",
    icon: "text-[#8a7a52] group-hover:text-[#73653f]",
  },
  sand: {
    card: "border-[#e8dfd2] bg-[#f7f2ea] hover:border-[#d9cbb8] hover:bg-[#f3ebe0]",
    icon: "text-[#7d6e5a] group-hover:text-[#665844]",
  },
};

/** Éénregelige nav-knop met Lucide-lijnicoon — zelfde taal als themarij op `/uitjes`. */
export function ThemeLineNavLink({ href, label, Icon, accent, trendDot, density = "default" }: ThemeLineNavLinkProps) {
  const compact = density === "compact";
  const a = accent ? ACCENT[accent] : null;
  const cardClass = a
    ? `${a.card} shadow-sm`
    : "border-[#e6e1d8] bg-white shadow-sm hover:border-[#cfd4c9]";
  const iconClass = a
    ? `${a.icon}`
    : "text-[#7a8879] transition-colors group-hover:text-[#6b7a6f]";

  const pad = compact ? "px-3 py-2 gap-2 rounded-2xl" : "px-4 py-3 gap-3 rounded-[20px]";
  const iconSize = compact ? "h-3.5 w-3.5" : "h-5 w-5";
  const labelClass = compact
    ? "min-w-0 flex-1 text-sm font-medium leading-tight tracking-tight text-[#203223]"
    : "min-w-0 flex-1 text-[0.9375rem] font-semibold leading-snug tracking-tight text-[#203223]";
  const motion = compact
    ? "transition duration-150 ease-out hover:shadow-sm active:scale-[0.99]"
    : "transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.99]";

  return (
    <Link
      href={href}
      className={`group relative flex items-center overflow-hidden border ${pad} ${motion} ${cardClass}`}
    >
      {trendDot ? (
        <span
          className={`absolute rounded-full bg-[#355233]/35 ring-1 ring-white/80 ${compact ? "right-2 top-2 h-1 w-1" : "right-3 top-3 h-1.5 w-1.5 ring-2"}`}
          aria-hidden
        />
      ) : null}
      <Icon
        strokeWidth={1.35}
        className={`${iconSize} shrink-0 transition-transform duration-150 ease-out group-hover:scale-[1.03] ${iconClass}`}
        aria-hidden
      />
      <span className={labelClass}>{label}</span>
    </Link>
  );
}
