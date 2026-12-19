"use server";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { contactFormSchema } from "@/schemas/contactForm";
import { EmailResponse } from "@/types/email";
import { escapeHtml } from "@/utils/escapeHtml";
dotenv.config(); // Load environment variables from .env file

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

// A server action is a public endpoint: the payload may not come from our form, so it is validated here again
export async function sendMail(payload: unknown): Promise<EmailResponse> {
  const parsed = contactFormSchema.safeParse(payload);
  if (!parsed.success) {
    return { status: 400, message: "Nieprawidłowe dane formularza" };
  }
  const { name, telephone, email, message } = parsed.data;

  // Prepare email content
  const sendDateTime = `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`;
  const subject = `Nowa wiadomość z formularza kontaktowego od ${name.replace(/\s+/g, " ")} z dnia ${sendDateTime}`;
  const html = `Wiadomość od: <b>${escapeHtml(name)}</b> <br> Data wysłania: <b>${sendDateTime}</b> <br> Telefon: <b>${escapeHtml(telephone)}</b> <br> Email: <b>${escapeHtml(email)}</b> <br> Wiadomość:<br>&emsp;<b>${escapeHtml(message)}</b>`;

  // Send email
  try {
    await transporter.sendMail({
      from: SMTP_SERVER_USERNAME,
      to: SMTP_SERVER_USERNAME,
      subject: subject,
      html: html,
      text: message,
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
  return { status: 200, message: "Wiadomość wysłana pomyślnie" };
}
