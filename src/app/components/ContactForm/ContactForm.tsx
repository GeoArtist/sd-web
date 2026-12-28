"use client";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/Link";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendMail } from "@/api/send_email";
import {
  type ContactErrorKey,
  contactFormSchema,
  ContactFormValues,
} from "@/schemas/contactForm";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/Button/Button";
import { company } from "@/constants/company";
import { FormField } from "@/components/FormField/FormField";

import styles from "./ContactForm.module.scss";

const never = () => () => {};

const emptyForm: ContactFormValues = {
  name: "",
  email: "",
  telephone: "",
  message: "",
  sd_confirm: "",
};

export function ContactForm() {
  const t = useTranslations("contact");
  const tError = useTranslations("contactErrors");
  const tDocument = useTranslations("regulations");
  /** The schema gives keys of messages. */
  const say = (key?: string) => key && tError(key as ContactErrorKey);

  const { register, handleSubmit, formState, control, reset, setFocus } =
    useForm<ContactFormValues>({
      resolver: zodResolver(contactFormSchema),
      // a field is checked when it is left, not on its first letter
      mode: "onTouched",
      defaultValues: emptyForm,
    });
  const { errors, isSubmitting } = formState;
  const form = useRef<HTMLFormElement>(null);

  // What was typed (or filled in by the browser) before the page came alive is in the
  // fields, but the form was drawn as an empty one and must be told.
  useEffect(() => {
    if (!form.current) return;
    const typed = Object.fromEntries(new FormData(form.current));
    if (Object.values(typed).some(Boolean)) {
      reset(typed as ContactFormValues, { keepDefaultValues: true });
    }
  }, [reset]);

  // Until the page comes alive the browser itself would send the form, with everything
  // that was typed in the address. Later the button is never disabled: it says what is
  // missing, and keeps the focus while the message is on its way.
  const alive = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );

  // number of messages sent: each one empties the form
  const [sent, setSent] = useState(0);

  // The form is reset in an effect, not in the submit handler: `handleSubmit` updates
  // the form state after the handler returns, and would undo a reset made there.
  useEffect(() => {
    if (sent > 0) reset(emptyForm);
  }, [sent, reset]);

  async function onSubmit(formData: ContactFormValues) {
    // one toast for the whole attempt: it changes from "sending" to the result
    const id = toast.loading(t("sending"));
    try {
      const response = await sendMail(formData);
      if (response.status === 200) {
        setSent((count) => count + 1);
        toast.success(t("sent"), { id });
        return;
      }
      if (response.status === 429) {
        toast.error(t("tooMany", { email: company.email }), { id });
        return;
      }
    } catch (error) {
      console.error("Contact form: the request failed", error);
    }
    toast.error(t("failed", { email: company.email }), { id });
  }

  // The form gives the focus to the first field with an error, but this one belongs to
  // no field. It comes alone: the schema looks at it once every field is right.
  function onInvalid(found: typeof errors) {
    if (found.telephoneOremail) setFocus("email");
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
      onSubmit={(event) => {
        event.preventDefault();
        if (!isSubmitting) void handleSubmit(onSubmit, onInvalid)(event);
      }}
      className={styles.form}
      noValidate
    >
      <FormField
        id="name"
        label={t("name")}
        errors={[say(errors.name?.message)]}
        control={{
          ...register("name"),
          autoComplete: "name",
          "aria-required": true,
        }}
      />
      <FormField
        id="email"
        label={t("email")}
        errors={[say(errors.email?.message)]}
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
        label={t("phone")}
        errors={[
          say(errors.telephone?.message),
          contactError ? say(errors.telephoneOremail?.message) : undefined,
        ]}
        control={{
          ...register("telephone"),
          type: "tel",
          autoComplete: "tel",
        }}
      />
      <FormField
        id="message"
        label={t("message")}
        errors={[say(errors.message?.message)]}
        multiline
        control={{ ...register("message"), "aria-required": true }}
      />

      {/* Honeypot: hidden from people and from assistive tech; a bot fills it in */}
      <div className={styles.form__trap} aria-hidden="true">
        <label htmlFor="sd-confirm">{t("trap")}</label>
        <input
          type="text"
          id="sd-confirm"
          tabIndex={-1}
          autoComplete="off"
          {...register("sd_confirm")}
        />
      </div>

      <p className={styles.form__note}>
        {t("note")}
        <br />
        {t("controller", { name: company.legalName })}
        <br />
        <Link href="/regulaminy/polityka-prywatnosci">
          {tDocument("polityka-prywatnosci")}
        </Link>
      </p>

      <Button
        type="submit"
        variant="primary"
        className={styles.form__submit}
        disabled={!alive}
        aria-disabled={isSubmitting}
      >
        {t("send")}
      </Button>
    </form>
  );
}
