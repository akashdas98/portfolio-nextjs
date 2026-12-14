import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

import { serviceTypes } from "@/lib/contact";
import { CONTACT_EMAIL } from "@/lib/site";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address."),
  company: z.string().trim().max(150, "Company or project must be 150 characters or fewer.").optional().default(""),
  serviceType: z.enum(serviceTypes, { error: "Choose a service type." }).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Share at least 20 characters about the project.")
    .max(5000, "Message must be 5000 characters or fewer."),
  budget: z.string().trim().max(100, "Budget range must be 100 characters or fewer.").optional().default(""),
  website: z.string().max(0).optional().default(""),
});

function getValidationErrors(error: z.ZodError) {
  return error.issues.reduce<Record<string, string>>((errors, issue) => {
    const field = issue.path[0];
    if (typeof field === "string" && field !== "website" && !errors[field]) {
      errors[field] = issue.message;
    }
    return errors;
  }, {});
}

export async function POST(request: Request) {
  try {
    const data = schema.parse(await request.json());
    if (data.website) return NextResponse.json({ ok: true });
    const serviceLine = data.serviceType ? `Service type: ${data.serviceType}` : "";

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const supabase = createSupabaseAdminClient();

    if (!supabase && (!apiKey || !from)) {
      return NextResponse.json(
        { error: "Contact form is not configured yet. Please email directly instead." },
        { status: 503 },
      );
    }

    const lead = supabase?.from("leads").insert({
      name: data.name,
      email: data.email,
      company: data.company || null,
      budget: data.budget || null,
      message: serviceLine ? `${serviceLine}\n\n${data.message}` : data.message,
      source: "portfolio-contact-form",
      status: "new",
      priority: "normal",
    });

    const notification = apiKey && from ? new Resend(apiKey).emails.send({
      from,
      to: CONTACT_EMAIL,
      replyTo: data.email,
      subject: `New work enquiry from ${data.name}`,
      text: [
        "New portfolio work enquiry",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company/project: ${data.company || "Not provided"}`,
        ...(serviceLine ? [serviceLine] : []),
        `Budget: ${data.budget || "Not provided"}`,
        "",
        data.message,
      ].join("\n"),
    }) : null;

    const [captureResult, notificationResult] = await Promise.allSettled([lead, notification]);
    const captureError = captureResult.status === "rejected" ? captureResult.reason : captureResult.value?.error;
    const notificationError = notificationResult.status === "rejected"
      ? notificationResult.reason
      : notificationResult.value?.error;
    if (captureError) console.error("Lead capture failed", captureError);
    if (notificationError) console.error("Enquiry notification failed", notificationError);

    const captured = captureResult.status === "fulfilled" && captureResult.value?.error === null;
    const notified = notificationResult.status === "fulfilled" && Boolean(notificationResult.value?.data?.id);
    if (!captured && !notified) {
      return NextResponse.json({ error: "Message could not be sent. Please email directly." }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = getValidationErrors(error);
      return NextResponse.json(
        {
          error: "Please fix the highlighted fields.",
          errors,
        },
        { status: 400 },
      );
    }
    return NextResponse.json({ error: "Message could not be sent. Please email directly." }, { status: 500 });
  }
}
