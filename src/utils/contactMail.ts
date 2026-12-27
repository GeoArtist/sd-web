import { ContactFormValues } from "@/schemas/contactForm";
import { escapeHtml } from "@/utils/escapeHtml";

type ContactMessage = Pick<
  ContactFormValues,
  "name" | "telephone" | "email" | "message"
>;

/** Subject and both bodies of the e-mail that carries a message from the contact form. */
export function buildContactMail(data: ContactMessage, sentAt: Date) {
  const { name, telephone, email, message } = data;
  const date = sentAt.toLocaleString("pl-PL", { timeZone: "Europe/Warsaw" });
  // a subject is one line
  const sender = name.replace(/\s+/g, " ");

  return {
    subject: `Nowa wiadomość z formularza kontaktowego od ${sender} z dnia ${date}`,
    html: [
      `Wiadomość od: <b>${escapeHtml(name)}</b>`,
      `Data wysłania: <b>${date}</b>`,
      `Telefon: <b>${escapeHtml(telephone)}</b>`,
      `E-mail: <b>${escapeHtml(email)}</b>`,
      `Wiadomość:<br>&emsp;<b>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</b>`,
    ].join(" <br> "),
    text: [
      `Wiadomość od: ${sender}`,
      `Data wysłania: ${date}`,
      `Telefon: ${telephone}`,
      `E-mail: ${email}`,
      "",
      message,
    ].join("\n"),
    /** Answering the e-mail writes to the sender, when an address was given. */
    replyTo: email || undefined,
  };
}
