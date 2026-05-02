import { useState } from "react";
import { Check, Crosshair, Crown, User } from "lucide-react";
import { ROLE_DEFS } from "../../config/roles.js";
import { shortId } from "../../lib/utils.js";
import { MafiaChatPanel } from "./MafiaChatPanel.jsx";

/**
 * Voting screen. Each player picks N suspects, where N = number of mafia in config.
 * Self-vote is blocked. After submission, the screen locks and waits for results.
 *
 * Politicians keep their vote weight chip visible so they understand the impact.
 */
export function PlayerVoting({
  myId,
  myName,
  myRole,
  players,
  chat,
  votes,
  config,
  onSendChat,
  onSubmitVote,
}) {
  const role = myRole ? ROLE_DEFS[myRole] : null;
  const isMafia = myRole === "mafia";
  const targetCount = config.roleCounts.mafia || 2;
  const myWeight = role?.voteWeight || 1;

  const [selected, setSelected] = useState([]);
  const myVote = votes[myId];
  const submitted = !!myVote;
  const totalVoted = Object.keys(votes).length;

  function toggle(id) {
    if (submitted || id === myId) return;
    if (selected.includes(id)) {
      setSelected(selected.filter((x) => x !== id));
    } else if (selected.length < targetCount) {
      setSelected([...selected, id]);
    }
  }

  function submit() {
    if (selected.length === targetCount) onSubmitVote(selected);
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="px-5 py-5 max-w-md w-full mx-auto flex-1">
        <div className="text-center mb-5 anim-fade-up">
          <div className="font-mono text-[10px] text-rose-400/80 tracking-[0.3em] mb-2 anim-blink">
            // FINAL_JUDGMENT
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">최후의 지목</h2>
          <p className="text-white/60 text-sm">
            잠입자로 의심되는{" "}
            <span className="text-rose-300 font-bold">{targetCount}명</span>을 선택하세요
          </p>
          {myWeight > 1 && (
            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 border border-purple-500/40 bg-purple-500/10">
              <Crown className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-mono text-[10px] text-purple-300 tracking-wider">
                정치인 표 가중치 ×{myWeight}
              </span>
            </div>
          )}
        </div>

        {!submitted ? (
          <>
            <div className="space-y-2 mb-5 stagger">
              {players.map((p) => {
                const isSelected = selected.includes(p.id);
                const isSelf = p.id === myId;
                return (
                  <button
                    key={p.id}
                    onClick={() => toggle(p.id)}
                    disabled={isSelf}
                    className={`w-full px-4 py-3 border transition-all text-left flex items-center gap-3 anim-fade-up ${
                      isSelf
                        ? "border-white/5 bg-white/[0.02] opacity-40 cursor-not-allowed"
                        : isSelected
                          ? "border-rose-500 bg-rose-500/10"
                          : "border-white/15 bg-white/[0.02] hover:border-white/30"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full border flex items-center justify-center ${
                        isSelected ? "border-rose-400 bg-rose-500/20" : "border-white/20"
                      }`}
                    >
                      {isSelected ? (
                        <Crosshair className="w-4 h-4 text-rose-400" />
                      ) : (
                        <User className="w-4 h-4 text-white/50" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div
                        className={`font-medium ${isSelected ? "text-rose-200" : "text-white"}`}
                      >
                        {p.name}
                      </div>
                      <div className="font-mono text-[10px] text-white/30">
                        ID:{shortId(p.id)}
                      </div>
                    </div>
                    {isSelf && (
                      <span className="font-mono text-[10px] text-white/30">YOU</span>
                    )}
                    {isSelected && (
                      <span className="font-mono text-[10px] text-rose-400 tracking-wider">
                        SUSPECT
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="text-center mb-3">
              <span className="font-mono text-xs text-white/50">
                선택: {selected.length} / {targetCount}
              </span>
            </div>

            <button
              onClick={submit}
              disabled={selected.length !== targetCount}
              className={`w-full py-4 font-semibold transition-all ${
                selected.length === targetCount
                  ? "bg-rose-500 text-white hover:bg-rose-400"
                  : "bg-white/5 text-white/30 cursor-not-allowed"
              }`}
            >
              {selected.length === targetCount
                ? "투표 제출"
                : `${targetCount - selected.length}명 더 선택`}
            </button>
          </>
        ) : (
          <div className="text-center anim-scale-in">
            <div className="border border-cyan-400/40 bg-cyan-400/5 p-7 mb-5 relative">
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-cyan-400" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-cyan-400" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-cyan-400" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-cyan-400" />
              <Check className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
              <p className="font-mono text-[10px] text-cyan-400 tracking-[0.3em] mb-2">
                VOTE_SUBMITTED
              </p>
              <p className="text-white text-lg font-semibold mb-2">투표 완료</p>
              <p className="text-white/60 text-sm mb-3">결과를 기다리는 중...</p>
              <p className="font-mono text-xs text-cyan-300">{totalVoted} 표 집계</p>
            </div>
            <div className="text-white/40 text-xs">
              지목한 대상:
              <div className="flex justify-center flex-wrap gap-2 mt-2">
                {myVote.map((id) => {
                  const p = players.find((x) => x.id === id);
                  return (
                    <span
                      key={id}
                      className="px-3 py-1 bg-rose-500/20 border border-rose-500/40 text-rose-300 text-sm"
                    >
                      {p?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {isMafia && (
        <MafiaChatPanel
          chat={chat}
          myId={myId}
          myName={myName}
          onSend={onSendChat}
          isAdmin={false}
        />
      )}
    </div>
  );
}
