"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Search,
  Inbox,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ChannelIcon } from "@/components/ChannelIcon";
import {
  LEAK_STAGES,
  SIMULATOR_STEPS,
  ECOM_RECIPES,
  INTEGRATIONS_LIST,
  SETUP_ROADMAP,
  ECOM_FAQS,
} from "@/data/ecommerce";

export function EcommerceAutomationView() {
  const [addedToCart, setAddedToCart] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [recipeFilter, setRecipeFilter] = useState<"All" | "Recover" | "Confirm" | "Update" | "Retain">("All");
  const [codState, setCodState] = useState<"pending" | "confirmed" | "address" | "cancelled" | "no-reply">("pending");
  const [cartsInput, setCartsInput] = useState("");
  const [aovInput, setAovInput] = useState("");
  const [rateInput, setRateInput] = useState("");
  const [faqQuery, setFaqQuery] = useState("");
  const [handedOver, setHandedOver] = useState(false);

  const filteredRecipes =
    recipeFilter === "All"
      ? ECOM_RECIPES
      : ECOM_RECIPES.filter((r) => r.goal === recipeFilter);

  const cartsNum = Number(cartsInput);
  const aovNum = Number(aovInput);
  const rateNum = Number(rateInput);
  const hasValidCalc =
    cartsInput.trim() !== "" &&
    aovInput.trim() !== "" &&
    rateInput.trim() !== "" &&
    cartsNum >= 0 &&
    aovNum >= 0 &&
    rateNum >= 0 &&
    rateNum <= 100 &&
    Number.isFinite(cartsNum) &&
    Number.isFinite(aovNum) &&
    Number.isFinite(rateNum);

  const estimatedRecovery = hasValidCalc
    ? Math.round(cartsNum * (rateNum / 100) * aovNum)
    : 0;

  const filteredFaqs = ECOM_FAQS.filter(
    (f) =>
      f.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(faqQuery.toLowerCase())
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ECOM_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* S1. STORE HERO */}
      <section className="bg-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "E-commerce Automation" },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-xl border border-[#E6ECF2] bg-[#EFF8FE] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
                <ShoppingBag className="h-3.5 w-3.5" />
                AUTOMATION FOR ONLINE STORES
              </span>

              <h1 className="mt-5 text-[clamp(36px,4.8vw,58px)] font-bold leading-[1.08] tracking-tight text-[#0B1B2E]">
                From abandoned cart to{" "}
                <span className="brand-gradient-text">repeat order.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5A6E] sm:text-lg">
                Connect your store to WhatsApp, SMS, RCS and AI calls so customers get the right update at the right step.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/book-a-demo"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#29D7A3] px-7 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#22c493]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Book a Demo</span>
                </Link>
                <a
                  href="#journey-simulator"
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-[#E6ECF2] bg-white px-6 py-3 text-base font-semibold text-[#0B1B2E] hover:bg-[#F6F8FA]"
                >
                  Follow an order
                </a>
              </div>

              <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-[#4A5A6E]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Order updates
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Cart reminders
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0F7A5A]" />
                  Human handover
                </span>
              </div>
            </div>

            {/* Right: Mini Store with Add to Cart live notification */}
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[460px] rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
                <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3 text-xs">
                  <span className="font-bold text-[#0B1B2E]">Sample Storefront</span>
                  <span className="text-[#4A5A6E]">Sample data</span>
                </div>

                <div className="mt-4 rounded-xl border border-[#E6ECF2] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#0B1B2E]">Linen Kurta Set</p>
                      <p className="tabular-nums text-xs text-[#4A5A6E]">Size M &bull; &#8377;1,199</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAddedToCart(true)}
                      className="rounded-xl bg-[#4FAEF0] px-4 py-2 text-xs font-bold text-[#0B1B2E] hover:bg-[#3b9ee3]"
                    >
                      Add to cart
                    </button>
                  </div>
                </div>

                {addedToCart && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-xl border border-[#29D7A3] bg-[#EEFBF7] p-4 text-xs text-[#0B1B2E]"
                  >
                    <div className="flex items-center gap-2 font-bold text-[#0F7A5A]">
                      <ChannelIcon channel="whatsapp" className="h-4 w-4" />
                      <span>Automated Cart Flow Armed</span>
                    </div>
                    <p className="mt-1 text-[#4A5A6E]">
                      If checkout is not completed, a reminder is queued with a 1-tap return link.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* S2. LEAK MAP */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
            STAGE 01 &middot; DROP-OFFS
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
            Where do orders slip away?
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEAK_STAGES.map((st) => (
              <div key={st.id} className="rounded-xl border border-[#E6ECF2] bg-white p-6">
                <span className="rounded-lg bg-[#EFF8FE] px-2.5 py-1 text-[11px] font-bold text-[#1B6FB5]">
                  {st.label}
                </span>
                <p className="mt-3 text-sm font-bold text-[#0B1B2E]">{st.problem}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5A6E]">{st.automation}</p>
                <p className="mt-3 text-[11px] font-semibold text-[#0F7A5A]">
                  Channel: {st.channel}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S3. JOURNEY SIMULATOR */}
      <section id="journey-simulator" className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
                STAGE 02 &middot; ORDER SIMULATOR
              </span>
              <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
                Follow one order from start to finish.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSimStep(0)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6ECF2] bg-white px-4 py-2 text-xs font-bold text-[#0B1B2E] hover:bg-[#F6F8FA]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {SIMULATOR_STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSimStep(idx)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  simStep === idx
                    ? "bg-[#29D7A3] text-[#0B1B2E]"
                    : "border border-[#E6ECF2] bg-[#F6F8FA] text-[#4A5A6E]"
                }`}
              >
                {idx + 1}. {s.label}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-6"
          >
            <div className="lg:col-span-6 rounded-xl border border-[#E6ECF2] bg-white p-5">
              <p className="text-[11px] font-bold uppercase text-[#1B6FB5]">
                {SIMULATOR_STEPS[simStep].channel} Preview (Simulation only)
              </p>
              <p className="mt-3 text-base font-semibold text-[#0B1B2E]">
                {SIMULATOR_STEPS[simStep].message}
              </p>
            </div>
            <div className="lg:col-span-6 rounded-xl border border-[#E6ECF2] bg-white p-5">
              <p className="text-[11px] font-bold uppercase text-[#0F7A5A]">Trigger Log</p>
              <p className="mt-3 text-sm text-[#4A5A6E]">
                {SIMULATOR_STEPS[simStep].reason}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S4. AUTOMATION RECIPES */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
                STAGE 03 &middot; RECIPES
              </span>
              <h2 className="mt-2 text-[clamp(30px,4vw,44px)] font-bold text-[#0B1B2E]">
                Automation recipes
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["All", "Recover", "Confirm", "Update", "Retain"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setRecipeFilter(g)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold ${
                    recipeFilter === g
                      ? "bg-[#4FAEF0] text-[#0B1B2E]"
                      : "border border-[#E6ECF2] bg-white text-[#4A5A6E]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredRecipes.map((r) => (
              <div key={r.id} className="rounded-xl border border-[#E6ECF2] bg-white p-5">
                <span className="rounded bg-[#EEFBF7] px-2 py-0.5 text-[10px] font-bold text-[#0F7A5A]">
                  {r.goal}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#0B1B2E]">{r.name}</h3>
                <p className="mt-2 text-xs text-[#4A5A6E]">
                  <strong>Trigger:</strong> {r.trigger}
                </p>
                <p className="mt-1 text-xs text-[#4A5A6E]">
                  <strong>Action:</strong> {r.action}
                </p>
                <p className="mt-2 border-t border-[#E6ECF2] pt-2 text-[11px] font-medium text-[#1B6FB5]">
                  Stops: {r.stopRule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S5. COD CONFIRM */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B6FB5]">
            STAGE 04 &middot; COD VERIFICATION
          </span>
          <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold text-[#0B1B2E]">
            Check COD orders before you ship.
          </h2>

          <div className="mt-8 rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="tabular-nums text-sm font-bold text-[#0B1B2E]">
                  Order #1048 &bull; Cash on Delivery (Sample data)
                </p>
                <p className="text-xs text-[#4A5A6E]">Linen Kurta Set &bull; &#8377;1,199</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCodState("confirmed")}
                  className="rounded-xl bg-[#29D7A3] px-3.5 py-2 text-xs font-bold text-[#0B1B2E]"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setCodState("address")}
                  className="rounded-xl border border-[#E6ECF2] bg-white px-3.5 py-2 text-xs font-bold text-[#0B1B2E]"
                >
                  Change address
                </button>
                <button
                  type="button"
                  onClick={() => setCodState("cancelled")}
                  className="rounded-xl border border-[#E6ECF2] bg-white px-3.5 py-2 text-xs font-bold text-[#0B1B2E]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => setCodState("no-reply")}
                  className="rounded-xl border border-[#E6ECF2] bg-white px-3.5 py-2 text-xs font-bold text-[#4A5A6E]"
                >
                  Simulate no reply
                </button>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#E6ECF2] bg-white p-4 text-xs text-[#0B1B2E]">
              {codState === "pending" && "Waiting for customer response on WhatsApp..."}
              {codState === "confirmed" && "Order confirmed! Ready for dispatch."}
              {codState === "address" && "Prompted customer for updated pin code and street."}
              {codState === "cancelled" && "Order cancelled before shipping — RTO saved."}
              {codState === "no-reply" && "No reply: 1) Send reminder -> 2) Trigger AI voice call -> 3) Flag for manual review."}
            </div>
          </div>
        </div>
      </section>

      {/* S6 & S7. CHANNEL MATRIX & INTEGRATIONS */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1366px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-[#0B1B2E]">Integrations</h2>
            <p className="mt-2 text-sm text-[#4A5A6E]">
              Store event &rarr; automation &rarr; message &rarr; reply &rarr; store updated
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {INTEGRATIONS_LIST.map((intg) => (
                <div key={intg.name} className="rounded-xl border border-[#E6ECF2] bg-white p-4">
                  <p className="text-sm font-bold text-[#0B1B2E]">{intg.name}</p>
                  <p className="mt-1 text-[11px] text-[#4A5A6E]">{intg.category}</p>
                  <span className="mt-2 inline-block rounded bg-[#EFF8FE] px-2 py-0.5 text-[10px] font-semibold text-[#1B6FB5]">
                    {intg.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* S8. OPS INBOX (The one dark section) */}
      <section className="bg-[#0B1B2E] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#29D7A3]">
                STAGE 05 &middot; TEAM INBOX
              </span>
              <h2 className="mt-2 text-[clamp(30px,4vw,42px)] font-bold">
                Automation answers first. Your team takes over.
              </h2>
            </div>
            <div className="lg:col-span-7 rounded-xl bg-white p-6 text-[#0B1B2E]">
              <div className="flex items-center justify-between border-b border-[#E6ECF2] pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold">
                  <Inbox className="h-4 w-4 text-[#0F7A5A]" />
                  Order #1042 &bull; Sample data
                </span>
                <button
                  type="button"
                  onClick={() => setHandedOver(true)}
                  className="rounded-xl bg-[#29D7A3] px-4 py-1.5 text-xs font-bold text-[#0B1B2E]"
                >
                  {handedOver ? "Assigned to you" : "Take over"}
                </button>
              </div>
              <p className="mt-4 text-sm text-[#4A5A6E]">
                Handover reason: Customer asked to change delivery date after dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* S9. IMPACT CALCULATOR */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#0B1B2E]">
            Estimate potential cart recovery
          </h2>
          <p className="mt-2 text-xs text-[#4A5A6E]">
            Formula: monthly abandoned carts &times; recovery rate &times; average order value.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="number"
              min={0}
              placeholder="Monthly abandoned carts"
              value={cartsInput}
              onChange={(e) => setCartsInput(e.target.value)}
              className="rounded-xl border border-[#E6ECF2] px-4 py-2.5 text-sm text-[#0B1B2E]"
            />
            <input
              type="number"
              min={0}
              placeholder="Average order value (INR)"
              value={aovInput}
              onChange={(e) => setAovInput(e.target.value)}
              className="rounded-xl border border-[#E6ECF2] px-4 py-2.5 text-sm text-[#0B1B2E]"
            />
            <input
              type="number"
              min={0}
              max={100}
              placeholder="Assumed recovery rate (%)"
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              className="rounded-xl border border-[#E6ECF2] px-4 py-2.5 text-sm text-[#0B1B2E]"
            />
          </div>

          {hasValidCalc && (
            <div className="mt-6 rounded-xl border border-[#29D7A3] bg-[#EEFBF7] p-5">
              <p className="tabular-nums text-2xl font-bold text-[#0B1B2E]">
                &#8377;{estimatedRecovery.toLocaleString("en-IN")} / month
              </p>
              <p className="mt-1 text-xs text-[#0F7A5A]">
                Your estimate, not a promise. Nothing is stored or sent.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* S10. SETUP ROADMAP */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-[clamp(28px,4vw,40px)] font-bold text-[#0B1B2E]">
            Setup roadmap
          </h2>
          <div className="space-y-3">
            {SETUP_ROADMAP.map((p) => (
              <div key={p.phase} className="grid grid-cols-1 gap-4 rounded-xl border border-[#E6ECF2] bg-white p-5 md:grid-cols-12">
                <div className="md:col-span-5 font-bold text-[#0B1B2E]">
                  <span className="text-[#0F7A5A] mr-2">{p.phase}</span>
                  {p.title}
                </div>
                <div className="md:col-span-4 text-xs text-[#4A5A6E]">
                  <strong>BackifyTech:</strong> {p.backify}
                </div>
                <div className="md:col-span-3 text-xs text-[#4A5A6E]">
                  <strong>You provide:</strong> {p.client}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S11. STORE FAQ */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E6ECF2]">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[clamp(28px,4vw,40px)] font-bold text-[#0B1B2E]">FAQ</h2>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#4A5A6E]" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                className="rounded-xl border border-[#E6ECF2] pl-9 pr-4 py-2 text-sm text-[#0B1B2E]"
              />
            </div>
          </div>
          <div className="space-y-3">
            {filteredFaqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] p-5">
                <span className="text-[10px] font-bold uppercase text-[#1B6FB5]">{f.group}</span>
                <h3 className="mt-1 text-base font-bold text-[#0B1B2E]">{f.q}</h3>
                <p className="mt-1.5 text-sm text-[#4A5A6E]">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* S12. CHECKOUT CTA */}
      <section className="bg-[#F6F8FA] py-16 lg:py-24">
        <div className="mx-auto max-w-[760px] px-4 sm:px-6">
          <div className="rounded-xl border border-[#E6ECF2] bg-white p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0F7A5A]">
              Order Summary
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#0B1B2E]">
              Store audit, journey plan, demo
            </h2>
            <div className="mt-6 flex items-center justify-between border-t border-[#E6ECF2] pt-6">
              <span className="text-sm text-[#4A5A6E]">Customised to your store</span>
              <Link
                href="/book-a-demo"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#29D7A3] px-6 py-2.5 text-sm font-bold text-[#0B1B2E] hover:bg-[#22c493]"
              >
                <span>Book a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
