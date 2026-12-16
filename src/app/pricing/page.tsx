import type { Metadata } from "next";
import { PricingView } from "@/components/pricing/PricingView";

export const metadata: Metadata = {
  title: "Plans and Pricing",
  description:
    "Compare BackifyTech plans for starting, growing and multi-channel teams. Request a quote.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return <PricingView />;
}
