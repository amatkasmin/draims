import Link from "next/link";
import { PROVINCES } from "@/lib/province-pages";
import type { BudgetTier } from "@/lib/uitjes-budget-data";
import { budgetIdeasForTier } from "@/lib/uitjes-budget-data";

type BudgetIdeasSectionProps = {
  tier: BudgetTier;
};

function tierLabel(tier: BudgetTier): string {
  if (tier === 25) return "€25";
  if (tier === 75) return "€75";
  return "€100";
}

export function BudgetIdeasSection({ tier }: BudgetIdeasSectionProps) {
  const ideas = budgetIdeasForTier(tier);

  return (
    <section className="space-y-4" aria-labelledby={`budget-ideas-${tier}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id={`budget-ideas-${tier}`} className="text-xl font-bold text-[#203223]">
          Activiteiten die passen bij ~{tierLabel(tier)}
        </h2>
        <p className="text-xs font-medium uppercase tracking-wide text-[#55665a]">Provincies klikbaar</p>
      </div>
      <p className="text-sm text-[#55665a] leading-relaxed">
        Indicatieve combinaties om te vergelijken — prijzen wijzigen per seizoen en aanbieder. Gebruik de
        provincie-links voor parkeer- en routecontext.
      </p>
      <ul className="space-y-4">
        {ideas.map((idea) => (
          <li
            key={idea.id}
            className="rounded-2xl border border-[#e6e1d8] bg-white p-5 shadow-sm"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#203223]">{idea.title}</h3>
              <span className="text-xs font-semibold text-[#355233]">{idea.typicalSpendLabel}</span>
            </div>
            <p className="mt-2 text-sm text-[#55665a] leading-relaxed">{idea.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {idea.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#e6e1d8] bg-[#fdfcfa] px-2.5 py-0.5 text-xs font-medium text-[#55665a]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {idea.provinceSlugs.map((slug) => {
                const p = PROVINCES[slug];
                return (
                  <Link
                    key={slug}
                    href={`/provincie/${slug}`}
                    className="inline-flex items-center rounded-full bg-[#355233]/10 px-3 py-1 text-xs font-semibold text-[#355233] hover:bg-[#355233]/15 hover:underline"
                  >
                    {p.name}
                  </Link>
                );
              })}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
