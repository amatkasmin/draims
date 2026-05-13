import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Deals",
  description:
    "Deals en aanbiedingen voor uitjes en wellness: hoe je scherp blijft zonder in koopjesjagersvalkuilen te trappen.",
};

export default function DealsPage() {
  return (
    <SiteChrome>
      <ContentArticle
        layout="hub"
        title="Deals"
        intro="Hier verschijnen straks actuele aanbiedingen en seizoensdeals. Tot die tijd lees je hier hoe je zelf betrouwbare korting vindt — en waar je op let bij ‘te mooi om waar te zijn’."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Slim dealen</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Vergelijk annuleringsvoorwaarden vóór je betaalt.</li>
            <li>Let op toeslagen (parkeren, badjas, weekendtarief).</li>
            <li>Gebruik officiële ticketkanalen of bekende platforms.</li>
          </ul>
        </section>

        <p className="text-[#55665a]">
          Meer context over inkomsten uit links:{" "}
          <Link href="/affiliate-disclaimer" className="font-semibold text-[#355233] hover:underline">
            affiliate disclaimer
          </Link>
          .
        </p>
      </ContentArticle>
    </SiteChrome>
  );
}
