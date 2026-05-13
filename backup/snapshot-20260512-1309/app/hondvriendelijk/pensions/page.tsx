import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Hondenpensions",
  description:
    "Een betrouwbaar hondenpension kiezen: vragen over verzorging, vaccinaties, groeps- versus individuele huisvesting en voorbereiding van je hond.",
};

export default function PensionsPage() {
  return (
    <SiteChrome>
      <ContentArticle
        title="Pensions voor je hond"
        intro="Als je zelf op reis gaat zonder je hond, wil je zeker weten dat verzorging, veiligheid en routine kloppen. Gebruik deze pagina als checklist bij het vergelijken van pensions."
      >
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Vragen voor je boekt</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Hoe ziet een gemiddelde dag eruit (uitlaten, rust, voeding)?</li>
            <li>Werken ze met groeps- of individuele hokken/kennels — wat past bij jouw hond?</li>
            <li>Welke vaccinaties en ontworming zijn verplicht?</li>
            <li>Wat gebeurt bij ziekte of letsel; welke dierenarts wordt gebruikt?</li>
            <li>Mag je een rondleiding doen — liefst op een reguliere dag zonder showmoment?</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Voorbereiding</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>Neem eigen voer mee bij gevoelige maag; schrijf duidelijke instructies.</li>
            <li>Geef bekende trekkers mee (dekentje, toy) als het pension dat toestaat.</li>
            <li>Plan een korte proefovernachting als je hond snel stress heeft.</li>
          </ul>
        </section>

        <p className="text-[#55665a]">
          Liever samen overnachten? Bekijk{" "}
          <Link href="/hondvriendelijk/hotels" className="font-semibold text-[#355233] hover:underline">
            hondvriendelijke hotels
          </Link>{" "}
          en{" "}
          <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
            weekendjes weg
          </Link>
          .
        </p>
      </ContentArticle>
    </SiteChrome>
  );
}
