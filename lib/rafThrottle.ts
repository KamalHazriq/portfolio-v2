/**
 * Coalesces rapid calls (e.g. raw pointermove events, which can fire well
 * past display refresh rate) down to at most one per animation frame. The
 * latest args win; nothing is perceptible faster than the screen redraws,
 * so this is a zero-visual-cost way to cut event-handling frequency.
 */
export function rafThrottle<Args extends unknown[]>(fn: (...args: Args) => void) {
  let frame: number | null = null;
  let lastArgs: Args | null = null;

  function throttled(...args: Args) {
    lastArgs = args;
    if (frame === null) {
      frame = requestAnimationFrame(() => {
        frame = null;
        if (lastArgs) fn(...lastArgs);
      });
    }
  }

  throttled.cancel = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastArgs = null;
  };

  return throttled;
}
