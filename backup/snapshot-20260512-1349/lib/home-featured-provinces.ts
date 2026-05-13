import type { ProvinceSlug } from "./provinces-meta";

/**
 * Uitgelichte provincies op de homepage (zoekvolume / bereik, ca. Randstad + grote vakantieregio’s).
 * Bijwerken: kwartaal of na campagne — zie `agents/home-featured-provinces.prompt.md`.
 */
export const HOME_FEATURED_PROVINCE_SLUGS: readonly ProvinceSlug[] = [
  "noord-holland",
  "zuid-holland",
  "utrecht",
  "gelderland",
  "noord-brabant",
  "limburg",
] as const;

export function isHomeFeaturedProvince(slug: ProvinceSlug): boolean {
  return (HOME_FEATURED_PROVINCE_SLUGS as readonly string[]).includes(slug);
}
