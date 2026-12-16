import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How BackifyTech handles personal information.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[760px] px-4 sm:px-6">
        <div className="mb-6 inline-block rounded-full bg-[#EFF8FE] px-3 py-1 text-xs font-semibold text-[#1B6FB5]">
          DRAFT for legal review
        </div>
        <h1 className="text-3xl font-bold text-[#0B1B2E] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-[#4A5A6E]">
          Legal entity: {SITE_INFO.entity}. Effective date: [ADD DATE].
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#4A5A6E]">
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">What we collect</h2>
            <p className="mt-2">
              Details you submit in forms, messages you send us, and technical data such as device and page usage.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Why</h2>
            <p className="mt-2">
              To answer enquiries, arrange demos, deliver services, secure the site and meet legal duties. Marketing only with consent.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Sharing</h2>
            <p className="mt-2">
              Service providers for hosting, email, analytics and messaging, and authorities where law requires.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Your choices</h2>
            <p className="mt-2">
              Ask to access, correct or delete your data, or withdraw consent, at {SITE_INFO.email}.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0B1B2E]">Retention and security</h2>
            <p className="mt-2">
              [ADD RETENTION PERIODS]. We use reasonable safeguards; no system is risk free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
