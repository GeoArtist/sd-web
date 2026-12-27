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

// MAIL_TRANSPORT=json: nothing is sent, the message is only built. For the
// end-to-end tests (see playwright.config.ts); never set it on the real site.
const MAIL_IS_STUBBED = process.env.MAIL_TRANSPORT === "json";
if (MAIL_IS_STUBBED) {
  console.warn("Contact form: MAIL_TRANSPORT=json, no e-mail will be sent");
}

const transporter = MAIL_IS_STUBBED
  ? nodemailer.createTransport({ jsonTransport: true })
  : nodemailer.createTransport({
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

// Limits against flooding the mailbox: per sender address, and for the whole site.
// The second one also holds when the first is bypassed: by a sender with many
// addresses, or by a forged header on a server without a proxy (see senderAddress).
const allowSender = createRateLimiter({ limit: 5, windowMs: 10 * 60_000 });
const SITE = "site";
const allowSite = createRateLimiter({ limit: 40, windowMs: 60 * 60_000 });

// Failed attempts that are forgiven; the next ones count like messages.
const mayFail = createRateLimiter({ limit: 20, windowMs: 10 * 60_000 });

// Refusals and failures are worth a look in the server log, but a flood of them must not fill it
// (the limiter is used as a throttle of the log line).
const mayLog = createRateLimiter({ limit: 1, windowMs: 10 * 60_000 });

function logOnce(reason: string) {
  // never the content of the form: no personal data in the log
  if (mayLog(reason)) console.warn(`Contact form: ${reason}`);
}

const SENT: EmailResponse = {
  status: 200,
  message: "Wiadomość wysłana pomyślnie",
};

/**
 * Address of the sender: the last entry of X-Forwarded-For. That is the address the
 * nearest proxy saw; the entries before it, and X-Real-IP on a host that does not
 * set it, are whatever the client chose to send.
 *
 * Vercel overwrites the header with the address of the client, so there it is one
 * trusted entry. Elsewhere it can be trusted only behind exactly one reverse proxy
 * that sets it: see README, "Deployment".
 */
async function senderAddress(): Promise<string> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",").at(-1)?.trim() || "unknown";
}

function tooManyMessages(): EmailResponse {
  return {
    status: 429,
    message: `Zbyt wiele wiadomości. Spróbuj ponownie później lub napisz na ${company.email}.`,
  };
}

// A server action is a public endpoint: the payload may not come from our form, so it is validated here again
export async function sendMail(payload: unknown): Promise<EmailResponse> {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return { status: 400, message: "Nieprawidłowe dane formularza" };
  }
  // The honeypot field is hidden from people: only a bot fills it in. It gets the
  // answer of a sent message and learns nothing.
  if (parsed.data.sd_confirm) {
    logOnce("a message was dropped: the hidden field was filled in");
    return SENT;
  }

  const sender = await senderAddress();
  const now = Date.now();
  if (!allowSender(sender, now)) {
    return tooManyMessages();
  }
  if (!allowSite(SITE, now)) {
    allowSender.takeBack(sender, now);
    logOnce(
      "the limit of the whole site is used up: the form refuses everyone",
    );
    return tooManyMessages();
  }

  const mail = buildContactMail(parsed.data, new Date());
  try {
    await transporter.sendMail({
      from: SMTP_SERVER_USERNAME,
      to: SMTP_SERVER_USERNAME,
      ...mail,
    });
  } catch (error) {
    // Nothing was sent, so nothing counts: when the mail server is back, the visitor can
    // try again at once. Attempts still under way do count, and so does every one after
    // many failures: a script must not log in to the mail server without end.
    if (mayFail(SITE)) {
      allowSender.takeBack(sender, now);
      allowSite.takeBack(SITE, now);
    }
    // Never log the SMTP credentials or the sender's personal data
    if (mayLog("failure")) {
      console.error(
        "Contact form: sending the e-mail failed:",
        error instanceof Error ? error.message : "unknown error",
      );
    }
    return {
      status: 500,
      message:
        "Błąd, nie udało się wysłać wiadomości. Spróbuj ponownie później",
    };
  }
  return SENT;
}
