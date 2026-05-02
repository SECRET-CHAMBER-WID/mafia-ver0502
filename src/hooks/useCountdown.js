import { useEffect, useMemo, useState } from "react";
import { computeTimerState } from "../lib/utils.js";

/**
 * Subscribe to a stored timer object and re-render on tick.
 * Returns { running, remaining, expired }.
 */
export function useCountdown(timer) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 250);
    return () => clearInterval(id);
  }, []);
  // tick is intentionally in the dep list to force recompute every interval
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => computeTimerState(timer), [timer, tick]);
}
