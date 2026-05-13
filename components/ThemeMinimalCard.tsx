import Link from "next/link";
import { Hotel, Leaf, PawPrint, Trees } from "lucide-react";

const ICON_MAP = {
  leaf: Leaf,
  paw: PawPrint,
  hotel: Hotel,
  trees: Trees,
} as const;

export type ThemeMinimalIcon = keyof typeof ICON_MAP;

export type ThemeMinimalCardProps = {
  href: string;
  icon: ThemeMinimalIcon;
  title: string;
  subtitle: string;
};

/** Witte themategel (volle gridcel, home en `/uitjes`). */
export function ThemeMinimalCard({ href, icon, title, subtitle }: ThemeMinimalCardProps) {
  const Icon = ICON_MAP[icon];

  return (
    <Link
      href={href}
      aria-label={`${title}: ${subtitle}`}
      className="group flex h-full min-w-0 w-full flex-col gap-1 overflow-hidden rounded-2xl border border-[#e6e1d8] bg-white p-2.5 pb-2 shadow-sm transition hover:border-[#cfd4c9] hover:shadow-md active:scale-[0.99] sm:gap-1.5 sm:p-3 sm:pb-2.5"
    >
      <div className="min-h-0 min-w-0">
        <Icon
          strokeWidth={1.35}
          className="h-3.5 w-3.5 shrink-0 text-[#7a8879]"
          aria-hidden
        />
        <h3 className="mt-1.5 break-words text-sm font-semibold leading-snug tracking-tight text-[#203223] sm:mt-2">
          {title}
        </h3>
        <p className="mt-1 break-words text-[0.6875rem] leading-snug text-[#55665a] line-clamp-2 sm:text-xs sm:line-clamp-3 sm:leading-relaxed">
          {subtitle}
        </p>
      </div>
      <span className="shrink-0 text-[0.6rem] font-medium tracking-wide text-[#9aa89a] transition-colors group-hover:text-[#7a8879] sm:text-xs">
        Bekijk →
      </span>
    </Link>
  );
}
