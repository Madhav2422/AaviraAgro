export const soyabeanContent = {
  eyebrow: "Featured Crop",
  heading: {
    start: "Soyabean,",
    accent: "the golden bean.",
  },
  text: [
    "Soyabean is the bean that feeds almost everything else. Pressed, it gives cooking oil. What is left after pressing becomes soyabean meal, the richest plant protein a cow, buffalo or hen can eat. Whole, it turns into soya chunks, flour and milk.",
    "In India it is a monsoon crop, sown in June and July and harvested from September to November, mostly across Madhya Pradesh, Maharashtra and Rajasthan. We buy from growers there, then clean, grade and bag each lot before it moves.",
  ],
  // Words in the text to show in gold italics, written without punctuation.
  highlight: ["oil", "meal", "protein", "monsoon"],
  // The three big figures under the text. A figure with a number counts up to it;
  // one with only text just shows the text.
  facts: [
    { prefix: "~", number: 40, suffix: "%", label: "Protein in the whole bean" },
    { prefix: "~", number: 18, suffix: "%", label: "Oil in the whole bean" },
    { text: "Sep–Nov", label: "Harvest season in India" },
  ] as Fact[],
  // The stamp that comes down on the specification card.
  stamp: { big: "Graded", small: "Avvira Agro Industries" },
};

export type Fact = {
  label: string;
  prefix?: string;
  number?: number;
  suffix?: string;
  text?: string;
};

// What 100 kg of soyabean gives once it is crushed at an oil mill. Rough figures that change
// from lot to lot. The parts should add up to 100.
export const soyabeanSplit = {
  title: "What 100 kg of soyabean becomes",
  note: "Rough figures. Every lot and every mill is a little different.",
  parts: [
    { label: "Soyabean meal", detail: "Goes into cattle and poultry feed", kg: 74, color: "#e4c06a" },
    { label: "Soya oil", detail: "Refined into cooking oil", kg: 18, color: "#a67c1e" },
    { label: "Hulls and loss", detail: "Hulls go back into feed as fibre", kg: 8, color: "#5d7a55" },
  ],
};

// Who buys the bean and what they make of it. Add, remove or reorder them here.
export const soyabeanUses = [
  { title: "Oil Mills", text: "Whole beans for crushing into crude soya oil." },
  { title: "Feed Makers", text: "Soyabean meal, the protein base of cattle and poultry feed." },
  { title: "Food Makers", text: "Soya chunks, flour, milk and tofu." },
  { title: "Sowing", text: "Graded seed lots for the next season." },
];

// The typical specification for machine-cleaned whole soyabean. Confirm each figure with the
// client before quoting it to a buyer.
export const soyabeanSpec = {
  title: "Typical specification",
  subtitle: "Whole soyabean, machine cleaned",
  rows: [
    { label: "Moisture", value: "12% max" },
    { label: "Oil content", value: "17–19%" },
    { label: "Protein", value: "36–40%" },
    { label: "Foreign matter", value: "1% max" },
    { label: "Damaged beans", value: "3% max" },
    { label: "Packing", value: "50 kg PP bags or bulk" },
  ],
};
