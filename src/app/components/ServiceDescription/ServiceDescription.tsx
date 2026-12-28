import Image from "next/image";
import { Link } from "@/i18n/Link";
import { ViewTransition } from "react";
import { serviceTransition } from "@/constants/transitions";
import { legalBasisLinks } from "@/constants/legalBasisLinks";
import { MarkdownOfferContent } from "@/types/markdown";
import { OfferSubCategory } from "@/types/offerCategory";
import { groupDescriptionLines, TextPart } from "@/utils/offerText";
import { ImageZoom } from "@/components/ImageZoom/ImageZoom";

import styles from "./ServiceDescription.module.scss";

/** Text with its bold parts. */
function RichText({ parts }: { parts: TextPart[] }) {
  return parts.map((part, index) =>
    part.bold ? <strong key={index}>{part.text}</strong> : part.text,
  );
}

/** The description of a service: paragraphs and lists of points. */
function Description({ lines }: { lines: string[] }) {
  return groupDescriptionLines(lines).map((block, index) =>
    block.type === "list" ? (
      <ul key={index} className={styles.list}>
        {block.items.map((parts, item) => (
          <li key={item}>
            <RichText parts={parts} />
          </li>
        ))}
      </ul>
    ) : (
      <p key={index} className={styles.paragraph}>
        <RichText parts={block.parts} />
      </p>
    ),
  );
}

function LegalBasis({ acts }: { acts: string[] }) {
  return (
    <>
      <h2 className={styles.service__label}>Podstawa prawna:</h2>
      <ul className={styles.service__acts}>
        {acts.map((act) => {
          // an act without a known address is still named, as plain text
          const link = legalBasisLinks.find(
            (basis) => basis.name === act,
          )?.link;
          return (
            <li key={act}>
              {link ? (
                <Link href={link} target="_blank" rel="noopener noreferrer">
                  {act}
                </Link>
              ) : (
                act
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

type ServiceDescriptionProps = {
  /** Text of the service, from its content file. */
  content: MarkdownOfferContent;
  offer: OfferSubCategory;
};

export function ServiceDescription({
  content,
  offer,
}: ServiceDescriptionProps) {
  const { title, description, time, legalBasis } = content;

  return (
    <article className={styles.service}>
      <h1 className={styles.service__title}>{title}</h1>
      {offer.imgUrl && (
        <ImageZoom
          src={offer.imgUrl}
          alt={offer.imgAlt ?? ""}
          width={offer.imgUrl.width}
          height={offer.imgUrl.height}
          className={styles.service__zoom}
        >
          <ViewTransition
            name={serviceTransition(offer.path)}
            share="morph"
            default="none"
          >
            <Image
              src={offer.imgUrl}
              alt={offer.imgAlt ?? ""}
              placeholder="blur"
              sizes="(max-width: 62em) 100vw, 1200px"
              loading="eager"
              fetchPriority="high"
              className={styles.service__image}
            />
          </ViewTransition>
        </ImageZoom>
      )}
      <div className={styles.service__body}>
        <h2 className={styles.service__label}>Opis usługi:</h2>
        <Description lines={description} />
        {time && (
          <>
            <h2 className={styles.service__label}>Czas realizacji:</h2>
            <p className={styles.paragraph}>{time}</p>
          </>
        )}
        {legalBasis && <LegalBasis acts={legalBasis} />}
      </div>
    </article>
  );
}
