/**
 * Alle officiële provincies van Nederland (2026).
 * Centrale slug-definitie om import-cycles met hondvriendelijke-data te voorkomen.
 */
export const PROVINCE_SLUGS = [
  "drenthe",
  "flevoland",
  "friesland",
  "gelderland",
  "groningen",
  "limburg",
  "noord-brabant",
  "noord-holland",
  "overijssel",
  "utrecht",
  "zeeland",
  "zuid-holland",
] as const;

export type ProvinceSlug = (typeof PROVINCE_SLUGS)[number];

export function isProvinceSlug(value: string): value is ProvinceSlug {
  return (PROVINCE_SLUGS as readonly string[]).includes(value);
}
