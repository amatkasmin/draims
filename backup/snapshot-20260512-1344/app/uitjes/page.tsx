import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Uitjes",
  description:
    "Budgetuitjes in Nederland: ideeën onder €25 en €75, wellness en weekendjes weg. Handige tips om slim te boeken en te genieten.",
};

export default function UitjesPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Uitjes door heel Nederland"
        intro="Op Draims bundelen we uitjes die passen bij een slim budget: van een kop koffie met wandeling tot een dagje wellness of een weekend weg. Kies hieronder een categorie om inspiratie en tips te lezen."
      >
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#203223]">Budgetroutes</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <Link href="/uitjes/onder-25" className="font-semibold text-[#355233] hover:underline">
                Uitjes onder €25
              </Link>{" "}
              — kleine uitstapjes, musea met korting en gratis natuur.
            </li>
            <li>
              <Link href="/uitjes/onder-75" className="font-semibold text-[#355233] hover:underline">
                Uitjes onder €75
              </Link>{" "}
              — een volwaardige dag uit inclusief eten of een beleving.
            </li>
            <li>
              <Link href="/uitjes/onder-100" className="font-semibold text-[#355233] hover:underline">
                Uitjes onder €100
              </Link>{" "}
              — arrangementen, exclusievere belevingen of premium combinaties.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#203223]">Ontspanning & verblijf</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <Link href="/wellness" className="font-semibold text-[#355233] hover:underline">
                Wellness
              </Link>{" "}
              — spa, sauna en massages: waar let je op qua prijs en kwaliteit?
            </li>
            <li>
              <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
                Weekend weg
              </Link>{" "}
              — van laatste-minuut tot rust buiten de stad.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#203223]">Met je hond erbij?</h2>
          <p className="text-[#55665a]">
            Bekijk{" "}
            <Link href="/hondvriendelijk" className="font-semibold text-[#355233] hover:underline">
              hondvriendelijke uitjes
            </Link>
            : wandelroutes, restaurants, hotels en pensions.
          </p>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
