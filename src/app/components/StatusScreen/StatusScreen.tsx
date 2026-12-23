import { ButtonLink } from "@/components/Button/Button";

import styles from "./StatusScreen.module.scss";

type StatusScreenProps = {
  title: string;
  /** Where the button leads and what it says. */
  action: { href: string; label: string };
};

/** A page that only reports a state (not found, error) and offers a way out. */
export function StatusScreen({ title, action }: StatusScreenProps) {
  return (
    <div className={styles.status}>
      <h1 className={styles.status__title}>{title}</h1>
      <ButtonLink href={action.href} variant="primary">
        {action.label}
      </ButtonLink>
    </div>
  );
}

/** Centres a loader (or anything else) in the same space. */
export function StatusFrame({ children }: { children: React.ReactNode }) {
  return <div className={styles.status}>{children}</div>;
}
