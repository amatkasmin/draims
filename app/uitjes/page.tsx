import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { ThemeImageCard } from "@/components/ThemeImageCard";
import { ThemeMinimalCard } from "@/components/ThemeMinimalCard";
import { UITJES_HUB_CARDS, UITJES_THEME_CARDS } from "@/lib/uitjes-hub-cards";

export const metadata: Metadata = {
  title: "Uitjes",
  description:
    "Budgetuitjes (onder €25, €75 en €100) plus thema's: ontspanning, natuur & wandelen, weekend weg en hondvriendelijk.",
};

export default function UitjesPage() {
  return (
    <SiteChrome>
      <div className="max-w-7xl mx-auto px-page py-10 md:py-14 space-y-10 md:space-y-12">
        <header className="max-w-3xl space-y-4">
          <h1 className="text-[1.625rem] md:text-[1.875rem] font-semibold tracking-tight text-[#203223] leading-snug">
            Uitjes door heel Nederland
          </h1>
          <p className="text-base md:text-[1.0625rem] text-[#55665a] leading-relaxed">
            <strong className="font-semibold text-[#203223]">Budget</strong> gebruikt grote sfeerkaarten; bij{" "}
            <strong className="font-semibold text-[#203223]">Thema&apos;s</strong> vind je compacte witte kaarten zonder
            volbeeld.
          </p>
        </header>

        <section aria-labelledby="uitjes-budget">
          <h2 id="uitjes-budget" className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">
            Budget
          </h2>
          <p className="mt-3 mb-6 text-[0.9375rem] md:text-base text-[#55665a] leading-relaxed max-w-3xl">
            Drie instapniveaus: wat past vandaag bij je portemonnee?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {UITJES_HUB_CARDS.map((card) => (
              <ThemeImageCard key={card.href} {...card} />
            ))}
          </div>
        </section>

        <section aria-labelledby="uitjes-themas" className="scroll-mt-8 mt-14 md:mt-[100px]">
          <h2 id="uitjes-themas" className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">
            Thema&apos;s
          </h2>
          <p className="mt-3 mb-6 text-[0.9375rem] md:text-base text-[#55665a] leading-relaxed max-w-3xl">
            Minimale kaarten — ontspanning, natuur, weekend weg of hondvriendelijk — elk met een eigen overzichtspagina.
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-stretch lg:grid-cols-4">
            {UITJES_THEME_CARDS.map((card) => (
              <ThemeMinimalCard key={card.href} {...card} />
            ))}
          </div>
        </section>

        <footer className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 sm:gap-6 border-t border-[#e6e1d8] pt-8 text-sm text-[#55665a]">
          <Link href="/provincies" className="font-semibold text-[#355233] hover:underline shrink-0">
            Alle provincies →
          </Link>
          <span className="hidden sm:inline text-[#d5d0c6]" aria-hidden>
            |
          </span>
          <Link href="/contact" className="font-semibold text-[#355233] hover:underline shrink-0">
            Contact →
          </Link>
        </footer>
      </div>
    </SiteChrome>
  );
}
