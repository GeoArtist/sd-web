import { z } from "zod";

export const contactFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Podaj swoje imię")
      .max(100, "Imię może mieć najwyżej 100 znaków"),
    telephone: z.union([
      z
        .string()
        .min(9, "Numer telefonu musi mieć przynajmniej 9 cyfr")
        .max(30, "Numer telefonu może mieć najwyżej 30 znaków"),
      z.literal(""),
    ]),
    email: z.union([
      z
        .string()
        .email("Nieprawidłowy format adresu email")
        .max(254, "Adres email może mieć najwyżej 254 znaki"),
      z.literal(""),
    ]),
    message: z
      .string()
      .trim()
      .min(1, "Wprowadź treść wiadomości")
      .max(5000, "Wiadomość może mieć najwyżej 5000 znaków"),
    rodo_permission: z
      .boolean()
      .refine((data) => data === true, { message: "Zgoda jest wymagana" }),
  })
  .refine((data) => data.telephone || data.email, {
    message: "Podaj email lub nr telefonu",
    path: ["telephoneOremail"],
  });

export type ContactFormValues = z.infer<typeof contactFormSchema> & {
  telephoneOremail?: string;
};
