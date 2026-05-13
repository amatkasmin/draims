import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { SiteChrome } from "@/components/SiteChrome";
import { WellnessProvidersByProvince } from "@/components/WellnessProvidersByProvince";

export const metadata: Metadata = {
  title: "Wellness & spa",
  description:
    "Wellness in Nederland: sauna, spa en massages begrijpen en vergelijken. Tips voor prijs, kwaliteit en hoe je een ontspannen dag plant.",
};

const FAQ_ITEMS = [
  {
    question: "Wat moet ik vooraf weten over wellness?",
    answer:
      "Check openingstijden, wat bij de prijs is inbegrepen (badjas, handdoeken), en of er rustmomenten zijn op drukke tijden.",
  },
  {
    question: "Waar voegen zich verborgen kosten op?",
    answer:
      "Losse massages, huur slippers, drankjes en parkeertarieven. Sommige resorts hanteren weekendtarieven — vergelijk daarom het totaalplaatje.",
  },
  {
    question: "Kan ik wellness combineren met een weekend?",
    answer:
      "Ja — hotelspa’s of resorts zijn daar geschikt voor. Lees weekend weg voor timing en bekijk hondvriendelijke hotels als je met je hond meereist.",
  },
];

export default function WellnessPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Wellness: ontspannen zonder verrassingen"
        intro="Van thermen tot boutique spa’s: wellness lijkt vergelijkbaar, maar verschilt sterk in regels, rust en wat je voor je geld krijgt. Deze pagina helpt je keuzes te maken die bij jouw voorkeur én budget passen."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Soorten wellness</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Dagspa / wellnessresort:</strong> langdurig verblijf, meerdere sauna’s
              en baden, vaak restaurant.
            </li>
            <li>
              <strong className="text-[#203223]">Hotelspa:</strong> kleiner aanbod, handig gecombineerd met een{" "}
              <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
                weekend weg
              </Link>
              .
            </li>
            <li>
              <strong className="text-[#203223]">Massagestudio:</strong> focus op behandelingen; minder faciliteiten.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Checklist vóór je boekt</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Zijn badjas, slippers en handdoeken inbegrepen?</li>
            <li>Gelden tijdsloten en is er een rustmoment mogelijk op drukke momenten?</li>
            <li>Mag je eigen eten/drinken mee (vaak niet); wat zijn tarieven op locatie?</li>
            <li>Combineert een arrangement met massage goedkoper dan los?</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Wellness met een kleiner budget</h2>
          <p className="text-[#55665a]">
            Kijk naar doordeweekse dagdeal of vroege ochtendslots. Combineer geen dure extra’s tenzij ze echt onderdeel
            zijn van het arrangement — voorkom sticker shock bij de kassa.
          </p>
          <p className="text-[#55665a]">
            Past dit bij een dagje uit? Zie ook{" "}
            <Link href="/uitjes/onder-75" className="font-semibold text-[#355233] hover:underline">
              uitjes onder €75
            </Link>
            .
          </p>
        </section>

        <WellnessProvidersByProvince />

        <FaqSection items={FAQ_ITEMS} />

        <RelatedPages
          links={[
            {
              href: "/uitjes/onder-75",
              label: "Uitjes onder €75",
              description: "Budget voor wellness plus lunch.",
            },
            {
              href: "/weekendjes-weg",
              label: "Weekend weg",
              description: "Hotelspa combinaties.",
            },
            {
              href: "/uitjes/onder-100",
              label: "Uitjes onder €100",
              description: "Langere arrangementen.",
            },
            {
              href: "/hondvriendelijk/hotels",
              label: "Hondvriendelijke hotels",
              description: "Als je met je hond overnacht.",
            },
          ]}
        />
      </ContentArticle>
    </SiteChrome>
  );
}
