import {
  Hero,
  About,
  WhatWeDo,
  HelpPaths,
  Reviews,
  VisaCategories,
  HowItWorks,
  HelpBanner,
  WhyUs,
  ExpertLetters,
  Countries,
  Updates,
  Faq,
  Cities,
  FinalCta,
} from "@/components/home";

export default function Home() {
  return (
    <div className="sis-page">
      <main>
        <Hero />
        <About />
        <WhatWeDo />
        <HelpPaths />
        <Reviews />
        <VisaCategories />
        <HowItWorks />
        <HelpBanner />
        <WhyUs />
        <ExpertLetters />
        <Countries />
        <Updates />
        <Faq />
        <Cities />
        <FinalCta />
      </main>
    </div>
  );
}
