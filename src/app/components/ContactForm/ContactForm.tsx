"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendMail } from "@/api/send_email";
import { contactFormSchema, ContactFormValues } from "@/schemas/contactForm";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/Button/Button";
import { company } from "@/constants/company";
import { FormField } from "@/components/FormField/FormField";

import styles from "./ContactForm.module.scss";

const emptyForm: ContactFormValues = {
  name: "",
  email: "",
  telephone: "",
  message: "",
  sd_confirm: "",
};

export function ContactForm() {
  const { register, handleSubmit, formState, control, reset } =
    useForm<ContactFormValues>({
      resolver: zodResolver(contactFormSchema),
      // a field is checked when it is left, not on its first letter
      mode: "onTouched",
      defaultValues: emptyForm,
    });
  const { errors, isDirty, isSubmitting } = formState;
  const form = useRef<HTMLFormElement>(null);

  // What was typed (or filled in by the browser) before the page came alive is in the
  // fields, but the form was drawn as an empty one: the button would stay disabled.
  // A reset to these values, unlike `setValue`, always tells the form it has changed.
  useEffect(() => {
    if (!form.current) return;
    const typed = Object.fromEntries(new FormData(form.current));
    if (Object.values(typed).some(Boolean)) {
      reset(typed as ContactFormValues, { keepDefaultValues: true });
    }
  }, [reset]);

  // number of messages sent: each one empties the form
  const [sent, setSent] = useState(0);

  // The form is reset in an effect, not in the submit handler: `handleSubmit` updates
  // the form state after the handler returns, so a reset made there leaves the form
  // dirty and the submit button enabled over empty fields.
  useEffect(() => {
    if (sent > 0) reset(emptyForm);
  }, [sent, reset]);

  async function onSubmit(formData: ContactFormValues) {
    // one toast for the whole attempt: it changes from "sending" to the result
    const id = toast.loading("Wysyłanie wiadomości...");
    try {
      const response = await sendMail(formData);
      if (response.status === 200) {
        setSent((count) => count + 1);
        toast.success("Wiadomość została wysłana", { id });
        return;
      }
      // too many messages: the server says what to do
      if (response.status === 429) {
        toast.error(response.message, { id });
        return;
      }
    } catch (error) {
      console.error("Contact form: the request failed", error);
    }
    toast.error(
      `Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz na ${company.email}.`,
      { id },
    );
  }

  // neither an e-mail address nor a phone number: one of them is required
  // (watched, so the message goes away as soon as one of them is filled in)
  const [email, telephone] = useWatch({
    control,
    name: ["email", "telephone"],
  });
  const noContact = !email?.trim() && !telephone?.trim();
  const contactError = noContact && errors.telephoneOremail;

  return (
    <form
      ref={form}
      onSubmit={handleSubmit(onSubmit)}
      className={styles.form}
      noValidate
    >
      <p className={styles.form__hint}>
        Podaj imię i wiadomość oraz e-mail albo telefon.
      </p>
      <FormField
        id="name"
        label="Imię:"
        errors={[errors.name?.message]}
        control={{
          ...register("name"),
          autoComplete: "name",
          "aria-required": true,
        }}
      />
      <FormField
        id="email"
        label="E-mail:"
        errors={[errors.email?.message]}
        invalid={Boolean(contactError)}
        describedBy={contactError ? "telephone-error" : undefined}
        control={{
          ...register("email"),
          type: "email",
          autoComplete: "email",
        }}
      />
      <FormField
        id="telephone"
        label="Telefon:"
        errors={[
          errors.telephone?.message,
          contactError ? errors.telephoneOremail?.message : undefined,
        ]}
        control={{
          ...register("telephone"),
          type: "tel",
          autoComplete: "tel",
        }}
      />
      <FormField
        id="message"
        label="Wiadomość:"
        errors={[errors.message?.message]}
        multiline
        control={{ ...register("message"), "aria-required": true }}
      />

      {/* Honeypot: hidden from people and from assistive tech; a bot fills it in */}
      <div className={styles.form__trap} aria-hidden="true">
        <label htmlFor="sd-confirm">Pozostaw to pole puste</label>
        <input
          type="text"
          id="sd-confirm"
          tabIndex={-1}
          autoComplete="off"
          {...register("sd_confirm")}
        />
      </div>

      <p className={styles.form__note}>
        Podane dane wykorzystamy wyłącznie do udzielenia odpowiedzi lub
        przygotowania wyceny.
        <br />
        Administrator danych: {company.legalName}.
        <br />
        <Link href="/regulaminy/polityka-prywatnosci">
          Polityka prywatności
        </Link>
      </p>

      <Button
        type="submit"
        variant="primary"
        className={styles.form__submit}
        disabled={!isDirty || isSubmitting}
      >
        Wyślij
      </Button>
    </form>
  );
}
