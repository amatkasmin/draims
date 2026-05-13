import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { HondCollectionSection } from "@/components/HondCollection";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Hondvriendelijke wandelroutes",
  description:
    "Tips voor wandelen met je hond in Nederland: routekeuze, losloopregels, voorbereiding en veilige combinaties met horeca of OV.",
};

export default function WandelroutesPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Wandelroutes met je hond"
        intro="Een goede route voelt relaxed voor jou én je hond: duidelijke bodem, genoeg rustmomenten en je weet waar je aan vast zit qua regels in natuurgebieden."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Route kiezen</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              Begin met een haalbare lengte; liever kort en fijn dan lang met een oververhitte hond.
            </li>
            <li>
              Check vooraf losloop- versus aanlijngebied — staat vaak op borden of bij de boswachter / natuurbeheerder.
            </li>
            <li>
              Combineer met een terrasstop: zie ook{" "}
              <Link href="/hondvriendelijk/restaurants" className="font-semibold text-[#355233] hover:underline">
                restaurants
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Wat neem je mee?</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Voldoende water, zakjes, eventueel handdoek na modder/regen.</li>
            <li>LIJN die comfortabel in de hand ligt; vermijd extreem korte rollijnen op drukke paden.</li>
            <li>Identificatie chip/registratie op orde voor het geval je elkaar kwijtraakt.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Weekend of overnachting?</h2>
          <p className="text-[#55665a]">
            Koppel je wandeling aan{" "}
            <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
              een weekend weg
            </Link>{" "}
            of een{" "}
            <Link href="/hondvriendelijk/hotels" className="font-semibold text-[#355233] hover:underline">
              hondvriendelijk hotel
            </Link>
            .
          </p>
        </section>

        <HondCollectionSection category="wandelroutes" />
      </ContentArticle>
    </SiteChrome>
  );
}
