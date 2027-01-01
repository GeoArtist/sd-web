import { Link } from "@/i18n/Link";

import styles from "./Button.module.scss";

type ButtonLook = {
  /** primary = filled with the brand tint, ghost = dark pill. */
  variant?: "primary" | "ghost";
  size?: "sm" | "md" | "lg";
  /** Faint colour on hover: for actions that accept or reject something. */
  tone?: "danger" | "success";
  className?: string;
};

function buttonClass({
  variant = "ghost",
  size = "md",
  tone,
  className = "",
}: ButtonLook) {
  return [
    styles.button,
    styles[variant],
    styles[size],
    tone ? styles[tone] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = ButtonLook &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

/** Tells a card (ui.glass-card) that under the pointer the button lights up, not the card. */
const LIGHTS_UP = { "data-lights": "" };

export function Button({
  variant,
  size,
  tone,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={buttonClass({ variant, size, tone, className })}
      {...LIGHTS_UP}
      {...rest}
    />
  );
}

type ButtonLinkProps = ButtonLook &
  Omit<React.ComponentProps<typeof Link>, "className">;

/** A link that looks like a button (navigation, not an action). */
export function ButtonLink({
  variant,
  size,
  tone,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      className={buttonClass({ variant, size, tone, className })}
      {...LIGHTS_UP}
      {...rest}
    />
  );
}
