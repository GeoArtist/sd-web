"use client";
import styles from "./PointerTilt.module.scss";

type PointerTiltProps = { children: React.ReactNode; className?: string };

/** Tilts its content towards the pointer, like a card held in the hand. */
export function PointerTilt({ children, className = "" }: PointerTiltProps) {
  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { style } = event.currentTarget;
    const box = event.currentTarget.getBoundingClientRect();
    // -0.5..0.5 from the middle
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    style.setProperty("--tilt-x", x.toFixed(3));
    style.setProperty("--tilt-y", y.toFixed(3));
  }

  function level(event: React.PointerEvent<HTMLDivElement>) {
    const { style } = event.currentTarget;
    style.removeProperty("--tilt-x");
    style.removeProperty("--tilt-y");
  }

  return (
    <div className={className} onPointerMove={tilt} onPointerLeave={level}>
      <div className={styles.tilt}>{children}</div>
    </div>
  );
}
