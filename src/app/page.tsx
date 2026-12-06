import Cta from "@/components/sections/home/cta/Cta";
import Hero from "@/components/sections/home/hero/Hero";
import LeadershipPreview from "@/components/sections/home/leadership/LeadershipPreview";
import ProductsPreview from "@/components/sections/home/products/ProductsPreview";
import Services from "@/components/sections/home/services/Services";
import Story from "@/components/sections/home/story/Story";
import Trade from "@/components/sections/home/trade/Trade";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Services />
      <ProductsPreview />
      <Trade />
      <Story />
      <LeadershipPreview />
      <Cta />
    </main>
  );
}
