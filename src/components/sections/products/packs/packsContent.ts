export const packsContent = {
  eyebrow: "Grain Range",
  heading: {
    start: "Packed by us,",
    accent: "pure grains, pure trust.",
  },
  text: "Our own grain, cleaned and sealed in 30 kg sacks. Private label and other pack sizes on request.",
  netLabel: "Net weight",
  enquire: "Enquire",
};

export type Pack = {
  name: string;
  grade: string;
  netWeight: string;
  // The points printed on the sack.
  points: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

// The pictures are the client's own pack designs. Add, remove or reorder the packs here.
export const packs: Pack[] = [
  {
    name: "Wheat",
    grade: "Premium Export Quality",
    netWeight: "30 kg",
    points: ["100% Natural", "Rich in Nutrition", "Good Source of Fibre", "Premium Quality"],
    image: {
      src: "/images/packs/wheat.webp",
      alt: "A 30 kg Avvira wheat sack in a wheat field, with a jute bag of wheat beside it",
      width: 800,
      height: 1067,
    },
  },
  {
    name: "Kabuli Chana",
    grade: "Premium Export Quality",
    netWeight: "30 kg",
    points: ["100% Natural", "Machine Cleaned", "Rich in Protein", "Export Grade"],
    image: {
      src: "/images/packs/kabuli-chana.webp",
      alt: "A 30 kg Avvira kabuli chana sack, with chickpeas spilling from a jute bag",
      width: 800,
      height: 1186,
    },
  },
  {
    name: "1121 Steam Basmati Rice",
    grade: "Premium Export Quality",
    netWeight: "30 kg",
    points: ["100% Natural", "Aromatic & Long Grain", "Rich in Taste", "Extra Fluffy"],
    image: {
      src: "/images/packs/basmati-rice.webp",
      alt: "A 30 kg Avvira 1121 steam basmati rice sack, with a brass bowl of rice on its front",
      width: 800,
      height: 1204,
    },
  },
];
