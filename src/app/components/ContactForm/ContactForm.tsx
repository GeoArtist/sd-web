"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { sendMail } from "@/api/send_email";
import { contactFormSchema, ContactFormValues } from "@/schemas/contactForm";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";

import styles from "./ContactForm.module.scss";

const emptyForm: ContactFormValues = {
  name: "",
  email: "",
  telephone: "",
  message: "",
  rodo_permission: false,
};

export function ContactForm() {
  const { register, handleSubmit, formState, getValues, reset } =
    useForm<ContactFormValues>({
      resolver: zodResolver(contactFormSchema),
      mode: "onChange",
      defaultValues: emptyForm,
    });
  const { errors, isDirty, isSubmitting } = formState;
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
    } catch (error) {
      console.error("Contact form: the request failed", error);
    }
    toast.error("Wysłanie wiadomości nie powiodło się", { id });
  }

  const isEmailOrTelephone =
    getValues("email")?.length == 0 && getValues("telephone")?.length == 0;
  const contactError = isEmailOrTelephone && errors.telephoneOremail;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form} noValidate>
      <FormField
        id="name"
        label="Imię:"
        errors={[errors.name?.message]}
        control={register("name")}
      />
      <FormField
        id="email"
        label="Email:"
        errors={[errors.email?.message]}
        invalid={Boolean(contactError)}
        describedBy={contactError ? "telephone-error" : undefined}
        control={register("email")}
      />
      <FormField
        id="telephone"
        label="Telefon:"
        errors={[
          errors.telephone?.message,
          contactError ? errors.telephoneOremail?.message : undefined,
        ]}
        control={register("telephone")}
      />
      <FormField
        id="message"
        label="Wiadomość:"
        errors={[errors.message?.message]}
        multiline
        control={register("message")}
      />

      {/* RODO PERMISSIONS */}
      <div className={styles.form__rodo}>
        <label htmlFor="rodo-permission">
          <input
            type="checkbox"
            id="rodo-permission"
            {...register("rodo_permission")}
          />
          Wyrażam zgodę na przetwarzanie danych osobowych do celów
          marketingowych
        </label>
        <p className={styles.form__error} aria-live="polite">
          {errors.rodo_permission?.message}
        </p>
      </div>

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
