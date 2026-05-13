import Link from "next/link";

export type ThemeImageCardProps = {
  href: string;
  imageSrc: string;
  imageAlt: string;
  /** Klein label boven de titel, bijv. “Budget” of “Hondvriendelijk” */
  eyebrow: string;
  title: string;
  subtitle: string;
};

/**
 * Visuele kaart zoals op `/provincies`: foto, gradient, wit typografie onderaan.
 */
export function ThemeImageCard({ href, imageSrc, imageAlt, eyebrow, title, subtitle }: ThemeImageCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-[28px] border border-[#e6e1d8] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">{eyebrow}</p>
          <h3 className="mt-1 text-lg sm:text-xl font-semibold text-white leading-snug">{title}</h3>
          <p className="mt-2 text-sm text-white/85 line-clamp-2">{subtitle}</p>
          <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white">
            <span>Bekijk →</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
