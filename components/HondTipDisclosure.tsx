"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { HondTip } from "@/lib/hondvriendelijk-data";

function ParkingBadges({ parking }: { parking: HondTip["parking"] }) {
  return (
    <ul className="mt-1 flex flex-wrap gap-2">
      {parking.map((p, i) => (
        <li
          key={`${p.label}-${i}`}
          className="inline-flex max-w-full items-center rounded-xl border border-[#e6e1d8] bg-[#fdfcfa] px-3 py-1.5 text-xs text-[#55665a] leading-snug"
        >
          <span className="shrink-0 font-semibold text-[#203223] mr-1.5">
            {p.paid === true ? "Betaald" : p.paid === false ? "Gratis" : "Variabel"}
          </span>
          <span className="min-w-0">{p.label}</span>
        </li>
      ))}
    </ul>
  );
}

function PriceBadge({ tip }: { tip: HondTip }) {
  if (tip.priceBand === "€") {
    return (
      <span className="shrink-0 rounded-full bg-[#dbe6d1] px-2.5 py-0.5 text-xs font-semibold text-[#355233]">
        Budget
      </span>
    );
  }
  return (
    <span className="shrink-0 rounded-full border border-[#e6e1d8] bg-[#fdfcfa] px-2.5 py-0.5 text-xs font-semibold text-[#55665a]">
      Midden · €€
    </span>
  );
}

export function HondTipDisclosure({ tip }: { tip: HondTip }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const provinceHref =
    tip.provinceSlug !== "anders" ? `/provincie/${tip.provinceSlug}` : "/provincies";

  useEffect(() => {
    const id = `tip-${tip.id}`;
    const sync = () => {
      if (typeof window === "undefined" || !ref.current) return;
      if (window.location.hash === `#${id}`) {
        ref.current.open = true;
        requestAnimationFrame(() => {
          ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [tip.id]);

  return (
    <details
      ref={ref}
      id={`tip-${tip.id}`}
      className="scroll-mt-28 group rounded-2xl border border-[#e6e1d8] bg-white shadow-sm open:shadow-md transition-shadow"
    >
      <summary className="cursor-pointer list-none p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <PriceBadge tip={tip} />
            </div>
            <h3 className="text-base font-semibold tracking-tight text-[#203223] leading-snug sm:text-lg">
              {tip.title}
            </h3>
            <p className="text-sm text-[#55665a]">{tip.regionLabel}</p>
            <p className="text-sm leading-relaxed text-[#203223] line-clamp-2">{tip.trendingNote}</p>
          </div>
          <span
            className="mt-1 shrink-0 text-[#355233] transition-transform group-open:rotate-180"
            aria-hidden
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="opacity-80">
              <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
            </svg>
          </span>
        </div>
      </summary>

      <div className="border-t border-[#f0ebe0] px-4 pb-5 pt-1 sm:px-5">
        <ParkingBadges parking={tip.parking} />
        <p className="mt-4 text-sm leading-relaxed text-[#55665a]">{tip.practicalTip}</p>
        <div className="mt-4">
          <Link
            href={provinceHref}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#355233] hover:underline"
          >
            Provincie <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </details>
  );
}
