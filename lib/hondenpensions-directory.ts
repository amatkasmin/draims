import type { HondProvinceRef, HondTip } from "./hondvriendelijk-data";
import { HOND_TIPS, hondTipPublicHref } from "./hondvriendelijk-data";
import type { OsmHondenpensionRow } from "./hondenpensions-osm.generated";
import { OSM_HONDENPENSIONS } from "./hondenpensions-osm.generated";
import type { ProvinceSlug } from "./provinces-meta";

export type EditorialPensionRow = {
  kind: "editorial";
  id: string;
  title: string;
  regionLabel: string;
  provinceSlug: HondProvinceRef;
  href: string;
  priceBand: HondTip["priceBand"];
};

export type OsmPensionPublicRow = OsmHondenpensionRow & { kind: "osm" };

export function editorialPensionRows(): EditorialPensionRow[] {
  return HOND_TIPS.filter((t) => t.category === "pensions").map((t) => ({
    kind: "editorial" as const,
    id: t.id,
    title: t.title,
    regionLabel: t.regionLabel,
    provinceSlug: t.provinceSlug,
    href: hondTipPublicHref(t),
    priceBand: t.priceBand,
  }));
}

export function osmPensionRows(): OsmPensionPublicRow[] {
  return OSM_HONDENPENSIONS.map((r) => ({ ...r, kind: "osm" as const }));
}

export function osmPensionsForProvince(slug: ProvinceSlug): OsmPensionPublicRow[] {
  return osmPensionRows().filter((r) => r.provinceSlug === slug);
}

export function editorialPensionsForProvince(slug: ProvinceSlug): EditorialPensionRow[] {
  return editorialPensionRows().filter((r) => r.provinceSlug === slug);
}
