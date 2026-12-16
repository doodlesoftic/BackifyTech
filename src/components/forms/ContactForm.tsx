"use client";

import React, { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { submitContactForm, type FormState } from "@/app/actions/forms";

const initialState: FormState = { ok: false };

export function ContactForm() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  useEffect(() => {
    if (state.ok) {
      router.push("/thank-you");
    }
  }, [state.ok, router]);

  return (
    <form action={formAction} className="card-surface p-6 sm:p-8 space-y-5" noValidate>
      {/* Honeypot */}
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
          <label htmlFor="name" className="block text-sm font-semibold text-[#0B1B2E]">
            Name
          </label>
          <input
            id="name"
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
          <label htmlFor="email" className="block text-sm font-semibold text-[#0B1B2E]">
            Work email
          </label>
          <input
            id="email"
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
          <label htmlFor="phone" className="block text-sm font-semibold text-[#0B1B2E]">
            Phone
          </label>
          <input
            id="phone"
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
          <label htmlFor="company" className="block text-sm font-semibold text-[#0B1B2E]">
            Company
          </label>
          <input
            id="company"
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

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[#0B1B2E]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="mt-1.5 w-full rounded-xl border border-[#E6ECF2] bg-white px-4 py-2.5 text-sm text-[#0B1B2E] focus:border-[#0F7A5A] focus:outline-none"
        />
        {state.fieldErrors?.message && (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.message[0]}</p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 rounded border-[#E6ECF2] text-[#0F7A5A] focus:ring-[#0F7A5A]"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-[#4A5A6E]">
          I agree that BackifyTech may contact me regarding this enquiry.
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
        {isPending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
