import { useState } from "react";
import { Skull, UserCheck } from "lucide-react";
import { ROLE_DEFS, getRole } from "../../config/roles.js";
import { tallyVotes } from "../../lib/utils.js";

/**
 * Final results screen. Shown to both players and admin (with `isAdmin` flag
 * controlling subtle differences like the footer message).
 *
 * Win condition: citizens win if every mafia is voted out (top N suspects, where
 * N = configured mafia count). Otherwise mafia wins.
 *
 * The screen has a "reveal" curtain that the user opens to add a small
 * dramatic beat before showing the results.
 */
export function ResultsView({ myId, players, roles, votes, config, isAdmin }) {
  const [revealed, setRevealed] = useState(false);

  const sorted = tallyVotes(players, votes, roles, getRole);
  const mafiaCount = config.roleCounts.mafia || 2;
  const eliminated = sorted.slice(0, mafiaCount);
  const eliminatedMafia = eliminated.filter((p) => p.role === "mafia");
  const citizensWin = eliminatedMafia.length === mafiaCount;

  const myRole = roles[myId];
  const myTeam = ROLE_DEFS[myRole]?.team;
  const iWon = isAdmin
    ? null
    : (myTeam === "blue" && citizensWin) || (myTeam === "red" && !citizensWin);

  return (
    <div className="flex-1 px-5 py-6">
      <div className="max-w-md w-full mx-auto">
        {!revealed ? (
          <div className="min-h-[60vh] flex flex-col items-center justify-center text-center anim-fade-in">
            <div className="font-mono text-[10px] text-white/50 tracking-[0.3em] mb-3 anim-blink">
              // CALCULATING_RESULTS
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">진실의 시간</h2>
            <p className="text-white/60 mb-10 text-sm">모든 표가 모였습니다.</p>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-2 h-2 rounded-full bg-cyan-400 anim-blink" />
              <div
                className="w-2 h-2 rounded-full bg-cyan-400 anim-blink"
                style={{ animationDelay: "0.3s" }}
              />
              <div
                className="w-2 h-2 rounded-full bg-cyan-400 anim-blink"
                style={{ animationDelay: "0.6s" }}
              />
            </div>
            <button
              onClick={() => setRevealed(true)}
              className="px-12 py-4 bg-white text-black font-bold hover:bg-cyan-100 transition anim-pulse-glow"
            >
              결과 공개
            </button>
          </div>
        ) : (
          <div className="anim-fade-in py-3">
            <VerdictCard
              citizensWin={citizensWin}
              eliminatedMafiaCount={eliminatedMafia.length}
              mafiaCount={mafiaCount}
              iWon={iWon}
            />
            <RolesGrid sorted={sorted} eliminated={eliminated} />
            <VoteTally sorted={sorted} mafiaCount={mafiaCount} />

            <div className="text-center text-white/40 font-mono text-[10px] tracking-wider">
              {isAdmin
                ? "운영자가 다음 게임을 시작할 수 있습니다"
                : "운영자가 다음 게임을 준비합니다"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function VerdictCard({ citizensWin, eliminatedMafiaCount, mafiaCount, iWon }) {
  return (
    <div
      className={`border-2 p-6 mb-5 text-center relative ${
        citizensWin ? "border-cyan-400 bg-cyan-500/5" : "border-rose-500 bg-rose-500/5"
      }`}
    >
      <div
        className={`absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 ${
          citizensWin ? "border-cyan-400" : "border-rose-500"
        }`}
      />
      <div
        className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 ${
          citizensWin ? "border-cyan-400" : "border-rose-500"
        }`}
      />
      <div
        className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 ${
          citizensWin ? "border-cyan-400" : "border-rose-500"
        }`}
      />
      <div
        className={`absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 ${
          citizensWin ? "border-cyan-400" : "border-rose-500"
        }`}
      />

      {citizensWin ? (
        <>
          <UserCheck className="w-14 h-14 text-cyan-400 mx-auto mb-3" />
          <p className="font-mono text-[10px] text-cyan-400 tracking-[0.3em] mb-2">
            // MISSION_COMPLETE
          </p>
          <h2 className="text-3xl font-bold text-cyan-300 mb-2">시민 승리</h2>
          <p className="text-cyan-100/80 text-sm">모든 마피아를 색출했다.</p>
        </>
      ) : (
        <>
          <Skull className="w-14 h-14 text-rose-400 mx-auto mb-3 anim-glitch" />
          <p className="font-mono text-[10px] text-rose-400 tracking-[0.3em] mb-2">
            // SYSTEM_COMPROMISED
          </p>
          <h2 className="text-3xl font-bold text-rose-300 mb-2">마피아 승리</h2>
          <p className="text-rose-100/80 text-sm">
            {eliminatedMafiaCount === 0
              ? "마피아들이 정체를 완벽히 숨겼다."
              : `${mafiaCount - eliminatedMafiaCount}명의 마피아가 살아남았다.`}
          </p>
        </>
      )}

      {iWon !== null && (
        <div
          className={`mt-4 pt-3 border-t font-mono text-xs tracking-[0.3em] ${
            iWon
              ? "border-cyan-400/30 text-cyan-300"
              : "border-rose-500/30 text-rose-300"
          }`}
        >
          YOU {iWon ? "WIN" : "LOSE"}
        </div>
      )}
    </div>
  );
}

function RolesGrid({ sorted, eliminated }) {
  return (
    <div className="mb-5 anim-fade-up">
      <div className="font-mono text-[10px] text-white/50 tracking-[0.25em] mb-2">
        // ALL_ROLES_REVEALED
      </div>
      <div className="grid grid-cols-2 gap-2">
        {sorted.map((p) => {
          const role = ROLE_DEFS[p.role];
          if (!role) return null;
          const Icon = role.icon;
          const wasEliminated = eliminated.find((e) => e.id === p.id);
          return (
            <div
              key={p.id}
              className={`p-3 border ${role.style.borderSoft} ${role.style.bgSoft} relative`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <Icon className={`w-4 h-4 ${role.style.textSoft}`} />
                <span
                  className={`font-mono text-[9px] ${role.style.textSoft} tracking-wider`}
                >
                  {role.nameEn}
                </span>
              </div>
              <div className="text-white text-sm font-bold">{p.name}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="font-mono text-[10px] text-white/40">{p.votes}표</span>
                {wasEliminated && (
                  <span
                    className={`font-mono text-[9px] tracking-wider ${
                      role.team === "red" ? "text-cyan-400" : "text-rose-300"
                    }`}
                  >
                    ✗ 처형
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function VoteTally({ sorted, mafiaCount }) {
  const maxVotes = sorted[0]?.votes || 1;
  return (
    <div className="border border-white/10 bg-white/[0.02] mb-5">
      <div className="px-4 py-2.5 border-b border-white/5 font-mono text-[10px] text-white/50 tracking-[0.25em]">
        // VOTE_TALLY
      </div>
      <div className="divide-y divide-white/5">
        {sorted.map((p, idx) => {
          const role = ROLE_DEFS[p.role];
          const wasEliminated = idx < mafiaCount;
          const pct = (p.votes / maxVotes) * 100;
          return (
            <div
              key={p.id}
              className={`px-4 py-2.5 ${wasEliminated ? "bg-rose-950/20" : ""}`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-white/40">#{idx + 1}</span>
                  <span className="text-white font-medium text-sm">{p.name}</span>
                  {role && (
                    <span
                      className={`font-mono text-[9px] tracking-wider ${role.style.textSoft}`}
                    >
                      · {role.name}
                    </span>
                  )}
                  {wasEliminated && (
                    <span className="font-mono text-[9px] text-rose-300 tracking-wider">
                      ELIMINATED
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs text-white/70">{p.votes}표</span>
              </div>
              <div className="h-1 bg-white/10 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ${
                    role?.team === "red" ? "bg-rose-500" : "bg-cyan-400"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
