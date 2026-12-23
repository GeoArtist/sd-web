import styles from "./Loader.module.scss";

const ORBS = 5;

export function Loader() {
  return (
    <div
      className={styles.loader__wrapper}
      role="status"
      aria-label="Ładowanie"
    >
      {Array.from({ length: ORBS }, (_, index) => (
        <div
          key={index}
          className={styles.orbe}
          style={{ "--index": index } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
