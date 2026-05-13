import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Draims voor vragen, tips of samenwerking. Contactgegevens en verwachte reactietijd.",
};

export default function ContactPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Contact"
        intro="We horen graag van je: tips voor nieuwe plekken, feedback op artikelen of vragen over samenwerking. Op dit moment verlopen contact en aanmeldingen het eenvoudigst per e-mail."
      >
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#203223]">E-mail</h2>
          <p className="text-[#55665a]">
            Stuur een bericht naar{" "}
            <a href="mailto:info@draims.nl" className="font-semibold text-[#355233] hover:underline">
              info@draims.nl
            </a>
            . Vervang dit adres gericht door je eigen domein zodra je mailbox live staat.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Reactietijd</h2>
          <p className="text-[#55665a]">
            Streven: binnen enkele werkdagen. Bij drukte kan dit uitlopen — een herinnering na een week is prima.
          </p>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Pers & partnerships</h2>
          <p className="text-[#55665a]">
            Vermeld in je mail kort wie je bent, wat je voorstelt en of het om betaalde samenwerking gaat. Lees ook{" "}
            <Link href="/affiliate-disclaimer" className="font-semibold text-[#355233] hover:underline">
              affiliate disclaimer
            </Link>{" "}
            voor transparantie richting lezers.
          </p>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
