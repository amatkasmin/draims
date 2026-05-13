export type WeekendStayKind = "hotel" | "bnb" | "vakantiehuis" | "camping";

export type WeekendStayProfile = {
  kind: WeekendStayKind;
  title: string;
  pros: string[];
  watchouts: string[];
};

export const WEEKEND_STAY_PROFILES: WeekendStayProfile[] = [
  {
    kind: "hotel",
    title: "Hotel",
    pros: ["Late check-in mogelijk", "Ontbijt vaak inbegrepen", "Schoonmaak geregeld"],
    watchouts: ["Honden vaak beperkt en met toeslag", "Centrum = parkeerkosten"],
  },
  {
    kind: "bnb",
    title: "B&B",
    pros: ["Persoonlijke tips van gastheer/-vrouw", "Sfeer en ontbijt vaak sterk"],
    watchouts: ["Minder flexibel bij late aankomst", "Huisregels per kamer verschillend"],
  },
  {
    kind: "vakantiehuis",
    title: "Vakantiehuis",
    pros: ["Eigen keuken scheelt eetkosten", "Rust voor grotere reisgezelschappen"],
    watchouts: ["Eindschoonmaak en lakens soms extra", "Populaire weekends snel vol"],
  },
  {
    kind: "camping",
    title: "Camping (tent, caravan, camper of huuraccommodatie)",
    pros: ["Vaak scherp tarief buiten schoolvakanties", "Natuur direct voor de deur", "Glamping/huurchalet als middenweg"],
    watchouts: ["Stroom/wifi/stacaravanplek reserveren", "Seizoensregels rondom rusttijden", "Honden niet overal toegestaan — check plattegrond"],
  },
];
