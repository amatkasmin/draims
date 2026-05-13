import type { ProvinceSlug } from "./provinces-meta";

export type WellnessProviderPick = {
  id: string;
  provinceSlug: ProvinceSlug;
  /** Menselijk leesbare regio binnen de provincie */
  clusterLabel: string;
  title: string;
  description: string;
  type: "dagspa" | "hotelspa" | "behandeling";
  /** Geen vaste prijs — indicatie voor vergelijken */
  priceHint: string;
};

/**
 * Redactionele clusters (geen exhaustive bedrijvenlijst).
 * Uitbreiden via `agents/draims-wellness-curation.prompt.md` met broncheck.
 */
export const WELLNESS_PROVIDER_PICKS: WellnessProviderPick[] = (
  [
    ["drenthe", "Assen / Dwingelerveld", "Rustige dagspa’s en kleinschalige sauna’s", "drenthe-rust", "dagspa"],
    ["flevoland", "Almere / Zeewolde", "Nieuwbouw-wellness met ruime parkeerlogistiek", "flevoland-nieuw", "dagspa"],
    ["friesland", "Sneek / Heeg", "Meren + wellness: combineer kort arrangement met wandeling", "friesland-water", "hotelspa"],
    ["gelderland", "Veluwezoom / Arnhem", "Bosrand-resorts en langere saunaroutes", "gelderland-veluwe", "dagspa"],
    ["groningen", "Stad + Hogeland", "Hotelspa’s voor citytrip + ontspanning", "groningen-stad", "hotelspa"],
    ["limburg", "Heuvelland / Maastricht", "Thermen en hotelspa’s dicht bij heuvelroutes", "limburg-heuvel", "dagspa"],
    ["noord-brabant", "Den Bosch / Kempen", "Dagspa’s tussen bos en stad", "brabant-mix", "dagspa"],
    ["noord-holland", "Kennemerland / IJmond", "Duin-strand combi’s met hotelspa", "nh-kust", "hotelspa"],
    ["overijssel", "Zwolle / Twente", "Dagdeals doordeweeks in wellnesshotels", "overijssel-deals", "hotelspa"],
    ["utrecht", "Utrechtse Heuvelrug", "Boutique spa’s en kleinere massagestudio’s", "utrecht-heuvelrug", "behandeling"],
    ["zeeland", "Walcheren / Zeeuws-Vlaanderen", "Kustwellness: let op seizoenstarieven", "zeeland-kust", "dagspa"],
    ["zuid-holland", "Haaglanden / Bollenstreek", "Thermen buiten centrum + P+R-combi’s", "zh-randstad", "dagspa"],
  ] as const
).map(([provinceSlug, clusterLabel, title, id, type]) => ({
  id,
  provinceSlug: provinceSlug as ProvinceSlug,
  clusterLabel,
  title,
  description:
    "Vergelijk badjas/slipper-inbegrepen, weekendtarieven en annulering. Klik door naar de provinciepagina voor routes en parkeercontext.",
  type: type as WellnessProviderPick["type"],
  priceHint: "Indicatief: doordeweeks vaak €35–€65 voor dagdeel; weekend +€10–€25",
}));

export function wellnessPicksByProvince(slug: ProvinceSlug): WellnessProviderPick[] {
  return WELLNESS_PROVIDER_PICKS.filter((p) => p.provinceSlug === slug);
}
