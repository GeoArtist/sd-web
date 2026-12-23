"use client";
import React, { Fragment } from "react";
import Link from "next/link";
import Image from "next/image";
import { regulations } from "@/constants/regulations";
import { socialLinks } from "@/constants/socialLinks";
import { useCurrentPath } from "@/contexts/CurrentPathContext";
import styles from "./FooterLinks.module.scss";

const year = new Date().getFullYear();

export function FooterLinks() {
  const currentPath = useCurrentPath();
  return (
    <>
      <div className={styles.footer__wrapper}>
        <section className={styles.footer__card}>
          <Link href="/" prefetch={false} className={styles.footer__brand}>
            <span className={styles.footer__brandIcon} />
            <span className={styles.footer__brandText}>SOFT-DATA</span>
          </Link>
          <p> © {year}</p>
        </section>
        <section className={styles.footer__links}>
          <Link
            href="/kontakt"
            className={`${styles.footer__link} ${
              currentPath === "/kontakt" ? styles.active : ""
            }`}
            prefetch={false}
          >
            Kontakt
          </Link>
          {regulations.map((regulation, index) => {
            return (
              <Fragment key={index}>
                <Link
                  href={`/regulaminy/${regulation.path}`}
                  className={`${styles.footer__link} ${
                    currentPath === `/regulaminy/${regulation.path}`
                      ? styles.active
                      : ""
                  }`}
                  prefetch={false}
                >
                  {regulation.navName}
                </Link>
              </Fragment>
            );
          })}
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
    </>
  );
}
