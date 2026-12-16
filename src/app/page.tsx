import type { Metadata } from "next";
import { HOME_CONTENT } from "@/data/home";
import { HeroSection } from "@/components/home/HeroSection";
import { ChannelStrip } from "@/components/home/ChannelStrip";
import { ChannelsSection } from "@/components/home/ChannelsSection";
import {
  WhatYouCanDoSection,
  HowItWorksSection,
} from "@/components/home/BentoAndProcess";
import {
  ScenariosSection,
  IndustriesSection,
  IntegrationsSection,
  HomeFaqSection,
} from "@/components/home/ScenariosIndustriesIntegrations";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: `${HOME_CONTENT.seo.title} | BackifyTech`,
  description: HOME_CONTENT.seo.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BackifyTech",
    url: "https://backifytech.com",
    description: HOME_CONTENT.seo.description,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <HeroSection />
      <ChannelStrip />
      <ChannelsSection />
      <WhatYouCanDoSection />
      <HowItWorksSection />
      <ScenariosSection />
      <IndustriesSection />
      <IntegrationsSection />
      <HomeFaqSection />
      <DemoBanner
        heading={HOME_CONTENT.finalCta.heading}
        text={HOME_CONTENT.finalCta.text}
        buttonLabel={HOME_CONTENT.finalCta.button}
      />
    </>
  );
}
