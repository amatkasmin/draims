import type { HondTip } from "./hondvriendelijk-data";
import { tipsForProvince } from "./hondvriendelijk-data";

export type ProvinceSlug = "gelderland" | "limburg" | "noord-brabant" | "utrecht";

export type ProvinceRecord = {
  slug: ProvinceSlug;
  name: string;
  headline: string;
  intro: string;
  imageSrc: string;
  /** Interne links voor samenhang */
  highlights: { label: string; href: string }[];
};

export const PROVINCES: Record<ProvinceSlug, ProvinceRecord> = {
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
};

export function provinceTips(slug: ProvinceSlug): HondTip[] {
  return tipsForProvince(slug);
}

export function allProvinceSlugs(): ProvinceSlug[] {
  return Object.keys(PROVINCES) as ProvinceSlug[];
}
