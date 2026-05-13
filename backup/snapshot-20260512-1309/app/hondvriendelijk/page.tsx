import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { HondCollectionSection } from "@/components/HondCollection";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Hondvriendelijke uitjes",
  description:
    "Trending en betaalbare wandelroutes, hotels, restaurants en pensions in Nederland — met parkeerinfo (betaald/gratis/variabel). Redactionele inspiratie voor Draims-lezers.",
};

export default function HondvriendelijkPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Hondvriendelijke uitjes"
        intro="Samen op pad zijn met je hond vraagt om net wat extra voorbereiding: zijn honden welkom, mag je aan het lint, en is er schaduw of water onderweg? Hieronder zie je een doorlopend bijgewerkte verzameling inspiratie — inclusief parkeerlabels die je altijd nog een keer ter plaatse moet checken."
      >
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-[#55665a]">
          <strong className="text-[#203223]">Redactioneel:</strong> dit zijn inspiratietips (geen garantie dat elke locatie
          je hond accepteert). Bellen of mailen vóór je boekt voorkomt teleurstelling — zie ook de{" "}
          <Link href="/affiliate-disclaimer" className="font-semibold text-[#355233] hover:underline">
            affiliate disclaimer
          </Link>
          .
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/hondvriendelijk/wandelroutes"
            className="rounded-2xl border border-[#e6e1d8] bg-white p-5 hover:bg-[#f7f5ef] transition shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#203223]">Wandelroutes</h2>
            <p className="mt-2 text-sm text-[#55665a]">
              Afstand, ondergrond, losloopzones en etiquette op het pad.
            </p>
          </Link>
          <Link
            href="/hondvriendelijk/restaurants"
            className="rounded-2xl border border-[#e6e1d8] bg-white p-5 hover:bg-[#f7f5ef] transition shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#203223]">Restaurants</h2>
            <p className="mt-2 text-sm text-[#55665a]">
              Terras, binnen plaatsing en wat je het beste vooraf vraagt.
            </p>
          </Link>
          <Link
            href="/hondvriendelijk/hotels"
            className="rounded-2xl border border-[#e6e1d8] bg-white p-5 hover:bg-[#f7f5ef] transition shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#203223]">Hotels</h2>
            <p className="mt-2 text-sm text-[#55665a]">
              Hondenkamers, schoonmaak/toeslagen en faciliteiten in de buurt.
            </p>
          </Link>
          <Link
            href="/hondvriendelijk/pensions"
            className="rounded-2xl border border-[#e6e1d8] bg-white p-5 hover:bg-[#f7f5ef] transition shadow-sm"
          >
            <h2 className="text-lg font-bold text-[#203223]">Pensions</h2>
            <p className="mt-2 text-sm text-[#55665a]">
              Wat een betrouwbaar pension kenmerkt en welke vragen je stelt.
            </p>
          </Link>
        </section>

        <section className="space-y-12 pt-4">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-[#203223]">Trending & betaalbaar in Nederland</h2>
            <p className="text-[#55665a] leading-relaxed">
              Elke categorie bevat minimaal zes kaarten met provinciekoppeling en parkeerinfo. Spring naar een kaart via{" "}
              <Link href="/provincies" className="font-semibold text-[#355233] hover:underline">
                provinciepagina&apos;s
              </Link>{" "}
              of gebruik de zoekknop rechtsboven.
            </p>
          </div>
          <HondCollectionSection category="wandelroutes" />
          <HondCollectionSection category="hotels" />
          <HondCollectionSection category="restaurants" />
          <HondCollectionSection category="pensions" />
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Algemene tips</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Neem water mee op warme dagen; niet elke route heeft voorzieningen.</li>
            <li>Houd rekening met grazende vee en nestseizoen — soms gelden tijdelijke aanbevelingen.</li>
            <li>Reserveer bij restaurants en hotels expliciet “met hond”; voorkom teleurstelling bij aankomst.</li>
          </ul>
        </section>

        <p className="text-[#55665a]">
          Combineer met een budgetuitje? Start bij{" "}
          <Link href="/uitjes" className="font-semibold text-[#355233] hover:underline">
            alle uitjes
          </Link>
          .
        </p>
      </ContentArticle>
    </SiteChrome>
  );
}
