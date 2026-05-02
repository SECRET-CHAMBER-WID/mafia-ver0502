import { useEffect, useRef, useState } from "react";
import { Crosshair, Eye, Users } from "lucide-react";
import { ROLE_DEFS } from "../../config/roles.js";
import { ROUNDS } from "../../config/rounds.js";
import { PERSONAL_KEYS as M } from "../../config/constants.js";
import { getKey, setKey } from "../../lib/storage.js";
import { shortId } from "../../lib/utils.js";
import { RoleRevealOverlay } from "./RoleRevealOverlay.jsx";
import { MafiaChatPanel } from "./MafiaChatPanel.jsx";

/**
 * The active-game screen shown during rounds 1-4. Renders narrative content,
 * a re-openable role card, and (for mafia) the encrypted chat panel.
 *
 * Auto-shows the role reveal overlay once per game session (keyed off
 * gameStartedAt, so a new game triggers a fresh reveal).
 */
export function PlayerGame({
  round,
  gameStartedAt,
  myId,
  myName,
  myRole,
  players,
  chat,
  onSendChat,
}) {
  const r = ROUNDS[round];
  const role = myRole ? ROLE_DEFS[myRole] : null;
  const isMafia = myRole === "mafia";
  const [showRoleReveal, setShowRoleReveal] = useState(false);
  const checkedRef = useRef(null);

  // Auto-show role reveal at round 1 (once per game session)
  useEffect(() => {
    if (round !== 1 || !gameStartedAt) return;
    if (checkedRef.current === gameStartedAt) return;
    checkedRef.current = gameStartedAt;

    (async () => {
      const lastSeen = await getKey(M.reveal, false);
      if (lastSeen !== gameStartedAt) {
        setShowRoleReveal(true);
        await setKey(M.reveal, gameStartedAt, false);
      }
    })();
  }, [round, gameStartedAt]);

  if (showRoleReveal) {
    return (
      <RoleRevealOverlay
        role={myRole}
        myName={myName}
        onClose={() => setShowRoleReveal(false)}
      />
    );
  }

  if (!r) return null;

  return (
    <div className="flex-1 flex flex-col">
      <div className="px-5 py-5 max-w-md w-full mx-auto flex-1">
        {/* Round progress */}
        <div className="flex items-center justify-between mb-4 anim-fade-up">
          <div className="font-mono text-[10px] text-white/50 tracking-[0.25em]">{r.label}</div>
          <div className="flex gap-1">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-1 w-6 ${
                  i < round
                    ? "bg-cyan-400"
                    : i === round
                      ? "bg-cyan-400 anim-blink"
                      : "bg-white/15"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Round narrative card */}
        <div className="border border-cyan-400/20 bg-gradient-to-b from-cyan-400/[0.03] to-transparent p-5 mb-4 relative anim-scale-in">
          <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-cyan-400/60" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-cyan-400/60" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-cyan-400/60" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-cyan-400/60" />

          <div className="font-mono text-[10px] text-cyan-400/70 tracking-[0.2em] mb-3">
            {r.code}
          </div>
          <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">{r.title}</h2>
          <div className="space-y-1.5 text-white/85 leading-relaxed text-[14px] mb-5">
            {r.text.map((line, i) => (
              <p
                key={i}
                className={
                  line.startsWith("「") || line.includes("「")
                    ? "italic text-cyan-200/90 pl-3 border-l-2 border-cyan-400/40"
                    : ""
                }
              >
                {line}
              </p>
            ))}
          </div>
          <div className="flex items-start gap-2 pt-3 border-t border-white/10">
            <Crosshair className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
            <p className="text-cyan-300 text-sm font-medium">{r.instruction}</p>
          </div>
        </div>

        {/* Tap-to-reveal role chip */}
        {role && (
          <button
            onClick={() => setShowRoleReveal(true)}
            className={`w-full mb-4 border ${role.style.borderSoft} ${role.style.bgSoft} px-3 py-2.5 flex items-center gap-3 hover:${role.style.bg} transition-all anim-fade-up`}
          >
            <role.icon className={`w-4 h-4 ${role.style.textSoft}`} />
            <div className="flex-1 text-left">
              <div className={`text-sm font-semibold ${role.style.text}`}>
                내 직업: {role.name}
              </div>
              <div className="font-mono text-[9px] text-white/40 tracking-wider">
                탭해서 능력 확인
              </div>
            </div>
            <Eye className="w-3.5 h-3.5 text-white/40" />
          </button>
        )}

        {/* Collapsible player list */}
        <details className="mb-4 anim-fade-up">
          <summary className="cursor-pointer flex items-center justify-between border border-white/10 px-4 py-2.5 hover:bg-white/[0.03]">
            <span className="font-mono text-xs text-white/60 tracking-wider">
              접속자 ({players.length})
            </span>
            <Users className="w-3.5 h-3.5 text-white/40" />
          </summary>
          <div className="border-x border-b border-white/10 divide-y divide-white/5">
            {players.map((p) => (
              <div key={p.id} className="px-4 py-2 flex items-center justify-between">
                <span className="text-sm text-white/80">{p.name}</span>
                <span className="font-mono text-[10px] text-white/30">{shortId(p.id)}</span>
              </div>
            ))}
          </div>
        </details>

        <div className="text-center text-white/30 font-mono text-[10px] tracking-wider">
          운영자가 다음 라운드를 진행합니다...
        </div>
      </div>

      {/* Mafia-only chat panel */}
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
