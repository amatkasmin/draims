import Link from "next/link";
import type { HondTip, HondTipCategory } from "@/lib/hondvriendelijk-data";
import { tipsByCategory } from "@/lib/hondvriendelijk-data";

const CATEGORY_LABEL: Record<HondTipCategory, string> = {
  wandelroutes: "Wandelroutes",
  hotels: "Hotels",
  restaurants: "Restaurants",
  pensions: "Pensions",
};

function ParkingBadges({ parking }: { parking: HondTip["parking"] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {parking.map((p, i) => (
        <li
          key={`${p.label}-${i}`}
          className="inline-flex items-center rounded-full border border-[#ddd8cf] bg-[#f9f7f0] px-3 py-1 text-xs text-[#55665a]"
        >
          <span className="font-medium text-[#203223] mr-1.5">
            {p.paid === true ? "Betaald" : p.paid === false ? "Gratis" : "Variabel"}
          </span>
          <span>{p.label}</span>
        </li>
      ))}
    </ul>
  );
}

function TipCard({ tip }: { tip: HondTip }) {
  const provinceHref =
    tip.provinceSlug !== "anders" ? `/provincie/${tip.provinceSlug}` : "/provincies";

  return (
    <article
      id={`tip-${tip.id}`}
      className="scroll-mt-28 rounded-2xl border border-[#e6e1d8] bg-white p-5 shadow-sm flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#dbe6d1] px-3 py-1 text-xs font-semibold text-[#355233]">
          Trending · betaalbaar
        </span>
        <span className="rounded-full border border-[#e6e1d8] px-3 py-1 text-xs text-[#55665a]">
          {tip.priceBand === "€" ? "Budgetvriendelijk" : "Midden segment"}
        </span>
      </div>
      <h3 className="text-base md:text-lg font-semibold text-[#203223] leading-snug">{tip.title}</h3>
      <p className="text-sm text-[#55665a]">{tip.regionLabel}</p>
      <p className="text-sm text-[#203223]">{tip.trendingNote}</p>
      <ParkingBadges parking={tip.parking} />
      <p className="text-sm text-[#55665a] leading-relaxed">{tip.practicalTip}</p>
      <div className="mt-auto pt-2 flex flex-wrap gap-3 text-sm font-semibold">
        <Link href={provinceHref} className="text-[#355233] hover:underline">
          Provincie →
        </Link>
        <Link href={`/hondvriendelijk/${tip.category}`} className="text-[#355233] hover:underline">
          Meer over {CATEGORY_LABEL[tip.category].toLowerCase()} →
        </Link>
      </div>
    </article>
  );
}

export function HondCollectionSection({ category }: { category: HondTipCategory }) {
  const tips = tipsByCategory(category);
  return (
    <section className="space-y-6" aria-labelledby={`heading-${category}`}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <h2 id={`heading-${category}`} className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">
          {CATEGORY_LABEL[category]}
        </h2>
        <p className="text-sm text-[#55665a] max-w-xl">
          {tips.length} redactionele tips · parkeerinfo is indicatief — check tarieven ter plaatse.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {tips.map((tip) => (
          <TipCard key={tip.id} tip={tip} />
        ))}
      </div>
    </section>
  );
}
