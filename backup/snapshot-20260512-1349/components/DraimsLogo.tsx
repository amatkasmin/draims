import Link from "next/link";

type DraimsLogoProps = {
  /** Extra classes op de wrapper */
  className?: string;
  /** Footer-variant: iets groter woordmerk */
  variant?: "header" | "footer";
};

/**
 * Woordmerk + subtiele boog en blad — past bij Draims (groen, rustig).
 */
export function DraimsLogo({ className = "", variant = "header" }: DraimsLogoProps) {
  const textSize =
    variant === "footer"
      ? "text-2xl md:text-3xl font-semibold tracking-tight"
      : "text-xl md:text-2xl font-semibold tracking-tight";

  const textColor = variant === "footer" ? "text-[#355233]" : "text-[#203223]";

  return (
    <Link href="/" className={`group inline-flex flex-col items-start ${className}`}>
      <span className={`${textSize} ${textColor} leading-none`}>DRAIMS</span>
      <svg
        className={`mt-[5px] h-[11px] w-[4.75rem] md:w-[5.5rem] text-[#355233]`}
        viewBox="0 0 120 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        {/* Zachte boog onder het woord */}
        <path
          d="M2 9.5C22 4.5 48 3.5 72 6.5C90 8.5 104 8 118 6.5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Mini blaadje aan het eind van de boog */}
        <path
          d="M108 5.2C110.2 4.4 112.8 4.9 114.2 6.6C112.5 6.1 110.5 6.4 109 7.8C108.2 6.4 107.8 5.6 108 5.2Z"
          fill="#6b8c5a"
          opacity="0.95"
        />
        <path
          d="M110.5 6.8C111.8 7.6 112.6 8.9 112.8 10.2C111.4 9.1 110 8.8 108.8 9.2C109.6 8.2 110.1 7.4 110.5 6.8Z"
          fill="#8aab7a"
          opacity="0.75"
        />
      </svg>
    </Link>
  );
}
