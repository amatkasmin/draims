import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { ThemeImageCard } from "@/components/ThemeImageCard";
import { HONDVRIENDELIJK_HUB_CARDS } from "@/lib/hondvriendelijk-hub-cards";

export const metadata: Metadata = {
  title: "Hondvriendelijke uitjes",
  description:
    "Wandelroutes, hotels, restaurants en pensions met je hond in Nederland — praktische tips en parkeerinfo op de themapagina's.",
};

export default function HondvriendelijkPage() {
  return (
    <SiteChrome>
      <div className="max-w-7xl mx-auto px-page py-10 md:py-14 space-y-10 md:space-y-12">
        <header className="max-w-3xl space-y-4">
          <h1 className="text-[1.625rem] md:text-[1.875rem] font-semibold tracking-tight text-[#203223] leading-snug">
            Hondvriendelijke uitjes
          </h1>
          <p className="text-base md:text-[1.0625rem] text-[#55665a] leading-relaxed">
            Kies een onderwerp via de kaarten hieronder. Concrete tips met parkeerlabels staan op de bijbehorende
            pagina — minder herhaling, één duidelijke plek per thema. Voor regio-overzicht:{" "}
            <Link href="/provincies" className="font-semibold text-[#355233] hover:underline">
              alle provincies
            </Link>
            .
          </p>
        </header>

        <section aria-labelledby="hond-onderwerpen">
          <h2 id="hond-onderwerpen" className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">
            Kies een onderwerp
          </h2>
          <p className="mt-3 mb-6 text-[0.9375rem] md:text-base text-[#55665a] leading-relaxed max-w-3xl">
            Elke kaart opent de themapagina met uitleg én de uitgelichte tips voor die categorie.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {HONDVRIENDELIJK_HUB_CARDS.map((card) => (
              <ThemeImageCard key={card.href} {...card} />
            ))}
          </div>
        </section>

        <section className="max-w-3xl space-y-3">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">Algemene tips</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Neem water mee op warme dagen; niet elke route heeft voorzieningen.</li>
            <li>Houd rekening met grazende kuddes en nestseizoen — soms gelden tijdelijke aanbevelingen.</li>
            <li>Reserveer bij restaurants en hotels expliciet “met hond”.</li>
          </ul>
        </section>

        <footer className="border-t border-[#e6e1d8] pt-8 space-y-6 max-w-3xl">
          <p className="text-xs text-[#6b7a6f] leading-relaxed">
            <span className="font-semibold text-[#55665a]">Redactioneel.</span> Dit zijn inspiratietips; er is geen
            garantie dat elke locatie je hond accepteert. Check altijd zelf vóór je boekt. Bij boeken via commerciële
            links gelden de voorwaarden in onze{" "}
            <Link href="/affiliate-disclaimer" className="font-semibold text-[#355233] hover:underline">
              affiliate disclaimer
            </Link>
            .
          </p>
          <p className="text-sm text-[#55665a]">
            Budgetuitjes combineren?{" "}
            <Link href="/uitjes" className="font-semibold text-[#355233] hover:underline">
              Naar uitjes overzicht →
            </Link>
          </p>
        </footer>
      </div>
    </SiteChrome>
  );
}
