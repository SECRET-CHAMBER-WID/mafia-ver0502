import { ChevronRight, Skull, User, Shield, FlaskConical } from "lucide-react";
import { ROLE_DEFS, ROLE_ORDER } from "../../config/roles.js";

/**
 * Landing screen with three entry points: Player, Admin, Test mode.
 * Pure presentational — invokes onPick(kind) where kind ∈ {"player","admin","test"}.
 */
export function SplashScreen({ onPick }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-10">
      <div className="max-w-sm w-full stagger">
        {/* Brand */}
        <div className="text-center mb-10 anim-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-cyan-400/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 anim-blink" />
            <span className="font-mono text-[10px] text-cyan-400/80 tracking-[0.3em]">
              SECURE CHANNEL
            </span>
          </div>
          <h1
            className="font-mono text-5xl font-extrabold tracking-tighter mb-3"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, #00ffd5 70%, #00ffd5 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.04em",
            }}
          >
            DEEP
            <br />
            NETWORK
          </h1>
          <div className="flex items-center justify-center gap-2 my-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-cyan-500/40" />
            <Skull className="w-3 h-3 text-cyan-400/60" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-cyan-500/40" />
          </div>
          <p className="font-mono text-xs text-cyan-300/70 tracking-[0.2em] mb-1">
            잠입자 색출 작전
          </p>
          <p className="text-white/40 text-[11px] italic">
            Find the moles. Save the network.
          </p>
        </div>

        {/* Role grid (informational) */}
        <div className="border border-white/10 bg-white/[0.02] backdrop-blur p-4 mb-6 anim-fade-up relative">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-cyan-400/60" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-cyan-400/60" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-cyan-400/60" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-cyan-400/60" />
          <div className="font-mono text-[10px] text-cyan-400/70 tracking-[0.25em] mb-2">
            // ROLES
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            {ROLE_ORDER.map((rid) => {
              const r = ROLE_DEFS[rid];
              const Icon = r.icon;
              return (
                <div
                  key={rid}
                  className={`flex items-center gap-1.5 px-2 py-1 border ${r.style.borderSoft}`}
                >
                  <Icon className={`w-3 h-3 ${r.style.textSoft}`} />
                  <span className={r.style.text}>{r.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <EntryButton
          onClick={() => onPick("player")}
          icon={User}
          label="PLAYER ACCESS"
          title="플레이어 입장"
          tone="cyan"
        />
        <EntryButton
          onClick={() => onPick("admin")}
          icon={Shield}
          label="ADMIN ACCESS"
          title="운영자 입장"
          tone="amber"
        />
        <EntryButton
          onClick={() => onPick("test")}
          icon={FlaskConical}
          label="TEST MODE"
          title="테스트 모드"
          tone="purple"
        />

        <p className="text-center text-white/30 text-[10px] mt-6 font-mono tracking-wider anim-fade-up">
          v2.0 · CONFIGURABLE · MULTI-ROLE
        </p>
      </div>
    </div>
  );
}

function EntryButton({ onClick, icon: Icon, label, title, tone }) {
  // Static class lookup — Tailwind purge requires literals
  const tones = {
    cyan: {
      border: "border-cyan-400/40",
      bg: "from-cyan-950/30",
      hoverBg: "hover:from-cyan-900/40",
      iconBorder: "border-cyan-400/50",
      iconText: "text-cyan-300",
      labelText: "text-cyan-400/70",
      chevron: "text-cyan-400",
    },
    amber: {
      border: "border-amber-500/40",
      bg: "from-amber-950/30",
      hoverBg: "hover:from-amber-900/40",
      iconBorder: "border-amber-500/50",
      iconText: "text-amber-300",
      labelText: "text-amber-400/70",
      chevron: "text-amber-400",
    },
    purple: {
      border: "border-purple-500/40",
      bg: "from-purple-950/20",
      hoverBg: "hover:from-purple-900/30",
      iconBorder: "border-purple-500/50",
      iconText: "text-purple-300",
      labelText: "text-purple-400/70",
      chevron: "text-purple-400",
    },
  };
  const t = tones[tone];
  return (
    <button
      onClick={onClick}
      className={`w-full mb-3 group relative overflow-hidden border ${t.border} bg-gradient-to-br ${t.bg} to-transparent ${t.hoverBg} transition-all anim-fade-up`}
    >
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 border ${t.iconBorder} flex items-center justify-center`}
          >
            <Icon className={`w-5 h-5 ${t.iconText}`} />
          </div>
          <div className="text-left">
            <div className={`font-mono text-[10px] ${t.labelText} tracking-[0.25em]`}>
              {label}
            </div>
            <div className="text-white font-semibold">{title}</div>
          </div>
        </div>
        <ChevronRight
          className={`w-5 h-5 ${t.chevron} group-hover:translate-x-1 transition-transform`}
        />
      </div>
    </button>
  );
}
