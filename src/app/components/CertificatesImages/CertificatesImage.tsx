import Image from "next/image";
import Link from "next/link";
import gugik from "@/public/logos/certificates/GUGiK_logo.svg";
import fme from "@/public/logos/certificates/fme_logo.png";
import python from "@/public/logos/certificates/python_institute_logo.svg";

import styles from "./CertificatesImage.module.scss";

const certificates = [
  { href: "https://www.gov.pl/web/gugik", logo: gugik, alt: "gugik logo" },
  { href: "https://www.safe.com/", logo: fme, alt: "fme logo" },
  {
    href: "https://pythoninstitute.org",
    logo: python,
    alt: "python institute logo",
  },
];

export function CertificatesImage() {
  return (
    <ul className={styles.certificates}>
      {certificates.map(({ href, logo, alt }) => (
        <li key={href}>
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.certificate}
          >
            <Image src={logo} alt={alt} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
