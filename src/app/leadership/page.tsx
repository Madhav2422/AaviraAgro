import type { Metadata } from "next";
import Cta from "@/components/sections/home/cta/Cta";
import LeadershipHero from "@/components/sections/leadership/hero/LeadershipHero";
import Profiles from "@/components/sections/leadership/profiles/Profiles";

export const metadata: Metadata = {
  title: "Our Leadership | Avvira Agro Industries",
  description:
    "Meet Priyanka Dongardive, Director, and Rahul Dongardive, Co-Founder, who have led Avvira Agro Industries since 2016.",
};

export default function LeadershipPage() {
  return (
    <main className="flex flex-1 flex-col">
      <LeadershipHero />
      <Profiles />
      <Cta />
    </main>
  );
}
