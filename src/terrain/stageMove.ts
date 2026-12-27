// The change from one stage of the terrain to another, as plain numbers.

/** Time of the way from one stage to the next. */
const STAGE_SECONDS = 1.1;

export type StageMove = {
  from: number;
  to: number;
  time: number;
  span: number;
};

const easeInOut = (t: number) => t * t * (3 - 2 * t);

/** A longer way takes longer, but not in proportion. */
export function startMove(from: number, to: number): StageMove {
  return {
    from,
    to,
    time: 0,
    span: STAGE_SECONDS * Math.abs(to - from) ** 0.7,
  };
}

/** Where the move stands after `seconds` more; `still`: it is over at once. */
export function advanceMove(move: StageMove, seconds: number, still: boolean) {
  const time = still ? move.span : move.time + seconds;
  // a change taken back before it was drawn has no way to go: 0 of 0 seconds
  const share = move.span > 0 ? Math.min(1, time / move.span) : 1;
  return {
    move: { ...move, time },
    stage: move.from + (move.to - move.from) * easeInOut(share),
    done: share >= 1,
  };
}
