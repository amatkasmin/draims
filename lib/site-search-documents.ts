import { HOND_TIPS, hondTipPublicHref } from "./hondvriendelijk-data";
import { PROVINCES, type ProvinceSlug } from "./province-pages";

export type SiteSearchDocument = {
  id: string;
  title: string;
  href: string;
  excerpt: string;
  /** Extra zoektermen (klein geschreven) */
  tags: string[];
};

const CORE: SiteSearchDocument[] = [
  {
    id: "home",
    title: "Home",
    href: "/",
    excerpt: "Leuke activiteiten door Nederland: uitjes, wellness, weekend weg en hondvriendelijke hotspots.",
    tags: ["home", "start", "draims"],
  },
  {
    id: "uitjes",
    title: "Uitjes",
    href: "/uitjes",
    excerpt: "Drie budgetdrempels (€25 / €75 / €100) plus thema's: ontspanning, natuur & wandelen, weekend weg en hondvriendelijk.",
    tags: ["uitjes", "budget", "dagje uit"],
  },
  {
    id: "onder-25",
    title: "Uitjes onder €25",
    href: "/uitjes/onder-25",
    excerpt: "Goedkope uitjes: musea, natuur en slim gecombineerde stadswandelingen.",
    tags: ["goedkoop", "25 euro", "budget"],
  },
  {
    id: "onder-75",
    title: "Uitjes onder €75",
    href: "/uitjes/onder-75",
    excerpt: "Volwaardige dagjes uit met wellness of diner.",
    tags: ["75 euro", "dagje uit", "wellness combinatie"],
  },
  {
    id: "onder-100",
    title: "Uitjes onder €100",
    href: "/uitjes/onder-100",
    excerpt: "Extra ruim budget voor belevingen, arrangementen en exclusievere dagjes.",
    tags: ["100 euro", "luxe", "arrangement"],
  },
  {
    id: "wellness",
    title: "Wellness & spa",
    href: "/wellness",
    excerpt: "Sauna, spa en massages begrijpen en vergelijken.",
    tags: ["spa", "sauna", "massage", "ontspanning"],
  },
  {
    id: "weekend",
    title: "Weekend weg",
    href: "/weekendjes-weg",
    excerpt: "Tips voor betaalbare weekends en verblijf.",
    tags: ["weekendje", "overnachten", "trip"],
  },
  {
    id: "hond",
    title: "Hondvriendelijke uitjes",
    href: "/hondvriendelijk",
    excerpt: "Trending tips voor wandelen, eten en slapen met je hond.",
    tags: ["hond", "honden", "dog"],
  },
  {
    id: "hond-wandel",
    title: "Wandelroutes met hond",
    href: "/hondvriendelijk/wandelroutes",
    excerpt: "Routekeuze, losloop en voorbereiding.",
    tags: ["wandelen", "route", "natuur"],
  },
  {
    id: "hond-rest",
    title: "Hondvriendelijke restaurants",
    href: "/hondvriendelijk/restaurants",
    excerpt: "Terras, reserveren en etiquette.",
    tags: ["restaurant", "terras", "eten"],
  },
  {
    id: "hond-hotel",
    title: "Hondvriendelijke hotels",
    href: "/hondvriendelijk/hotels",
    excerpt: "Overnachten met toeslagen en faciliteiten.",
    tags: ["hotel", "overnachten"],
  },
  {
    id: "hond-pension",
    title: "Hondenpensions",
    href: "/hondvriendelijk/pensions",
    excerpt: "Pension kiezen en voorbereiden.",
    tags: ["pension", "opvang"],
  },
  {
    id: "provincies",
    title: "Provincies",
    href: "/provincies",
    excerpt: "Alle provinciepagina's met uitjes en natuur.",
    tags: ["regio", "nederland"],
  },
  {
    id: "over",
    title: "Over Draims",
    href: "/over-draims",
    excerpt: "Missie en redactioneel beleid.",
    tags: ["over", "missie"],
  },
  {
    id: "contact",
    title: "Contact",
    href: "/contact",
    excerpt: "Mail Draims voor vragen of samenwerking.",
    tags: ["contact", "mail"],
  },
  {
    id: "privacy",
    title: "Privacybeleid",
    href: "/privacybeleid",
    excerpt: "Gegevens en cookies overzicht.",
    tags: ["privacy", "avg"],
  },
  {
    id: "affiliate",
    title: "Affiliate disclaimer",
    href: "/affiliate-disclaimer",
    excerpt: "Transparantie over affiliate links.",
    tags: ["affiliate", "disclaimer"],
  },
  {
    id: "deals",
    title: "Deals",
    href: "/deals",
    excerpt: "Slim omgaan met aanbiedingen.",
    tags: ["deal", "korting"],
  },
  {
    id: "blog",
    title: "Blog",
    href: "/blog",
    excerpt: "Artikelen en seizoensideeën.",
    tags: ["blog", "nieuws"],
  },
];

function provinceDocs(): SiteSearchDocument[] {
  return (Object.keys(PROVINCES) as ProvinceSlug[]).map((slug) => {
    const p = PROVINCES[slug];
    return {
      id: `provincie-${slug}`,
      title: `${p.name} — provincie`,
      href: `/provincie/${slug}`,
      excerpt: p.intro,
      tags: [slug, p.name.toLowerCase(), "provincie", "uitjes"],
    };
  });
}

function hondTipDocs(): SiteSearchDocument[] {
  return HOND_TIPS.map((t) => ({
    id: `hond-${t.id}`,
    title: t.title,
    href: hondTipPublicHref(t),
    excerpt: `${t.regionLabel} · ${t.practicalTip}`,
    tags: [
      t.category,
      t.regionLabel.toLowerCase(),
      t.provinceSlug,
      "hond",
      "parkeer",
      t.priceBand === "€" ? "betaalbaar" : "middensegment",
    ],
  }));
}

export const SITE_SEARCH_DOCUMENTS: SiteSearchDocument[] = [
  ...CORE,
  ...provinceDocs(),
  ...hondTipDocs(),
];
