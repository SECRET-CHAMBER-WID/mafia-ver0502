import { useEffect, useState } from "react";
import { Check, Loader2, Lock, Minus, Plus } from "lucide-react";
import { ROLE_DEFS, ROLE_ORDER } from "../../config/roles.js";
import {
  MIN_PLAYERS,
  MAX_PLAYERS,
  MIN_TIMER_SEC,
  MAX_TIMER_SEC,
} from "../../config/constants.js";
import { fmtTime } from "../../lib/utils.js";

/**
 * Game configuration tab. Controls total player count, per-role counts, and
 * default round timer duration. Locked once the game has started.
 *
 * Validation: sum(roleCounts) must equal totalPlayers before save is enabled.
 */
export function AdminConfig({ config, onUpdate, phase, playerCount }) {
  const [draft, setDraft] = useState(config);
  const [saving, setSaving] = useState(false);
  const [savedTick, setSavedTick] = useState(0);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  const totalAssigned = Object.values(draft.roleCounts).reduce((a, b) => a + b, 0);
  const matches = totalAssigned === draft.totalPlayers;
  const locked = phase !== "lobby";
  const dirty = JSON.stringify(draft) !== JSON.stringify(config);

  function updateTotal(delta) {
    if (locked) return;
    setDraft((d) => ({
      ...d,
      totalPlayers: Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, d.totalPlayers + delta)),
    }));
  }
  function updateRole(rid, delta) {
    if (locked) return;
    setDraft((d) => ({
      ...d,
      roleCounts: {
        ...d.roleCounts,
        [rid]: Math.max(0, (d.roleCounts[rid] || 0) + delta),
      },
    }));
  }
  function updateTimer(delta) {
    setDraft((d) => ({
      ...d,
      defaultTimerSec: Math.max(MIN_TIMER_SEC, Math.min(MAX_TIMER_SEC, d.defaultTimerSec + delta)),
    }));
  }

  async function save() {
    setSaving(true);
    await onUpdate(draft);
    setSaving(false);
    setSavedTick((t) => t + 1);
  }

  return (
    <div className="px-5 py-5 space-y-4">
      <div className="anim-fade-up">
        <div className="font-mono text-[10px] text-amber-400/70 tracking-[0.3em] mb-2">
          // GAME_CONFIG
        </div>
        <h2 className="text-lg font-bold text-white mb-1">게임 설정</h2>
        <p className="text-white/50 text-xs">
          총 인원과 직업 구성을 설정하세요. 게임 시작 후엔 변경 불가.
        </p>
      </div>

      {locked && (
        <div className="border border-amber-500/40 bg-amber-500/10 p-3 flex gap-2 anim-fade-up">
          <Lock className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-mono text-[10px] text-amber-300 tracking-wider mb-1">
              CONFIG_LOCKED
            </p>
            <p className="text-amber-100/80 text-xs">
              게임이 진행 중이어서 설정을 변경할 수 없습니다. 강제 초기화 후 변경 가능합니다.
            </p>
          </div>
        </div>
      )}

      {/* Total players control */}
      <div className="border border-white/10 bg-white/[0.02] p-4 anim-fade-up">
        <div className="font-mono text-[10px] text-white/50 tracking-[0.25em] mb-2">
          // TOTAL_PLAYERS
        </div>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-white">
              {draft.totalPlayers}
              <span className="text-base text-white/40 ml-1">명</span>
            </div>
            <div className="text-white/40 text-xs">현재 접속: {playerCount}명</div>
          </div>
          <div className="flex items-center gap-2">
            <StepBtn
              onClick={() => updateTotal(-1)}
              disabled={locked || draft.totalPlayers <= MIN_PLAYERS}
              icon={Minus}
            />
            <StepBtn
              onClick={() => updateTotal(1)}
              disabled={locked || draft.totalPlayers >= MAX_PLAYERS}
              icon={Plus}
            />
          </div>
        </div>
        <div className="text-white/30 text-[10px] font-mono mt-2">
          RANGE: {MIN_PLAYERS} - {MAX_PLAYERS}
        </div>
      </div>

      {/* Role composition */}
      <div className="border border-white/10 bg-white/[0.02] anim-fade-up">
        <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
          <span className="font-mono text-[10px] text-white/50 tracking-[0.25em]">
            // ROLE_COMPOSITION
          </span>
          <span
            className={`font-mono text-[10px] tracking-wider ${
              matches ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {totalAssigned} / {draft.totalPlayers} {matches ? "✓" : "⚠"}
          </span>
        </div>
        <div className="divide-y divide-white/5">
          {ROLE_ORDER.map((rid) => {
            const role = ROLE_DEFS[rid];
            const Icon = role.icon;
            const count = draft.roleCounts[rid] || 0;
            return (
              <div key={rid} className="px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className={`w-9 h-9 border ${role.style.borderSoft} ${role.style.bg} flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon className={`w-4 h-4 ${role.style.textSoft}`} />
                  </div>
                  <div className="min-w-0">
                    <div className={`text-sm font-semibold ${role.style.text}`}>
                      {role.name}
                    </div>
                    <div className="font-mono text-[9px] text-white/40 tracking-wider truncate">
                      {role.team === "red" ? "RED TEAM" : "BLUE TEAM"}
                      {role.voteWeight > 1 && ` · ×${role.voteWeight} VOTE`}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <StepBtn
                    onClick={() => updateRole(rid, -1)}
                    disabled={locked || count <= 0}
                    icon={Minus}
                    small
                  />
                  <div
                    className={`w-8 text-center font-mono text-lg font-bold ${
                      count > 0 ? role.style.text : "text-white/30"
                    }`}
                  >
                    {count}
                  </div>
                  <StepBtn
                    onClick={() => updateRole(rid, 1)}
                    disabled={locked}
                    icon={Plus}
                    small
                  />
                </div>
              </div>
            );
          })}
        </div>
        {!matches && (
          <div className="px-4 py-2.5 bg-rose-500/10 border-t border-rose-500/30">
            <p className="font-mono text-[10px] text-rose-300">
              ⚠ 직업 합계({totalAssigned})와 총 인원({draft.totalPlayers})이 일치해야 합니다.
            </p>
          </div>
        )}
      </div>

      {/* Default timer */}
      <div className="border border-white/10 bg-white/[0.02] p-4 anim-fade-up">
        <div className="font-mono text-[10px] text-white/50 tracking-[0.25em] mb-2">
          // DEFAULT_ROUND_TIMER
        </div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-2xl font-bold text-white font-mono">
              {fmtTime(draft.defaultTimerSec)}
            </div>
            <div className="text-white/40 text-xs">라운드 진행 시 자동 시작</div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateTimer(-30)}
              disabled={draft.defaultTimerSec <= MIN_TIMER_SEC}
              className="px-3 h-10 border border-white/15 hover:border-amber-400/50 hover:bg-amber-400/5 disabled:opacity-30 text-white text-xs font-mono"
            >
              -30s
            </button>
            <button
              onClick={() => updateTimer(30)}
              disabled={draft.defaultTimerSec >= MAX_TIMER_SEC}
              className="px-3 h-10 border border-white/15 hover:border-amber-400/50 hover:bg-amber-400/5 disabled:opacity-30 text-white text-xs font-mono"
            >
              +30s
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {[60, 180, 300, 480, 600].map((sec) => (
            <button
              key={sec}
              onClick={() => setDraft((d) => ({ ...d, defaultTimerSec: sec }))}
              className={`px-2.5 py-1 border font-mono text-[10px] tracking-wider transition ${
                draft.defaultTimerSec === sec
                  ? "border-amber-400 bg-amber-400/10 text-amber-300"
                  : "border-white/15 text-white/50 hover:text-white/80"
              }`}
            >
              {fmtTime(sec)}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={save}
        disabled={!dirty || !matches || saving}
        className={`w-full py-4 font-bold transition flex items-center justify-center gap-2 anim-fade-up ${
          dirty && matches && !saving
            ? "bg-amber-400 text-black hover:bg-amber-300"
            : "bg-white/5 text-white/30 cursor-not-allowed"
        }`}
      >
        {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
        {saving ? "저장 중..." : dirty ? (matches ? "설정 저장" : "구성 검증 실패") : "저장됨"}
      </button>
      {savedTick > 0 && !dirty && (
        <p className="text-center text-emerald-400 font-mono text-[10px] tracking-wider anim-fade-in">
          ✓ 설정이 모든 기기에 적용되었습니다
        </p>
      )}
    </div>
  );
}

function StepBtn({ onClick, disabled, icon: Icon, small = false }) {
  const size = small ? "w-8 h-8" : "w-10 h-10";
  const iconSize = small ? "w-3.5 h-3.5" : "w-4 h-4";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${size} border border-white/15 hover:border-amber-400/50 hover:bg-amber-400/5 disabled:opacity-30 disabled:cursor-not-allowed text-white flex items-center justify-center`}
    >
      <Icon className={iconSize} />
    </button>
  );
}
