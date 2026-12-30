"use client";
import { useTranslations } from "next-intl";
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
/** The places of the border the buttons set; the texts are in `compare`. */
const SPLITS = [
  { value: 12, label: "morePhoto" },
  { value: START, label: "half" },
  { value: 88, label: "moreResult" },
] as const;
/** Radius of the magnifier, in hundredths of the width of the pictures. */
const LENS = { min: 6, max: 24, start: 11 };
/** One press of an arrow key moves the magnifier by this many hundredths. */
const LENS_STEP = 4;
const ARROWS: Record<string, [x: number, y: number]> = {
  ArrowLeft: [-LENS_STEP, 0],
  ArrowRight: [LENS_STEP, 0],
  ArrowUp: [0, -LENS_STEP],
  ArrowDown: [0, LENS_STEP],
};

/** A distance in hundredths of the whole, never outside it. */
function toShare(distance: number, whole: number) {
  return Math.min(100, Math.max(0, (distance / whole) * 100));
}

/**
 * Two pictures of the same place. The slider moves the border between them; the
 * magnifier shows the result in a circle whose centre is the pointer.
 */
export function ImageCompare({ source, result, label }: ImageCompareProps) {
  const t = useTranslations("compare");
  const [split, setSplit] = useState(START);
  const [lens, setLens] = useState(false);
  const [lensShare, setLensShare] = useState(LENS.start);
  const [centre, setCentre] = useState({ x: START, y: START });
  const hintId = useId();

  function moveLens(event: React.PointerEvent<HTMLDivElement>) {
    // measured on every move: the box travels with the page
    const box = event.currentTarget.getBoundingClientRect();
    // in hundredths of the box, so that the place survives a change of its size
    setCentre({
      x: toShare(event.clientX - box.left, box.width),
      y: toShare(event.clientY - box.top, box.height),
    });
  }

  /** The magnifier waits at the edge the mouse left by. */
  function parkLens(event: React.PointerEvent<HTMLDivElement>) {
    // a finger that starts a scroll may report 0, 0: the last place stays then
    if (event.pointerType === "mouse") moveLens(event);
  }

  function moveLensByKey(event: React.KeyboardEvent) {
    const step = ARROWS[event.key];
    // with a modifier it is a shortcut of the browser (Alt + left: back)
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    setCentre(({ x, y }) => ({
      x: toShare(x + step[0], 100),
      y: toShare(y + step[1], 100),
    }));
  }

  function chooseSplit(value: number) {
    setLens(false);
    setSplit(value);
  }

  const place = {
    "--split": `${split}%`,
    "--lens-share": lensShare,
    "--lens-x": `${centre.x}%`,
    "--lens-y": `${centre.y}%`,
  } as React.CSSProperties;

  return (
    <div className={styles.compare}>
      <div className={styles.controls}>
        {SPLITS.map(({ value, label }) => (
          <Button
            key={value}
            size="sm"
            // none of them after the handle was dragged elsewhere
            aria-pressed={!lens && split === value}
            onClick={() => chooseSplit(value)}
          >
            {t(label)}
          </Button>
        ))}
        <Button
          size="sm"
          className={styles.controls__lens}
          aria-pressed={lens}
          onClick={() => setLens(!lens)}
        >
          {t("lens")}
        </Button>
        {lens && (
          <label className={styles.controls__size}>
            {t("lensSize")}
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
        {...(lens && {
          role: "group",
          tabIndex: 0,
          "aria-label": t("lensArea"),
          onKeyDown: moveLensByKey,
        })}
        onPointerMove={lens ? moveLens : undefined}
        onPointerDown={lens ? moveLens : undefined}
        onPointerLeave={lens ? parkLens : undefined}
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
              aria-valuetext={t("value", { split })}
              aria-describedby={hintId}
              className={styles.range}
            />
          </>
        )}
      </div>
      <p id={hintId} className={styles.hint}>
        {t(lens ? "lensHint" : "sliderHint")} {t("note")}
      </p>
    </div>
  );
}
