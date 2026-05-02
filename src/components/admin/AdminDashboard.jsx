import { Activity, Skull, Users, Vote } from "lucide-react";
import { ROLE_DEFS } from "../../config/roles.js";
import { shortId } from "../../lib/utils.js";
import { useCountdown } from "../../hooks/useCountdown.js";
import { StatCard } from "../common/StatCard.jsx";
import { TimerDisplay } from "../common/TimerDisplay.jsx";

/**
 * Overview tab. Shows phase, headcount, mafia count, vote count, the active
 * round timer (if any), and a per-player roster with role chips and vote status.
 */
export function AdminDashboard({ phase, round, players, roles, votes, config, timer }) {
  const mafiaCount = Object.values(roles).filter((r) => r === "mafia").length;
  const voteCount = Object.keys(votes).length;
  const { remaining } = useCountdown(timer);

  const phaseLabel =
    phase === "lobby"
      ? "대기"
      : phase === "playing"
        ? `R${round}`
        : phase === "voting"
          ? "투표"
          : "종료";

  return (
    <div className="px-5 py-5 space-y-4">
      <div className="grid grid-cols-2 gap-3 stagger">
        <StatCard label="단계" value={phaseLabel} icon={Activity} />
        <StatCard
          label="접속자"
          value={`${players.length}/${config.totalPlayers}`}
          icon={Users}
        />
        <StatCard
          label="마피아"
          value={mafiaCount > 0 ? `${mafiaCount}명` : "미배정"}
          icon={Skull}
          accent={mafiaCount > 0 ? "rose" : "white"}
        />
        <StatCard
          label="투표"
          value={`${voteCount}/${config.totalPlayers}`}
          icon={Vote}
          accent={voteCount > 0 ? "amber" : "white"}
        />
      </div>

      {timer && remaining !== null && (
        <div className="border border-cyan-400/30 bg-cyan-400/5 p-4 anim-fade-up">
          <div className="font-mono text-[10px] text-cyan-400/80 tracking-[0.25em] mb-2">
            // TIMER
          </div>
          <TimerDisplay timer={timer} />
        </div>
      )}

      <div className="border border-white/10 bg-white/[0.02] anim-fade-up">
        <div className="px-4 py-3 border-b border-white/5 font-mono text-[10px] text-white/50 tracking-[0.25em]">
          // ALL_PLAYERS
        </div>
        {players.length === 0 ? (
          <div className="px-4 py-8 text-center text-white/30 text-sm">
            아직 접속자가 없습니다
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {players.map((p, i) => {
              const role = ROLE_DEFS[roles[p.id]];
              const voted = votes[p.id];
              return (
                <div
                  key={p.id}
                  className="px-4 py-2.5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center font-mono text-[10px] text-white/60">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium flex items-center gap-2 flex-wrap">
                        {p.name}
                        {role && (
                          <span
                            className={`px-1.5 py-0.5 border font-mono text-[9px] tracking-wider ${role.style.borderSoft} ${role.style.bg} ${role.style.text}`}
                          >
                            {role.name}
                          </span>
                        )}
                      </div>
                      <div className="font-mono text-[10px] text-white/30">
                        ID:{shortId(p.id)}
                      </div>
                    </div>
                  </div>
                  {voted && (
                    <span className="font-mono text-[10px] text-emerald-400 tracking-wider">
                      VOTED ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
