"use server";
import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { company } from "@/constants/company";
import { contactFormSchema } from "@/schemas/contactForm";
import { EmailResponse } from "@/types/email";
import { buildContactMail } from "@/utils/contactMail";
import { createRateLimiter } from "@/utils/rateLimit";

const SMTP_SERVER_HOST = process.env.SMTP_SERVER_HOST;
const SMTP_SERVER_USERNAME = process.env.SMTP_SERVER_USERNAME;
const SMTP_SERVER_PASSWORD = process.env.SMTP_SERVER_PASSWORD;

const transporter = nodemailer.createTransport({
  host: SMTP_SERVER_HOST,
  port: 465,
  secure: true,
  auth: {
    user: SMTP_SERVER_USERNAME,
    pass: SMTP_SERVER_PASSWORD,
  },
  connectionTimeout: 10_000,
  greetingTimeout: 10_000,
  socketTimeout: 20_000,
});

// Limits against flooding the mailbox: per sender address, and for the whole site
// (the address comes from a header that a client can forge when no proxy sets it).
const allowSender = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });
const allowSite = createRateLimiter({ limit: 40, windowMs: 60 * 60_000 });

const SENT: EmailResponse = {
  status: 200,
  message: "Wiadomość wysłana pomyślnie",
};

/** Address of the sender: the one a proxy reports, when there is a proxy. */
async function senderAddress(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for")?.split(",")[0];
  return requestHeaders.get("x-real-ip") ?? forwardedFor?.trim() ?? "unknown";
}

// A server action is a public endpoint: the payload may not come from our form, so it is validated here again
export async function sendMail(payload: unknown): Promise<EmailResponse> {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return { status: 400, message: "Nieprawidłowe dane formularza" };
  }
  // The honeypot field is hidden from people: only a bot fills it in. It gets the
  // answer of a sent message and learns nothing.
  if (parsed.data.website) return SENT;

  if (!allowSender(await senderAddress()) || !allowSite("site")) {
    return {
      status: 429,
      message: `Zbyt wiele wiadomości. Spróbuj ponownie później lub napisz na ${company.email}.`,
    };
  }

  const mail = buildContactMail(parsed.data, new Date());
  try {
    await transporter.sendMail({
      from: SMTP_SERVER_USERNAME,
      to: SMTP_SERVER_USERNAME,
      ...mail,
    });
  } catch (error) {
    // Never log the SMTP credentials or the sender's personal data
    console.error(
      "Contact form: sending the e-mail failed:",
      error instanceof Error ? error.message : "unknown error",
    );
    return {
      status: 500,
      message:
        "Błąd, nie udało się wysłać wiadomości. Spróbuj ponownie później",
    };
  }
  return SENT;
}
