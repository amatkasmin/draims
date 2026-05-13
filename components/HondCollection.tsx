import type { HondTipCategory } from "@/lib/hondvriendelijk-data";
import { tipsByCategory } from "@/lib/hondvriendelijk-data";
import { HondTipDisclosure } from "@/components/HondTipDisclosure";

const CATEGORY_LABEL: Record<HondTipCategory, string> = {
  wandelroutes: "Wandelroutes",
  hotels: "Hotels",
  restaurants: "Restaurants",
  pensions: "Pensions",
};

export function HondCollectionSection({ category }: { category: HondTipCategory }) {
  const tips = tipsByCategory(category);
  return (
    <section id={`hond-${category}`} className="scroll-mt-24 space-y-5" aria-labelledby={`heading-${category}`}>
      <header className="max-w-3xl space-y-2">
        <h2 id={`heading-${category}`} className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">
          {CATEGORY_LABEL[category]}
        </h2>
        <p className="text-sm leading-relaxed text-[#55665a]">
          <span className="font-medium text-[#203223]">{tips.length} redactionele tips.</span> Klap een tip open voor
          parkeerinfo en praktische tips — die gegevens zijn indicatief; controleer tarieven en regels ter plaatse.
        </p>
      </header>

      <div className="max-w-3xl space-y-3">
        {tips.map((tip) => (
          <HondTipDisclosure key={tip.id} tip={tip} />
        ))}
      </div>
    </section>
  );
}
