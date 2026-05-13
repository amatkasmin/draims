import Link from "next/link";

type DraimsLogoProps = {
  /** Extra classes op de wrapper */
  className?: string;
  /** `prominent` = groter woordmerk (weinig gebruikt). `footer` = iets groter dan header, compacter dan prominent. */
  size?: "default" | "prominent" | "footer";
};

/**
 * Woordmerk + taps toelopende boog + tagline (zelfde uitvoering in header en footer).
 */
export function DraimsLogo({ className = "", size = "default" }: DraimsLogoProps) {
  const prominent = size === "prominent";
  const footer = size === "footer";
  const textSize = prominent
    ? "text-2xl sm:text-3xl md:text-[2.125rem] font-semibold"
    : footer
      ? "text-lg sm:text-xl md:text-[1.375rem] font-semibold"
      : "text-xl md:text-2xl font-semibold";
  const draimsTracking = prominent
    ? "tracking-[0.11em] md:tracking-[0.14em]"
    : footer
      ? "tracking-[0.1em] md:tracking-[0.12em]"
      : "tracking-[0.1em] md:tracking-[0.13em]";
  const wordmarkColor = "text-[#355233]";
  const taglineClass = prominent
    ? "text-center text-sm sm:text-[0.9375rem] md:text-base leading-snug tracking-[0.04em] text-[#55665a] whitespace-nowrap"
    : footer
      ? "text-center text-[0.6875rem] sm:text-xs md:text-sm leading-snug tracking-[0.04em] text-[#55665a] whitespace-nowrap"
      : "text-center text-[0.6875rem] sm:text-[0.72rem] md:text-xs leading-snug tracking-[0.04em] text-[#55665a] whitespace-nowrap";
  const arcClass = prominent ? "h-[13px]" : "h-[11px]";

  return (
    <Link
      href="/"
      className={`group inline-flex flex-col items-center font-sans ${className}`}
    >
      <div
        className={`flex w-fit flex-col items-center ${prominent ? "gap-y-1" : "gap-y-[3px]"}`}
      >
        <span
          className={`${textSize} ${wordmarkColor} ${draimsTracking} text-center leading-none whitespace-nowrap`}
        >
          DRAIMS
        </span>
        <svg
          className={`block ${arcClass} w-full shrink-0 text-[#355233]`}
          viewBox="0 0 100 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M 2.5 7.92 Q 50 1.15 97.5 7.92 L 97.5 8.02 Q 50 4.55 2.5 8.02 Z"
            fill="currentColor"
            opacity="0.86"
          />
        </svg>
        <span className={taglineClass}>Ontdek, beleef, geniet</span>
      </div>
    </Link>
  );
}
