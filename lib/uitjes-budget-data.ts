import type { ProvinceSlug } from "./provinces-meta";

export type BudgetTier = 25 | 75 | 100;

export type BudgetActivityIdea = {
  id: string;
  tier: BudgetTier;
  title: string;
  description: string;
  /** Indicatief, geen vaste prijsafspraak */
  typicalSpendLabel: string;
  provinceSlugs: ProvinceSlug[];
  tags: string[];
};

export const BUDGET_ACTIVITY_IDEAS: BudgetActivityIdea[] = [
  {
    id: "tier25-museum-dal",
    tier: 25,
    title: "Museum of expo op daluur",
    description:
      "Combineer een klein museum met koffie buiten het piekuur-tarief. Veel musea hebben combi’s met ov of speciale dagen — check de agenda van de vestiging in jouw provincie.",
    typicalSpendLabel: "± €8–22 p.p. (excl. reis)",
    provinceSlugs: ["noord-holland", "zuid-holland", "utrecht", "gelderland", "noord-brabant", "limburg"],
    tags: ["cultuur", "stad"],
  },
  {
    id: "tier25-natuur-parkeer",
    tier: 25,
    title: "Natuurwandeling + betaalde/budget parkeerplek",
    description:
      "Kies een officiële startplek in bos of heide; parkeer soms betaald maar het uitje zelf blijft laag als je zelf drinken meeneemt.",
    typicalSpendLabel: "± €0–12 (vaak vooral parkeren)",
    provinceSlugs: ["gelderland", "drenthe", "overijssel", "limburg", "noord-brabant", "zeeland", "friesland"],
    tags: ["natuur", "wandelen"],
  },
  {
    id: "tier25-stadswandeling",
    tier: 25,
    title: "Stadswandeling met markt of gratis monument",
    description:
      "Historische binnensteden leveren veel gratis kijkplezier; rond af met een enkel terrasmoment i.p.v. volledig diner.",
    typicalSpendLabel: "± €5–18",
    provinceSlugs: ["noord-holland", "zuid-holland", "utrecht", "gelderland", "zeeland", "limburg", "noord-brabant"],
    tags: ["stad", "cultuur"],
  },
  {
    id: "tier25-bios-vroeg",
    tier: 25,
    title: "Bioscoop op doordeweekse vroege voorstelling",
    description:
      "Vroege of dinsdagvoorstellingen zijn vaak voordeliger; combineer met ov-dal of fiets om parkeerkosten te vermijden.",
    typicalSpendLabel: "± €9–16 p.p.",
    provinceSlugs: ["flevoland", "groningen", "friesland", "overijssel", "zuid-holland", "noord-holland", "noord-brabant", "limburg"],
    tags: ["film", "avond"],
  },
  {
    id: "tier75-wellness-halve-dag",
    tier: 75,
    title: "Halve dag wellness (doordeweeks)",
    description:
      "Een korter arrangement op dinsdag of woensdag houdt je vaak binnen dit budget inclusief toeslagen voor handdoeken — vergelijk altijd het totaalplaatje.",
    typicalSpendLabel: "± €45–75 p.p.",
    provinceSlugs: ["noord-brabant", "limburg", "gelderland", "utrecht", "zuid-holland", "noord-holland", "overijssel"],
    tags: ["wellness", "rust"],
  },
  {
    id: "tier75-museum-lunch",
    tier: 75,
    title: "Museum + uitgebreide lunch",
    description:
      "Ticket + lunchmenu (of shared dining) in een rustigere wijk buiten het absolute toeristencentrum.",
    typicalSpendLabel: "± €35–70 p.p.",
    provinceSlugs: ["noord-holland", "zuid-holland", "utrecht", "gelderland", "zeeland", "noord-brabant", "limburg", "groningen"],
    tags: ["cultuur", "eten"],
  },
  {
    id: "tier75-outdoor-huur",
    tier: 75,
    title: "Outdoor met lichte huur (sup/kano/fiets)",
    description:
      "Huur + korte route + snack onderweg. Kies startpunten met vaste tarieven en reserveer online voor korting.",
    typicalSpendLabel: "± €35–70 p.p.",
    provinceSlugs: ["friesland", "zeeland", "zuid-holland", "noord-holland", "gelderland", "overijssel", "drenthe"],
    tags: ["water", "actief"],
  },
  {
    id: "tier75-concert-klein",
    tier: 75,
    title: "Concert of comedy in kleine zaal",
    description:
      "Podia buiten de hoofdstad hebben vaak scherpere kaartjes; combineer met ov of P+R.",
    typicalSpendLabel: "± €25–65 p.p.",
    provinceSlugs: ["noord-brabant", "limburg", "gelderland", "overijssel", "groningen", "friesland", "zuid-holland", "noord-holland"],
    tags: ["avond", "muziek"],
  },
  {
    id: "tier100-wellness-upgrade",
    tier: 100,
    title: "Wellness met upgrade (massage of privé-sauna)",
    description:
      "Langere tijd of een add-on maakt het verschil. Boek doordeweeks en vermijd weekendtoeslagen waar mogelijk.",
    typicalSpendLabel: "± €70–100 p.p.",
    provinceSlugs: ["limburg", "noord-brabant", "gelderland", "utrecht", "zuid-holland", "noord-holland", "overijssel"],
    tags: ["wellness", "upgrade"],
  },
  {
    id: "tier100-theater-diner",
    tier: 100,
    title: "Theater of cabaret + vast menu",
    description:
      "Een vaste chef’s table of theatermenu blijft binnen €100 als je vervoer slim houdt en op tijd reserveert.",
    typicalSpendLabel: "± €55–100 p.p.",
    provinceSlugs: ["noord-holland", "zuid-holland", "utrecht", "gelderland", "noord-brabant", "limburg", "zeeland"],
    tags: ["cultuur", "eten"],
  },
  {
    id: "tier100-festival-lite",
    tier: 100,
    title: "Festival of buiten-event (VIP-lite)",
    description:
      "Kies early-bird of doordeweekse avond; let op servicekosten bij ticketplatforms.",
    typicalSpendLabel: "± €45–95 p.p.",
    provinceSlugs: ["flevoland", "noord-brabant", "limburg", "zuid-holland", "gelderland", "overijssel", "friesland"],
    tags: ["muziek", "buiten"],
  },
  {
    id: "tier100-wijn-proeverij",
    tier: 100,
    title: "Proeverij of workshop (wijn/bier/food)",
    description:
      "Kleinschalige workshops met vaste prijs per persoon; ideaal als hoofdmoment van je dag.",
    typicalSpendLabel: "± €55–95 p.p.",
    provinceSlugs: ["limburg", "noord-brabant", "gelderland", "zuid-holland", "zeeland", "utrecht"],
    tags: ["eten", "workshop"],
  },
];

export function budgetIdeasForTier(tier: BudgetTier): BudgetActivityIdea[] {
  return BUDGET_ACTIVITY_IDEAS.filter((x) => x.tier === tier);
}
