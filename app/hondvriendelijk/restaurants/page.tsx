import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { HondCollectionSection } from "@/components/HondCollection";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Hondvriendelijke restaurants",
  description:
    "Met je hond uit eten in Nederland: vooraf checken, terras vs binnen, etiquette en hoe je een prettige ervaring voor iedereen houdt.",
};

export default function RestaurantsPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Restaurants waar je hond welkom is"
        intro="Niet elke zaak kan (of wil) honden binnen plaatsen — vaak is het terras wel een prima optie. Duidelijke communicatie vooraf voorkomt stress bij binnenkomst."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Voor je reserveert</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Vraag specifiek naar hondenbeleid: alleen terras, of ook binnen aan een aparte plek?</li>
            <li>Let op drukte: sommige honden worden rustiger na een{" "}
              <Link href="/hondvriendelijk/wandelroutes" className="font-semibold text-[#355233] hover:underline">
                wandeling
              </Link>{" "}
              vlak van tevoren.
            </li>
            <li>Neem een kleedje of mat mee als je hond op een stoel mag — beschermt het meubilair.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Etiquette</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Houd je hond aan de lijn bij bediening en passerende gasten.</li>
            <li>Voorkom blaffen naar andere honden door afstand te kiezen of een rustiger tafel te vragen.</li>
            <li>Ruim netjes op na een ongelukje — respect voor personeel en andere gasten.</li>
          </ul>
        </section>

        <p className="text-[#55665a]">
          Op zoek naar meer uitjes? Bekijk{" "}
          <Link href="/uitjes" className="font-semibold text-[#355233] hover:underline">
            uitjes per categorie
          </Link>
          .
        </p>

        <HondCollectionSection category="restaurants" />
      </ContentArticle>
    </SiteChrome>
  );
}
