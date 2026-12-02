import { HeroRelease } from "@/components/sections/HeroRelease";
import { BandMasthead } from "@/components/sections/BandMasthead";
import { BandBio } from "@/components/sections/BandBio";
import { MarqueeSeparator } from "@/components/sections/MarqueeSeparator";
import { UpcomingConcert } from "@/components/sections/UpcomingConcert";
import { MerchShowcase } from "@/components/sections/MerchShowcase";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full">
      <HeroRelease />
      <BandMasthead />
      <BandBio />
      <MarqueeSeparator />
      <UpcomingConcert />
      <MarqueeSeparator />
      <MerchShowcase />
      <Footer />
    </main>
  );
}
