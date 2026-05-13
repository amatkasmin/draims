import type { Metadata } from "next";
import Link from "next/link";
import { BudgetIdeasSection } from "@/components/BudgetIdeasSection";
import { ContentArticle } from "@/components/ContentArticle";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Uitjes onder €25",
  description:
    "Goedkope uitjes in Nederland: musea, stadswandelingen, natuur en culinaire parels onder vijfentwintig euro. Tips om slim te plannen.",
};

const FAQ_ITEMS = [
  {
    question: "Kan ik echt een leuk uitje houden onder €25?",
    answer:
      "Ja — veel musea hebben kortingsdagen, natuur is vaak gratis buiten parkeerkosten, en een stadswandeling met koffie blijft betaalbaar als je timing slim kiest.",
  },
  {
    question: "Waar gaat het budget het snelst aan op?",
    answer:
      "Vervoer in het weekend, parkeren in centra en spontane diners. Plan daarom ov-daluren, fiets of een picknick.",
  },
  {
    question: "Wat zijn goede combinaties?",
    answer:
      "Klein museum + lunchdeal, boswandeling + terras, of vroege bioscoop met student-/seniorenkorting waar mogelijk.",
  },
];

export default function Onder25Page() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Uitjes onder €25"
        intro="Een klein budget hoeft geen saaie zondag te betekenen. Met slimme keuzes — timing, combinaties en gratis schatten in de buurt — maak je een leuk uitje zonder je portemonnee te laten piepen."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Wat past bij dit budget?</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Koffie + stadswandeling:</strong> kies een historisch centrum of park,
              combineer met een gebakje op een terras.
            </li>
            <li>
              <strong className="text-[#203223]">Museum of expo:</strong> let op combitickets, student-/seniorenkorting en
              speciale dagen met gratis of verminderd tarief.
            </li>
            <li>
              <strong className="text-[#203223]">Natuur &apos;gratis premium&apos;:</strong> nationale parken, bossen,
              strand — vaak alleen parkeerkosten of OV-ticket.
            </li>
            <li>
              <strong className="text-[#203223]">Film of borrel:</strong> bioscoop met vroege voorstelling of kleine
              theaters met lagere kaartjes.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Tips om kosten laag te houden</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Vervoer: fiets of ov-daluren; deel een weekendkaart als je met meer bent.</li>
            <li>Eten: lunchpicknick i.p.v. diner in het weekend.</li>
            <li>Plan op doordeweekse dagen: rustiger én vaak goedkoper.</li>
          </ul>
        </section>

        <BudgetIdeasSection tier={25} />

        <p className="text-[#55665a]">
          Wil je iets meer ruimte in je budget? Bekijk ook{" "}
          <Link href="/uitjes/onder-75" className="font-semibold text-[#355233] hover:underline">
            uitjes onder €75
          </Link>
          .
        </p>

        <FaqSection items={FAQ_ITEMS} />

        <RelatedPages
          links={[
            {
              href: "/uitjes/onder-75",
              label: "Uitjes onder €75",
              description: "Meer ruimte voor wellness of uitgebreid eten.",
            },
            {
              href: "/wellness",
              label: "Wellness",
              description: "Spa en sauna slim vergelijken.",
            },
            {
              href: "/weekendjes-weg",
              label: "Weekend weg",
              description: "Betaalbaar overnachten en combinaties.",
            },
            {
              href: "/hondvriendelijk/wandelroutes",
              label: "Wandelen met je hond",
              description: "Routes met parkeertips.",
            },
          ]}
        />
      </ContentArticle>
    </SiteChrome>
  );
}
