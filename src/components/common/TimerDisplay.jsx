import { Clock, Pause } from "lucide-react";
import { useCountdown } from "../../hooks/useCountdown.js";
import { fmtTime } from "../../lib/utils.js";

/**
 * Displays a stored timer object with live countdown.
 * - compact: small inline variant for headers
 * - default: large variant for dashboards
 *
 * Color shifts:
 *   > 30s   : cyan
 *   < 30s   : amber + pulse
 *   expired : rose + pulse
 */
export function TimerDisplay({ timer, compact = false }) {
  const { remaining, expired } = useCountdown(timer);

  if (!timer || remaining === null) {
    if (compact) return null;
    return (
      <div className="flex items-center gap-1.5 text-white/30">
        <Clock className="w-3.5 h-3.5" />
        <span className="font-mono text-xs tracking-wider">--:--</span>
      </div>
    );
  }

  const danger = remaining < 30;
  const pulse = expired || danger;
  const colorClass = expired
    ? "text-rose-400"
    : danger
      ? "text-amber-300"
      : "text-cyan-300";

  if (compact) {
    return (
      <div className={`flex items-center gap-1.5 ${pulse ? "anim-timer-pulse" : ""}`}>
        <Clock className={`w-3.5 h-3.5 ${colorClass}`} />
        <span className={`font-mono text-sm font-bold tracking-wider ${colorClass}`}>
          {fmtTime(remaining)}
        </span>
        {timer.paused && <Pause className="w-3 h-3 text-white/60" />}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${pulse ? "anim-timer-pulse" : ""}`}>
      <Clock className={`w-5 h-5 ${colorClass}`} />
      <span className={`font-mono text-2xl font-bold tracking-wider ${colorClass}`}>
        {fmtTime(remaining)}
      </span>
      {timer.paused && (
        <span className="font-mono text-[10px] text-white/60 px-1.5 py-0.5 border border-white/20">
          PAUSED
        </span>
      )}
    </div>
  );
}
