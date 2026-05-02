import { useState } from "react";
import { Lock, Eye } from "lucide-react";
import { ROLE_DEFS } from "../../config/roles.js";

/**
 * Two-step reveal:
 *  1. "CLASSIFIED" cover with the player's name (privacy beat — they can step away from others).
 *  2. Their role card with identity, ability, and victory condition.
 *
 * Used both during real games (round 1 auto-show, role chip tap) and from Test Mode.
 */
export function RoleRevealOverlay({ role: roleId, myName, onClose }) {
  const [revealed, setRevealed] = useState(false);
  const role = roleId ? ROLE_DEFS[roleId] : null;

  if (!role) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center px-6">
        <div className="text-white/50 mb-6">역할이 아직 배정되지 않았습니다.</div>
        <button
          onClick={onClose}
          className="px-6 py-2 border border-white/20 text-white/80 text-sm"
        >
          닫기
        </button>
      </div>
    );
  }

  const Icon = role.icon;
  const isRed = role.team === "red";

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center px-6 py-8 overflow-y-auto">
      {!revealed ? (
        <div className="text-center anim-fade-in max-w-sm w-full">
          <p className="font-mono text-[10px] text-cyan-400/70 tracking-[0.3em] mb-3">
            // ROLE_ASSIGNMENT
          </p>
          <h2 className="text-3xl font-bold text-white mb-2">{myName}</h2>
          <p className="text-white/50 text-sm mb-10">신원 카드가 준비되었습니다</p>

          <div className="border border-white/15 bg-white/[0.03] p-10 mb-8 relative">
            <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-cyan-400/60" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-cyan-400/60" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-cyan-400/60" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-cyan-400/60" />
            <Lock className="w-12 h-12 text-cyan-400/70 mx-auto mb-3" />
            <p className="font-mono text-xs text-cyan-300 tracking-[0.3em]">CLASSIFIED</p>
          </div>
          <p className="text-white/40 text-xs mb-6">
            ⚠ 다른 사람이 화면을 볼 수 없는 곳에서 확인하세요
          </p>
          <button
            onClick={() => setRevealed(true)}
            className="px-12 py-4 bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition-all"
          >
            <Eye className="inline w-4 h-4 mr-2" />
            신원 확인
          </button>
        </div>
      ) : (
        <div className="anim-scale-in max-w-sm w-full">
          <div className="text-center mb-3">
            <p
              className={`font-mono text-[10px] tracking-[0.3em] ${role.style.textSoft} ${
                isRed ? "anim-blink" : ""
              }`}
            >
              // {isRed ? "RED_TEAM" : "BLUE_TEAM"} // {role.nameEn}
            </p>
          </div>

          <div
            className={`border-2 ${role.style.border} bg-gradient-to-b ${role.style.bgFrom} to-black p-6 mb-5 relative ${role.style.glow}`}
          >
            <div className={`absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 ${role.style.border}`} />
            <div className={`absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 ${role.style.border}`} />
            <div className={`absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 ${role.style.border}`} />
            <div className={`absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 ${role.style.border}`} />

            <div className="text-center mb-4">
              <Icon
                className={`w-16 h-16 ${role.style.textSoft} mx-auto mb-3 ${
                  isRed ? "anim-glitch" : ""
                }`}
              />
              <h2 className={`text-3xl font-bold ${role.style.text} mb-1 tracking-tight`}>
                {role.name}
              </h2>
              <p className={`font-mono text-xs ${role.style.textSoft}/80 tracking-[0.25em]`}>
                {role.nameEn}
              </p>
            </div>

            <div
              className={`border-t ${role.style.borderSoft} pt-4 space-y-3 text-sm ${role.style.textBright} leading-relaxed`}
            >
              <div>
                <div className="font-mono text-[10px] text-white/50 tracking-wider mb-1">
                  // IDENTITY
                </div>
                <p>{role.desc}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] text-white/50 tracking-wider mb-1">
                  // ABILITY
                </div>
                <p>{role.ability}</p>
              </div>
            </div>
          </div>

          <div className={`${role.style.bg} ${role.style.borderSoft} border p-3 mb-5`}>
            <div className={`font-mono text-[10px] ${role.style.textSoft} tracking-wider mb-1`}>
              VICTORY CONDITION
            </div>
            <p className={`text-sm ${role.style.textBright}`}>{role.objective}</p>
          </div>

          <button
            onClick={onClose}
            className={`w-full py-4 ${role.style.btnBg} ${role.style.btnHover} text-white font-semibold transition`}
          >
            {isRed ? "임무 시작 →" : "작전 시작 →"}
          </button>
        </div>
      )}
    </div>
  );
}
