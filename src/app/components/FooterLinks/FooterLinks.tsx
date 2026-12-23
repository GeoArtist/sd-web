"use client";
import Link from "next/link";
import Image from "next/image";
import { regulations } from "@/constants/regulations";
import { socialLinks } from "@/constants/socialLinks";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import { Wordmark } from "@/components/Wordmark/Wordmark";

import styles from "./FooterLinks.module.scss";

const year = new Date().getFullYear();

const links = [
  { href: "/kontakt", label: "Kontakt" },
  ...regulations.map((regulation) => ({
    href: `/regulaminy/${regulation.path}`,
    label: regulation.navName,
  })),
];

export function FooterLinks() {
  const currentPath = useCurrentPath();

  return (
    <div className={styles.footer__wrapper}>
      <section className={styles.footer__card}>
        <Link href="/" prefetch={false} className={styles.footer__brand}>
          <Wordmark size="sm" />
        </Link>
        <p>© {year}</p>
      </section>
      <section className={styles.footer__links}>
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={currentPath === href ? styles.active : ""}
            prefetch={false}
          >
            {label}
          </Link>
        ))}
      </section>
      <section className={styles.footer__socials}>
        {socialLinks.map((socialLink) => (
          <Link
            href={socialLink.url}
            target="_blank"
            rel="noopener noreferrer"
            key={socialLink.url}
          >
            <Image src={socialLink.icon} alt={socialLink.alt} />
          </Link>
        ))}
      </section>
    </div>
  );
}
