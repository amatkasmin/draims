import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { SiteChrome } from "@/components/SiteChrome";
import { WEEKEND_STAY_PROFILES } from "@/lib/uitjes-weekend-accommodations";

export const metadata: Metadata = {
  title: "Weekend weg",
  description:
    "Weekendje weg in Nederland: hotels, B&B's, vakantiehuizen en campings, slim boeken en combinaties met natuur of stad. Ook aandacht voor hondvriendelijk verblijf.",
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
              <strong className="text-[#203223]">Verblijfstype:</strong> hotel, B&amp;B, vakantiehuis of camping — elk
              heeft eigen voor- en nadelen qua kosten, rust en faciliteiten (stroom/water op camping).
            </li>
          </ul>
        </section>

        <section className="space-y-4" aria-labelledby="weekend-verblijfstypes">
          <h2 id="weekend-verblijfstypes" className="text-xl font-bold text-[#203223]">
            Hotels, B&amp;B&apos;s, vakantiehuizen én camping
          </h2>
          <p className="text-sm text-[#55665a] leading-relaxed">
            Camping is vaak het scherpste tarief buiten piekweken, maar let op reserveringsplicht voor camperplaatsen,
            stacaravans of glamping. Combineren met een dag wellness of stadswandeling werkt hetzelfde als bij een hotel,
            alleen met meer eigen logistiek (beddengoed, schoonmaak).
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {WEEKEND_STAY_PROFILES.map((s) => (
              <div key={s.kind} className="rounded-2xl border border-[#e6e1d8] bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold text-[#203223]">{s.title}</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 text-sm text-[#55665a]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#355233]">Voordelen</p>
                    <ul className="mt-1 list-disc pl-4 space-y-1">
                      {s.pros.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#355233]">Let op</p>
                    <ul className="mt-1 list-disc pl-4 space-y-1">
                      {s.watchouts.map((w) => (
                        <li key={w}>{w}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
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
