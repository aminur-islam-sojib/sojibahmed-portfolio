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

import { JsonLd } from "@/components/JsonLd";
import { SOCIAL_LINKS } from "@/data/portfolio";

const SITE_URL = "https://sojibahmed.xyz";

export default function Home() {
  const sameAs = SOCIAL_LINKS.filter((l) => l.href.startsWith("http")).map(
    (l) => l.href
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Aminur Islam Sojib",
        alternateName: "Sojib Ahmed",
        url: SITE_URL,
        jobTitle: "Full-Stack Web & App Developer",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Sojib Ahmed",
        url: SITE_URL,
        author: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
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
