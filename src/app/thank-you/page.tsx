import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your request has been received.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="bg-white py-24 lg:py-36">
      <div className="mx-auto max-w-[600px] px-4 text-center sm:px-6">
        <h1 className="text-[clamp(32px,4vw,48px)] font-bold tracking-tight text-[#0B1B2E]">
          Thanks, your request is in
        </h1>
        <p className="mt-4 text-base text-[#4A5A6E] sm:text-lg">
          We will contact you using the details you shared.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#29D7A3] px-7 py-3 text-sm font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
