import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, X } from "lucide-react";
import { fmtTime } from "../../lib/utils.js";
import { MIN_TIMER_SEC, MAX_TIMER_SEC } from "../../config/constants.js";
import { useCountdown } from "../../hooks/useCountdown.js";
import { TimerDisplay } from "../common/TimerDisplay.jsx";

/**
 * Self-contained timer control panel for the admin. Two modes:
 *  - No active timer: pick duration via presets or +/-30s, then start.
 *  - Active timer:    show live countdown + pause/resume/stop/restart controls.
 */
export function AdminTimerPanel({ timer, defaultDuration, onStart, onPause, onResume, onStop }) {
  const { expired } = useCountdown(timer);
  const [pickedDuration, setPickedDuration] = useState(defaultDuration);

  useEffect(() => {
    setPickedDuration(defaultDuration);
  }, [defaultDuration]);

  const isActive = !!timer;
  const isPaused = timer?.paused;

  return (
    <div
      className={`border ${
        expired
          ? "border-rose-500/50"
          : isActive
            ? "border-cyan-400/40"
            : "border-white/15"
      } ${expired ? "bg-rose-500/5" : "bg-white/[0.02]"} p-4 anim-fade-up`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] text-white/50 tracking-[0.25em]">
          // ROUND_TIMER
        </span>
        {expired && (
          <span className="font-mono text-[10px] text-rose-400 tracking-wider anim-blink">
            EXPIRED
          </span>
        )}
      </div>

      {isActive ? (
        <ActiveTimerControls
          timer={timer}
          isPaused={isPaused}
          pickedDuration={pickedDuration}
          onStart={onStart}
          onPause={onPause}
          onResume={onResume}
          onStop={onStop}
        />
      ) : (
        <IdleTimerControls
          pickedDuration={pickedDuration}
          setPickedDuration={setPickedDuration}
          onStart={onStart}
        />
      )}
    </div>
  );
}

function ActiveTimerControls({ timer, isPaused, pickedDuration, onStart, onPause, onResume, onStop }) {
  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <TimerDisplay timer={timer} />
        <div className="flex items-center gap-2">
          {isPaused ? (
            <button
              onClick={onResume}
              className="px-3 py-2 bg-cyan-400 text-black hover:bg-cyan-300 text-xs font-bold flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5" />
              재개
            </button>
          ) : (
            <button
              onClick={onPause}
              className="px-3 py-2 bg-amber-400 text-black hover:bg-amber-300 text-xs font-bold flex items-center gap-1"
            >
              <Pause className="w-3.5 h-3.5" />
              일시정지
            </button>
          )}
          <button
            onClick={onStop}
            className="px-3 py-2 border border-rose-500/40 text-rose-300 hover:bg-rose-500/10 text-xs font-bold"
            aria-label="Stop timer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <button
        onClick={() => onStart(pickedDuration)}
        className="w-full py-2 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400/10 text-xs font-mono tracking-wider"
      >
        <RotateCcw className="inline w-3 h-3 mr-1" /> {fmtTime(pickedDuration)}로 재시작
      </button>
    </>
  );
}

function IdleTimerControls({ pickedDuration, setPickedDuration, onStart }) {
  return (
    <>
      <div className="mb-3">
        <div className="text-3xl font-bold text-white font-mono mb-1">
          {fmtTime(pickedDuration)}
        </div>
        <div className="text-white/40 text-xs">시작할 타이머 시간</div>
      </div>
      <div className="grid grid-cols-5 gap-1.5 mb-3">
        {[60, 180, 300, 480, 600].map((sec) => (
          <button
            key={sec}
            onClick={() => setPickedDuration(sec)}
            className={`py-1.5 border font-mono text-[10px] tracking-wider transition ${
              pickedDuration === sec
                ? "border-cyan-400 bg-cyan-400/10 text-cyan-300"
                : "border-white/15 text-white/50 hover:text-white/80"
            }`}
          >
            {fmtTime(sec)}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => setPickedDuration((s) => Math.max(MIN_TIMER_SEC, s - 30))}
          className="flex-1 py-2 border border-white/15 hover:border-amber-400/50 text-white/70 text-xs font-mono"
        >
          −30s
        </button>
        <button
          onClick={() => setPickedDuration((s) => Math.min(MAX_TIMER_SEC, s + 30))}
          className="flex-1 py-2 border border-white/15 hover:border-amber-400/50 text-white/70 text-xs font-mono"
        >
          +30s
        </button>
      </div>
      <button
        onClick={() => onStart(pickedDuration)}
        className="w-full py-3 bg-cyan-400 text-black hover:bg-cyan-300 font-bold flex items-center justify-center gap-2"
      >
        <Play className="w-4 h-4" />
        타이머 시작
      </button>
    </>
  );
}
