import { AlertCircle, ArrowLeft, ChevronRight, FlaskConical, Shield } from "lucide-react";
import { ROLE_DEFS, ROLE_ORDER } from "../../config/roles.js";

/**
 * Test mode landing screen — picks which view to preview.
 * Calls onPick("admin") or onPick(roleId) where roleId is a key of ROLE_DEFS.
 */
export function TestMenu({ onPick, onBack }) {
  return (
    <div className="min-h-screen flex flex-col px-6 py-8">
      <button
        onClick={onBack}
        className="self-start flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="font-mono text-xs tracking-wider">EXIT TEST</span>
      </button>

      <div className="max-w-sm w-full mx-auto flex-1">
        <div className="text-center mb-8 anim-fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-purple-400/30 mb-4">
            <FlaskConical className="w-3 h-3 text-purple-400" />
            <span className="font-mono text-[10px] text-purple-400/80 tracking-[0.3em]">
              TEST_PREVIEW
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">화면 미리보기</h2>
          <p className="text-white/50 text-sm">
            각 직업/운영자 화면을 실제 데이터 없이 확인할 수 있습니다.
          </p>
        </div>

        <div className="space-y-2 stagger mb-6">
          <TestMenuItem
            onClick={() => onPick("admin")}
            icon={Shield}
            title="운영자 화면"
            subtitle="ADMIN CONSOLE / 모든 탭 + 설정 + 타이머"
            tone={{
              border: "border-amber-500/40",
              icon: "text-amber-400",
              text: "text-amber-300",
              chevron: "text-amber-400",
            }}
          />
          {ROLE_ORDER.map((rid) => {
            const r = ROLE_DEFS[rid];
            return (
              <TestMenuItem
                key={rid}
                onClick={() => onPick(rid)}
                icon={r.icon}
                title={`${r.name} 화면`}
                subtitle={`${r.nameEn} / ${r.team === "red" ? "RED TEAM" : "BLUE TEAM"}`}
                tone={{
                  border: r.style.borderSoft,
                  icon: r.style.textSoft,
                  text: r.style.text,
                  chevron: r.style.textSoft,
                }}
              />
            );
          })}
        </div>

        <div className="border border-white/10 bg-white/[0.02] p-3 text-[11px] text-white/50 leading-relaxed">
          <div className="flex gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-purple-400 flex-shrink-0 mt-0.5" />
            <p>
              테스트 모드는 mock 데이터로 작동합니다. 실제 게임 상태에는 영향을 주지 않습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestMenuItem({ onClick, icon: Icon, title, subtitle, tone }) {
  return (
    <button
      onClick={onClick}
      className={`w-full anim-fade-up group border ${tone.border} bg-white/[0.02] hover:bg-white/[0.05] transition-all`}
    >
      <div className="px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 border ${tone.border} flex items-center justify-center`}>
            <Icon className={`w-4 h-4 ${tone.icon}`} />
          </div>
          <div className="text-left">
            <div className={`text-sm font-semibold ${tone.text}`}>{title}</div>
            <div className="font-mono text-[9px] text-white/40 tracking-wider">{subtitle}</div>
          </div>
        </div>
        <ChevronRight
          className={`w-4 h-4 ${tone.chevron} group-hover:translate-x-1 transition-transform`}
        />
      </div>
    </button>
  );
}
