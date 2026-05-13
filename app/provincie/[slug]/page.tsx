import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";
import {
  allProvinceSlugs,
  isProvinceSlug,
  provinceTips,
  PROVINCES,
} from "@/lib/province-pages";
import { hondTipPublicHref } from "@/lib/hondvriendelijk-data";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return allProvinceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isProvinceSlug(slug)) return {};
  const p = PROVINCES[slug];
  if (!p) return {};
  return {
    title: `${p.name}: uitjes & natuur`,
    description: p.intro,
  };
}

export default async function ProvincePage({ params }: Props) {
  const { slug } = await params;
  if (!isProvinceSlug(slug)) notFound();
  const p = PROVINCES[slug];
  if (!p) notFound();

  const tips = provinceTips(slug);

  return (
    <SiteChrome>
      <div className="max-w-7xl mx-auto px-page pt-8 pb-4">
        <div className="relative overflow-hidden rounded-[32px] border border-[#e6e1d8] bg-[#dbe6d1] shadow-md">
          <div className="relative aspect-[21/9] min-h-[180px]">
            <img
              src={p.imageSrc}
              alt={`Landschap en natuur in provincie ${p.name}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Provincie</p>
              <h1 className="mt-2 text-2xl md:text-3xl font-semibold text-white tracking-tight leading-snug">
                {p.name}
              </h1>
              <p className="mt-2 text-lg text-white/90">{p.headline}</p>
            </div>
          </div>
        </div>
      </div>

      <ContentArticle title={`${p.name}`} intro={p.intro} layout="hub" hubContentWidth="full">
        <nav className="flex flex-wrap gap-3">
          {p.highlights.map((h) => (
            <Link
              key={h.href}
              href={h.href}
              className="inline-flex items-center rounded-full border border-[#355233]/25 bg-white px-4 py-2 text-sm font-semibold text-[#355233] hover:bg-[#f0f4ea]"
            >
              {h.label}
            </Link>
          ))}
        </nav>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#203223]">Hondvriendelijke tips in deze provincie</h2>
          <p className="text-[#55665a]">
            Onderstaande kaarten zijn een selectie uit de{" "}
            <Link href="/hondvriendelijk" className="font-semibold text-[#355233] hover:underline">
              nationale verzameling
            </Link>
            . Parkeerlabels zijn indicatief — controleer tarieven ter plaatse.
          </p>
          {tips.length === 0 ? (
            <p className="text-[#55665a]">Nog geen tips gekoppeld — bekijk het landelijke overzicht.</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {tips.map((tip) => (
                <article
                  key={tip.id}
                  id={`tip-${tip.id}`}
                  className="rounded-2xl border border-[#e6e1d8] bg-white p-5 shadow-sm scroll-mt-28"
                >
                  <h3 className="font-bold text-[#203223]">{tip.title}</h3>
                  <p className="text-sm text-[#55665a] mt-1">{tip.regionLabel}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {tip.parking.map((pk, i) => (
                      <li
                        key={i}
                        className="rounded-full border border-[#ddd8cf] bg-[#f9f7f0] px-3 py-1 text-xs text-[#55665a]"
                      >
                        <span className="font-semibold text-[#203223] mr-1">
                          {pk.paid === true ? "Betaald" : pk.paid === false ? "Gratis" : "Variabel"}
                        </span>
                        {pk.label}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={hondTipPublicHref(tip)}
                    className="inline-block mt-3 text-sm font-semibold text-[#355233] hover:underline"
                  >
                    Volledige tip en parkeeradvies →
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-[#dbe6d1] bg-[#f0f4ea] p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#203223]">Meer hond-inspiratie</h2>
          <p className="text-[#55665a] text-sm leading-relaxed">
            Op de landelijke pagina staan per categorie minimaal zes trending, betaalbare voorbeelden — inclusief
            parkeerinfo (betaald / gratis / variabel).
          </p>
          <Link
            href="/hondvriendelijk"
            className="inline-flex font-semibold text-[#355233] hover:underline"
          >
            Open hondvriendelijke uitjes →
          </Link>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
