"use client";

import React, { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitDemoForm, type FormState } from "@/app/actions/forms";

const initialState: FormState = { ok: false };

const CHANNEL_OPTIONS = [
  "WhatsApp",
  "Instagram",
  "Facebook",
  "RCS",
  "SMS",
  "AI Voice Call",
];

const INDUSTRY_OPTIONS = [
  "Ecommerce",
  "Restaurants and Cafes",
  "Healthcare",
  "Salons and Spas",
  "Events and Exhibitions",
  "Agency",
  "Other",
];

export function DemoForm({ defaultIndustry = "" }: { defaultIndustry?: string }) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    submitDemoForm,
    initialState
  );

  useEffect(() => {
    if (state.ok) {
      router.push("/thank-you");
    }
  }, [state.ok, router]);

  return (
    <form action={formAction} className="card-surface p-6 sm:p-8 space-y-5" noValidate>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

      {state.error && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-name" className="block text-sm font-semibold text-[#0B1B2E]">
            Name
          </label>
          <input
            id="demo-name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
          />
          {state.fieldErrors?.name && (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="demo-email" className="block text-sm font-semibold text-[#0B1B2E]">
            Business email
          </label>
          <input
            id="demo-email"
            name="email"
            type="email"
            required
            className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
          />
          {state.fieldErrors?.email && (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-phone" className="block text-sm font-semibold text-[#0B1B2E]">
            Phone
          </label>
          <input
            id="demo-phone"
            name="phone"
            type="tel"
            required
            className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
          />
          {state.fieldErrors?.phone && (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="demo-company" className="block text-sm font-semibold text-[#0B1B2E]">
            Company
          </label>
          <input
            id="demo-company"
            name="company"
            type="text"
            required
            className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
          />
          {state.fieldErrors?.company && (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.company[0]}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="demo-industry" className="block text-sm font-semibold text-[#0B1B2E]">
            Industry
          </label>
          <select
            id="demo-industry"
            name="industry"
            defaultValue={defaultIndustry}
            required
            className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
          >
            <option value="">Select industry</option>
            {INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {state.fieldErrors?.industry && (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.industry[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="demo-volume" className="block text-sm font-semibold text-[#0B1B2E]">
            Monthly volume
          </label>
          <select
            id="demo-volume"
            name="volume"
            required
            className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
          >
            <option value="">Select volume</option>
            <option value="Under 5,000">Under 5,000 messages</option>
            <option value="5,000 - 25,000">5,000 - 25,000 messages</option>
            <option value="25,000 - 100,000">25,000 - 100,000 messages</option>
            <option value="100,000+">100,000+ messages</option>
          </select>
          {state.fieldErrors?.volume && (
            <p className="mt-1 text-xs text-red-600">{state.fieldErrors.volume[0]}</p>
          )}
        </div>
      </div>

      <div>
        <span className="block text-sm font-semibold text-[#0B1B2E]">
          Channels of interest
        </span>
        <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {CHANNEL_OPTIONS.map((ch) => (
            <label
              key={ch}
              className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#E6ECF2] bg-[#F6F8FA] px-3 py-2 text-xs font-medium text-[#0B1B2E] hover:border-[#29D7A3]"
            >
              <input
                type="checkbox"
                name="channels"
                value={ch}
                className="h-4 w-4 rounded border-[#E6ECF2] text-[#0F7A5A]"
              />
              <span>{ch}</span>
            </label>
          ))}
        </div>
        {state.fieldErrors?.channels && (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.channels[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="demo-goal" className="block text-sm font-semibold text-[#0B1B2E]">
          Goal
        </label>
        <textarea
          id="demo-goal"
          name="goal"
          rows={3}
          required
          className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
        />
        {state.fieldErrors?.goal && (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.goal[0]}</p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="demo-consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-[#E6ECF2] text-[#0F7A5A]"
        />
        <label htmlFor="demo-consent" className="text-xs leading-relaxed text-[#4A5A6E]">
          I agree that BackifyTech may contact me to arrange this demo.
        </label>
      </div>
      {state.fieldErrors?.consent && (
        <p className="text-xs text-red-600">{state.fieldErrors.consent[0]}</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#29D7A3] px-6 py-3 text-sm font-semibold text-[#0B1B2E] transition-all hover:bg-[#22c493] disabled:opacity-60"
      >
        {isPending ? "Submitting..." : "Request My Demo"}
      </button>
    </form>
  );
}
