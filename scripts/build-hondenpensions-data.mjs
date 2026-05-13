/**
 * Haalt `amenity=animal_boarding` uit OSM (Nederland), filtert hond-gerelateerde locaties,
 * koppelt provincie via Nominatim reverse (max. ~1 req/s, beleid OSM).
 *
 * Gebruik: node scripts/build-hondenpensions-data.mjs
 * Output: lib/hondenpensions-osm.generated.ts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "lib", "hondenpensions-osm.generated.ts");

const OVERPASS_QUERY = `[out:json][timeout:120];
area["ISO3166-1"="NL"]->.nl;
(
  node(area.nl)[amenity=animal_boarding];
  way(area.nl)[amenity=animal_boarding];
);
out center tags;`;

const ISO3166_2_TO_SLUG = {
  "NL-GR": "groningen",
  "NL-FR": "friesland",
  "NL-DR": "drenthe",
  "NL-OV": "overijssel",
  "NL-FL": "flevoland",
  "NL-GE": "gelderland",
  "NL-UT": "utrecht",
  "NL-NH": "noord-holland",
  "NL-ZH": "zuid-holland",
  "NL-ZE": "zeeland",
  "NL-NB": "noord-brabant",
  "NL-LI": "limburg",
};

const STATE_TO_SLUG = {
  Groningen: "groningen",
  Friesland: "friesland",
  Drenthe: "drenthe",
  Overijssel: "overijssel",
  Flevoland: "flevoland",
  Gelderland: "gelderland",
  Utrecht: "utrecht",
  "Noord-Holland": "noord-holland",
  "Zuid-Holland": "zuid-holland",
  Zeeland: "zeeland",
  "Noord-Brabant": "noord-brabant",
  Limburg: "limburg",
};

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchOverpass() {
  const res = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": "DraimsDataBot/1.0 (https://draims.nl; data-build)",
    },
    body: `data=${encodeURIComponent(OVERPASS_QUERY)}`,
  });
  if (!res.ok) throw new Error(`Overpass HTTP ${res.status}`);
  return res.json();
}

function coordsFromElement(el) {
  if (el.type === "node") return { lat: el.lat, lon: el.lon };
  if (el.center) return { lat: el.center.lat, lon: el.center.lon };
  return null;
}

function tagsAnimalBoarding(tags) {
  return (tags.animal_boarding || "").toLowerCase();
}

function isDogRelevant(tags) {
  const name = (tags.name || "").toLowerCase();
  const ab = tagsAnimalBoarding(tags);
  const hasDogToken = ab.includes("dog") || /\bhond/.test(name) || name.includes("hondenhotel");
  const catOnly =
    (/\bkatten/.test(name) || name.includes("kattenpension") || name.includes("kattenhotel")) &&
    !hasDogToken &&
    !ab.includes("dog");
  const horseOnly =
    ab.includes("horse") &&
    !ab.includes("dog") &&
    (name.includes("paarden") || name.includes("stal ") || name.includes("manege"));
  const policeTraining = name.includes("politie") && name.includes("hondentraining");
  if (!tags.name || !tags.name.trim()) return false;
  if (catOnly) return false;
  if (horseOnly) return false;
  if (policeTraining) return false;
  return hasDogToken || ab.includes("dog");
}

async function reverseProvince(lat, lon) {
  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lon));
  url.searchParams.set("format", "json");
  url.searchParams.set("email", "info@draims.nl");
  const res = await fetch(url, {
    headers: {
      "User-Agent": "DraimsDataBot/1.0 (https://draims.nl; province-label)",
    },
  });
  if (!res.ok) throw new Error(`Nominatim HTTP ${res.status}`);
  const j = await res.json();
  const iso = j.address && j.address["ISO3166-2-lvl4"];
  if (iso && ISO3166_2_TO_SLUG[iso]) return ISO3166_2_TO_SLUG[iso];
  const st = j.address && j.address.state;
  if (st && STATE_TO_SLUG[st]) return STATE_TO_SLUG[st];
  return null;
}

function escapeTs(s) {
  return s.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\r?\n/g, " ");
}

async function main() {
  const data = await fetchOverpass();
  const elements = Array.isArray(data.elements) ? data.elements : [];
  const rows = [];

  for (const el of elements) {
    const tags = el.tags || {};
    if (!isDogRelevant(tags)) continue;
    const c = coordsFromElement(el);
    if (!c) continue;
    rows.push({ el, tags, lat: c.lat, lon: c.lon });
  }

  const enriched = [];
  for (let i = 0; i < rows.length; i++) {
    const { el, tags, lat, lon } = rows[i];
    if (i > 0) await sleep(1100);
    let provinceSlug = null;
    try {
      provinceSlug = await reverseProvince(lat, lon);
    } catch {
      provinceSlug = null;
    }

    const osmType = el.type;
    const osmId = el.id;
    const postcode = (tags["addr:postcode"] || "").replace(/\s+/g, "") || undefined;
    enriched.push({
      osmType,
      osmId,
      name: tags.name.trim(),
      city: tags["addr:city"] || undefined,
      postcode,
      street: tags["addr:street"] || undefined,
      housenumber: tags["addr:housenumber"] || undefined,
      website: tags.website || undefined,
      phone: tags.phone || undefined,
      lat,
      lon,
      provinceSlug,
      animalBoarding: tags.animal_boarding || undefined,
    });
  }

  const generatedAt = new Date().toISOString();

  const lines = [];
  lines.push(`/**`);
  lines.push(` * AUTO-GENERATED — run \`npm run data:pensions\` om te verversen.`);
  lines.push(` * Bron: OpenStreetMap (ODbL) + provincie-label via Nominatim reverse.`);
  lines.push(` * Gegenereerd: ${generatedAt}`);
  lines.push(` */`);
  lines.push(``);
  lines.push(`import type { ProvinceSlug } from "./provinces-meta";`);
  lines.push(``);
  lines.push(`export type OsmHondenpensionRow = {`);
  lines.push(`  osmType: "node" | "way" | "relation";`);
  lines.push(`  osmId: number;`);
  lines.push(`  name: string;`);
  lines.push(`  city?: string;`);
  lines.push(`  postcode?: string;`);
  lines.push(`  street?: string;`);
  lines.push(`  housenumber?: string;`);
  lines.push(`  website?: string;`);
  lines.push(`  phone?: string;`);
  lines.push(`  lat: number;`);
  lines.push(`  lon: number;`);
  lines.push(`  provinceSlug: ProvinceSlug | null;`);
  lines.push(`  animalBoarding?: string;`);
  lines.push(`};`);
  lines.push(``);
  lines.push(`export const OSM_HONDENPENSIONS: OsmHondenpensionRow[] = [`);

  for (const r of enriched) {
    const prov = r.provinceSlug ? `'${r.provinceSlug}'` : "null";
    const parts = [
      `{ osmType: '${r.osmType}', osmId: ${r.osmId}, name: '${escapeTs(r.name)}'`,
      r.city ? `, city: '${escapeTs(r.city)}'` : "",
      r.postcode ? `, postcode: '${escapeTs(r.postcode)}'` : "",
      r.street ? `, street: '${escapeTs(r.street)}'` : "",
      r.housenumber ? `, housenumber: '${escapeTs(r.housenumber)}'` : "",
      r.website ? `, website: '${escapeTs(r.website)}'` : "",
      r.phone ? `, phone: '${escapeTs(r.phone)}'` : "",
      `, lat: ${r.lat}, lon: ${r.lon}, provinceSlug: ${prov}`,
      r.animalBoarding ? `, animalBoarding: '${escapeTs(r.animalBoarding)}'` : "",
      ` }`,
    ];
    lines.push(`  ${parts.join("")},`);
  }

  lines.push(`];`);
  lines.push(``);

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, lines.join("\n") + "\n", "utf8");
  console.log(`Wrote ${enriched.length} rows to ${path.relative(ROOT, OUT)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
