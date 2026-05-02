import { LogOut } from "lucide-react";
import { ROLE_DEFS } from "../../config/roles.js";
import { TimerDisplay } from "../common/TimerDisplay.jsx";

/**
 * Sticky top bar shown on all player screens (lobby, game, voting, results).
 * Displays the player's name, their role chip (during/after game), the live
 * timer, and a logout button.
 */
export function PlayerHeader({ myName, myRole, phase, timer, onLeave }) {
  const role = myRole ? ROLE_DEFS[myRole] : null;
  const isMafia = myRole === "mafia";
  const showRole = phase !== "lobby" && role;
  const Icon = role?.icon;

  return (
    <header className="border-b border-white/10 px-4 py-2.5 flex items-center justify-between bg-black/40 backdrop-blur sticky top-0 z-20">
      <div className="flex items-center gap-3">
        <div
          className={`w-2 h-2 rounded-full ${
            isMafia && showRole ? "bg-rose-400" : "bg-cyan-400"
          } anim-blink`}
        />
        <div>
          <div className="font-mono text-[10px] text-white/40 tracking-wider">YOU</div>
          <div className="text-white text-sm font-semibold">{myName}</div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {phase === "playing" && timer && <TimerDisplay timer={timer} compact />}
        {showRole && (
          <div
            className={`px-2 py-1 border text-[10px] font-mono font-bold tracking-[0.15em] flex items-center gap-1 ${role.style.borderHard} ${role.style.text} ${role.style.bg}`}
          >
            <Icon className="w-3 h-3" />
            {role.nameEn}
          </div>
        )}
        <button onClick={onLeave} className="text-white/40 hover:text-white/80 transition">
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
