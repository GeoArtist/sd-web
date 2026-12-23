"use client";

type SpotlightProps = {
  children: React.ReactNode;
  className?: string;
  /** Element to render; a list by default. */
  as?: "ul" | "div";
};

/**
 * Moves the light of the card under the pointer ([data-spot] ... [data-spot-light]).
 * Writes `translate` straight to the element: no state, no re-render per pointer move.
 */
export function Spotlight({
  children,
  className,
  as: Tag = "ul",
}: SpotlightProps) {
  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const card = (event.target as HTMLElement).closest<HTMLElement>(
      "[data-spot]",
    );
    const light = card?.querySelector<HTMLElement>("[data-spot-light]");
    if (!card || !light) return;
    const rect = card.getBoundingClientRect();
    light.style.translate = `${event.clientX - rect.left}px ${event.clientY - rect.top}px`;
  }

  return (
    <Tag className={className} onPointerMove={handlePointerMove}>
      {children}
    </Tag>
  );
}
