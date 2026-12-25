import { Button, ButtonLink } from "@/components/Button/Button";

import styles from "./StatusScreen.module.scss";

type StatusScreenProps = {
  title: string;
  /** Where the button leads and what it says. */
  action: { href: string; label: string };
  /** A second button that tries the failed thing again. */
  retry?: { label: string; onClick: () => void };
};

/** A page that only reports a state (not found, error) and offers a way out. */
export function StatusScreen({ title, action, retry }: StatusScreenProps) {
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
      </div>
    </div>
  );
}

/** Centres a loader (or anything else) in the same space. */
export function StatusFrame({ children }: { children: React.ReactNode }) {
  return <div className={styles.status}>{children}</div>;
}
