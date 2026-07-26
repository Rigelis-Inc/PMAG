export type SponsorTier =
  | "title"
  | "platinum"
  | "gold"
  | "silver"
  | "bronze"
  | "brass";

export interface Sponsor {
  id: string;
  name: string;
  tier: SponsorTier;
  logo?: string;
  alt: string;
  status?: "confirmed" | "placeholder" | "needs-confirmation";
  note?: string;
}

export type SponsorStageId = "title-platinum" | "gold" | "supporting";

export interface SponsorStage {
  id: SponsorStageId;
  label: string;
  progressSeconds: number;
}

export const sponsorStages: SponsorStage[] = [
  { id: "title-platinum", label: "Title & Platinum", progressSeconds: 7 },
  { id: "gold", label: "Gold", progressSeconds: 7 },
  { id: "supporting", label: "Supporting Partners", progressSeconds: 10 },
];

export const titleSponsors: Sponsor[] = [
  {
    id: "european-union",
    name: "European Union",
    tier: "title",
    logo: "/assets/sponsors/title/european-union.png",
    alt: "European Union logo",
    status: "confirmed",
  },
  {
    id: "german-cooperation-giz",
    name: "German cooperation and GIZ",
    tier: "title",
    logo: "/assets/sponsors/title/german-cooperation-giz.png",
    alt: "German cooperation and GIZ logo",
    status: "confirmed",
  },
];

export const platinumSponsors: Sponsor[] = [
  {
    id: "entrance-pharmaceutical",
    name: "Entrance Pharmaceutical and Research Centre",
    tier: "platinum",
    logo: "/assets/sponsors/platinum/entrance-pharmaceuticals.png",
    alt: "Entrance Pharmaceuticals and Research Centre logo",
    status: "confirmed",
  },
];

export const goldSponsors: Sponsor[] = [
  {
    id: "ernest-chemists",
    name: "Ernest Chemists Limited",
    tier: "gold",
    logo: "/assets/sponsors/gold/ernest-chemists.png",
    alt: "Ernest Chemists Limited logo",
    status: "confirmed",
  },
  {
    id: "mg-pharmaceuticals",
    name: "M & G Pharmaceuticals Ltd",
    tier: "gold",
    logo: "/assets/sponsors/gold/mg-pharmaceuticals.png",
    alt: "M and G Pharmaceuticals Ltd logo",
    status: "confirmed",
  },
  {
    id: "labmart",
    name: "LabMart Limited",
    tier: "gold",
    logo: "/assets/sponsors/gold/labmart.png",
    alt: "LabMart logo",
    status: "confirmed",
  },
  {
    id: "nhia",
    name: "NHIA",
    tier: "gold",
    logo: "/assets/sponsors/gold/nhia.png",
    alt: "National Health Insurance Authority logo",
    status: "confirmed",
  },
  {
    id: "kofikrom-pharmacy",
    name: "Kofikrom Pharmacy Limited",
    tier: "gold",
    logo: "/assets/sponsors/gold/kofikrom-pharmacy.png",
    alt: "Kofikrom Pharmacy Limited logo",
    status: "confirmed",
  },
  {
    id: "atlantic-pharmanova",
    name: "Atlantic / PharmaNova Limited",
    tier: "gold",
    logo: "/assets/sponsors/gold/atlantic-pharmanova.png",
    alt: "Atlantic Lifesciences Limited and PharmaNova combined logo",
    status: "confirmed",
  },
];

