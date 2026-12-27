import styles from "./FormField.module.scss";

type FormFieldProps = {
  id: string;
  label: string;
  /** Validation messages to show under the control (empty ones are skipped). */
  errors?: (string | undefined)[];
  /** Marks the control as invalid even without a message of its own... */
  invalid?: boolean;
  /** ...and names the element that explains why (id of the message shown elsewhere). */
  describedBy?: string;
  multiline?: boolean;
  /** Props of the control, e.g. the result of react-hook-form's `register`. */
  control: React.InputHTMLAttributes<HTMLInputElement> &
    React.TextareaHTMLAttributes<HTMLTextAreaElement>;
};

/**
 * Reached with Tab, a text area is scrolled by the browser only as far as its first
 * line, and the rest may stay under the consent banner. This shows the whole of it, clear
 * of the banner (`scroll-padding` in reset.scss). A click or a tap moves nothing.
 */
function showWhole(event: React.KeyboardEvent<HTMLTextAreaElement>) {
  if (event.key === "Tab") {
    event.currentTarget.scrollIntoView({ block: "nearest" });
  }
}

/** A labelled text control of a form, with its validation messages. */
export function FormField({
  id,
  label,
  errors = [],
  invalid = false,
  describedBy,
  multiline = false,
  control,
}: FormFieldProps) {
  const messages = errors.filter(Boolean);
  const isInvalid = invalid || messages.length > 0;
  const errorId = `${id}-error`;
  const shared = {
    id,
    className: styles.field__control,
    "aria-invalid": isInvalid || undefined,
    "aria-describedby": messages.length > 0 ? errorId : describedBy,
    ...control,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.field__label}>
        {label}
      </label>
      {multiline ? (
        <textarea onKeyUp={showWhole} {...shared} />
      ) : (
        <input type="text" {...shared} />
      )}
      <p id={errorId} className={styles.field__error} aria-live="polite">
        {messages.join(" ")}
      </p>
    </div>
  );
}
