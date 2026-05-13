import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Affiliate disclaimer",
  description:
    "Affiliate disclaimer voor Draims: hoe affiliate links werken, transparantie naar lezers en dat redactionele keuzes onafhankelijk blijven waar mogelijk.",
};

export default function AffiliateDisclaimerPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Affiliate disclaimer"
        intro="Draims kan affiliate links gebruiken: als je via zo’n link iets boekt of koopt, kan Draims daar een kleine vergoeding voor ontvangen — zonder extra kosten voor jou. Transparantie naar jou als lezer vinden we belangrijk."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Wat zijn affiliate links?</h2>
          <p className="text-[#55665a]">
            Het zijn uitgaande links naar partners (bijv. bookingplatforms of aanbieders). De partner kan zien dat het
            verkeer via Draims kwam. Als een aankoop of boeking plaatsvindt, kan daar een commissie tegenover staan.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Onze inhoud</h2>
          <p className="text-[#55665a]">
            Tips en artikelen zijn bedoeld om je te helpen kiezen en plannen. Een affiliate vermelding betekent niet
            automatisch dat een aanbieder “de beste” is — vergelijk altijd zelf voor jouw situatie (datum, annuleringsvoorwaarden, hondenbeleid).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Prijzen en juistheid</h2>
          <p className="text-[#55665a]">
            Aanbiedingen en tarieven wijzigen regelmatig. Controleer prijs en voorwaarden op de site van de aanbieder op
            het moment dat je boekt.
          </p>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Vragen?</h2>
          <p className="text-[#55665a]">
            Mail{" "}
            <Link href="/contact" className="font-semibold text-[#355233] hover:underline">
              via contact
            </Link>{" "}
            voor verduidelijking over samenwerkingen.
          </p>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
