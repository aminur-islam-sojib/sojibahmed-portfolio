import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { ExperienceToolkit } from "@/components/sections/ExperienceToolkit";
import { PeopleMap } from "@/components/sections/PeopleMap";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";
import { MobileWork } from "@/components/mobile/MobileWork";
import { MobileExperience } from "@/components/mobile/MobileExperience";
import { MobileSkills } from "@/components/mobile/MobileSkills";
import { MobileContact } from "@/components/mobile/MobileContact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MobileWork />
        <Work />
        <ExperienceToolkit />
        <MobileExperience />
        <MobileSkills />
        <PeopleMap />
        <Contact />
        <MobileContact />
      </main>
      <Footer />
    </>
  );
}
