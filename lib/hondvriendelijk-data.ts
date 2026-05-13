/**
 * Redactionele verzamellijsten voor inspiratie.
 * Prijzen, hondenbeleid en parkeertarieven wijzigen — altijd controleren bij de aanbieder ter plaatse.
 */

import type { ProvinceSlug } from "./provinces-meta";

export type ParkingInfo = {
  /** Bijv. "P+R station", "bossingang parkeerplaats" */
  label: string;
  /** true = betaald, false = gratis (of dominantly gratis), null = variabel/onbekend */
  paid: boolean | null;
};

export type HondTipCategory = "wandelroutes" | "hotels" | "restaurants" | "pensions";

export type HondProvinceRef = ProvinceSlug | "anders";

export type HondTip = {
  id: string;
  category: HondTipCategory;
  title: string;
  /** Koppel aan provinciepagina waar mogelijk */
  provinceSlug: HondProvinceRef;
  regionLabel: string;
  /** Waarom dit nu vaak gezocht wordt */
  trendingNote: string;
  /** Budgetindruk */
  priceBand: "€" | "€€";
  parking: ParkingInfo[];
  practicalTip: string;
};

export const HOND_TIPS: HondTip[] = [
  {
    id: "walk-posbank",
    category: "wandelroutes",
    title: "Veluwezoom rond de Posbank",
    provinceSlug: "gelderland",
    regionLabel: "Rheden · Gelderland",
    trendingNote: "Populair weekendpad met uitzicht over heide en bos.",
    priceBand: "€",
    parking: [
      { label: "Parkeerplaats Posbank (grote velden)", paid: true },
      { label: "P+R + OV naar Velp mogelijk als alternatief", paid: false },
    ],
    practicalTip: "Vaak druk bij zon; ga vroeg of doordeweeks. Controleer lokale aanlijnregels in natuurgebieden.",
  },
  {
    id: "walk-kampina",
    category: "wandelroutes",
    title: "De Kampina (mistige bos- en heidepaden)",
    provinceSlug: "noord-brabant",
    regionLabel: "Boxtel · Noord-Brabant",
    trendingNote: "Favoriet bij fotografen en rustzoekers.",
    priceBand: "€",
    parking: [
      { label: "Parkeerplaatsen bij officiële ingangen", paid: true },
      { label: "Kleine rustpunten langs fietsknooppunten soms gratis langsweg", paid: null },
    ],
    practicalTip: "Neem water voor je hond mee; deel paden met rust fietsers.",
  },
  {
    id: "walk-heuvelrug",
    category: "wandelroutes",
    title: "Utrechtse Heuvelrug (knooppaden)",
    provinceSlug: "utrecht",
    regionLabel: "Verspreid · provincie Utrecht",
    trendingNote: "Groen dichtbij de Randstad; veel halflange rondes.",
    priceBand: "€",
    parking: [
      { label: "Bospercelen met parkeerveld (variabel per startpunt)", paid: true },
      { label: "Gratis straatparkeren bij kleine dorpen soms mogelijk", paid: null },
    ],
    practicalTip: "Kies een rustig startpunt via een kaart-app; vermijd nestseizoen afzettingen.",
  },
  {
    id: "walk-heuvelland",
    category: "wandelroutes",
    title: "Zuid-Limburgse heuvelwandeling",
    provinceSlug: "limburg",
    regionLabel: "Heuvelland · Limburg",
    trendingNote: "Zicht routes en dorpscafés combineren gaat viral op social.",
    priceBand: "€",
    parking: [
      { label: "Dorpskern of uitgestippelde wandelparking", paid: null },
      { label: "Toeristisch parkeerterrein bij drukke uitkijkpunten", paid: true },
    ],
    practicalTip: "Piekweekenden zijn druk — reserveer een terras voor lunch als je met hond wilt zitten.",
  },
  {
    id: "walk-groene-hart",
    category: "wandelroutes",
    title: "Groene Hart: weidelandschap & dijken",
    provinceSlug: "utrecht",
    regionLabel: "Krimpen · Krimpenerwaard (Groene Hart)",
    trendingNote: "Betaalbare dag met veel gratis kilometers langs water.",
    priceBand: "€",
    parking: [
      { label: "Kleine parkeerhavens bij dorpen vaak gratis", paid: false },
      { label: "Betaalde havens bij populaire recreatiestrandjes", paid: true },
    ],
    practicalTip: "Let op grazende kuddes en losloopverboden per perceel.",
  },
  {
    id: "walk-meinweg",
    category: "wandelroutes",
    title: "Nationaal Park De Meinweg",
    provinceSlug: "limburg",
    regionLabel: "Roerdalen · Limburg",
    trendingNote: "Rustige bossen en geaccidenteerde paadjes.",
    priceBand: "€",
    parking: [
      { label: "Bezoekersparkeerplaats bij entrees", paid: true },
    ],
    practicalTip: "Combineer met grenspark — check grensoverschrijdende regels voor honden.",
  },

  {
    id: "hotel-veluwe-rand",
    category: "hotels",
    title: "Hotel aan de Veluwezoom (keten | bosrand)",
    provinceSlug: "gelderland",
    regionLabel: "Arnhem / Rheden · Gelderland",
    trendingNote: "Combinatie van bos en stad werkt goed voor een betaalbaar weekend.",
    priceBand: "€€",
    parking: [
      { label: "Hotelparking (vaak tegen toeslag)", paid: true },
      { label: "Openbare straat buiten centrum soms gratis", paid: null },
    ],
    practicalTip: "Vraag expliciet naar hondenkamers en schoonmaaktoeslag vóór je betaalt.",
  },
  {
    id: "hotel-maastricht-singels",
    category: "hotels",
    title: "Boutiquehotel nabij singels Wyck",
    provinceSlug: "limburg",
    regionLabel: "Maastricht · Limburg",
    trendingNote: "Stad + groen in Limburg blijft trending voor citytrip.",
    priceBand: "€€",
    parking: [
      { label: "Garage centrum (betaald, vaak dagticket)", paid: true },
      { label: "P+R Randwyck + pontje/fiets naar centrum", paid: false },
    ],
    practicalTip: "Centrumhotels hebben beperkt hondenbeleid — mail een screenshot van je reservering.",
  },
  {
    id: "hotel-den-bosch-rand",
    category: "hotels",
    title: "Hotel net buiten oude binnenstad Den Bosch",
    provinceSlug: "noord-brabant",
    regionLabel: "'s-Hertogenbosch · Noord-Brabant",
    trendingNote: "Rustiger slapen, stad loopbaar of met bus.",
    priceBand: "€€",
    parking: [
      { label: "Hotel eigen terrein meestal betaald", paid: true },
      { label: "P+R transfer naar centrum optie", paid: null },
    ],
    practicalTip: "Combineer met Kampina-wandeling een andere dag voor rust.",
  },
  {
    id: "hotel-utrecht-rand",
    category: "hotels",
    title: "Designhotel rand Utrecht (groen dichtbij)",
    provinceSlug: "utrecht",
    regionLabel: "Utrecht · provincie Utrecht",
    trendingNote: "Werkweek-stedentrips met hond blijven zoekvolume trekken.",
    priceBand: "€€",
    parking: [
      { label: "Ondergrondse parkeergarage bij station/wijk", paid: true },
    ],
    practicalTip: "Kies kamers zonder tapijt als je hond nat wordt van wandelen.",
  },
  {
    id: "hotel-nijmegen-rijn",
    category: "hotels",
    title: "Hotelketen bij Rijn Waalcrossing",
    provinceSlug: "gelderland",
    regionLabel: "Nijmegen · Gelderland",
    trendingNote: "Betaalbare ketens met duidelijke hondentoelage zijn trending bij planners.",
    priceBand: "€",
    parking: [
      { label: "Garage hotel (betaald)", paid: true },
      { label: "Straat buiten centrum soms gratis ‘s avonds", paid: null },
    ],
    practicalTip: "Vergelijk annuleringsvoorwaarden; stadsparken zijn populair voor uitlaten.",
  },
  {
    id: "hotel-brabant-kempen",
    category: "hotels",
    title: "Landelijk hotel Kempense dorpen",
    provinceSlug: "noord-brabant",
    regionLabel: "Kempen · Noord-Brabant",
    trendingNote: "Rust + uitstapjes naar natuur en kleine steden.",
    priceBand: "€€",
    parking: [
      { label: "Eigen parkeerplaats hotel vaak gratis", paid: false },
    ],
    practicalTip: "Vraag naar uitlaatzone op het terrein of direct naast het pand.",
  },

  {
    id: "rest-wyck-maastricht",
    category: "restaurants",
    title: "Wyck Maastricht — terrasroute langs Maas",
    provinceSlug: "limburg",
    regionLabel: "Maastricht · Limburg",
    trendingNote: "Terrassen met ruim looppad populair bij hondenbezitters.",
    priceBand: "€",
    parking: [
      { label: "Garage Mosae Forum / stationszone", paid: true },
      { label: "P+R + lopen", paid: false },
    ],
    practicalTip: "Bel 30 min van tevoren: “met hond op terras mogelijk?” Vermijd piek lunch.",
  },
  {
    id: "rest-nijmegen-waalkade",
    category: "restaurants",
    title: "Waalkade Nijmegen — rivierterrassen",
    provinceSlug: "gelderland",
    regionLabel: "Nijmegen · Gelderland",
    trendingNote: "Zomerse trending spots aan het water.",
    priceBand: "€",
    parking: [
      { label: "Parkeergarages centrum", paid: true },
      { label: "P+R hazenkamp + bus", paid: false },
    ],
    practicalTip: "Kies windzijde voor je hond bij afkoeling; neem eigen drinkbak.",
  },
  {
    id: "rest-utrecht-gracht",
    category: "restaurants",
    title: "Utrecht — grachtterrassen buiten centrumkern",
    provinceSlug: "utrecht",
    regionLabel: "Utrecht · provincie Utrecht",
    trendingNote: "Rustiger dan het absolute centrum; betaalbare lunchspots.",
    priceBand: "€",
    parking: [
      { label: "Garages Springweg / La Vie", paid: true },
    ],
    practicalTip: "Vraag naar binnenplaats als het regent — niet elke zaak kan dit.",
  },
  {
    id: "rest-den-bosch-haven",
    category: "restaurants",
    title: "Dieze / havenkwartier Den Bosch",
    provinceSlug: "noord-brabant",
    regionLabel: "'s-Hertogenbosch · Noord-Brabant",
    trendingNote: "Water + terras trekt families met hond.",
    priceBand: "€",
    parking: [
      { label: "Transferium Deutersestraat / stadsgarages", paid: true },
    ],
    practicalTip: "Kijk naar grotere terrassen — meer ruimte tussen tafels.",
  },
  {
    id: "rest-arnhem-modekwartier",
    category: "restaurants",
    title: "Arnhem Modekwartier — brunch & terras",
    provinceSlug: "gelderland",
    regionLabel: "Arnhem · Gelderland",
    trendingNote: "Shoppen + lunch met hond wordt vaak gecombineerd.",
    priceBand: "€",
    parking: [
      { label: "Korenmarkt garages", paid: true },
      { label: "P+R Elderveld + snelbus", paid: false },
    ],
    practicalTip: "Neem een kleedje voor stoelen als je hond op schoot mag.",
  },
  {
    id: "rest-brabant-kempen-dorp",
    category: "restaurants",
    title: "Brabants dorpscafé met groot terras",
    provinceSlug: "noord-brabant",
    regionLabel: "Kempen · Noord-Brabant",
    trendingNote: "Lokaal en betaalbaar; rustiger voor nerveuze honden.",
    priceBand: "€",
    parking: [
      { label: "Dorpsplein vaak gratis kort parkeren", paid: false },
    ],
    practicalTip: "Zondagmiddag kan vol zijn bij sportclubs — even bellen.",
  },

  {
    id: "pen-gelder-vallei",
    category: "pensions",
    title: "Kleinschalig pension Gelderse Vallei",
    provinceSlug: "gelderland",
    regionLabel: "Ede / Wageningen · Gelderland",
    trendingNote: "Vraag naar groeps- versus kleine opvang — trending bij sensitieve honden.",
    priceBand: "€€",
    parking: [
      { label: "Eigen terrein pension meestal gratis afzetten", paid: false },
    ],
    practicalTip: "Vraag naar camerabeveiliging, vaccinaties en proefdag.",
  },
  {
    id: "pen-limburg-heuvelland",
    category: "pensions",
    title: "Pension met buitenren Zuid-Limburg",
    provinceSlug: "limburg",
    regionLabel: "Heuvelland · Limburg",
    trendingNote: "Combinatie met vakantie eigenaren uit het zuiden.",
    priceBand: "€€",
    parking: [
      { label: "Privé parkeerplaats", paid: false },
    ],
    practicalTip: "Check hitteprotocol zomer (schaduw, zwembad-regels).",
  },
  {
    id: "pen-brabant-boxtel",
    category: "pensions",
    title: "Hondenhotel nabij bossen Kampina",
    provinceSlug: "noord-brabant",
    regionLabel: "Boxtel · Noord-Brabant",
    trendingNote: "Logisch voor wie Bossche/Natuur-combinatie plant.",
    priceBand: "€€",
    parking: [
      { label: "Eigen parkeerplaats", paid: false },
    ],
    practicalTip: "Vraag hoe vaak uitgelaten wordt op drukke vakantiedagen.",
  },
  {
    id: "pen-utrecht-rand",
    category: "pensions",
    title: "Dagopvang & boarding Randstad Utrecht",
    provinceSlug: "utrecht",
    regionLabel: "Randgemeente Utrecht",
    trendingNote: "Stadsmensen zoeken flexibele dagopvang voor werkritten.",
    priceBand: "€€",
    parking: [
      { label: "Bedrijventerrein parkeerplaats vaak gratis", paid: false },
    ],
    practicalTip: "Maak afspraken over gedrag met andere honden in groepshok.",
  },
  {
    id: "pen-nijmegen-plateau",
    category: "pensions",
    title: "Landelijk pension bij Nijmeegs plateau",
    provinceSlug: "gelderland",
    regionLabel: "Beuningen / Berg en Dal · Gelderland",
    trendingNote: "Rust + bossen dichtbij voor uitlaters.",
    priceBand: "€€",
    parking: [
      { label: "Eigen oprit", paid: false },
    ],
    practicalTip: "Lever voer mee bij voedselgevoeligheid — niet elk pension wil voer wisselen.",
  },
  {
    id: "pen-brabant-tilburg",
    category: "pensions",
    title: "Pension met trainingslijnpakket (optioneel)",
    provinceSlug: "noord-brabant",
    regionLabel: "Tilburg · Noord-Brabant",
    trendingNote: "Eigenaren zoeken structurele bezigheid tijdens vakantie.",
    priceBand: "€€",
    parking: [
      { label: "Straat parkeren", paid: null },
    ],
    practicalTip: "Vraag naar certificering / samenwerking dierenarts.",
  },
  {
    id: "pen-drenthe-natuur",
    category: "pensions",
    title: "Kleinschalig pension bij Drentsche Aa-achtige streek",
    provinceSlug: "drenthe",
    regionLabel: "Zuid-Drenthe · Drenthe",
    trendingNote: "Rustzoekers combineren vaak pension + lange boswandeling.",
    priceBand: "€€",
    parking: [
      { label: "Eigen oprit / erf", paid: false },
    ],
    practicalTip:
      "Kies partijen met consistente hoge scores op Google (≥4,5★, voldoende volume) en vraag naar groeps- versus individuele huisvesting.",
  },
  {
    id: "pen-flevoland-zeewolde",
    category: "pensions",
    title: "Pension nabij groene buffer Flevoland",
    provinceSlug: "flevoland",
    regionLabel: "Zeewolde / Dronten · Flevoland",
    trendingNote: "Handig voor Randsteden die richting Veluwe/Flevoland pendelen.",
    priceBand: "€€",
    parking: [
      { label: "Bedrijfslaan / erf", paid: false },
    ],
    practicalTip:
      "Controleer openingstijden ophaal/ breng — bij drukte vakantie vaak vaste tijdslots.",
  },
  {
    id: "pen-friesland-water",
    category: "pensions",
    title: "Pension Fries meren- / havenregio",
    provinceSlug: "friesland",
    regionLabel: "Zuidwest Friesland · Friesland",
    trendingNote: "Populair bij watersport-eigenaren die hun hond willen laten logeren.",
    priceBand: "€€",
    parking: [
      { label: "Dorpsstraat kort parkeren", paid: null },
    ],
    practicalTip:
      "Let op vochtregeling bij natte honden; vraag naar droogkamers of verwarmde bench.",
  },
  {
    id: "pen-groningen-hogeland",
    category: "pensions",
    title: "Pension Hogeland / stad Groningen rand",
    provinceSlug: "groningen",
    regionLabel: "Hogeland · Groningen",
    trendingNote: "Combineer met stadswandeling of wad-uitstap als je zelf op pad gaat.",
    priceBand: "€€",
    parking: [
      { label: "Eigen terrein", paid: false },
    ],
    practicalTip:
      "Vergelijk prijzen piek december & zomer; betrouwbare pensions communiceren duidelijke prijslijsten.",
  },
  {
    id: "pen-noord-holland-kust",
    category: "pensions",
    title: "Pension tussen duin en stad (NH)",
    provinceSlug: "noord-holland",
    regionLabel: "Kennemerland · Noord-Holland",
    trendingNote: "Vraag naar parkeerplek voor vakantiegasten — kust is seizoensdruk.",
    priceBand: "€€",
    parking: [
      { label: "Eigen terrein of straat", paid: null },
    ],
    practicalTip:
      "Check of ze allergieën en medicatie protocol schriftelijk vastleggen.",
  },
  {
    id: "pen-overijssel-twente",
    category: "pensions",
    title: "Twents pension met ruime buitenren",
    provinceSlug: "overijssel",
    regionLabel: "Twente · Overijssel",
    trendingNote: "Twente blijft zoekvolume trekken voor langere vakanties.",
    priceBand: "€€",
    parking: [
      { label: "Laan naar erf", paid: false },
    ],
    practicalTip:
      "Vraag naar socialisatie met andere honden — sommige pensions werken alleen met vaste roosters.",
  },
  {
    id: "pen-zeeland-kust",
    category: "pensions",
    title: "Pension Zeelandse kuststreek",
    provinceSlug: "zeeland",
    regionLabel: "Walcheren / Zeeuws-Vlaanderen · Zeeland",
    trendingNote: "Zout en wind vragen extra vacht- / oorzorg bij terugkomst.",
    priceBand: "€€",
    parking: [
      { label: "Dorpsplein", paid: null },
    ],
    practicalTip:
      "Kies pensions die hitteplan hebben bij zomerhitte — schaduw en koel water.",
  },
  {
    id: "pen-zuid-holland-randstad",
    category: "pensions",
    title: "Pension net buiten Randstad-drukte",
    provinceSlug: "zuid-holland",
    regionLabel: "Groene hart / Midden-Delfland · Zuid-Holland",
    trendingNote: "Stedelingen zoeken betaalbare opvang buiten filetoppen.",
    priceBand: "€€",
    parking: [
      { label: "P+R + taxi laatste km", paid: null },
    ],
    practicalTip:
      "Combineer ophalen met rustig tijdstip; vraag naar webcam of dagelijkse foto-updates.",
  },
];

export function tipsByCategory(cat: HondTipCategory): HondTip[] {
  return HOND_TIPS.filter((t) => t.category === cat);
}

/** Publieke URL naar één tip (anker op de categoriepagina). */
export function hondTipPublicHref(tip: Pick<HondTip, "id" | "category">): string {
  return `/hondvriendelijk/${tip.category}#tip-${tip.id}`;
}

export function tipsForProvince(slug: string): HondTip[] {
  return HOND_TIPS.filter((t) => t.provinceSlug === slug);
}

/** Alleen pension-tips voor een provincie (voor o.a. `/hondvriendelijk/pensions`). */
export function pensionTipsForProvince(slug: string): HondTip[] {
  return HOND_TIPS.filter((t) => t.category === "pensions" && t.provinceSlug === slug);
}
