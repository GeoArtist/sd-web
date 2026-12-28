import { z } from "zod";
import type messages from "@/messages/pl.json";

// Zod speeds parsing up with generated code and first checks whether it may run
// one (`new Function`). The policy of the site forbids that (no 'unsafe-eval'), and
// the browser reports even the attempt as a violation: skip the attempt.
z.config({ jitless: true });

/** Messages are keys: the form shows them in the language of the page (`contactErrors`). */
export type ContactErrorKey = keyof (typeof messages)["contactErrors"];
const error = (key: ContactErrorKey) => key;

const PHONE_CHARACTERS = /^\+?[\d\s()-]+$/;
const MIN_PHONE_DIGITS = 9;

/** An optional field: empty passes, anything else must satisfy `check`. */
const emptyOr = (check: (value: string) => boolean) => (value: string) =>
  value === "" || check(value);

export const contactFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, error("nameMissing"))
      .max(100, error("nameLong")),
    telephone: z
      .string()
      .trim()
      .max(30, error("phoneLong"))
      .refine(
        emptyOr((value) => PHONE_CHARACTERS.test(value)),
        error("phoneCharacters"),
      )
      .refine(
        emptyOr((value) => value.replace(/\D/g, "").length >= MIN_PHONE_DIGITS),
        error("phoneShort"),
      ),
    email: z
      .string()
      .trim()
      .max(254, error("emailLong"))
      .refine(
        emptyOr((value) => z.email().safeParse(value).success),
        error("emailInvalid"),
      ),
    message: z
      .string()
      .trim()
      .min(1, error("messageMissing"))
      .max(5000, error("messageLong")),
    /**
     * Honeypot: hidden from people, so only a bot fills it in (see send_email).
     * The name means nothing on purpose: browsers and password managers fill in
     * fields they recognise ("website", "url", "company"), also hidden ones.
     */
    sd_confirm: z.string().max(200).optional(),
  })
  .refine((data) => data.telephone || data.email, {
    message: error("contactMissing"),
    path: ["telephoneOremail"],
  });

export type ContactFormValues = z.infer<typeof contactFormSchema> & {
  telephoneOremail?: string;
};
