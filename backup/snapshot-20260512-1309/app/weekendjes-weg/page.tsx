import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Weekend weg",
  description:
    "Tips voor een weekendje weg in Nederland: boeken, timing, accommodaties en combinaties met natuur of stad. Ook aandacht voor hondvriendelijk verblijf.",
};

const FAQ_ITEMS = [
  {
    question: "Welke dagen zijn het voordeligst?",
    answer:
      "Vaak zondag–maandag en doordeweeks; vrijdag–zaterdag is piek. Combineer met vroege boeking of last-minute als je flexibel bent.",
  },
  {
    question: "Hoe bespaar je op parkeren?",
    answer:
      "P+R buiten het centrum, ov waar mogelijk, of verblijf net buiten de stad waar straatparkeren soms gratis is — check borden en tijdvensters.",
  },
  {
    question: "Wat als ik met mijn hond ga?",
    answer:
      "Reserveer hondvriendelijke kamers en lees parkeeropties bij je hotel of pension — zie ook de verzameling routes met parkeerlabels.",
  },
];

export default function WeekendjesWegPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Weekend weg in Nederland"
        intro="Een weekend hoeft niet duur te zijn als je slim kiest: net buiten de hotspot, net na het hoogseizoen, of met OV/fiets i.p.v. dure parkeerplaatsen in het centrum."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Wat bepaalt de prijs?</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Timing:</strong> zondag–maandag of doordeweeks vaak voordeliger dan
              vrij–zat.
            </li>
            <li>
              <strong className="text-[#203223]">Locatie:</strong> een dorp op 15 minuten van een stad kan veel schelen.
            </li>
            <li>
              <strong className="text-[#203223]">Verblijfstype:</strong> B&amp;B, hotel of vakantiehuis — elk heeft eigen
              voor- en nadelen qua kosten en vrijheid.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Programma met meerwaarde</h2>
          <p className="text-[#55665a]">
            Combineer rust met één &apos;hoogtepunt&apos;: een wandeling (zie{" "}
            <Link href="/hondvriendelijk/wandelroutes" className="font-semibold text-[#355233] hover:underline">
              wandelroutes
            </Link>
            ), museum of wellness (
            <Link href="/wellness" className="font-semibold text-[#355233] hover:underline">
              wellness-tips
            </Link>
            ). Zo voelt het weekend gevuld zonder een vol schema.
          </p>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Met je hond mee?</h2>
          <p className="text-[#55665a]">
            Check vooraf huisregels (meestal toeslag of beperkt aantal kamers). Op Draims vind je onder meer{" "}
            <Link href="/hondvriendelijk/hotels" className="font-semibold text-[#355233] hover:underline">
              hondvriendelijke hotels
            </Link>{" "}
            en{" "}
            <Link href="/hondvriendelijk/pensions" className="font-semibold text-[#355233] hover:underline">
              pensions
            </Link>
            .
          </p>
        </section>

        <FaqSection items={FAQ_ITEMS} />

        <RelatedPages
          links={[
            {
              href: "/wellness",
              label: "Wellness",
              description: "Spa-combi tijdens je verblijf.",
            },
            {
              href: "/uitjes/onder-75",
              label: "Uitjes onder €75",
              description: "Dagprogramma’s tijdens je trip.",
            },
            {
              href: "/hondvriendelijk",
              label: "Hondvriendelijke uitjes",
              description: "Trending routes met parkeerinfo.",
            },
            {
              href: "/provincies",
              label: "Provincies",
              description: "Kies een regio om te verkennen.",
            },
          ]}
        />
      </ContentArticle>
    </SiteChrome>
  );
}
