import Image from "next/image";
import Link from "next/link";
import { legalBasisLinks } from "@/constants/legalBasisLinks";
import { MarkdownOfferContent } from "@/types/markdown";
import { OfferSubCategory } from "@/types/offerCategory";
import { GlassCard } from "@/components/GlassCard/GlassCard";
import { ImageZoom } from "@/components/ImageZoom/ImageZoom";

import styles from "./ServiceDescription.module.scss";

/** `**text**` inside a line of the description is set in bold. */
function withBold(line: string) {
  return line
    .split("**")
    .map((part, index) =>
      index % 2 === 1 ? <strong key={index}>{part}</strong> : part,
    );
}

/** A line of the description: a list item when it starts with a dash, a paragraph otherwise. */
function DescriptionLine({ line }: { line: string }) {
  const isListItem = line.startsWith("-");
  return (
    <p className={isListItem ? styles.listItem : styles.paragraph}>
      {withBold(isListItem ? line.replace(/^-\s*/, "") : line)}
    </p>
  );
}

function LegalBasis({ acts }: { acts: string[] }) {
  return (
    <>
      <h3 className={styles.service__label}>Podstawa prawna:</h3>
      <ul className={styles.service__acts}>
        {acts.map((act) => (
          <li key={act}>
            <Link
              href={legalBasisLinks.find((basis) => basis.name == act)!.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {act}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ServiceDescription({
  md_content,
  offer,
}: {
  md_content: MarkdownOfferContent;
  offer: OfferSubCategory;
}) {
  const { title, description, time, legalBasis } = md_content;

  return (
    <GlassCard as="article" light={false} solid className={styles.service}>
      <h2 className={styles.service__title}>{title}</h2>
      {offer.imgUrl && (
        <ImageZoom
          src={offer.imgUrl}
          alt={offer.imgAlt ?? ""}
          width={offer.imgUrl.width}
          height={offer.imgUrl.height}
          className={styles.service__zoom}
        >
          <Image
            src={offer.imgUrl}
            alt={offer.imgAlt ?? ""}
            placeholder="blur"
            sizes="(max-width: 62rem) 100vw, 1200px"
            className={styles.service__image}
          />
        </ImageZoom>
      )}
      <div className={styles.service__body}>
        <h3 className={styles.service__label}>Opis usługi:</h3>
        {description.map((line, index) => (
          <DescriptionLine key={index} line={line} />
        ))}
        {time && (
          <>
            <h3 className={styles.service__label}>Czas realizacji:</h3>
            <p className={styles.paragraph}>{time}</p>
          </>
        )}
        {legalBasis && <LegalBasis acts={legalBasis} />}
      </div>
    </GlassCard>
  );
}
