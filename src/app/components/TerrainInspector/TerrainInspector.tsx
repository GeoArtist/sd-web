"use client";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import { loadTerrain } from "@/terrain/loadTerrain";
import type { MapLayer, TerrainView } from "@/terrain/TerrainView";
import { randomFlowStart, type FlowPath } from "@/terrain/flow";
import type { World } from "@/terrain/world";
import { Button } from "@/components/Button/Button";
import { PointerLight } from "@/components/PointerLight/PointerLight";
import { stages } from "./stages";

import styles from "./TerrainInspector.module.scss";

const ANALYSIS = 2;
const MAP = 3;
/**
 * The model is made when the section is this close to the window. Not more: on a phone
 * it lies right under the first view, and would be made while the page still starts.
 */
const NEAR = "100px";

const pointClasses = [
  { name: "ground", className: styles.ground },
  { name: "trees", className: styles.trees },
  { name: "houses", className: styles.houses },
] as const;

const mapLayers = [
  { id: "lines", name: "layerLines" },
  { id: "houses", name: "layerHouses" },
  { id: "trees", name: "layerTrees" },
  { id: "water", name: "layerWater" },
] as const satisfies { id: MapLayer; name: string }[];

/** Key of the message that says where the water goes. */
function flowMessage({ river, cells }: FlowPath) {
  if (river && cells === 1) return "inRiver";
  return river ? "toRiver" : "leaves";
}

/**
 * The work with data on one terrain: a path of four steps beside the model. The open
 * step says what happens in it and turns the model into its stage, from a point cloud to
 * a map. In "Analiza" a point can be chosen to see where the
 * water runs, in "Wizualizacja" the layers of the map can be switched.
 */
export function TerrainInspector() {
  const t = useTranslations("terrain");
  const locale = useLocale();
  const [stage, setStage] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [flow, setFlow] = useState<FlowPath | null>(null);
  const [hidden, setHidden] = useState<MapLayer[]>([]);

  const box = useRef<HTMLDivElement>(null);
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
    const start = () =>
      void Promise.all([loadTerrain(), import("@/terrain/TerrainView")])
        .then(([terrain, { TerrainView }]) => {
          if (gone || !canvas.current || !overlay.current) return;
          world.current = terrain;
          view.current = new TerrainView(
            canvas.current,
            overlay.current,
            terrain,
            window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            () => {
              view.current?.destroy();
              view.current = null;
              setFailed(true);
            },
          );
          setReady(true);
        })
        // no WebGL2: the stages are shown as pictures
        .catch(() => !gone && setFailed(true));
    // far below the first view: its work must not slow down the start of the page
    const sight = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        sight.disconnect();
        start();
      },
      { rootMargin: NEAR },
    );
    if (box.current) sight.observe(box.current);
    return () => {
      gone = true;
      sight.disconnect();
      view.current?.destroy();
      view.current = null;
    };
  }, []);

  useEffect(() => view.current?.setStill(still), [still, ready]);
  useEffect(() => view.current?.setStage(stage), [stage, ready]);
  useEffect(() => {
    for (const { id } of mapLayers) {
      view.current?.setLayer(id, !hidden.includes(id));
    }
  }, [hidden, ready]);

  function showFlow(node: number) {
    const path = view.current?.showFlow(node);
    if (path) setFlow(path);
  }

  // The first visit to the analysis shows an example at once, or as soon as the model
  // is there: it may still be on its way when the step is opened.
  const analysed = stage === ANALYSIS && ready;
  const exampleShown = useRef(false);
  useEffect(() => {
    if (!analysed || exampleShown.current || !world.current) return;
    exampleShown.current = true;
    const path = view.current?.showFlow(world.current.start);
    if (path) setFlow(path);
  }, [analysed]);

  function toggleLayer(layer: MapLayer, shown: boolean) {
    setHidden((current) =>
      shown ? current.filter((item) => item !== layer) : [...current, layer],
    );
  }

  function onPointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    // the map lies flat and is not turned
    if (!view.current || stage === MAP || event.button !== 0) return;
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
    // the button was released where the model could not hear it
    if (event.buttons === 0) {
      drag.current = null;
      return;
    }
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
    <ul key="classes" className={styles.legend} aria-label={t("classes")}>
      {pointClasses.map(({ name, className }) => (
        <li key={name}>
          <span className={className} />
          {t(name)}
        </li>
      ))}
    </ul>,
    !failed && (
      <div key="flow" className={styles.flow}>
        <Button
          size="sm"
          disabled={!ready}
          onClick={() =>
            world.current && showFlow(randomFlowStart(world.current))
          }
        >
          {t("random")}
        </Button>
        <output aria-live="polite">
          {flow && t(flowMessage(flow), { cells: flow.cells })}
        </output>
      </div>
    ),
    !failed && (
      <fieldset key="layers" className={styles.layers}>
        <legend>{t("layers")}</legend>
        {mapLayers.map(({ id, name }) => (
          <label key={id} data-lights="">
            <input
              type="checkbox"
              checked={!hidden.includes(id)}
              onChange={(event) => toggleLayer(id, event.target.checked)}
            />
            {t(name)}
          </label>
        ))}
      </fieldset>
    ),
  ];

  return (
    <div className={styles.inspector}>
      <PointerLight />
      <div className={styles.inspector__inner}>
        <div
          ref={box}
          className={styles.stage}
          data-pick={stage === ANALYSIS || undefined}
          data-flat={stage === MAP || undefined}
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
          {stages.map(({ id, title, text, hint }, index) => {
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
                    // pressed again the open step changes nothing
                    data-lights={open ? undefined : ""}
                    aria-controls={`etap-${id}`}
                    onClick={() => setStage(index)}
                  >
                    <span className={styles.step__number}>{index + 1}</span>
                    <span className={styles.step__title}>{title[locale]}</span>
                  </button>
                </h3>
                <div
                  id={`etap-${id}`}
                  className={styles.step__panel}
                  inert={!open}
                >
                  <div className={styles.step__content}>
                    <p className={styles.step__text}>
                      {text[locale]}
                      {hint && !failed && ` ${hint[locale]}`}
                    </p>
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
