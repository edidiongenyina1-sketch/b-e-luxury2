// Sample catalogue for the frontend showcase.
// Prices are illustrative NGN figures and will come from the database in a later phase.

export type Metal = "steel" | "yellow-gold" | "rose-gold" | "white-gold" | "platinum" | "titanium";
export type CaseShape = "round" | "octagon" | "cushion" | "square" | "tonneau";
export type BezelStyle = "smooth" | "fluted" | "diver" | "tachymeter" | "gmt" | "screwed";
export type IndexStyle = "baton" | "dot" | "roman";
export type StrapStyle = "oyster" | "jubilee" | "integrated" | "leather" | "rubber";
export type Complication = "date" | "chrono" | "gmt" | "skeleton" | "small-seconds";

export interface WatchArtConfig {
  shape: CaseShape;
  metal: Metal;
  dial: string; // hex
  dialPattern?: "sunburst" | "tapisserie" | "stripes" | "plain";
  bezel: BezelStyle;
  bezelColors?: [string, string];
  indices: IndexStyle;
  handColor?: string;
  accent?: string; // seconds / gmt hand
  subdial?: string;
  strap: StrapStyle;
  strapColor?: string;
  complications?: Complication[];
}

export interface Watch {
  slug: string;
  brand: string;
  model: string;
  reference: string;
  nickname?: string;
  price: number; // NGN
  oldPrice?: number; // NGN, shown struck through when on offer
  condition: "Unworn" | "Pre-owned" | "Certified Pre-owned";
  year: number;
  movement: "Automatic" | "Manual" | "Quartz";
  caliber: string;
  powerReserve: string;
  caseSize: number; // mm
  caseMaterial: string;
  dialColor: string;
  waterResistance: string;
  strap: "Bracelet" | "Leather" | "Rubber";
  boxPapers: boolean;
  featured?: boolean;
  description: string;
  art: WatchArtConfig;
}

