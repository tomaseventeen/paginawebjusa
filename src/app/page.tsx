import { Hero } from "@/components/sections/Hero";
import { HomeCTA } from "@/components/sections/home/HomeCTA";
import { HomeIntro } from "@/components/sections/home/HomeIntro";
import { HomeServicesPreview } from "@/components/sections/home/HomeServicesPreview";
import { HomeStats } from "@/components/sections/home/HomeStats";

export default function Home() {
  return (
    <>
      <Hero />
      <div id="explorar">
        <HomeIntro />
      </div>
      <HomeServicesPreview />
      <HomeStats />
      <HomeCTA />
    </>
  );
}
