import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DemoForm } from "@/components/forms/DemoForm";

export const metadata: Metadata = {
  title: "Book a Product Demo",
  description:
    "Book a BackifyTech demo and walk through your use case across WhatsApp and other channels.",
  alternates: { canonical: "/book-a-demo" },
};

const WHAT_HAPPENS = [
  "We ask about your customers and goal.",
  "We show a sample journey.",
  "We outline next steps and what a quote would include.",
];

export default function BookDemoPage() {
  return (
    <section className="bg-white pt-10 pb-20 lg:pt-16 lg:pb-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Book a Demo" }]}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="text-[clamp(34px,4.5vw,50px)] font-bold leading-[1.1] tracking-tight text-[#0B1B2E]">
              Book a demo built around your use case
            </h1>

            <div className="mt-8 rounded-2xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F7A5A]">
                What happens
              </h2>
              <ul className="mt-4 space-y-3">
                {WHAT_HAPPENS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#0B1B2E]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F7A5A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense fallback={<div className="card-surface p-8 text-sm text-[#4A5A6E]">Loading form...</div>}>
              <DemoForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
