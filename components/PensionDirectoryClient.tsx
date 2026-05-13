"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PROVINCES } from "@/lib/province-pages";
import type { OsmPensionPublicRow } from "@/lib/hondenpensions-directory";
import { PROVINCE_SLUGS, type ProvinceSlug } from "@/lib/provinces-meta";

type PensionDirectoryClientProps = {
  osm: OsmPensionPublicRow[];
};

const provincesSorted = [...PROVINCE_SLUGS].sort((a, b) => PROVINCES[a].name.localeCompare(PROVINCES[b].name, "nl"));

function osmUrl(row: OsmPensionPublicRow): string {
  if (row.osmType === "node") return `https://www.openstreetmap.org/node/${row.osmId}`;
  if (row.osmType === "way") return `https://www.openstreetmap.org/way/${row.osmId}`;
  return `https://www.openstreetmap.org/relation/${row.osmId}`;
}

export function PensionDirectoryClient({ osm }: PensionDirectoryClientProps) {
  const [q, setQ] = useState("");
  const [province, setProvince] = useState<ProvinceSlug | "all">("all");

  const filteredOsm = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return osm.filter((r) => {
      if (province !== "all" && r.provinceSlug !== province) return false;
      if (!needle) return true;
      const hay = `${r.name} ${r.city ?? ""} ${r.postcode ?? ""}`.toLowerCase();
      return hay.includes(needle);
    });
  }, [osm, q, province]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex-1">
          <label htmlFor="pension-search" className="block text-sm font-semibold text-[#203223]">
            Zoeken
          </label>
          <input
            id="pension-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Naam, plaats of postcode…"
            className="mt-1.5 w-full max-w-md rounded-xl border border-[#d5d0c6] bg-white px-3 py-2.5 text-sm text-[#203223] shadow-inner outline-none ring-[#355233]/25 focus:border-[#355233]/50 focus:ring-2"
          />
        </div>
        <div>
          <label htmlFor="pension-province" className="block text-sm font-semibold text-[#203223]">
            Provincie
          </label>
          <select
            id="pension-province"
            value={province}
            onChange={(e) => setProvince(e.target.value as ProvinceSlug | "all")}
            className="mt-1.5 w-full min-w-[12rem] rounded-xl border border-[#d5d0c6] bg-white px-3 py-2.5 text-sm text-[#203223] shadow-inner outline-none ring-[#355233]/25 focus:border-[#355233]/50 focus:ring-2"
          >
            <option value="all">Alle provincies</option>
            {provincesSorted.map((slug) => (
              <option key={slug} value={slug}>
                {PROVINCES[slug].name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <section className="space-y-3" aria-labelledby="osm-pensions-heading">
        <h2 id="osm-pensions-heading" className="text-lg font-bold text-[#203223]">
          Register (OpenStreetMap, honden-gerelateerd)
        </h2>
        <p className="text-sm text-[#55665a]">
          Vrijwilligersdata — niet volledig voor heel Nederland. Provincie via reverse geocoding (Nominatim) bij build.{" "}
          <span className="font-medium text-[#203223]">{filteredOsm.length}</span> resultaten.
        </p>
        {filteredOsm.length === 0 ? (
          <p className="text-sm text-[#55665a]">Geen resultaten — pas filter of zoekterm aan.</p>
        ) : (
          <ul className="divide-y divide-[#e6e1d8] rounded-2xl border border-[#e6e1d8] bg-white shadow-sm">
            {filteredOsm.map((r) => (
              <li key={`${r.osmType}-${r.osmId}`} className="p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#203223]">{r.name}</p>
                    <p className="mt-1 text-sm text-[#55665a]">
                      {[r.street, r.housenumber].filter(Boolean).join(" ")}
                      {r.postcode || r.city ? (
                        <>
                          <br />
                          {[r.postcode, r.city].filter(Boolean).join(" ")}
                        </>
                      ) : null}
                    </p>
                    {r.provinceSlug ? (
                      <p className="mt-2 text-xs font-semibold text-[#355233]">
                        <Link href={`/provincie/${r.provinceSlug}`} className="hover:underline">
                          {PROVINCES[r.provinceSlug].name}
                        </Link>
                      </p>
                    ) : (
                      <p className="mt-2 text-xs text-[#55665a]">Provincie: niet automatisch bepaald</p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2 text-xs font-semibold">
                    {r.website ? (
                      <a href={r.website} className="text-[#355233] hover:underline" rel="noopener noreferrer">
                        Website
                      </a>
                    ) : null}
                    <a href={osmUrl(r)} className="text-[#355233] hover:underline" rel="noopener noreferrer">
                      OSM-kaart
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
