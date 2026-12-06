import type { Metadata } from "next";
import GrainRibbon from "@/components/sections/about/ribbon/GrainRibbon";
import Cta from "@/components/sections/home/cta/Cta";
import CattleFeed from "@/components/sections/products/cattle-feed/CattleFeed";
import ProductsHero from "@/components/sections/products/hero/ProductsHero";
import { productsRibbonWords } from "@/components/sections/products/hero/productsHeroContent";
import Packs from "@/components/sections/products/packs/Packs";
import Soyabean from "@/components/sections/products/soyabean/Soyabean";

export const metadata: Metadata = {
  title: "Products | Avvira Agro Industries",
  description:
    "Soyabean, cattle feed such as soyabean meal, oil cakes, bran and maize, and Avvira's own wheat, kabuli chana and 1121 basmati rice.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-1 flex-col">
      {/* A thin gold line along the top of the screen that grows as the page is read. */}
      <div aria-hidden="true" className="scroll-progress" />
      <ProductsHero />
      <GrainRibbon words={productsRibbonWords} />
      <Soyabean />
      <CattleFeed />
      <Packs />
      <Cta />
    </main>
  );
}
