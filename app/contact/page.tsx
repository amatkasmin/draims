import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Draims: stuur een bericht via het formulier of mail naar info@draims.nl. Vragen, tips of samenwerking.",
};

export default function ContactPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Contact"
        intro="We horen graag van je: tips voor nieuwe plekken, feedback op artikelen of vragen over samenwerking. Gebruik het formulier hieronder — daarna opent je eigen mailprogramma met een vooringevulde mail."
      >
        <ContactForm />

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
