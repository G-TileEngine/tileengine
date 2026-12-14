/** F3c-b2t r7 (QA ruling, 13 Dec): the dropped gate is inclusive and in whole counts, dropped x 100 <= frames x DROP_PCT over the row's frames, not its gaps (6 of 600 passes, 7 of 600 fails; QA F6: r6 divided by the 599 gaps, so 6 drops printed 1.0% FAIL), never a rounded share; the readout prints the count beside the share. */
export const DROP_PCT = 1;
/** QA ruling: the zoom gate is one-sided; scale steps p95 at most STEP_MS above the other graded frames' p95, as printed (0.1 ms); steps below them pass. */
export const STEP_MS = 1;
const TENTHS = 10;
export const dropOk = (drop: number, frames: number): boolean => drop * 100 <= DROP_PCT * frames;
export const dropText = (drop: number, frames: number): string => `${drop}/${frames} ${(frames > 0 ? (100 * drop) / frames : 0).toFixed(1)}%`;
export const stepOk = (steps: number, other: number): boolean => Math.round(steps * TENTHS) - Math.round(other * TENTHS) <= STEP_MS * TENTHS;
