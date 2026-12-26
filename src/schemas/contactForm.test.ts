import { describe, expect, test } from "vite-plus/test";
import { contactFormSchema } from "./contactForm";

const valid = {
  name: "Jan",
  telephone: "+48 123 456 789",
  email: "jan@example.com",
  message: "Dzień dobry",
  rodo_permission: true,
};

/** Messages of the issues found in `data`, by field. */
function errorsOf(data: unknown): Record<string, string[]> {
  const result = contactFormSchema.safeParse(data);
  if (result.success) return {};
  const errors: Record<string, string[]> = {};
  for (const issue of result.error.issues) {
    (errors[issue.path.join(".")] ??= []).push(issue.message);
  }
  return errors;
}

describe("contactFormSchema", () => {
  test("accepts a complete form and trims the text fields", () => {
    const result = contactFormSchema.safeParse({
      ...valid,
      name: "  Jan  ",
      message: "  Dzień dobry  ",
    });
    expect(result.success).toBe(true);
    expect(result.data?.name).toBe("Jan");
    expect(result.data?.message).toBe("Dzień dobry");
  });

  test("needs a phone number or an e-mail address, not both", () => {
    expect(errorsOf({ ...valid, email: "" })).toEqual({});
    expect(errorsOf({ ...valid, telephone: "" })).toEqual({});
    expect(errorsOf({ ...valid, email: "", telephone: "" })).toEqual({
      telephoneOremail: ["Podaj adres e-mail lub numer telefonu"],
    });
  });

  test.each(["123 456 789", "(89) 123-45-67 8", "+48123456789"])(
    "accepts the phone number %s",
    (telephone) => {
      expect(errorsOf({ ...valid, telephone })).toEqual({});
    },
  );

  test("refuses a phone number with letters or markup", () => {
    expect(errorsOf({ ...valid, telephone: "<b>abc</b> x" }).telephone).toEqual(
      expect.arrayContaining([
        "Numer telefonu może zawierać cyfry, spacje, nawiasy, myślniki i znak +",
      ]),
    );
  });

  test("counts digits, not characters, in a phone number", () => {
    expect(errorsOf({ ...valid, telephone: "12 34 - 56" }).telephone).toEqual([
      "Numer telefonu musi mieć co najmniej 9 cyfr",
    ]);
  });

  test("refuses a malformed e-mail address", () => {
    expect(errorsOf({ ...valid, email: "jan@" }).email).toEqual([
      "Nieprawidłowy format adresu e-mail",
    ]);
  });

  test("requires the name, the message and the consent", () => {
    const errors = errorsOf({
      ...valid,
      name: "   ",
      message: "",
      rodo_permission: false,
    });
    expect(errors.name).toEqual(["Podaj swoje imię"]);
    expect(errors.message).toEqual(["Wprowadź treść wiadomości"]);
    expect(errors.rodo_permission).toEqual(["Zgoda jest wymagana"]);
  });

  test("limits the length of every text field", () => {
    const errors = errorsOf({
      ...valid,
      name: "a".repeat(101),
      message: "a".repeat(5001),
      telephone: "1".repeat(31),
      email: `${"a".repeat(250)}@example.com`,
    });
    expect(Object.keys(errors).sort()).toEqual([
      "email",
      "message",
      "name",
      "telephone",
    ]);
  });

  test("lets the honeypot field through, so the server can act on it", () => {
    const result = contactFormSchema.safeParse({
      ...valid,
      sd_confirm: "spam",
    });
    expect(result.data?.sd_confirm).toBe("spam");
  });

  test("refuses a payload that is not a form", () => {
    expect(contactFormSchema.safeParse(null).success).toBe(false);
    expect(contactFormSchema.safeParse({ name: 1 }).success).toBe(false);
  });
});
