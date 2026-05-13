import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Over Draims",
  description:
    "Draims helpt je bij slim genieten: betaalbare uitjes, wellness, weekendjes weg en hondvriendelijke tips door Nederland.",
};

export default function OverDraimsPage() {
  return (
    <SiteChrome>
      <ContentArticle
        layout="hub"
        title="Over Draims"
        intro="Draims is een platform gericht op budgetbewuste ontdekkers die níét minder willen beleven — alleen slimmer willen kiezen. We verbinden thema’s als uitjes, wellness en hondvriendelijk verblijf met praktische tips."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Wat je hier vindt</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Inspiratie per budget (bijv. onder €25 en onder €75).</li>
            <li>Ontspanning: wellness en spa met een eerlijke checklist.</li>
            <li>Hondvriendelijk: routes, horeca en verblijf.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Redactioneel beleid</h2>
          <p className="text-[#55665a]">
            Content wordt geschreven om te informeren en te helpen vergelijken. Prijzen, openingstijden en regels kunnen
            wijzigen — controleer altijd bij de aanbieder voordat je boekt. Waar relevant verwijzen we naar een{" "}
            <Link href="/affiliate-disclaimer" className="font-semibold text-[#355233] hover:underline">
              affiliate disclaimer
            </Link>
            .
          </p>
        </section>

        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-2">
          <h2 className="text-lg font-bold text-[#203223]">Contact</h2>
          <p className="text-[#55665a]">
            Vragen of suggesties? Zie{" "}
            <Link href="/contact" className="font-semibold text-[#355233] hover:underline">
              contact
            </Link>
            .
          </p>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
