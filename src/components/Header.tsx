"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Wordmark } from "./Wordmark";
import { CHANNELS, INDUSTRIES } from "@/data/site";
import { ChannelIcon } from "./ChannelIcon";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const servicesRef = useRef<HTMLDivElement>(null);
  const industriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setServicesOpen(false);
    setIndustriesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (industriesRef.current && !industriesRef.current.contains(e.target as Node)) {
        setIndustriesOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setIndustriesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6ECF2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Wordmark />

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {/* Services Mega Menu */}
          <div ref={servicesRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setServicesOpen((prev) => !prev);
                setIndustriesOpen(false);
              }}
              aria-expanded={servicesOpen}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#0B1B2E] transition-colors hover:bg-[#F6F8FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A]"
            >
              Services
              <ChevronDown
                className={`h-4 w-4 text-[#4A5A6E] transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-2 w-[540px] rounded-2xl border border-[#E6ECF2] bg-white p-3 shadow-[0_12px_32px_rgba(11,27,46,0.09)]">
                <div className="mb-2 flex items-center justify-between px-3 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5A6E]">
                    Channels
                  </span>
                  <Link
                    href="/services"
                    className="text-xs font-semibold text-[#0F7A5A] hover:underline"
                  >
                    All services &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {CHANNELS.map((ch) => {
                    const active = pathname === ch.href;
                    return (
                      <Link
                        key={ch.slug}
                        href={ch.href}
                        className={`flex items-start gap-3.5 rounded-xl p-3 transition-colors ${
                          active
                            ? "bg-[#EEFBF7] text-[#0B1B2E]"
                            : "hover:bg-[#F6F8FA] text-[#0B1B2E]"
                        }`}
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E6ECF2] bg-white">
                          <ChannelIcon channel={ch.slug} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#0B1B2E]">
                              {ch.name}
                            </span>
                            <span className="rounded-full bg-[#EFF8FE] px-2 py-0.5 text-[11px] font-medium text-[#1B6FB5]">
                              {ch.badge}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[#4A5A6E]">
                            {ch.shortDesc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div ref={industriesRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setIndustriesOpen((prev) => !prev);
                setServicesOpen(false);
              }}
              aria-expanded={industriesOpen}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#0B1B2E] transition-colors hover:bg-[#F6F8FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A]"
            >
              Industries
              <ChevronDown
                className={`h-4 w-4 text-[#4A5A6E] transition-transform duration-200 ${
                  industriesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {industriesOpen && (
              <div className="absolute left-0 top-full mt-2 w-[320px] rounded-2xl border border-[#E6ECF2] bg-white p-3 shadow-[0_12px_32px_rgba(11,27,46,0.09)]">
                <div className="mb-2 flex items-center justify-between px-3 pt-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5A6E]">
                    Industries
                  </span>
                  <Link
                    href="/industries"
                    className="text-xs font-semibold text-[#0F7A5A] hover:underline"
                  >
                    Overview &rarr;
                  </Link>
                </div>
                <div className="flex flex-col gap-1">
                  {INDUSTRIES.map((ind) => {
                    const active = pathname === ind.href;
                    return (
                      <Link
                        key={ind.slug}
                        href={ind.href}
                        className={`rounded-xl px-3 py-2.5 transition-colors ${
                          active ? "bg-[#EEFBF7]" : "hover:bg-[#F6F8FA]"
                        }`}
                      >
                        <div className="text-sm font-semibold text-[#0B1B2E]">
                          {ind.name}
                        </div>
                        <div className="text-xs text-[#4A5A6E]">{ind.shortDesc}</div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/features"
            className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[#F6F8FA] ${
              pathname === "/features" ? "text-[#0F7A5A]" : "text-[#0B1B2E]"
            }`}
          >
            Features
          </Link>
          <Link
            href="/pricing"
            className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[#F6F8FA] ${
              pathname === "/pricing" ? "text-[#0F7A5A]" : "text-[#0B1B2E]"
            }`}
          >
            Pricing
          </Link>
          <Link
            href="/about"
            className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[#F6F8FA] ${
              pathname === "/about" ? "text-[#0F7A5A]" : "text-[#0B1B2E]"
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[#F6F8FA] ${
              pathname === "/contact" ? "text-[#0F7A5A]" : "text-[#0B1B2E]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/book-a-demo"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#29D7A3] px-5 py-2.5 text-sm font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A] focus-visible:ring-offset-2"
          >
            Book a Demo
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6ECF2] text-[#0B1B2E] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7A5A]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E6ECF2] bg-white px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-4">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#4A5A6E]">
                Services
              </div>
              <div className="grid grid-cols-1 gap-1">
                <Link
                  href="/services"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#0F7A5A] hover:bg-[#F6F8FA]"
                >
                  All Services
                </Link>
                {CHANNELS.map((ch) => (
                  <Link
                    key={ch.slug}
                    href={ch.href}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-[#0B1B2E] hover:bg-[#F6F8FA]"
                  >
                    <ChannelIcon channel={ch.slug} className="h-4 w-4" />
                    <span>{ch.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#4A5A6E]">
                Industries
              </div>
              <div className="grid grid-cols-2 gap-1">
                {INDUSTRIES.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={ind.href}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-[#0B1B2E] hover:bg-[#F6F8FA]"
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1 border-t border-[#E6ECF2] pt-3">
              <Link href="/features" className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B1B2E] hover:bg-[#F6F8FA]">
                Features
              </Link>
              <Link href="/pricing" className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B1B2E] hover:bg-[#F6F8FA]">
                Pricing
              </Link>
              <Link href="/about" className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B1B2E] hover:bg-[#F6F8FA]">
                About
              </Link>
              <Link href="/contact" className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B1B2E] hover:bg-[#F6F8FA]">
                Contact
              </Link>
            </div>

            <Link
              href="/book-a-demo"
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#29D7A3] px-5 py-3 text-sm font-semibold text-[#0B1B2E]"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