export const watches: Watch[] = [
  {
    slug: "rolex-day-date-40-228238",
    brand: "Rolex",
    model: "Day-Date 40",
    reference: "228238",
    nickname: "President",
    price: 78_500_000,
    condition: "Unworn",
    year: 2025,
    movement: "Automatic",
    caliber: "Rolex 3255",
    powerReserve: "70 hours",
    caseSize: 40,
    caseMaterial: "18k Yellow Gold",
    dialColor: "Champagne",
    waterResistance: "100 m",
    strap: "Bracelet",
    boxPapers: true,
    featured: true,
    description:
      "The watch of presidents, in full 18k yellow gold. A champagne sunburst dial, the signature fluted bezel and the President bracelet make this the definitive statement of arrival. Unworn, with complete set and Rolex international warranty.",
    art: {
      shape: "round",
      metal: "yellow-gold",
      dial: "#c9a866",
      dialPattern: "sunburst",
      bezel: "fluted",
      indices: "baton",
      handColor: "#f6e2a8",
      accent: "#f6e2a8",
      strap: "jubilee",
      complications: ["date"],
    },
  },
  {
    slug: "rolex-cosmograph-daytona-126500ln",
    brand: "Rolex",
    model: "Cosmograph Daytona",
    reference: "126500LN",
    nickname: "Panda",
    price: 54_000_000,
    condition: "Unworn",
    year: 2025,
    movement: "Automatic",
    caliber: "Rolex 4131",
    powerReserve: "72 hours",
    caseSize: 40,
    caseMaterial: "Oystersteel",
    dialColor: "White",
    waterResistance: "100 m",
    strap: "Bracelet",
    boxPapers: true,
    featured: true,
    description:
      "The most sought-after steel chronograph in the world. White lacquer dial with black counters, a Cerachrom tachymeter bezel and the new-generation calibre 4131. Delivered unworn, with full set.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#f2f0ea",
      dialPattern: "plain",
      bezel: "tachymeter",
      bezelColors: ["#111113", "#111113"],
      indices: "baton",
      handColor: "#d9d9dc",
      accent: "#d9d9dc",
      subdial: "#121214",
      strap: "oyster",
      complications: ["chrono"],
    },
  },
  {
    slug: "rolex-submariner-date-126610ln",
    brand: "Rolex",
    model: "Submariner Date",
    reference: "126610LN",
    price: 23_800_000,
    oldPrice: 25_900_000,
    condition: "Certified Pre-owned",
    year: 2023,
    movement: "Automatic",
    caliber: "Rolex 3235",
    powerReserve: "70 hours",
    caseSize: 41,
    caseMaterial: "Oystersteel",
    dialColor: "Black",
    waterResistance: "300 m",
    strap: "Bracelet",
    boxPapers: true,
    description:
      "The archetypal dive watch. Black dial, black Cerachrom bezel and Chromalight luminescence. This 2023 example has been serviced by our watchmakers and carries a 24-month Gold’s Luxury warranty.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#0e0e10",
      dialPattern: "plain",
      bezel: "diver",
      bezelColors: ["#0f0f11", "#0f0f11"],
      indices: "dot",
      handColor: "#e8e8ea",
      accent: "#e8e8ea",
      strap: "oyster",
      complications: ["date"],
    },
  },
  {
    slug: "rolex-gmt-master-ii-126710blro",
    brand: "Rolex",
    model: "GMT-Master II",
    reference: "126710BLRO",
    nickname: "Pepsi",
    price: 31_200_000,
    oldPrice: 33_500_000,
    condition: "Pre-owned",
    year: 2022,
    movement: "Automatic",
    caliber: "Rolex 3285",
    powerReserve: "70 hours",
    caseSize: 40,
    caseMaterial: "Oystersteel",
    dialColor: "Black",
    waterResistance: "100 m",
    strap: "Bracelet",
    boxPapers: true,
    description:
      "Two time zones, one icon. The red and blue Cerachrom bezel on a Jubilee bracelet, a watch built for the Lagos–London–Dubai traveller.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#0e0e10",
      dialPattern: "plain",
      bezel: "gmt",
      bezelColors: ["#a3212c", "#1e3a7a"],
      indices: "dot",
      handColor: "#e8e8ea",
      accent: "#c22a33",
      strap: "jubilee",
      complications: ["date", "gmt"],
    },
  },
  {
    slug: "patek-philippe-nautilus-5711-1a",
    brand: "Patek Philippe",
    model: "Nautilus",
    reference: "5711/1A-010",
    price: 212_000_000,
    condition: "Pre-owned",
    year: 2019,
    movement: "Automatic",
    caliber: "26-330 S C",
    powerReserve: "45 hours",
    caseSize: 40,
    caseMaterial: "Stainless Steel",
    dialColor: "Blue",
    waterResistance: "120 m",
    strap: "Bracelet",
    boxPapers: true,
    featured: true,
    description:
      "Gérald Genta’s porthole masterpiece, and the most coveted steel sports watch ever made. Blue horizontally embossed dial, integrated bracelet, discontinued and increasingly rare. Complete with Patek Philippe certificate.",
    art: {
      shape: "cushion",
      metal: "steel",
      dial: "#1f3a63",
      dialPattern: "stripes",
      bezel: "smooth",
      indices: "baton",
      handColor: "#e9ecf1",
      accent: "#e9ecf1",
      strap: "integrated",
      complications: ["date"],
    },
  },
  {
    slug: "patek-philippe-calatrava-5227g",
    brand: "Patek Philippe",
    model: "Calatrava",
    reference: "5227G-010",
    price: 63_500_000,
    oldPrice: 69_000_000,
    condition: "Certified Pre-owned",
    year: 2021,
    movement: "Automatic",
    caliber: "324 S C",
    powerReserve: "45 hours",
    caseSize: 39,
    caseMaterial: "18k White Gold",
    dialColor: "Ivory Lacquer",
    waterResistance: "30 m",
    strap: "Leather",
    boxPapers: true,
    description:
      "Pure dress-watch purity. An ivory lacquered dial, applied gold hour markers and a hinged hunter caseback in white gold. Quiet, perfect and timeless.",
    art: {
      shape: "round",
      metal: "white-gold",
      dial: "#efe6d2",
      dialPattern: "plain",
      bezel: "smooth",
      indices: "baton",
      handColor: "#b38d4a",
      accent: "#b38d4a",
      strap: "leather",
      strapColor: "#2a1a12",
      complications: ["date"],
    },
  },
  {
    slug: "audemars-piguet-royal-oak-15510st",
    brand: "Audemars Piguet",
    model: "Royal Oak Selfwinding",
    reference: "15510ST.OO.1320ST.06",
    price: 96_000_000,
    condition: "Unworn",
    year: 2024,
    movement: "Automatic",
    caliber: "AP 4302",
    powerReserve: "70 hours",
    caseSize: 41,
    caseMaterial: "Stainless Steel",
    dialColor: "Blue Grande Tapisserie",
    waterResistance: "50 m",
    strap: "Bracelet",
    boxPapers: true,
    featured: true,
    description:
      "The octagonal bezel, eight hexagonal screws and the Grande Tapisserie dial: the watch that invented luxury steel. A 2024 unworn example with full Audemars Piguet set.",
    art: {
      shape: "octagon",
      metal: "steel",
      dial: "#1d3b6e",
      dialPattern: "tapisserie",
      bezel: "screwed",
      indices: "baton",
      handColor: "#eef0f4",
      accent: "#eef0f4",
      strap: "integrated",
      complications: ["date"],
    },
  },
  {
    slug: "richard-mille-rm-011-titanium",
    brand: "Richard Mille",
    model: "RM 011 Flyback Chronograph",
    reference: "RM 011 Ti",
    price: 425_000_000,
    oldPrice: 455_000_000,
    condition: "Pre-owned",
    year: 2020,
    movement: "Automatic",
    caliber: "RMAC1",
    powerReserve: "55 hours",
    caseSize: 50,
    caseMaterial: "Grade 5 Titanium",
    dialColor: "Skeletonised",
    waterResistance: "50 m",
    strap: "Rubber",
    boxPapers: true,
    description:
      "A racing machine for the wrist. The skeletonised flyback chronograph movement, tonneau case in grade 5 titanium and annual calendar. Engineering as theatre.",
    art: {
      shape: "tonneau",
      metal: "titanium",
      dial: "#141416",
      dialPattern: "plain",
      bezel: "screwed",
      indices: "baton",
      handColor: "#f1f1f1",
      accent: "#d43a2f",
      strap: "rubber",
      strapColor: "#151517",
      complications: ["skeleton"],
    },
  },
  {
    slug: "vacheron-constantin-overseas-4500v",
    brand: "Vacheron Constantin",
    model: "Overseas Self-Winding",
    reference: "4500V/110A-B128",
    price: 49_000_000,
    oldPrice: 54_500_000,
    condition: "Certified Pre-owned",
    year: 2022,
    movement: "Automatic",
    caliber: "5100",
    powerReserve: "60 hours",
    caseSize: 41,
    caseMaterial: "Stainless Steel",
    dialColor: "Blue Lacquered",
    waterResistance: "150 m",
    strap: "Bracelet",
    boxPapers: true,
    description:
      "From the oldest continuously operating manufacture, a sports watch with impeccable finishing. Translucent blue lacquered sunburst dial and Maltese-cross inspired bracelet.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#1a3560",
      dialPattern: "sunburst",
      bezel: "smooth",
      indices: "baton",
      handColor: "#eef0f4",
      accent: "#eef0f4",
      strap: "oyster",
      complications: ["date"],
    },
  },
  {
    slug: "a-lange-sohne-lange-1-191032",
    brand: "A. Lange & Söhne",
    model: "Lange 1",
    reference: "191.032",
    price: 72_500_000,
    oldPrice: 78_000_000,
    condition: "Pre-owned",
    year: 2021,
    movement: "Manual",
    caliber: "L121.1",
    powerReserve: "72 hours",
    caseSize: 38.5,
    caseMaterial: "18k Pink Gold",
    dialColor: "Argenté",
    waterResistance: "30 m",
    strap: "Leather",
    boxPapers: true,
    description:
      "Saxon haute horlogerie at its finest. The asymmetric dial, outsize date and hand-engraved balance cock make the Lange 1 a collector’s collector piece.",
    art: {
      shape: "round",
      metal: "rose-gold",
      dial: "#e8e3d8",
      dialPattern: "plain",
      bezel: "smooth",
      indices: "baton",
      handColor: "#a46b4c",
      accent: "#a46b4c",
      strap: "leather",
      strapColor: "#3a2416",
      complications: ["small-seconds"],
    },
  },
  {
    slug: "omega-speedmaster-moonwatch-310-30-42-50-01-001",
    brand: "Omega",
    model: "Speedmaster Moonwatch Professional",
    reference: "310.30.42.50.01.001",
    price: 12_400_000,
    condition: "Unworn",
    year: 2025,
    movement: "Manual",
    caliber: "Omega 3861",
    powerReserve: "50 hours",
    caseSize: 42,
    caseMaterial: "Stainless Steel",
    dialColor: "Black",
    waterResistance: "50 m",
    strap: "Bracelet",
    boxPapers: true,
    description:
      "The first watch worn on the Moon. Hand-wound Co-Axial Master Chronometer calibre, hesalite crystal and the classic tachymeter bezel. A legend, unworn.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#0f0f11",
      dialPattern: "plain",
      bezel: "tachymeter",
      bezelColors: ["#0d0d0f", "#0d0d0f"],
      indices: "baton",
      handColor: "#f2f2f2",
      accent: "#f2f2f2",
      subdial: "#18181b",
      strap: "oyster",
      complications: ["chrono"],
    },
  },
  {
    slug: "cartier-santos-de-cartier-wssa0018",
    brand: "Cartier",
    model: "Santos de Cartier Large",
    reference: "WSSA0018",
    price: 12_900_000,
    condition: "Unworn",
    year: 2025,
    movement: "Automatic",
    caliber: "1847 MC",
    powerReserve: "42 hours",
    caseSize: 39.8,
    caseMaterial: "Stainless Steel",
    dialColor: "Silvered Opaline",
    waterResistance: "100 m",
    strap: "Bracelet",
    boxPapers: true,
    description:
      "Born in 1904 for aviator Alberto Santos-Dumont. The square case with exposed screws, Roman numerals and blued-steel sword hands. Supplied with QuickSwitch leather strap.",
    art: {
      shape: "square",
      metal: "steel",
      dial: "#e6e4df",
      dialPattern: "plain",
      bezel: "screwed",
      indices: "roman",
      handColor: "#22357a",
      accent: "#22357a",
      strap: "oyster",
    },
  },
  {
    slug: "iwc-portugieser-chronograph-iw371605",
    brand: "IWC",
    model: "Portugieser Chronograph",
    reference: "IW371605",
    price: 14_800_000,
    oldPrice: 16_900_000,
    condition: "Certified Pre-owned",
    year: 2023,
    movement: "Automatic",
    caliber: "69355",
    powerReserve: "46 hours",
    caseSize: 41,
    caseMaterial: "Stainless Steel",
    dialColor: "Blue",
    waterResistance: "30 m",
    strap: "Leather",
    boxPapers: true,
    description:
      "Clean, legible, elegant. Two vertically aligned counters on a deep blue dial, slim bezel and a dark brown alligator strap.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#1d3157",
      dialPattern: "sunburst",
      bezel: "smooth",
      indices: "baton",
      handColor: "#eef0f4",
      accent: "#eef0f4",
      subdial: "#1a2b4d",
      strap: "leather",
      strapColor: "#2b1a10",
      complications: ["chrono"],
    },
  },
  {
    slug: "omega-seamaster-diver-300m-210-30-42-20-03-001",
    brand: "Omega",
    model: "Seamaster Diver 300M",
    reference: "210.30.42.20.03.001",
    price: 9_600_000,
    oldPrice: 10_400_000,
    condition: "Unworn",
    year: 2025,
    movement: "Automatic",
    caliber: "Omega 8800",
    powerReserve: "55 hours",
    caseSize: 42,
    caseMaterial: "Stainless Steel",
    dialColor: "Blue Wave",
    waterResistance: "300 m",
    strap: "Bracelet",
    boxPapers: true,
    description:
      "The laser-engraved wave dial, ceramic bezel and helium escape valve. A dive watch that looks as good under a dinner jacket as it does at depth.",
    art: {
      shape: "round",
      metal: "steel",
      dial: "#1b3566",
      dialPattern: "stripes",
      bezel: "diver",
      bezelColors: ["#182c55", "#182c55"],
      indices: "dot",
      handColor: "#eef0f4",
      accent: "#e5502b",
      strap: "oyster",
      complications: ["date"],
    },
  },
];

export const brands = Array.from(new Set(watches.map((w) => w.brand)));

export const discount = (w: Watch) =>
  w.oldPrice ? Math.round(((w.oldPrice - w.price) / w.oldPrice) * 100) : 0;

export function getWatch(slug: string) {
  return watches.find((w) => w.slug === slug);
}

export function relatedWatches(watch: Watch, count = 4) {
  return watches
    .filter((w) => w.slug !== watch.slug)
    .sort((a, b) => {
      const score = (w: Watch) =>
        (w.brand === watch.brand ? -2 : 0) + Math.abs(Math.log(w.price / watch.price));
      return score(a) - score(b);
    })
    .slice(0, count);
}
