import type { Metadata } from "next";
import Link from "next/link";
import { BudgetIdeasSection } from "@/components/BudgetIdeasSection";
import { ContentArticle } from "@/components/ContentArticle";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Uitjes onder €75",
  description:
    "Complete dagjes uit tot circa €75: wellness, culturele combinaties en culinaire highlights in Nederland. Praktische tips voor waar voor je geld.",
};

const FAQ_ITEMS = [
  {
    question: "Is €75 genoeg voor wellness én eten?",
    answer:
      "Dat kan, vooral doordeweeks of met een arrangement dat lunch omvat. Vergelijk altijd toeslagen voor badjas en parkeerplaats.",
  },
  {
    question: "Hoe kies je tussen twee vergelijkbare uitjes?",
    answer:
      "Kijk naar wat echt inbegrepen is (tijd, maaltijd, upgrademogelijkheden) en naar annuleringsvoorwaarden — niet alleen naar de headlineprijs.",
  },
  {
    question: "Past dit bij een weekend?",
    answer:
      "Ja als hoofdactiviteit op één dag; voor verblijf zie weekend weg en eventueel hondvriendelijke hotels als je met je hond reist.",
  },
];

export default function Onder75Page() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Uitjes onder €75"
        intro="Met een budget rond de vijfenzeventig euro kun je een volwaardige dag (of avond) uit bouwen: denk aan dagelijkse wellness, een museum plus uitgebreide lunch, of een beleving met vervoer erbij."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Typische combinaties</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Wellness halve dag + lunch:</strong> kijk naar arrangementen op
              doordeweekse dagen.
            </li>
            <li>
              <strong className="text-[#203223]">Highlight + diner:</strong> bijvoorbeeld een tentoonstelling of stadstour
              en daarna een vast menu.
            </li>
            <li>
              <strong className="text-[#203223]">Workshop of event:</strong> kookworkshop, concert in kleine zaal of
              lokale festivaldag — vaak inclusief drankje.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Waar let je op bij wellness?</h2>
          <p className="text-[#55665a]">
            Vergelijk wat er <em>inbegrepen</em> is: badlinnen, thee/water, tijdsloten en extra massages. Soms is een
            iets duurder arrangement voordeliger dan losse entree + alle toeslagen.
          </p>
          <p className="text-[#55665a]">
            Meer achtergrond:{" "}
            <Link href="/wellness" className="font-semibold text-[#355233] hover:underline">
              pagina Wellness
            </Link>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Doorpakken naar een weekend?</h2>
          <p className="text-[#55665a]">
            Op{" "}
            <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
              Weekend weg
            </Link>{" "}
            lees je hoe je met slim boeken meer rust voor je geld krijgt.
          </p>
        </section>

        <BudgetIdeasSection tier={75} />

        <FaqSection items={FAQ_ITEMS} />

        <RelatedPages
          links={[
            {
              href: "/uitjes/onder-25",
              label: "Uitjes onder €25",
              description: "Klein budget, grote beleving.",
            },
            {
              href: "/uitjes/onder-100",
              label: "Uitjes onder €100",
              description: "Premium arrangementen en upgrades.",
            },
            {
              href: "/wellness",
              label: "Wellness",
              description: "Checklists voor spa en sauna.",
            },
            {
              href: "/provincies",
              label: "Provincies",
              description: "Regio’s met natuur en steden.",
            },
          ]}
        />
      </ContentArticle>
    </SiteChrome>
  );
}
