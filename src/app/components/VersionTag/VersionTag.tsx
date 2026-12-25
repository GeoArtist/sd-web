import packageJson from "@/../package.json";

import styles from "./VersionTag.module.scss";

/** Version of the site (package.json, set from the Git tag before a build). */
export function VersionTag() {
  return (
    <div className={styles.footer__version}>
      <p>{packageJson.version}</p>
    </div>
  );
}
