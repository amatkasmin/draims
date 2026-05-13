import type { ThemeImageCardProps } from "@/components/ThemeImageCard";
import type { ThemeMinimalCardProps } from "@/components/ThemeMinimalCard";

/** Budgetdrempels op `/uitjes`; zelfde visuele taal als home/provincie-sfeerkaarten. */
export const UITJES_HUB_CARDS: ThemeImageCardProps[] = [
  {
    href: "/uitjes/onder-25",
    imageSrc: "/images/home/budget-onder-25.jpg",
    imageAlt: "Mensen die samen buiten koffie drinken",
    eyebrow: "Budget",
    title: "Onder €25",
    subtitle: "Kleine uitstapjes, musea met korting en veel gratis natuur.",
  },
  {
    href: "/uitjes/onder-75",
    imageSrc: "/images/home/budget-onder-75.jpg",
    imageAlt: "Ontspannen in warm bad of spa",
    eyebrow: "Budget",
    title: "Onder €75",
    subtitle: "Een volle dag uit: wellness, lunch of een beleving met vervoer.",
  },
  {
    href: "/uitjes/onder-100",
    imageSrc: "/images/home/budget-onder-100.jpg",
    imageAlt: "Premium uitje of arrangement",
    eyebrow: "Budget",
    title: "Onder €100",
    subtitle: "Upgrades: langere wellness, betere plekken of combi met diner.",
  },
];

/** Thema’s op `/uitjes` en home: minimale witte kaarten. Icon-keys: leaf, trees, hotel, paw. */
export const UITJES_THEME_CARDS: ThemeMinimalCardProps[] = [
  {
    href: "/wellness",
    icon: "leaf",
    title: "Ontspanning",
    subtitle: "Wellness, lunch, koffieplekken en rustige dagjes weg.",
  },
  {
    href: "/provincies",
    icon: "trees",
    title: "Natuur & wandelen",
    subtitle: "Wandelroutes, natuurgebieden en buiten genieten.",
  },
  {
    href: "/weekendjes-weg",
    icon: "hotel",
    title: "Weekend weg",
    subtitle: "Hotels, B&B's en betaalbare overnachtingen.",
  },
  {
    href: "/hondvriendelijk",
    icon: "paw",
    title: "Hondvriendelijk",
    subtitle: "Terrassen, routes en verblijven waar honden welkom zijn.",
  },
];
