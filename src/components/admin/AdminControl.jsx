import { ChevronRight, Crosshair, Play, RotateCcw, Vote } from "lucide-react";
import { ROUNDS } from "../../config/rounds.js";
import { TOTAL_ROUNDS } from "../../config/constants.js";
import { AdminTimerPanel } from "./AdminTimerPanel.jsx";

/**
 * Game flow control tab. Primary action button changes by phase:
 *   lobby   -> Start Game
 *   playing -> Next Round / Start Voting (on round 4)
 *   voting  -> Reveal Results
 *   results -> Reset for new game
 *
 * The timer panel only appears during the playing phase.
 */
export function AdminControl({
  phase,
  round,
  players,
  votes,
  config,
  timer,
  onStart,
  onAdvance,
  onEndVoting,
  onReset,
  onStartTimer,
  onPauseTimer,
  onResumeTimer,
  onStopTimer,
}) {
  const totalRoles = Object.values(config.roleCounts).reduce((a, b) => a + b, 0);
  const canStart =
    phase === "lobby" &&
    players.length === config.totalPlayers &&
    totalRoles === config.totalPlayers;
  const allVoted = phase === "voting" && Object.keys(votes).length === config.totalPlayers;
  const voteCount = Object.keys(votes).length;
  const playingPhase = phase === "playing";

  function confirmReset(message) {
    if (typeof window !== "undefined" && window.confirm(message)) onReset();
  }

  return (
    <div className="px-5 py-5 space-y-4">
      <div className="anim-fade-up">
        <div className="font-mono text-[10px] text-amber-400/70 tracking-[0.3em] mb-2">
          // GAME_CONTROL
        </div>
        <h2 className="text-lg font-bold text-white mb-3">게임 진행</h2>
      </div>

      {/* Current phase summary */}
      <div className="border border-amber-500/30 bg-amber-500/5 p-4 anim-fade-up">
        <div className="font-mono text-[10px] text-amber-400 tracking-[0.25em] mb-2">
          CURRENT_PHASE
        </div>
        <div className="text-2xl font-bold text-white mb-1">
          {phase === "lobby" && "대기실"}
          {phase === "playing" && `라운드 ${round} / ${TOTAL_ROUNDS}`}
          {phase === "voting" && "투표 진행 중"}
          {phase === "results" && "게임 종료"}
        </div>
        <p className="text-white/60 text-sm">
          {phase === "lobby" &&
            `${players.length}/${config.totalPlayers}명 접속 · 직업 합계 ${totalRoles}/${config.totalPlayers}`}
          {phase === "playing" && ROUNDS[round]?.title}
          {phase === "voting" && `${voteCount}/${config.totalPlayers}명 투표 완료`}
          {phase === "results" && "결과 발표 완료"}
        </p>
      </div>

      {/* Timer panel only in playing phase */}
      {playingPhase && (
        <AdminTimerPanel
          timer={timer}
          defaultDuration={config.defaultTimerSec}
          onStart={onStartTimer}
          onPause={onPauseTimer}
          onResume={onResumeTimer}
          onStop={onStopTimer}
        />
      )}

      {/* Phase-specific actions */}
      <div className="space-y-3 stagger">
        {phase === "lobby" && (
          <>
            <button
              onClick={onStart}
              disabled={!canStart}
              className={`w-full py-5 font-bold text-lg flex items-center justify-center gap-3 transition-all anim-fade-up ${
                canStart
                  ? "bg-cyan-400 text-black hover:bg-cyan-300 anim-pulse-glow"
                  : "bg-white/5 text-white/30 cursor-not-allowed"
              }`}
            >
              <Play className="w-5 h-5" />
              {canStart
                ? "게임 시작 (직업 무작위 배정)"
                : players.length !== config.totalPlayers
                  ? `${config.totalPlayers - players.length}명 더 필요`
                  : "직업 구성 불일치"}
            </button>
            <p className="text-center text-white/40 text-xs anim-fade-up">
              시작 시 설정한 직업 구성으로 자동 배정됩니다
            </p>
          </>
        )}

        {phase === "playing" && (
          <button
            onClick={onAdvance}
            className="w-full py-5 bg-amber-400 text-black font-bold text-lg flex items-center justify-center gap-3 hover:bg-amber-300 transition anim-pulse-glow anim-fade-up"
          >
            {round < TOTAL_ROUNDS ? (
              <>
                <ChevronRight className="w-5 h-5" />
                다음 라운드 (R{round + 1}) · 타이머 자동 시작
              </>
            ) : (
              <>
                <Vote className="w-5 h-5" />
                투표 단계 시작
              </>
            )}
          </button>
        )}

        {phase === "voting" && (
          <button
            onClick={onEndVoting}
            className={`w-full py-5 font-bold text-lg flex items-center justify-center gap-3 transition anim-fade-up ${
              allVoted
                ? "bg-rose-500 text-white hover:bg-rose-400 anim-danger-glow"
                : "bg-amber-400/80 text-black hover:bg-amber-400"
            }`}
          >
            <Crosshair className="w-5 h-5" />
            {allVoted
              ? "결과 발표"
              : `결과 발표 (${voteCount}/${config.totalPlayers}만 투표)`}
          </button>
        )}

        {phase === "results" && (
          <button
            onClick={() => confirmReset("게임을 초기화합니다. 계속하시겠습니까?")}
            className="w-full py-5 bg-cyan-400 text-black font-bold text-lg flex items-center justify-center gap-3 hover:bg-cyan-300 transition anim-fade-up"
          >
            <RotateCcw className="w-5 h-5" />
            새 게임 시작
          </button>
        )}

        {/* Force-reset escape hatch (not in lobby/results) */}
        {phase !== "results" && phase !== "lobby" && (
          <button
            onClick={() =>
              confirmReset("정말 초기화하시겠습니까? 진행 중인 게임이 사라집니다.")
            }
            className="w-full py-3 border border-white/20 text-white/60 hover:bg-white/5 hover:text-white transition text-sm anim-fade-up"
          >
            <RotateCcw className="inline w-4 h-4 mr-2" />
            게임 강제 초기화
          </button>
        )}
      </div>
    </div>
  );
}
