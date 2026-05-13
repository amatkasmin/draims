/**
 * Centrale index van redactie-/curation-prompts (Cursor- of andere AI-agents).
 * Paden zijn relatief ten opzichte van de repository-root.
 */
export type DraimsAgent = {
  id: string;
  title: string;
  summary: string;
  promptPath: string;
  /** Welke code/data deze agent primair onderhoudt */
  knowledgeTargets: string[];
  /** Welke routes of URL-paden de inhoud het zichtbaarst raakt */
  siteRoutes: string[];
};

export const DRAIMS_AGENTS: DraimsAgent[] = [
  {
    id: "budget-uitjes",
    title: "Budget-uitjes curator",
    summary:
      "Koppelt activiteiten aan budgetniveaus (€25 / €75 / €100), met provincieverwijzingen en consistente tone-of-voice.",
    promptPath: "agents/draims-budget-uitjes.prompt.md",
    knowledgeTargets: ["lib/uitjes-budget-data.ts", "app/uitjes/onder-25/page.tsx", "app/uitjes/onder-75/page.tsx", "app/uitjes/onder-100/page.tsx"],
    siteRoutes: ["/uitjes", "/uitjes/onder-25", "/uitjes/onder-75", "/uitjes/onder-100"],
  },
  {
    id: "wellness-curation",
    title: "Wellness & spa curator",
    summary:
      "Vult wellness-aanbieders per provincie aan (redactioneel, met broncheck), en houdt koppelingen naar provinciepagina’s synchroon.",
    promptPath: "agents/draims-wellness-curation.prompt.md",
    knowledgeTargets: ["lib/wellness-providers-data.ts", "app/wellness/page.tsx", "lib/province-pages.ts"],
    siteRoutes: ["/wellness", "/provincies", "/provincie"],
  },
  {
    id: "weekend-accommodation",
    title: "Weekend-verblijf curator",
    summary:
      "Breidt verblijfstypes uit (hotel, B&B, vakantiehuis, camping) en let op boekings-UX, seizoenen en hondvriendelijke kruislinks.",
    promptPath: "agents/draims-weekend-accommodation.prompt.md",
    knowledgeTargets: ["app/weekendjes-weg/page.tsx", "lib/uitjes-weekend-accommodations.ts"],
    siteRoutes: ["/weekendjes-weg", "/hondvriendelijk/hotels"],
  },
  {
    id: "pensions-osm",
    title: "Hondenpensions data (OSM + provincie)",
    summary:
      "Ververs het OSM-register (`npm run data:pensions`) en combineer met redactionele tips in `HOND_TIPS`.",
    promptPath: "agents/draims-pensions-osm.prompt.md",
    knowledgeTargets: ["lib/hondenpensions-osm.generated.ts", "lib/hondenpensions-directory.ts", "app/hondvriendelijk/pensions/page.tsx"],
    siteRoutes: ["/hondvriendelijk/pensions"],
  },
  {
    id: "pensions-research",
    title: "Hondenpensions redactioneel (reviews)",
    summary:
      "Voegt zorgvuldig gescreende pension-tips toe op basis van publieke reviews en officiële bedrijfsgegevens.",
    promptPath: "agents/draims-pensions-research.prompt.md",
    knowledgeTargets: ["lib/hondvriendelijk-data.ts", "app/hondvriendelijk/pensions/page.tsx"],
    siteRoutes: ["/hondvriendelijk/pensions", "/hondvriendelijk"],
  },
  {
    id: "hond-curation",
    title: "Hondvriendelijke routes & verblijf",
    summary: "Curatie van wandelroutes, restaurants en hotels met parkeer- en beleidstips.",
    promptPath: "agents/draims-hond-curation.prompt.md",
    knowledgeTargets: ["lib/hondvriendelijk-data.ts", "app/hondvriendelijk"],
    siteRoutes: ["/hondvriendelijk"],
  },
  {
    id: "internal-links",
    title: "Interne links & silo’s",
    summary: "Houdt RelatedPages en kruisverwijzingen tussen uitjes, wellness en provincies consistent.",
    promptPath: "agents/draims-internal-links.prompt.md",
    knowledgeTargets: ["components/RelatedPages.tsx", "app"],
    siteRoutes: ["/"],
  },
  {
    id: "seo-faq",
    title: "SEO & FAQ",
    summary: "Metadata, FAQ-blokken en leesbare koppenstructuur.",
    promptPath: "agents/draims-seo-faq.prompt.md",
    knowledgeTargets: ["app", "components/FaqSection.tsx"],
    siteRoutes: ["/"],
  },
  {
    id: "province-pages",
    title: "Provinciepagina’s",
    summary: "Intro’s, hero’s en highlights per provincie.",
    promptPath: "agents/province-page.prompt.md",
    knowledgeTargets: ["lib/province-pages.ts", "app/provincie"],
    siteRoutes: ["/provincies", "/provincie"],
  },
  {
    id: "home-featured",
    title: "Home — uitgelichte provincies",
    summary: "Bepaalt welke provincies op de homepage uitgelicht worden en met welke copy.",
    promptPath: "agents/home-featured-provinces.prompt.md",
    knowledgeTargets: ["app/page.tsx"],
    siteRoutes: ["/"],
  },
];
