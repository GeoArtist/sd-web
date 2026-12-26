import { z } from "zod";

// Zod speeds parsing up with generated code and first checks whether it may run
// one (`new Function`). The policy of the site forbids that (no 'unsafe-eval'), and
// the browser reports even the attempt as a violation: skip the attempt.
z.config({ jitless: true });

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
      .min(1, "Podaj swoje imię")
      .max(100, "Imię może mieć najwyżej 100 znaków"),
    telephone: z
      .string()
      .trim()
      .max(30, "Numer telefonu może mieć najwyżej 30 znaków")
      .refine(
        emptyOr((value) => PHONE_CHARACTERS.test(value)),
        "Numer telefonu może zawierać cyfry, spacje, nawiasy, myślniki i znak +",
      )
      .refine(
        emptyOr((value) => value.replace(/\D/g, "").length >= MIN_PHONE_DIGITS),
        `Numer telefonu musi mieć co najmniej ${MIN_PHONE_DIGITS} cyfr`,
      ),
    email: z
      .string()
      .trim()
      .max(254, "Adres e-mail może mieć najwyżej 254 znaki")
      .refine(
        emptyOr((value) => z.email().safeParse(value).success),
        "Nieprawidłowy format adresu e-mail",
      ),
    message: z
      .string()
      .trim()
      .min(1, "Wprowadź treść wiadomości")
      .max(5000, "Wiadomość może mieć najwyżej 5000 znaków"),
    rodo_permission: z
      .boolean()
      .refine((data) => data === true, { message: "Zgoda jest wymagana" }),
    /**
     * Honeypot: hidden from people, so only a bot fills it in (see send_email).
     * The name means nothing on purpose: browsers and password managers fill in
     * fields they recognise ("website", "url", "company"), also hidden ones.
     */
    sd_confirm: z.string().max(200).optional(),
  })
  .refine((data) => data.telephone || data.email, {
    message: "Podaj adres e-mail lub numer telefonu",
    path: ["telephoneOremail"],
  });

export type ContactFormValues = z.infer<typeof contactFormSchema> & {
  telephoneOremail?: string;
};
