"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import drone from "@/public/images/home/hero-drone.webp";
import satellite from "@/public/images/home/hero-satellite.webp";
import terrain from "@/public/images/home/hero-terrain.webp";
import mapWindow from "@/public/images/home/hero-window.webp";

import styles from "./HeroScene.module.scss";

type Plane = {
  name: "satellite" | "terrain" | "drone" | "window";
  image: StaticImageData;
  /**
   * How far the plane follows the pointer: larger = nearer to the viewer,
   * negative = far behind, moving the other way.
   */
  depth: number;
  sizes: string;
};

// from the farthest to the nearest
const planes: Plane[] = [
  {
    name: "satellite",
    image: satellite,
    depth: -1.7,
    sizes: "(max-width: 48em) 34vw, 270px",
  },
  {
    name: "terrain",
    image: terrain,
    depth: 0.7,
    sizes: "(max-width: 62em) 92vw, 760px",
  },
  {
    name: "drone",
    image: drone,
    depth: 2.4,
    sizes: "(max-width: 48em) 39vw, 305px",
  },
  {
    name: "window",
    image: mapWindow,
    depth: 2.7,
    sizes: "(max-width: 48em) 37vw, 290px",
  },
];

/**
 * From the measurement to the application in one picture: a satellite, a drone over the
 * terrain and the window of a map. Each stands at its own depth: they move apart while
 * the page is scrolled (in CSS) and shift against each other with the pointer.
 */
export function HeroScene() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    const area = element?.closest("section");
    if (!element || !area) return;
    const answers =
      "(hover: hover) and (prefers-reduced-motion: no-preference)";
    if (!window.matchMedia(answers).matches) return;

    let frame = 0;
    let place = { x: 0, y: 0 };
    const apply = () => {
      frame = 0;
      area.style.setProperty("--pointer-x", place.x.toFixed(3));
      area.style.setProperty("--pointer-y", place.y.toFixed(3));
    };
    // On the section, so its background can answer too: -1..1 from its middle
    const onMove = (event: PointerEvent) => {
      const box = area.getBoundingClientRect();
      place = {
        x: ((event.clientX - box.left) / box.width) * 2 - 1,
        y: ((event.clientY - box.top) / box.height) * 2 - 1,
      };
      frame ||= requestAnimationFrame(apply);
    };
    const onLeave = () => {
      place = { x: 0, y: 0 };
      frame ||= requestAnimationFrame(apply);
    };
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={scene} className={styles.scene} aria-hidden="true">
      {planes.map(({ name, image, depth, sizes }, index) => (
        <div
          key={name}
          className={`${styles.plane} ${styles[name]}`}
          style={{ "--depth": depth, "--i": index } as React.CSSProperties}
        >
          <Image
            src={image}
            alt=""
            sizes={sizes}
            loading="eager"
            // line drawings that light through: a lower quality is not seen, and the
            // four together are the heaviest part of the first view
            quality={60}
            fetchPriority={name === "terrain" ? "high" : undefined}
            className={styles.plane__image}
          />
        </div>
      ))}
    </div>
  );
}
