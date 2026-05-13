import type { HondTip } from "./hondvriendelijk-data";
import { tipsForProvince } from "./hondvriendelijk-data";
import type { ProvinceSlug } from "./provinces-meta";
import { PROVINCE_SLUGS, isProvinceSlug } from "./provinces-meta";

export type { ProvinceSlug } from "./provinces-meta";

export type ProvinceRecord = {
  slug: ProvinceSlug;
  name: string;
  headline: string;
  intro: string;
  imageSrc: string;
  highlights: { label: string; href: string }[];
};

/** Provinciekoppelbare hero-afbeeldingen: lokaal onder `/public/provinces/<slug>.jpg` (stabiel). Zie `public/provinces/ATTRIBUTION.txt` voor Unsplash-bron per bestand. */
export const PROVINCES: Record<ProvinceSlug, ProvinceRecord> = {
  drenthe: {
    slug: "drenthe",
    name: "Drenthe",
    headline: "Rustige bossen, heide en sterren donker",
    intro:
      "Drenthe nodigt uit voor lange wandelingen en stille weekends. Parkeer bij officiële natuurtoegangen — vaak betaald bij populaire startpunten; langs kleine dorpen soms gratis.",
    imageSrc: "/provinces/drenthe.jpg",
    highlights: [
      { label: "Uitjes onder €25", href: "/uitjes/onder-25" },
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Wandelroutes met hond", href: "/hondvriendelijk/wandelroutes" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  flevoland: {
    slug: "flevoland",
    name: "Flevoland",
    headline: "Ruimte, horizon en moderne natuur",
    intro:
      "Het nieuwste land extra groot uitgestrekt: fietsen, wandelen en uitwaaien. Let op wind op dijken; parkeer bij recreatiehavens of P+R — mix van gratis en betaalde velden.",
    imageSrc: "/provinces/flevoland.jpg",
    highlights: [
      { label: "Alle uitjes", href: "/uitjes" },
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Wellness", href: "/wellness" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  friesland: {
    slug: "friesland",
    name: "Friesland",
    headline: "Meren, dijken en Friese rust",
    intro:
      "Water en lucht: Friesland leent zich voor lange ritten en picknickroutes langs havens. Parkeer bij jachthavens en dorpskernsoms vaak gratis kort; drukbezochte plekken vaak betaald.",
    imageSrc: "/provinces/friesland.jpg",
    highlights: [
      { label: "Uitjes onder €75", href: "/uitjes/onder-75" },
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Hondvriendelijke hotels", href: "/hondvriendelijk/hotels" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  gelderland: {
    slug: "gelderland",
    name: "Gelderland",
    headline: "Bossen, rivieren en de Veluwezoom",
    intro:
      "Gelderland combineert steden als Arnhem en Nijmegen met uitgestrekte natuur. Ideaal voor betaalbare wandelingen met optionele parkeerkosten bij officiële bossen en uitkijkpunten.",
    imageSrc: "/provinces/gelderland.jpg",
    highlights: [
      { label: "Uitjes onder €25", href: "/uitjes/onder-25" },
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Wandelroutes met hond", href: "/hondvriendelijk/wandelroutes" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  groningen: {
    slug: "groningen",
    name: "Groningen",
    headline: "Wijdse vergezichten en stad met karakter",
    intro:
      "Van stadspark tot het Hogeland: Groningen voelt ruim en rustig tegelijk. Combineer OV met fiets; parkeer in stad vaak garage (betaald), buiten de kern soms gratis langs fietsknooppunten.",
    imageSrc: "/provinces/groningen.jpg",
    highlights: [
      { label: "Uitjes onder €25", href: "/uitjes/onder-25" },
      { label: "Alle uitjes", href: "/uitjes" },
      { label: "Hondvriendelijke restaurants", href: "/hondvriendelijk/restaurants" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  limburg: {
    slug: "limburg",
    name: "Limburg",
    headline: "Heuvels, dorpscafés en rustige bossen",
    intro:
      "Zuid-Limburg trekt met heuvelroutes en Bourgondische sfeer. Parkeer vooral bij dorpskernen of officiële voorzieningen — betaald bij populaire uitkijkpunten.",
    imageSrc: "/provinces/limburg.jpg",
    highlights: [
      { label: "Uitjes onder €75", href: "/uitjes/onder-75" },
      { label: "Wellness", href: "/wellness" },
      { label: "Hondvriendelijke hotels", href: "/hondvriendelijk/hotels" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  "noord-brabant": {
    slug: "noord-brabant",
    name: "Noord-Brabant",
    headline: "Kempen, Kampina en bourgondische steden",
    intro:
      "Combineer bourgondisch terras of stadscafé met een ochtend in de Kempen of het Kampina: Brabant leent zich voor gecombineerde dagjes. Parkeer bij bezoekersingangen van natuurgebieden — vrijwel altijd betaald.",
    imageSrc: "/provinces/noord-brabant.jpg",
    highlights: [
      { label: "Uitjes overzicht", href: "/uitjes" },
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Hondvriendelijke restaurants", href: "/hondvriendelijk/restaurants" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  "noord-holland": {
    slug: "noord-holland",
    name: "Noord-Holland",
    headline: "Duinen, water en levendige steden",
    intro:
      "Kennemer duinen en strand wisselen af met Amsterdam: grachten, havens en nieuwe buurten aan het water (zoals IJburg). Parkeer bij duinen vaak zonegebonden (betaald); P+R naar de stad kan voordeliger zijn dan centrumgarages.",
    imageSrc: "/provinces/noord-holland.jpg",
    highlights: [
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Uitjes onder €75", href: "/uitjes/onder-75" },
      { label: "Wandelroutes met hond", href: "/hondvriendelijk/wandelroutes" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  overijssel: {
    slug: "overijssel",
    name: "Overijssel",
    headline: "Rivieren, bossen en Hanzesteden",
    intro:
      "Groen lint langs rivieren en uitgestrekte bosgebieden rond Zwolle en Deventer. Kleine parkeerhavens bij dorpen zijn vaak vrij of goedkoop; stadshuizen meestal betaald.",
    imageSrc: "/provinces/overijssel.jpg",
    highlights: [
      { label: "Uitjes onder €25", href: "/uitjes/onder-25" },
      { label: "Wellness", href: "/wellness" },
      { label: "Hondvriendelijke pensions", href: "/hondvriendelijk/pensions" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  utrecht: {
    slug: "utrecht",
    name: "Utrecht",
    headline: "Groen vlakbij de stad",
    intro:
      "De Utrechtse Heuvelrug en het Groene Hart leveren betaalbare kilometers natuur. Combineer met OV of P+R om parkeerkosten in de stad te beperken.",
    imageSrc: "/provinces/utrecht.jpg",
    highlights: [
      { label: "Uitjes onder €25", href: "/uitjes/onder-25" },
      { label: "Wellness", href: "/wellness" },
      { label: "Wandelroutes met hond", href: "/hondvriendelijk/wandelroutes" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  zeeland: {
    slug: "zeeland",
    name: "Zeeland",
    headline: "Zeedijk, strand en ruim uitwaaien",
    intro:
      "Zeeland is horizon en wind — ideaal voor uitgestrekte strand- en dijkwandelingen. Strandparking seizoensgebonden (betaald); soms gratis fietsroute-alternatieven.",
    imageSrc: "/provinces/zeeland.jpg",
    highlights: [
      { label: "Weekend weg", href: "/weekendjes-weg" },
      { label: "Alle uitjes", href: "/uitjes" },
      { label: "Hondvriendelijke hotels", href: "/hondvriendelijk/hotels" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
  "zuid-holland": {
    slug: "zuid-holland",
    name: "Zuid-Holland",
    headline: "Steden, havens en groene buffers",
    intro:
      "Van Haag tot Rotterdam: cultuur dichtbij, groen net buiten de stad. Gebruik P+R en fiets om parkeerstress te verminderen; garages centrum vrijwel altijd betaald.",
    imageSrc: "/provinces/zuid-holland.jpg",
    highlights: [
      { label: "Uitjes onder €75", href: "/uitjes/onder-75" },
      { label: "Wellness", href: "/wellness" },
      { label: "Hondvriendelijke restaurants", href: "/hondvriendelijk/restaurants" },
      { label: "Alle provincies", href: "/provincies" },
    ],
  },
};

export function provinceTips(slug: ProvinceSlug): HondTip[] {
  return tipsForProvince(slug);
}

export function allProvinceSlugs(): ProvinceSlug[] {
  return [...PROVINCE_SLUGS];
}

export { isProvinceSlug };
