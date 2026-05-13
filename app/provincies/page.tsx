import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";
import { PROVINCES } from "@/lib/province-pages";

export const metadata: Metadata = {
  title: "Provincies",
  description:
    "Uitjes per provincie: wellness, dagjes weg, natuur, restaurants en hondvriendelijke hotspots. Inspiratie, tips en locaties op Draims.",
};

export default function ProvinciesPage() {
  const provinces = Object.values(PROVINCES).sort((a, b) => a.name.localeCompare(b.name, "nl"));

  return (
    <SiteChrome>
      <ContentArticle
        layout="hub"
        hubContentWidth="full"
        title="Ontdek de mooiste uitjes per provincie in Nederland"
        intro="Van wellness en betaalbare dagjes weg tot natuur, restaurants en hondvriendelijke hotspots — elke regio heeft een eigen sfeer en karakter. Op Draims vind je per provincie inspiratie, slimme tips en zorgvuldig geselecteerde locaties voor een ontspannen dagje uit of weekend weg."
      >
        <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {provinces.map((p) => (
            <Link
              key={p.slug}
              href={`/provincie/${p.slug}`}
              className="group overflow-hidden rounded-[28px] border border-[#e6e1d8] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.imageSrc}
                  alt={`Sfeerbeeld voor provincie ${p.name}`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Provincie</p>
                  <h3 className="mt-1 text-xl font-semibold text-white leading-snug">{p.name}</h3>
                  <p className="mt-2 text-sm text-white/85 line-clamp-2">{p.headline}</p>
                </div>
              </div>
            </Link>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#203223]">Thema’s om te combineren</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <Link href="/uitjes" className="font-semibold text-[#355233] hover:underline">
                Uitjes & budget
              </Link>
            </li>
            <li>
              <Link href="/wellness" className="font-semibold text-[#355233] hover:underline">
                Wellness
              </Link>
            </li>
            <li>
              <Link href="/hondvriendelijk/wandelroutes" className="font-semibold text-[#355233] hover:underline">
                Wandelroutes met je hond
              </Link>
            </li>
          </ul>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
