"use client";
import Image, { type StaticImageData } from "next/image";
import { useId, useState } from "react";
import { Button } from "@/components/Button/Button";

import styles from "./ImageCompare.module.scss";

type Side = { image: StaticImageData; alt: string; label: string };

type ImageCompareProps = {
  /** Shown on the right of the handle and around the magnifier. */
  source: Side;
  /** Shown on the left of the handle and inside the magnifier. */
  result: Side;
  /** Names the slider for assistive tech. */
  label: string;
};

const SIZES = "(max-width: 100em) 92vw, 92em";
const START = 50;
/** Radius of the magnifier, in hundredths of the width of the pictures. */
const LENS = { min: 6, max: 24, start: 11 };

/**
 * Two pictures of the same place. The slider moves the border between them; the
 * magnifier shows the result in a circle whose centre is the pointer.
 */
export function ImageCompare({ source, result, label }: ImageCompareProps) {
  const [split, setSplit] = useState(START);
  const [lens, setLens] = useState(false);
  const [lensShare, setLensShare] = useState(LENS.start);
  const [centre, setCentre] = useState<{ x: number; y: number } | null>(null);
  const hintId = useId();

  function moveLens(event: React.PointerEvent<HTMLDivElement>) {
    // measured on every move: the box travels with the page
    const box = event.currentTarget.getBoundingClientRect();
    setCentre({ x: event.clientX - box.left, y: event.clientY - box.top });
  }

  function chooseSplit(value: number) {
    setLens(false);
    setSplit(value);
  }

  const place = {
    "--split": `${split}%`,
    "--lens-share": lensShare,
    "--lens-x": centre ? `${centre.x}px` : "50%",
    "--lens-y": centre ? `${centre.y}px` : "50%",
  } as React.CSSProperties;

  return (
    <div className={styles.compare}>
      <div className={styles.controls}>
        <Button size="sm" onClick={() => chooseSplit(12)}>
          Więcej zdjęcia
        </Button>
        <Button size="sm" onClick={() => chooseSplit(START)}>
          Pół na pół
        </Button>
        <Button size="sm" onClick={() => chooseSplit(88)}>
          Więcej wyniku
        </Button>
        <Button
          size="sm"
          className={styles.controls__lens}
          aria-pressed={lens}
          onClick={() => setLens(!lens)}
        >
          Lupa
        </Button>
        {lens && (
          <label className={styles.controls__size}>
            Wielkość lupy
            <input
              type="range"
              min={LENS.min}
              max={LENS.max}
              value={lensShare}
              onChange={(event) => setLensShare(Number(event.target.value))}
            />
          </label>
        )}
      </div>
      <div
        className={styles.box}
        data-mode={lens ? "lens" : "slider"}
        style={place}
        onPointerMove={lens ? moveLens : undefined}
        onPointerDown={lens ? moveLens : undefined}
        onPointerLeave={() => setCentre(null)}
      >
        <Image
          src={source.image}
          quality={60}
          alt={source.alt}
          sizes={SIZES}
          placeholder="blur"
          draggable={false}
          className={styles.picture}
        />
        <Image
          src={result.image}
          quality={60}
          alt={result.alt}
          sizes={SIZES}
          placeholder="blur"
          draggable={false}
          className={`${styles.picture} ${styles.result}`}
        />
        <span className={`${styles.badge} ${styles.badgeResult}`}>
          {result.label}
        </span>
        <span className={`${styles.badge} ${styles.badgeSource}`}>
          {source.label}
        </span>
        {lens ? (
          <span className={styles.ring} aria-hidden="true" />
        ) : (
          <>
            <span className={styles.divider} aria-hidden="true">
              <span className={styles.handle}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
                </svg>
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
              aria-label={label}
              aria-valuetext={`${split}% obrazu to wynik`}
              aria-describedby={hintId}
              className={styles.range}
            />
          </>
        )}
      </div>
      <p id={hintId} className={styles.hint}>
        {lens
          ? "Najedź na zdjęcie albo przesuń po nim palcem: wynik widać wewnątrz koła."
          : "Przeciągnij uchwyt albo użyj strzałek na klawiaturze."}{" "}
        Ilustracja poglądowa.
      </p>
    </div>
  );
}
