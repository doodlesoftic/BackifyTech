import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { CHANNELS, INDUSTRIES, SITE_INFO } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1B2E] text-slate-300">
      <div className="mx-auto max-w-[1366px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand */}
          <div className="space-y-4 max-w-xs">
            <Wordmark dark />
            <p className="text-sm leading-relaxed text-slate-300">
              {SITE_INFO.description}
            </p>
            <div className="space-y-1 text-xs text-slate-400">
              <p>Email: <span className="font-medium text-white">{SITE_INFO.email}</span></p>
              <p>Phone: <span className="font-medium text-white">{SITE_INFO.phone}</span></p>
              <p>Address: <span className="font-medium text-white">{SITE_INFO.address}</span></p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Services</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services" className="hover:text-[#29D7A3] transition-colors">
                  All Services
                </Link>
              </li>
              {CHANNELS.map((ch) => (
                <li key={ch.slug}>
                  <Link href={ch.href} className="hover:text-[#29D7A3] transition-colors">
                    {ch.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Industries</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/industries" className="hover:text-[#29D7A3] transition-colors">
                  All Industries
                </Link>
              </li>
              {INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <Link href={ind.href} className="hover:text-[#29D7A3] transition-colors">
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Company</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/features" className="hover:text-[#29D7A3] transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#29D7A3] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#29D7A3] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#29D7A3] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/book-a-demo" className="hover:text-[#29D7A3] transition-colors font-medium text-white">
                  Book a Demo
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/privacy-policy" className="hover:text-[#29D7A3] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#29D7A3] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 BackifyTech. All rights reserved.</p>
          <p>Consent-first WhatsApp &amp; omnichannel marketing.</p>
        </div>
      </div>
    </footer>
  );
}
