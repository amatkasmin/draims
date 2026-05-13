import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Privacybeleid",
  description:
    "Privacybeleid van Draims: welke gegevens worden verwerkt, cookies, bewaartermijnen en je rechten onder de AVG.",
};

export default function PrivacyPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Privacybeleid"
        intro="Dit privacybeleid beschrijft hoe Draims omgaat met persoonsgegevens wanneer je onze website bezoekt of contact opneemt. Het is bedoeld als duidelijke basis; pas aan waar nodig na juridisch advies voor jouw situatie."
      >
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-[#55665a]">
          <strong className="text-[#203223]">Let op:</strong> dit is een algemene tekstsjabloon. Voor definitieve juridische
          dekking (bijv. advertenties, nieuwsbrief of webshop) laat je dit beoordelen door een specialist.
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Verwerkingsverantwoordelijke</h2>
          <p className="text-[#55665a]">
            Draims — contact:{" "}
            <a href="mailto:info@draims.nl" className="font-semibold text-[#355233] hover:underline">
              info@draims.nl
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Welke gegevens verwerken we?</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Websitebezoek:</strong> technische logbestanden die je hosting/analytics
              standaard aanmaakt (zoals IP-adres in serverlogs), afhankelijk van je configuratie.
            </li>
            <li>
              <strong className="text-[#203223]">Contact:</strong> gegevens die je zelf mailt (naam, e-mailadres,
              berichtinhoud).
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Doelen en grondslagen</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Website leveren en beveiligen (gerechtvaardigd belang / uitvoering van een dienst).</li>
            <li>Beantwoorden van je vragen (gerechtvaardigd belang of uitvoering van een verzoek).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Cookies</h2>
          <p className="text-[#55665a]">
            Als je analytics of advertentienetwerken gebruikt, beschrijf hier welke cookies/plugs actief zijn en hoe
            bezoekers toestemming krijgen. Zonder zo’n dienst kun je dit verkorten naar: alleen technisch noodzakelijke
            cookies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Bewaartermijnen</h2>
          <p className="text-[#55665a]">
            Contactberichten bewaren we niet langer dan nodig om je te helpen of wettelijke verplichtingen na te komen.
            Serverlogs volgens het beleid van je host (vaak weken tot maanden).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Je rechten (AVG)</h2>
          <p className="text-[#55665a]">
            Je kunt vragen om inzage, correctie of verwijdering van persoonsgegevens en bezwaar maken tegen bepaalde
            verwerkingen. Stuur je verzoek naar het contactadres hierboven. Je kunt ook een klacht indienen bij de{" "}
            <a
              href="https://www.autoriteitpersoonsgegevens.nl/"
              className="font-semibold text-[#355233] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Autoriteit Persoonsgegevens
            </a>
            .
          </p>
        </section>

        <p className="text-sm text-[#55665a]">
          Meer over transparantie bij inkomsten:{" "}
          <Link href="/affiliate-disclaimer" className="font-semibold text-[#355233] hover:underline">
            affiliate disclaimer
          </Link>
          .
        </p>
      </ContentArticle>
    </SiteChrome>
  );
}
