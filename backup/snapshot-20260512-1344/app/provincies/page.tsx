import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";
import { PROVINCES } from "@/lib/province-pages";

export const metadata: Metadata = {
  title: "Provincies",
  description:
    "Ontdek Nederland per provincie: uitjes, natuur en tips voor een dagje of weekend. Verwijzing naar budget- en hondvriendelijke thema's.",
};

export default function ProvinciesPage() {
  const provinces = Object.values(PROVINCES).sort((a, b) => a.name.localeCompare(b.name, "nl"));

  return (
    <SiteChrome>
      <ContentArticle
        title="Ontdek per provincie"
        intro="Nederland heeft per regio eigen karakter: heide en bossen, rivierenlandschap of heuvels. Op Draims werk je thematisch (budget, wellness, hondvriendelijk); hieronder vind je provinciepagina’s met samenhangende links en selectie uit de hondvriendelijke database."
      >
        <section className="grid gap-6 sm:grid-cols-2">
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

        <p className="text-[#55665a]">
          Gebruik de zoekfunctie rechtsboven om snel bij hond-tips, wellness of budgetpagina’s te komen.
        </p>
      </ContentArticle>
    </SiteChrome>
  );
}
