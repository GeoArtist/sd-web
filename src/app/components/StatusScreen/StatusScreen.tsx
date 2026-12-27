import { Button, ButtonLink } from "@/components/Button/Button";

import styles from "./StatusScreen.module.scss";

type StatusScreenProps = {
  title: string;
  /** Where the button leads and what it says. */
  action: { href: string; label: string };
  /** Another place to go. */
  second?: { href: string; label: string };
  /** A button that tries the failed thing again. */
  retry?: { label: string; onClick: () => void };
};

/** A page that only reports a state (not found, error) and offers a way out. */
export function StatusScreen({
  title,
  action,
  second,
  retry,
}: StatusScreenProps) {
  return (
    <div className={styles.status}>
      <h1 className={styles.status__title}>{title}</h1>
      <div className={styles.status__actions}>
        {retry && (
          <Button variant="primary" onClick={retry.onClick}>
            {retry.label}
          </Button>
        )}
        <ButtonLink href={action.href} variant={retry ? "ghost" : "primary"}>
          {action.label}
        </ButtonLink>
        {second && <ButtonLink href={second.href}>{second.label}</ButtonLink>}
      </div>
    </div>
  );
}
