"use client";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef, useState, ViewTransition } from "react";
import { toolTransition } from "@/constants/transitions";
import { useReducedMotion } from "@/hooks/useMediaQuery";

import styles from "./LogoStrip.module.scss";

/** Speed of the strip on its own, in pixels per second. */
const SPEED = 60;
/** Movement of the pointer, in pixels, from which a press is a drag and not a click. */
const DRAG_FROM = 6;
/** How fast the strip returns to its own speed after a throw or a stop. */
const EASE = 3.2;
const MAX_THROW = 2600;
/** The logos load when the strip is this close to the window. */
const NEAR = "1200px";

/** `logo` is the address of the picture. */
type StripItem = { name: string; href: string; logo: string };

type Motion = {
  offset: number;
  velocity: number;
  loop: number;
  /** Reasons to stand still; the strip runs when there is none. */
  held: Set<string>;
  drag: { id: number; x: number; time: number; moved: number } | null;
  /** Asks for the next frame, if none is on its way. */
  wake: () => void;
};

/**
 * One endless strip of logos, each a link to the page of its tool. It stops under the
 * pointer and with the keyboard focus, and can be dragged or thrown to either side.
 * With reduced motion it is a plain list.
 */
export function LogoStrip({
  items,
  children,
}: {
  items: StripItem[];
  /** Shown under the strip, in one row with the button that stops it. */
  children?: React.ReactNode;
}) {
  const t = useTranslations("home");
  const locale = useLocale();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const motion = useRef<Motion>({
    offset: 0,
    velocity: 0,
    loop: 0,
    held: new Set(["hidden"]),
    drag: null,
    wake: () => {},
  });
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!track.current) return;
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        sight.disconnect();
      },
      { rootMargin: NEAR },
    );
    sight.observe(track.current);
    return () => sight.disconnect();
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list || reduced) return;
    const state = motion.current;
    let frame = 0;
    let last = 0;

    const measure = () => {
      // shortened while the page is changed (utils/pageEffect.ts)
      if (list.querySelector("[data-beyond]")) return;
      const second = list.children[items.length] as HTMLElement | undefined;
      const first = list.children[0] as HTMLElement;
      state.loop = second ? second.offsetLeft - first.offsetLeft : 0;
    };
    const place = () => {
      if (!state.loop) return;
      state.offset = ((state.offset % state.loop) + state.loop) % state.loop;
      list.style.translate = `${-state.offset}px 0`;
    };
    const tick = (now: number) => {
      frame = 0;
      const seconds = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!state.drag) {
        const target = state.held.size > 0 ? 0 : SPEED;
        state.velocity +=
          (target - state.velocity) * (1 - Math.exp(-seconds * EASE));
        state.offset += state.velocity * seconds;
      }
      place();
      // held and come to rest: no more frames until something moves it again
      const resting =
        !state.drag && state.held.size > 0 && Math.abs(state.velocity) < 0.5;
      if (resting) state.velocity = 0;
      else frame = requestAnimationFrame(tick);
    };
    state.wake = () => {
      if (frame || state.held.has("hidden")) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(list);
    // no frames while the strip is out of view
    const sight = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        state.held.delete("hidden");
        state.wake();
      } else {
        state.held.add("hidden");
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    sight.observe(list);

    return () => {
      cancelAnimationFrame(frame);
      state.wake = () => {};
      resize.disconnect();
      sight.disconnect();
      list.style.translate = "";
    };
  }, [reduced, items.length]);

  function hold(reason: string, on: boolean) {
    if (on) motion.current.held.add(reason);
    else motion.current.held.delete(reason);
    motion.current.wake();
  }

  function onPointerDown(event: React.PointerEvent) {
    if (reduced || event.button !== 0) return;
    motion.current.drag = {
      id: event.pointerId,
      x: event.clientX,
      time: event.timeStamp,
      moved: 0,
    };
    motion.current.velocity = 0;
    motion.current.wake();
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const { drag } = motion.current;
    if (!drag || drag.id !== event.pointerId) return;
    // the button was released where the strip could not hear it
    if (event.buttons === 0) {
      endDrag(event);
      return;
    }
    const distance = event.clientX - drag.x;
    const seconds = Math.max(0.001, (event.timeStamp - drag.time) / 1000);
    drag.moved += Math.abs(distance);
    if (drag.moved > DRAG_FROM) {
      // from now on it is a drag, also when the pointer leaves the strip
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    motion.current.offset -= distance;
    const speed = -distance / seconds;
    motion.current.velocity = Math.max(-MAX_THROW, Math.min(MAX_THROW, speed));
    drag.x = event.clientX;
    drag.time = event.timeStamp;
  }

  // the click that follows a drag must not open the logo under the pointer
  const dragged = useRef(false);

  function endDrag(event: React.PointerEvent) {
    const { drag } = motion.current;
    if (!drag) return;
    dragged.current = drag.moved > DRAG_FROM;
    // held still before the release: no throw
    if (event.timeStamp - drag.time > 80) motion.current.velocity = 0;
    motion.current.drag = null;
    motion.current.wake();
  }

  function onClickCapture(event: React.MouseEvent) {
    // Enter on a focused logo (no `detail`) is never the end of a drag
    if (dragged.current && event.detail > 0) event.preventDefault();
    dragged.current = false;
  }

  function showFocused(event: React.FocusEvent<HTMLElement>) {
    if (!event.target.matches(":focus-visible")) return;
    hold("focus", true);
    const tile = event.target.closest("li");
    const box = event.currentTarget.getBoundingClientRect();
    if (tile) {
      // to the middle; the first ones only to the left edge, or the loop would show
      // their copies there and the focused links would be a whole lap away
      const middle = tile.offsetLeft - box.width / 2 + box.height / 2;
      motion.current.offset = Math.max(0, middle);
      motion.current.velocity = 0;
    }
  }

  function togglePause() {
    hold("paused", !paused);
    setPaused(!paused);
  }

  // The logos in view fly to the list of tools. A name must stand on one element only:
  // on the first copy, or on the second where that is the one in view. Checked when the
  // link to the list is followed.
  const [onSecond, setOnSecond] = useState<ReadonlySet<string>>(new Set());

  function nameLogosInView() {
    const inView = (tile?: Element) => {
      const box = tile?.getBoundingClientRect();
      return !!box && box.right > 0 && box.left < window.innerWidth;
    };
    const tiles = track.current?.children;
    const second = items.filter(
      (_, index) =>
        !inView(tiles?.[index]) && inView(tiles?.[items.length + index]),
    );
    setOnSecond(new Set(second.map(({ name }) => name)));
  }

  const copies = reduced ? [0] : [0, 1];

  return (
    <div className={styles.strip}>
      <div
        className={styles.window}
        onPointerEnter={(event) =>
          event.pointerType === "mouse" && hold("pointer", true)
        }
        onPointerLeave={(event) => {
          hold("pointer", false);
          // left before it became a drag: nothing will tell when the button is released
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
            endDrag(event);
          }
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onFocus={showFocused}
        onBlur={() => hold("focus", false)}
      >
        <ul ref={track} className={styles.track} data-wide-row>
          {/* the second copy makes the loop seamless: hidden from assistive tech and Tab */}
          {copies.flatMap((copy) =>
            items.map(({ name, href, logo }) => (
              <li
                key={`${name}-${copy}`}
                className={styles.item}
                aria-hidden={copy > 0 || undefined}
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.logo}
                  tabIndex={copy > 0 ? -1 : undefined}
                  draggable={false}
                >
                  <ViewTransition
                    // a new name needs a new element
                    key={String(onSecond.has(name))}
                    name={
                      onSecond.has(name) === copy > 0
                        ? toolTransition(locale, name)
                        : undefined
                    }
                    share="fly"
                    default="none"
                  >
                    <Image
                      src={logo}
                      alt={copy > 0 ? "" : name}
                      // a fixed size, not `sizes`: two files to choose from, not sixteen
                      width={112}
                      height={112}
                      // all at once before the strip is seen: a lazy image would pop in
                      // while its tile is already moving
                      loading={near ? "eager" : "lazy"}
                      draggable={false}
                    />
                  </ViewTransition>
                </a>
              </li>
            )),
          )}
        </ul>
      </div>
      <div className={styles.controls} onClickCapture={nameLogosInView}>
        {children}
        {!reduced && (
          <button
            type="button"
            className={styles.pause}
            aria-label={t(paused ? "resumeStrip" : "pauseStrip")}
            onClick={togglePause}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={paused ? "M8 5.5v13l10.5-6.5z" : "M8 6v12M16 6v12"} />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