export const silverSponsors: Sponsor[] = [
  {
    id: "phyto-riker",
    name: "Phyto-Riker (GIHOC) Pharma Ltd",
    tier: "silver",
    logo: "/assets/sponsors/silver/phyto-riker.png",
    alt: "Phyto-Riker (GIHOC) Pharma Ltd logo",
    status: "confirmed",
  },
  {
    id: "unichem-ghana-group",
    name: "Unichem Industries Ltd",
    tier: "silver",
    logo: "/assets/sponsors/silver/unichem-ghana-group.png",
    alt: "Unichem Ghana Group logo for Unichem Industries Ltd",
    status: "confirmed",
  },
  {
    id: "nk-pharma",
    name: "NK Pharma Limited",
    tier: "silver",
    logo: "/assets/sponsors/silver/nk-pharma.png",
    alt: "NK Pharma Limited logo",
    status: "confirmed",
  },
  {
    id: "das-pharma",
    name: "Dannex Ayrton Starwin PLC",
    tier: "silver",
    logo: "/assets/sponsors/silver/das-pharma.png",
    alt: "Dannex Ayrton Starwin PLC logo",
    status: "confirmed",
  },
  {
    id: "oaj-pharmaceuticals",
    name: "O. A. & J. Pharmaceutical Limited",
    tier: "silver",
    logo: "/assets/sponsors/silver/oaj-pharmaceuticals.png",
    alt: "O A and J Pharmaceutical Limited logo",
    status: "confirmed",
    note: "Low-resolution supplied artwork kept modest in display size.",
  },
  {
    id: "tobinco-pharmaceuticals",
    name: "Tobinco Pharmaceuticals Limited",
    tier: "silver",
    logo: "/assets/sponsors/silver/tobinco-pharmaceuticals.png",
    alt: "Tobinco Pharmaceuticals Limited logo",
    status: "confirmed",
  },
];

export const bronzeSponsors: Sponsor[] = [
  {
    id: "new-global",
    name: "New Global Pharmaceuticals Ltd",
    tier: "bronze",
    alt: "New Global Pharmaceuticals Ltd",
    status: "placeholder",
  },
  {
    id: "gr-industries",
    name: "GR Industries Ltd",
    tier: "bronze",
    alt: "GR Industries Ltd",
    status: "confirmed",
  },
  {
    id: "jm-addo",
    name: "J. M. Addo & Sons Pharmaceuticals Ltd",
    tier: "bronze",
    alt: "J M Addo and Sons Pharmaceuticals Ltd",
    status: "placeholder",
  },
  {
    id: "unicom-chemist",
    name: "Unicom Chemist Ltd",
    tier: "bronze",
    alt: "Unicom Chemist Ltd",
    status: "placeholder",
  },
];

export const brassSponsors: Sponsor[] = [
  {
    id: "omer-investment",
    name: "Omer Investment Limited",
    tier: "brass",
    alt: "Omer Investment Limited",
    status: "placeholder",
  },
  {
    id: "kash-chemist",
    name: "Kash Chemist Limited",
    tier: "brass",
    alt: "Kash Chemist Limited",
    status: "placeholder",
  },
  {
    id: "kafnam-company",
    name: "Kafnam Company Limited",
    tier: "brass",
    alt: "Kafnam Company Limited",
    status: "confirmed",
  },
  {
    id: "propharm-chemist",
    name: "Propharm Chemist Limited",
    tier: "brass",
    alt: "Propharm Chemist Limited",
    status: "confirmed",
  },
  {
    id: "arise-foods",
    name: "Arise Foods Ltd",
    tier: "brass",
    alt: "Arise Foods Ltd",
    status: "placeholder",
  },
  {
    id: "rockmer-pharma",
    name: "Rokmer Pharmacy Ltd",
    tier: "brass",
    alt: "Rokmer Pharmacy Ltd",
    status: "needs-confirmation",
  },
  {
    id: "regimanuel-gray",
    name: "RegiManual Gray Estate Ltd",
    tier: "brass",
    alt: "RegiManual Gray Estate Ltd",
    status: "needs-confirmation",
  },
  {
    id: "mes-equipment",
    name: "MES Equipment Limited",
    tier: "brass",
    alt: "MES Equipment Limited",
    status: "needs-confirmation",
    note: "Supplied artwork also includes MES Chemicals Limited.",
  },
  {
    id: "onart-pharmacy",
    name: "Onart Pharmacy Limited",
    tier: "brass",
    alt: "Onart Pharmacy Limited",
    status: "placeholder",
  },
  {
    id: "poku-pharma",
    name: "PokuPharma Limited",
    tier: "brass",
    alt: "PokuPharma Limited",
    status: "placeholder",
  },
  {
    id: "glico-health-insurance",
    name: "GLICO Health Insurance",
    tier: "brass",
    alt: "GLICO Health Insurance",
    status: "placeholder",
  },
  {
    id: "equatorial-healthcare-services",
    name: "Equatorial Healthcare Services",
    tier: "brass",
    alt: "Equatorial Healthcare Services",
    status: "placeholder",
  },
];
