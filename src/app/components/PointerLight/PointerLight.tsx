"use client";

import { useEffect, useRef } from "react";

import styles from "./PointerLight.module.scss";

/**
 * A soft light that follows the mouse over its parent element.
 * Drop it into any card as the first child; the parent must be positioned
 * and form a stacking context (`isolation: isolate`), the light sits under its content.
 * Writes `translate` straight to the element: no state, no re-render per pointer move.
 */
export function PointerLight() {
  const clip = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = clip.current?.parentElement;
    const light = clip.current?.firstElementChild as HTMLElement | null;
    if (!host || !light) return;

    /** Where the mouse is in the window, as last heard of. */
    let mouse = { x: 0, y: 0 };

    function place() {
      const rect = host!.getBoundingClientRect();
      light!.style.translate = `${mouse.x - rect.left}px ${mouse.y - rect.top}px`;
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      mouse = { x: event.clientX, y: event.clientY };
      place();
    }

    // the wheel moves the card under a mouse that stands still, without a pointermove
    function enter(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      follow(event);
      window.addEventListener("scroll", place, { passive: true });
    }
    const leave = () => window.removeEventListener("scroll", place);

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", follow);
    host.addEventListener("pointerleave", leave);
    return () => {
      leave();
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", follow);
      host.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <span ref={clip} className={styles.clip} aria-hidden="true">
      <span className={styles.light} />
    </span>
  );
}
