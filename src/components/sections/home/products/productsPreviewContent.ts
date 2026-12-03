export const productsPreviewContent = {
  eyebrow: "Our Products",
  heading: {
    start: "From the field,",
    accent: "into the sack.",
  },
  text: "Our own grain packed under the Avvira name, feed that keeps herds healthy, and soyabean for mills and feed makers.",
  button: { label: "Explore All Products", href: "/products" },
  // The words that turn in a circle on the badge over the sacks. Keep it short.
  badge: "View all products · View all products · ",
};

export type ProductLine = {
  title: string;
  text: string;
  // Each one opens the Products page at its own section.
  href: string;
};

// Add, remove or reorder the lines here.
export const productLines: ProductLine[] = [
  {
    title: "Grain Range",
    text: "Wheat, kabuli chana and 1121 basmati in 30 kg sacks.",
    href: "/products#grain-range",
  },
  {
    title: "Cattle Feed",
    text: "Soyabean meal, oil cakes, bran, maize and ready feed.",
    href: "/products#cattle-feed",
  },
  {
    title: "Soyabean",
    text: "Clean, graded beans for oil mills and feed makers.",
    href: "/products#soyabean",
  },
];

// The sacks that fan out on the right, left to right. The middle one sits in front.
export const previewPacks = [
  { src: "/images/packs/kabuli-chana.webp", alt: "Avvira kabuli chana sack" },
  { src: "/images/packs/wheat.webp", alt: "Avvira wheat sack" },
  { src: "/images/packs/basmati-rice.webp", alt: "Avvira 1121 steam basmati rice sack" },
];
