"use server";

import { z } from "zod";
import { headers } from "next/headers";

const rateMap = new Map<string, number>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const last = rateMap.get(ip) ?? 0;
  if (now - last < 10_000) return false;
  rateMap.set(ip, now);
  return true;
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid work email."),
  phone: z.string().trim().min(6, "Please enter a valid phone number."),
  company: z.string().trim().min(1, "Please enter your company name."),
  message: z.string().trim().min(5, "Please tell us a little about your request."),
  consent: z.literal("on", {
    message: "Please confirm your consent to be contacted.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

const demoSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid business email."),
  phone: z.string().trim().min(6, "Please enter a valid phone number."),
  company: z.string().trim().min(1, "Please enter your company name."),
  industry: z.string().trim().min(1, "Please select an industry."),
  channels: z.array(z.string()).min(1, "Please select at least one channel."),
  volume: z.string().trim().min(1, "Please select an estimated monthly volume."),
  goal: z.string().trim().min(5, "Please describe your goal."),
  consent: z.literal("on", {
    message: "Please confirm your consent to be contacted.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

export type FormState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

async function sendEmailNotification(subject: string, text: string): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !toEmail) {
    return {
      ok: false,
      error:
        "Email delivery is not configured yet on this server. Please set RESEND_API_KEY and CONTACT_EMAIL.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "BackifyTech <onboarding@resend.dev>",
        to: [toEmail],
        subject,
        text,
      }),
    });

    if (!res.ok) {
      return {
        ok: false,
        error: "We could not deliver your request right now. Please try again shortly.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error while sending your request. Please try again.",
    };
  }
}

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for") || "local";
  if (!checkRateLimit(ip)) {
    return { ok: false, error: "Please wait a few seconds before submitting again." };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    message: formData.get("message"),
    consent: formData.get("consent"),
    website: formData.get("website") || "",
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const sendResult = await sendEmailNotification(
    `New Contact Enquiry from ${parsed.data.name}`,
    `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone}\nCompany: ${parsed.data.company}\nMessage:\n${parsed.data.message}`
  );

  if (!sendResult.ok) {
    return { ok: false, error: sendResult.error };
  }

  return { ok: true };
}

export async function submitDemoForm(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for") || "local";
  if (!checkRateLimit(ip)) {
    return { ok: false, error: "Please wait a few seconds before submitting again." };
  }

  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    industry: formData.get("industry"),
    channels: formData.getAll("channels").map(String),
    volume: formData.get("volume"),
    goal: formData.get("goal"),
    consent: formData.get("consent"),
    website: formData.get("website") || "",
  };

  const parsed = demoSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const sendResult = await sendEmailNotification(
    `New Demo Request from ${parsed.data.name} (${parsed.data.company})`,
    `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nPhone: ${parsed.data.phone}\nCompany: ${parsed.data.company}\nIndustry: ${parsed.data.industry}\nChannels: ${parsed.data.channels.join(", ")}\nMonthly Volume: ${parsed.data.volume}\nGoal:\n${parsed.data.goal}`
  );

  if (!sendResult.ok) {
    return { ok: false, error: sendResult.error };
  }

  return { ok: true };
}
