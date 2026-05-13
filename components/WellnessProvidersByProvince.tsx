import Link from "next/link";
import { PROVINCES } from "@/lib/province-pages";
import { WELLNESS_PROVIDER_PICKS } from "@/lib/wellness-providers-data";
import { PROVINCE_SLUGS } from "@/lib/provinces-meta";

const provincesSorted = [...PROVINCE_SLUGS].sort((a, b) => PROVINCES[a].name.localeCompare(PROVINCES[b].name, "nl"));

export function WellnessProvidersByProvince() {
  return (
    <section className="space-y-4" aria-labelledby="wellness-by-province">
      <h2 id="wellness-by-province" className="text-xl font-bold text-[#203223]">
        Wellness per provincie (clusters)
      </h2>
      <p className="text-sm text-[#55665a] leading-relaxed">
        Geen volledige bedrijvengids: dit zijn <strong className="font-semibold text-[#203223]">redactionele clusters</strong>{" "}
        om snel te zien waar je typisch welke soort aanbod vindt. Uitbreiden alleen na bronverificatie — zie{" "}
        <Link href="/over-draims" className="font-semibold text-[#355233] hover:underline">
          Over Draims
        </Link>{" "}
        voor het redactionele beleid.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {provincesSorted.map((slug) => {
          const p = PROVINCES[slug];
          const picks = WELLNESS_PROVIDER_PICKS.filter((x) => x.provinceSlug === slug);
          return (
            <div
              key={slug}
              id={`wellness-${slug}`}
              className="rounded-2xl border border-[#e6e1d8] bg-white p-5 shadow-sm scroll-mt-24"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#203223]">{p.name}</h3>
                <Link href={`/provincie/${slug}`} className="text-xs font-semibold text-[#355233] hover:underline shrink-0">
                  Provincie →
                </Link>
              </div>
              <ul className="mt-3 space-y-3">
                {picks.map((w) => (
                  <li key={w.id} className="text-sm text-[#55665a] leading-relaxed">
                    <p className="font-semibold text-[#203223]">{w.clusterLabel}</p>
                    <p className="mt-1">{w.title}</p>
                    <p className="mt-1 text-xs">{w.description}</p>
                    <p className="mt-1 text-xs text-[#355233]">
                      Type: {w.type} · {w.priceHint}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
