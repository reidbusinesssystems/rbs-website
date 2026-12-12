import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/home/Hero";
import HowWeWork from "@/components/home/HowWeWork";
import WhoWeHelp from "@/components/home/WhoWeHelp";
import BusinessSystem from "@/components/home/BusinessSystem";
import WhatWeBuild from "@/components/home/WhatWeBuild";
import Showroom from "@/components/home/Showroom";
import Insights from "@/components/home/Insights";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <>
      <Navigation />

      <main>
        <Hero />
        <HowWeWork />
        <WhoWeHelp />
        <BusinessSystem />
        <WhatWeBuild />
        <Showroom />
        <Insights />
        <ContactCTA />
      </main>
    </>
  );
}