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

/** Provinciekoppelbare hero-afbeeldingen (Unsplash); sfeer, niet per se exacte GPS-locatie. */
export const PROVINCES: Record<ProvinceSlug, ProvinceRecord> = {
  drenthe: {
    slug: "drenthe",
    name: "Drenthe",
    headline: "Rustige bossen, heide en sterren donker",
    intro:
      "Drenthe nodigt uit voor lange wandelingen en stille weekends. Parkeer bij officiële natuurtoegangen — vaak betaald bij populaire startpunten; langs kleine dorpen soms gratis.",
    imageSrc:
      "https://images.unsplash.com/photo-1448375240586-882707a88846?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1490750967868-88aa4487c946?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1540979388789-6d28da1dcdf7?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1604488277305-817b4add03dc?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1500382017468-9049fed747be?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1706122838634-7dbb584b630d?auto=format&fit=crop&w=1400&q=80",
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
      "Van bossen bij Boxtel tot stadstuinen in Den Bosch: Brabant leent zich voor gecombineerde dagjes. Parkeer bij bezoekersingangen van natuurgebieden — vrijwel altijd betaald.",
    imageSrc:
      "https://images.unsplash.com/photo-1578647450514-c4dee88dfc95?auto=format&fit=crop&w=1400&q=80",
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
    headline: "Duinen, strand en levendige steden",
    intro:
      "Kust en Kennemer landschap zijn populair het hele jaar. Parkeer bij duinen vaak zonegebonden (betaald); P+R naar stad kan voordeliger zijn dan centrumgarages.",
    imageSrc:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1473448912268-2024542d218a?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1572381193986-acd2d775d41e?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1437719417032-8595f9b6abab?auto=format&fit=crop&w=1400&q=80",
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
    imageSrc:
      "https://images.unsplash.com/photo-1512470879717-34ba75dd297f?auto=format&fit=crop&w=1400&q=80",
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
