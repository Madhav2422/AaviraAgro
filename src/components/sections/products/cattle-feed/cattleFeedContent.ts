export const cattleFeedContent = {
  eyebrow: "Cattle Feed",
  heading: {
    start: "Good feed,",
    accent: "a healthier herd.",
  },
  text: "Protein cakes, grain and bran for dairies, feed mills and traders. Mix them into your own ration, or take a ready compound feed. Each bar shows how much protein the feed carries.",
  proteinLabel: "Protein",
  // The protein bars are measured against this, so the richest feed nearly fills its bar.
  proteinScale: 50,
};

export type FeedKind = "Protein" | "Energy" | "Fibre" | "Complete";

export type Feed = {
  name: string;
  // The name dairies and traders know it by, shown under the main name.
  localName: string;
  kind: FeedKind;
  // The protein range, in percent. Typical figures; confirm them with the client.
  protein: [number, number];
  text: string;
};

// Add, remove or reorder the feeds here.
export const feeds: Feed[] = [
  {
    name: "Soyabean Meal",
    localName: "Soya DOC",
    kind: "Protein",
    protein: [46, 48],
    text: "What is left of the soyabean once the oil is out, toasted so it digests easily. The richest plant protein in any ration.",
  },
  {
    name: "Groundnut Cake",
    localName: "Mungfali Khal",
    kind: "Protein",
    protein: [40, 45],
    text: "Pressed groundnut kernels. Tasty to cattle and rich in protein, for milking animals and growing calves.",
  },
  {
    name: "Mustard Cake",
    localName: "Sarso Khal",
    kind: "Protein",
    protein: [32, 36],
    text: "A northern favourite, soaked before feeding. Keeps animals strong through the winter months.",
  },
  {
    name: "Cotton Seed Cake",
    localName: "Binola Khal",
    kind: "Protein",
    protein: [20, 24],
    text: "Rich in oil and fibre, and loved by dairy farmers for the fat it puts into milk.",
  },
  {
    name: "Compound Cattle Feed",
    localName: "Pellets",
    kind: "Complete",
    protein: [20, 22],
    text: "A balanced ration of cakes, grain, bran, minerals and salt, pressed into pellets. Ready to feed.",
  },
  {
    name: "De-oiled Rice Bran",
    localName: "DORB",
    kind: "Fibre",
    protein: [14, 16],
    text: "The outer layer of rice with the oil taken out. Cheap, filling and good for the gut.",
  },
  {
    name: "Wheat Bran",
    localName: "Chokar",
    kind: "Fibre",
    protein: [14, 16],
    text: "The husk left from milling wheat. Fibre that keeps digestion steady, and mixes into any ration.",
  },
  {
    name: "Yellow Maize",
    localName: "Makka",
    kind: "Energy",
    protein: [8, 10],
    text: "Whole or crushed maize, the main energy grain in feed. Helps animals keep their weight and their milk.",
  },
];

// The colour of the small tag on each feed.
export const kindColors: Record<FeedKind, string> = {
  Protein: "bg-brand-green text-white",
  Complete: "bg-brand-gold text-white",
  Fibre: "bg-[#e7dcc0] text-brand-ink",
  Energy: "bg-brand-wheat text-brand-ink",
};

// The note at the foot of the list.
export const cattleFeedNote =
  "Figures are typical ranges. Every lot ships with its own test report, and we pack in 40 or 50 kg bags, or loose by the truck.";
