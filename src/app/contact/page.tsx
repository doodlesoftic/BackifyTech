import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact BackifyTech",
  description:
    "Talk to BackifyTech about WhatsApp and omnichannel marketing for your business.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="bg-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-[clamp(34px,4.5vw,50px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
              Tell us what you want your messages to do
            </h1>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6 text-sm">
              <div>
                <span className="font-semibold text-[#0B1B2E]">Email: </span>
                <span className="text-[#4A5A6E]">{SITE_INFO.email}</span>
              </div>
              <div>
                <span className="font-semibold text-[#0B1B2E]">Phone and WhatsApp: </span>
                <span className="text-[#4A5A6E]">{SITE_INFO.phone}</span>
              </div>
              <div>
                <span className="font-semibold text-[#0B1B2E]">Address: </span>
                <span className="text-[#4A5A6E]">{SITE_INFO.address}</span>
              </div>
              <div>
                <span className="font-semibold text-[#0B1B2E]">Hours: </span>
                <span className="text-[#4A5A6E]">{SITE_INFO.hours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
