import packageJson from "@/../package.json";

import styles from "./VersionTag.module.scss";

/** Version of the site (package.json, raised together with the Git tag by `npm run release:*`). */
export function VersionTag() {
  return (
    <div className={styles.footer__version}>
      <p>v{packageJson.version}</p>
    </div>
  );
}
