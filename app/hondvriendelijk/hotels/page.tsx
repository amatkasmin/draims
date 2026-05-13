import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { HondCollectionSection } from "@/components/HondCollection";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Hondvriendelijke hotels",
  description:
    "Overnachten met je hond: kamertypes, toeslagen, faciliteiten en wat je reserveert. Tips voor een ontspannen verblijf in Nederland.",
};

export default function HotelsPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Hondvriendelijke hotels"
        intro="Hotels hanteren elk een eigen beleid: maximaal gewicht, aantal honden per kamer, en soms een eenmalige schoonmaaktoeslag. Zet dit bij het boeken vast — niet alleen in een opmerkingenveld."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Waar let je op?</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Expliciet ‘hond toegestaan’</strong> in de reservering; vraag zo nodig
              schriftelijke bevestiging.
            </li>
            <li>
              <strong className="text-[#203223]">Lift/trap en uitlaatplek:</strong> voor stadshotels belangrijk laat in de
              avond.
            </li>
            <li>
              <strong className="text-[#203223]">Geluidsisolatie:</strong> bij blaffen naar ganggeluid kan een rustigere
              kamer helpen.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Combineren met uitjes</h2>
          <p className="text-[#55665a]">
            Kies een hotel met groen in de buurt of een verbinding met een mooie{" "}
            <Link href="/hondvriendelijk/wandelroutes" className="font-semibold text-[#355233] hover:underline">
              wandelroute
            </Link>
            . Plan een{" "}
            <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
              weekend weg
            </Link>{" "}
            met één hoofdactiviteit per dag.
          </p>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Alternatief: pension</h2>
          <p className="text-[#55665a]">
            Ga je ergens heen waar honden niet mee mogen? Lees{" "}
            <Link href="/hondvriendelijk/pensions" className="font-semibold text-[#355233] hover:underline">
              pensions
            </Link>{" "}
            voor keuzecriteria.
          </p>
        </section>

        <HondCollectionSection category="hotels" />
      </ContentArticle>
    </SiteChrome>
  );
}
