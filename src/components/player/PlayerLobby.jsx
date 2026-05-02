import { Activity } from "lucide-react";
import { shortId, timeAgo } from "../../lib/utils.js";

/**
 * Pre-game waiting room. Shows current connected players and empty slots.
 * No actions here — admin controls game start.
 */
export function PlayerLobby({ players, myId, totalPlayers }) {
  const remaining = totalPlayers - players.length;
  const emptySlots = Math.max(0, totalPlayers - players.length);

  return (
    <div className="flex-1 px-5 py-8">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-8 anim-fade-up">
          <div className="font-mono text-[10px] text-cyan-400/70 tracking-[0.3em] mb-2">
            // AWAITING_OPERATIVES
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">접속 대기실</h2>
          <p className="text-white/50 text-sm">
            {remaining > 0
              ? `${remaining}명이 더 접속하면 운영자가 시작합니다`
              : "모든 인원 접속 완료. 운영자의 시작 명령을 기다리는 중..."}
          </p>
        </div>

        <div className="border border-white/10 bg-white/[0.02] overflow-hidden mb-6 anim-fade-up">
          <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <span className="font-mono text-[10px] text-white/50 tracking-[0.2em]">
              CONNECTED ({players.length}/{totalPlayers})
            </span>
            <Activity className="w-3 h-3 text-cyan-400 anim-blink" />
          </div>
          <div className="divide-y divide-white/5 stagger">
            {players.map((p, i) => (
              <div
                key={p.id}
                className="px-4 py-3 flex items-center justify-between anim-fade-up"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-mono text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">{p.name}</div>
                    <div className="font-mono text-[10px] text-white/30">
                      ID:{shortId(p.id)} · {timeAgo(p.joinedAt)}
                    </div>
                  </div>
                </div>
                {p.id === myId && (
                  <span className="font-mono text-[10px] text-cyan-400 tracking-wider">
                    YOU
                  </span>
                )}
              </div>
            ))}
            {Array.from({ length: emptySlots }).map((_, i) => (
              <div key={`empty-${i}`} className="px-4 py-3 flex items-center gap-3 opacity-30">
                <div className="w-8 h-8 rounded-full border border-dashed border-white/20" />
                <div className="font-mono text-xs text-white/30">awaiting connection...</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-white/30 font-mono text-[10px] tracking-wider">
          DEEP_NETWORK :: STANDBY
        </div>
      </div>
    </div>
  );
}
