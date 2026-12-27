"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { loadTerrain } from "@/terrain/loadTerrain";
import type { MapLayer, TerrainView } from "@/terrain/TerrainView";
import { traceFlow, type FlowPath, type World } from "@/terrain/world";
import { Button } from "@/components/Button/Button";
import { stages } from "./stages";

import styles from "./TerrainInspector.module.scss";

const ANALYSIS = 2;

const pointClasses = [
  { name: "grunt", className: styles.ground },
  { name: "drzewa", className: styles.trees },
  { name: "budynki", className: styles.houses },
];

const mapLayers: { id: MapLayer; name: string }[] = [
  { id: "lines", name: "Warstwice" },
  { id: "houses", name: "Budynki" },
  { id: "trees", name: "Drzewa" },
  { id: "water", name: "Rzeka" },
];

/** A dry node whose water runs far enough to be seen. */
function randomNode(world: World): number {
  for (;;) {
    const node = Math.floor(Math.random() * world.heights.length);
    if (world.water[node] <= 0.3 && traceFlow(world, node).cells >= 25) {
      return node;
    }
  }
}

function describeFlow({ river, cells }: FlowPath) {
  return river
    ? `Woda dopływa do rzeki po ${cells} komórkach siatki.`
    : `Woda opuszcza ten teren po ${cells} komórkach siatki.`;
}

/**
 * The work with data on one terrain: a path of four steps beside the model. The open
 * step says what happens in it and turns the model into its stage, from a point cloud to
 * a map. In "Analiza" a point can be chosen to see where the
 * water runs, in "Wizualizacja" the layers of the map can be switched.
 */
export function TerrainInspector() {
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [flowText, setFlowText] = useState("");
  const [hidden, setHidden] = useState<MapLayer[]>([]);

  const canvas = useRef<HTMLCanvasElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const view = useRef<TerrainView | null>(null);
  const world = useRef<World | null>(null);
  const drag = useRef<{ x: number; angle: number; moved: boolean } | null>(
    null,
  );
  const still = useReducedMotion();

  useEffect(() => {
    let gone = false;
    void Promise.all([loadTerrain(), import("@/terrain/TerrainView")])
      .then(([terrain, { TerrainView }]) => {
        if (gone || !canvas.current || !overlay.current) return;
        world.current = terrain;
        view.current = new TerrainView(
          canvas.current,
          overlay.current,
          terrain,
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        );
        setReady(true);
      })
      // no WebGL2: the stages are shown as pictures
      .catch(() => !gone && setFailed(true));
    return () => {
      gone = true;
      view.current?.destroy();
      view.current = null;
    };
  }, []);

  useEffect(() => view.current?.setStill(still), [still, ready]);
  useEffect(() => view.current?.setStage(stage), [stage, ready]);

  function showFlow(node: number) {
    const path = view.current?.showFlow(node);
    if (path) setFlowText(describeFlow(path));
  }

  function openStage(next: number) {
    setStage(next);
    // the first visit to the analysis shows an example at once
    if (next === ANALYSIS && !flowText && world.current) {
      showFlow(world.current.start);
    }
  }

  function toggleLayer(layer: MapLayer, shown: boolean) {
    setHidden((current) =>
      shown ? current.filter((item) => item !== layer) : [...current, layer],
    );
    view.current?.setLayer(layer, shown);
  }

  function onPointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!view.current) return;
    drag.current = {
      x: event.clientX,
      angle: view.current.angle,
      moved: false,
    };
    // a finger may still scroll the page (see touch-action)
    if (event.pointerType === "mouse") {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }

  function onPointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drag.current) return;
    const distance = event.clientX - drag.current.x;
    if (Math.abs(distance) < 5 && !drag.current.moved) return;
    drag.current.moved = true;
    view.current?.setAngle(drag.current.angle + distance / 260);
  }

  function onPointerUp(event: React.PointerEvent<HTMLCanvasElement>) {
    const clicked = drag.current && !drag.current.moved;
    drag.current = null;
    if (!clicked || stage !== ANALYSIS) return;
    const box = event.currentTarget.getBoundingClientRect();
    const node = view.current?.pick(
      event.clientX - box.left,
      event.clientY - box.top,
    );
    if (node != null) showFlow(node);
  }

  // what each stage adds under its text
  const extras = [
    null,
    <ul
      key="classes"
      className={styles.legend}
      aria-label="Klasy punktów na modelu"
    >
      {pointClasses.map(({ name, className }) => (
        <li key={name}>
          <span className={className} />
          {name}
        </li>
      ))}
    </ul>,
    !failed && (
      <div key="flow" className={styles.flow}>
        <Button
          size="sm"
          onClick={() => world.current && showFlow(randomNode(world.current))}
        >
          Wylosuj punkt
        </Button>
        <output aria-live="polite">{flowText}</output>
      </div>
    ),
    !failed && (
      <fieldset key="layers" className={styles.layers}>
        <legend>Warstwy przykładowej mapy</legend>
        {mapLayers.map(({ id, name }) => (
          <label key={id}>
            <input
              type="checkbox"
              checked={!hidden.includes(id)}
              onChange={(event) => toggleLayer(id, event.target.checked)}
            />
            {name}
          </label>
        ))}
      </fieldset>
    ),
  ];

  return (
    <div className={styles.inspector}>
      <div className={styles.inspector__inner}>
        <div
          className={styles.stage}
          data-pick={stage === ANALYSIS || undefined}
          aria-hidden="true"
        >
          {failed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`/images/home/terrain-${stages[stage].id}.webp`}
              alt=""
              className={styles.stage__still}
            />
          ) : (
            <>
              <canvas
                ref={canvas}
                className={styles.stage__model}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={() => {
                  drag.current = null;
                }}
              />
              <canvas ref={overlay} className={styles.stage__overlay} />
            </>
          )}
        </div>

        <ol className={styles.steps}>
          {stages.map(({ id, title, text }, index) => {
            const open = index === stage;
            return (
              <li
                key={id}
                className={styles.step}
                data-state={
                  open ? "open" : index < stage ? "passed" : undefined
                }
              >
                <h3>
                  <button
                    type="button"
                    className={styles.step__button}
                    aria-expanded={open}
                    aria-controls={`etap-${id}`}
                    onClick={() => openStage(index)}
                  >
                    <span className={styles.step__number}>{index + 1}</span>
                    <span className={styles.step__title}>{title}</span>
                  </button>
                </h3>
                <div
                  id={`etap-${id}`}
                  className={styles.step__panel}
                  inert={!open}
                >
                  <div className={styles.step__content}>
                    <p className={styles.step__text}>{text}</p>
                    {extras[index]}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
