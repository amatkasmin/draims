import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { HondCollectionSection } from "@/components/HondCollection";
import { PensionDirectoryClient } from "@/components/PensionDirectoryClient";
import { SiteChrome } from "@/components/SiteChrome";
import { osmPensionRows } from "@/lib/hondenpensions-directory";

export const metadata: Metadata = {
  title: "Hondenpensions",
  description:
    "Hondenpensions in Nederland: doorzoekbaar register uit OpenStreetMap (incompleet) plus redactionele tips per provincie.",
};

export default function PensionsPage() {
  const osm = osmPensionRows();

  return (
    <SiteChrome>
      <ContentArticle
        title="Pensions voor je hond"
        intro="Eerst lees je onze redactionele tips (kaarten met parkeercontext), daaronder kun je het OSM-register doorzoeken. Controleer altijd zelf vaccinaties, groepshokken en annulering vóór je betaalt."
      >
        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Bronnen &amp; actualiteit</h2>
          <p className="text-sm text-[#55665a] leading-relaxed">
            OSM-data © OpenStreetMap-bijdragers, ODbL — provincie-labels via Nominatim bij build. Verversen:{" "}
            <code className="rounded bg-[#e8e4dc] px-1.5 py-0.5 text-xs text-[#203223]">npm run data:pensions</code>.
            Redactionele tips worden toegevoegd na broncheck (o.a. reviews en officiële bedrijfsgegevens); zie ook{" "}
            <Link href="/over-draims" className="font-semibold text-[#355233] hover:underline">
              Over Draims — redactioneel beleid
            </Link>
            .
          </p>
        </section>

        <HondCollectionSection category="pensions" />

        <PensionDirectoryClient osm={osm} />

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#203223]">Vragen voor je boekt</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Hoe ziet een gemiddelde dag eruit (uitlaten, rust, voeding)?</li>
            <li>Werken ze met groeps- of individuele hokken/kennels — wat past bij jouw hond?</li>
            <li>Welke vaccinaties en ontworming zijn verplicht?</li>
            <li>Wat gebeurt bij ziekte of letsel; welke dierenarts wordt gebruikt?</li>
            <li>Mag je een rondleiding doen — liefst op een reguliere dag zonder showmoment?</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-[#203223]">Voorbereiding</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Neem eigen voer mee bij gevoelige maag; schrijf duidelijke instructies.</li>
            <li>Geef bekende trekkers mee (dekentje, toy) als het pension dat toestaat.</li>
            <li>Plan een korte proefovernachting als je hond snel stress heeft.</li>
          </ul>
        </section>

        <p className="text-[#55665a]">
          Liever samen overnachten? Bekijk{" "}
          <Link href="/hondvriendelijk/hotels" className="font-semibold text-[#355233] hover:underline">
            hondvriendelijke hotels
          </Link>{" "}
          en{" "}
          <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
            weekendjes weg
          </Link>
          .
        </p>
      </ContentArticle>
    </SiteChrome>
  );
}
