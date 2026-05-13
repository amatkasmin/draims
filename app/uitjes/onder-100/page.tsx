import type { Metadata } from "next";
import Link from "next/link";
import { BudgetIdeasSection } from "@/components/BudgetIdeasSection";
import { ContentArticle } from "@/components/ContentArticle";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Uitjes onder €100",
  description:
    "Premium dagjes en arrangementen tot circa €100: wellness plus diner, tickets met upgrades en belevingen. Tips voor waar voor je geld.",
};

const FAQ_ITEMS = [
  {
    question: "Wat kun je met een budget tot €100 verwachten?",
    answer:
      "Vaak een combinatie van vervoer of parkeerkosten, een hoofdactiviteit (wellness, concert of workshop) en een uitgebreide lunch of vast menu — afhankelijk van stad en seizoen.",
  },
  {
    question: "Hoe voorkom je verborgen kosten?",
    answer:
      "Lees toeslagen (badjas, parkeerplaats, weekendtarief) en annuleringsvoorwaarden. Bij wellness kan een arrangement voordeliger zijn dan losse entree plus massages.",
  },
  {
    question: "Is dit geschikt voor een weekend?",
    answer:
      "Soms wel als je verblijf apart boekt; bekijk ook de pagina weekend weg voor slimme timing en accommodatie-keuzes.",
  },
];

export default function Onder100Page() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Uitjes onder €100"
        intro="Met dit budget plan je vaak een upgrade: een langere wellnesssessie, een betere zaalplaats, of een complete beleving met vervoer en eten. Het verschil zit vaak in vooraf reserveren en doordeweeks plannen."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Typische premium-combinaties</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <strong className="text-[#203223]">Wellness deluxe:</strong> langere arrangementen of privé-sauna slots.
            </li>
            <li>
              <strong className="text-[#203223]">Cultuur + diner:</strong> goede plaatsen bij theater of concert plus chef&apos;s menu.
            </li>
            <li>
              <strong className="text-[#203223]">Outdoor-events:</strong> seizoenstickets voor festivals met VIP-lite pakketten.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Slim boeken</h2>
          <p className="text-[#55665a]">
            Vergelijk pakketten op dezelfde datum: soms is een doordeweekse woensdag 30–40% voordeliger dan zaterdag,
            met dezelfde faciliteiten.
          </p>
          <p className="text-[#55665a]">
            Als je met je hond reist, combineer dit met{" "}
            <Link href="/hondvriendelijk/hotels" className="font-semibold text-[#355233] hover:underline">
              hondvriendelijke hotels
            </Link>{" "}
            en een rustige wandeling de dag erna.
          </p>
        </section>

        <BudgetIdeasSection tier={100} />

        <FaqSection items={FAQ_ITEMS} />

        <RelatedPages
          links={[
            {
              href: "/uitjes/onder-75",
              label: "Uitjes onder €75",
              description: "Betaalbare luxe en dagjes met wellness of diner.",
            },
            {
              href: "/wellness",
              label: "Wellness checklist",
              description: "Spa en sauna eerlijk vergelijken.",
            },
            {
              href: "/weekendjes-weg",
              label: "Weekend weg",
              description: "Verblijf slim combineren.",
            },
            {
              href: "/hondvriendelijk",
              label: "Hondvriendelijke uitjes",
              description: "Trending routes en verblijf met parkeerinfo.",
            },
          ]}
        />
      </ContentArticle>
    </SiteChrome>
  );
}
