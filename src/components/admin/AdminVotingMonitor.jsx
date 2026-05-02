import { Crosshair } from "lucide-react";

/**
 * Real-time voting monitor for the admin. Shows who has and hasn't voted.
 * Auto-displayed when phase becomes "voting".
 */
export function AdminVotingMonitor({ players, votes, config, onEndVoting }) {
  const voted = Object.keys(votes);
  const allVoted = voted.length === config.totalPlayers;

  return (
    <div className="px-5 py-5 space-y-4">
      <div className="anim-fade-up">
        <div className="font-mono text-[10px] text-rose-400/70 tracking-[0.3em] mb-2">
          // VOTING_IN_PROGRESS
        </div>
        <h2 className="text-xl font-bold text-white mb-1">투표 진행 상황</h2>
        <p className="text-white/50 text-sm">
          {voted.length}/{config.totalPlayers}명 투표 완료
        </p>
      </div>

      <div className="border border-white/10 bg-white/[0.02] divide-y divide-white/5 stagger">
        {players.map((p) => {
          const did = !!votes[p.id];
          return (
            <div
              key={p.id}
              className="px-4 py-2.5 flex items-center justify-between anim-fade-up"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    did ? "bg-emerald-400" : "bg-white/20"
                  }`}
                />
                <span className="text-white text-sm">{p.name}</span>
              </div>
              <span
                className={`font-mono text-[10px] tracking-wider ${
                  did ? "text-emerald-400" : "text-white/30"
                }`}
              >
                {did ? "VOTED ✓" : "WAITING..."}
              </span>
            </div>
          );
        })}
      </div>

      <button
        onClick={onEndVoting}
        className={`w-full py-4 font-bold text-lg flex items-center justify-center gap-3 transition anim-fade-up ${
          allVoted
            ? "bg-rose-500 text-white hover:bg-rose-400 anim-danger-glow"
            : "bg-amber-400 text-black hover:bg-amber-300"
        }`}
      >
        <Crosshair className="w-5 h-5" />
        {allVoted ? "결과 발표" : "강제 종료 후 결과 발표"}
      </button>
    </div>
  );
}
