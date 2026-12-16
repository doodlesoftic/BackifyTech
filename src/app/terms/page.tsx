import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using the BackifyTech website and services.",
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[760px] px-4 sm:px-6">
        <div className="mb-6 inline-block rounded-full bg-[#EFF8FE] px-3 py-1 text-xs font-semibold text-[#1B6FB5]">
          DRAFT for legal review
        </div>
        <h1 className="text-3xl font-bold text-[#0B1B2E] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-[#4A5A6E]">
          Legal entity: {SITE_INFO.entity}.
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#4A5A6E]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Use of services</h2>
            <p className="mt-2">
              Use them lawfully. You are responsible for consent, message content and following each channel&apos;s policies.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Third-party platforms</h2>
            <p className="mt-2">
              Messaging and carrier services have their own terms, charges and outages.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Fees</h2>
            <p className="mt-2">
              As stated in your written quote. Cancellation and refunds: [ADD TERMS].
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Liability and law</h2>
            <p className="mt-2">
              [ADD LIABILITY LIMITS AND GOVERNING LAW].
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
