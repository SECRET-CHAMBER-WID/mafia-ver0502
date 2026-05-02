import { useMemo } from "react";
import { Lock } from "lucide-react";
import { ROLE_DEFS, ROLE_ORDER } from "../../config/roles.js";
import { shortId } from "../../lib/utils.js";

/**
 * Roles tab — admin-only view of who has been assigned which role.
 * Before the game starts, shows the planned composition. After it starts,
 * shows the actual assignment grouped by role.
 */
export function AdminRoles({ players, roles, phase, config }) {
  const grouped = useMemo(() => {
    const g = {};
    ROLE_ORDER.forEach((rid) => (g[rid] = []));
    players.forEach((p) => {
      const r = roles[p.id];
      if (r && g[r]) g[r].push(p);
    });
    return g;
  }, [players, roles]);

  return (
    <div className="px-5 py-5">
      <div className="text-center mb-4 anim-fade-up">
        <div className="font-mono text-[10px] text-amber-400/80 tracking-[0.3em] mb-2">
          // CLASSIFIED_INTEL
        </div>
        <h2 className="text-xl font-bold text-amber-300 mb-1">직업 배정 현황</h2>
        <p className="text-white/40 text-xs">운영자만 볼 수 있는 기밀 정보</p>
      </div>

      {phase === "lobby" ? (
        <PreGameComposition config={config} />
      ) : (
        <AssignedRoles grouped={grouped} />
      )}
    </div>
  );
}

function PreGameComposition({ config }) {
  return (
    <div className="border border-white/10 bg-white/[0.02] py-12 text-center">
      <Lock className="w-8 h-8 text-white/30 mx-auto mb-3" />
      <p className="text-white/50 text-sm mb-1">아직 게임 시작 전</p>
      <p className="text-white/30 text-xs">
        게임 시작 시 설정에 따라 자동 배정됩니다
      </p>
      <div className="mt-4 inline-flex flex-wrap justify-center gap-1.5 px-4">
        {ROLE_ORDER.map((rid) => {
          const role = ROLE_DEFS[rid];
          const count = config.roleCounts[rid] || 0;
          if (count === 0) return null;
          return (
            <span
              key={rid}
              className={`px-2 py-0.5 border ${role.style.borderSoft} ${role.style.bg} ${role.style.text} font-mono text-[10px]`}
            >
              {role.name} ×{count}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function AssignedRoles({ grouped }) {
  return (
    <div className="space-y-3 stagger">
      {ROLE_ORDER.map((rid) => {
        const role = ROLE_DEFS[rid];
        const list = grouped[rid] || [];
        if (list.length === 0) return null;
        const Icon = role.icon;
        const isRed = role.team === "red";

        return (
          <div
            key={rid}
            className={`border-2 ${role.style.border} bg-gradient-to-r ${role.style.bgFrom} to-transparent p-4 anim-fade-up ${
              isRed ? role.style.glow : ""
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-11 h-11 border ${role.style.border} ${role.style.bg} flex items-center justify-center`}
              >
                <Icon className={`w-5 h-5 ${role.style.textSoft}`} />
              </div>
              <div className="flex-1">
                <div className={`font-mono text-[10px] ${role.style.textSoft} tracking-[0.2em]`}>
                  {role.nameEn} · {list.length}명
                </div>
                <div className={`text-xl font-bold ${role.style.text}`}>{role.name}</div>
              </div>
            </div>
            <div className="space-y-1 pl-2">
              {list.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between py-1 px-2 bg-black/40 border border-white/5"
                >
                  <span className="text-white text-sm font-medium">{p.name}</span>
                  <span className="font-mono text-[10px] text-white/40">
                    ID:{shortId(p.id)}
                  </span>
                </div>
              ))}
            </div>
            <div
              className={`mt-3 pt-2 border-t ${role.style.borderSoft} text-[11px] ${role.style.textBright}/80 italic`}
            >
              {role.ability}
            </div>
          </div>
        );
      })}
    </div>
  );
}
