import { useEffect, useState } from "react";
import {
  Activity,
  Crown,
  LogOut,
  MessageSquare,
  Play,
  Settings,
  Shield,
} from "lucide-react";
import { TimerDisplay } from "../common/TimerDisplay.jsx";
import { AdminDashboard } from "./AdminDashboard.jsx";
import { AdminConfig } from "./AdminConfig.jsx";
import { AdminRoles } from "./AdminRoles.jsx";
import { AdminChat } from "./AdminChat.jsx";
import { AdminControl } from "./AdminControl.jsx";
import { AdminVotingMonitor } from "./AdminVotingMonitor.jsx";
import { ResultsView } from "../results/ResultsView.jsx";

const TABS = [
  { id: "dashboard", label: "대시보드", icon: Activity },
  { id: "config", label: "설정", icon: Settings },
  { id: "roles", label: "직업", icon: Crown, badgeKey: "rolesAssigned" },
  { id: "chat", label: "채팅", icon: MessageSquare, badgeKey: "chatCount" },
  { id: "control", label: "진행", icon: Play },
];

/**
 * Top-level admin layout: sticky header (with phase chip and timer), tab nav,
 * and the active tab's content. Voting/Results phases auto-switch the active
 * tab so the admin sees the relevant tools immediately.
 */
export function AdminScreen({
  myId,
  myName,
  gameState,
  config,
  players,
  roles,
  chat,
  votes,
  timer,
  onUpdateConfig,
  onStart,
  onAdvance,
  onEndVoting,
  onReset,
  onSendChat,
  onLeave,
  onStartTimer,
  onPauseTimer,
  onResumeTimer,
  onStopTimer,
}) {
  const [tab, setTab] = useState("dashboard");
  const phase = gameState?.phase || "lobby";
  const round = gameState?.round || 0;

  // Auto-switch to phase-relevant tab
  useEffect(() => {
    if (phase === "voting") setTab("voting");
    else if (phase === "results") setTab("results");
  }, [phase]);

  const badges = {
    rolesAssigned: Object.keys(roles).length || null,
    chatCount: chat.length || null,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-amber-500/30 px-4 py-2.5 flex items-center justify-between bg-black/40 backdrop-blur sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Shield className="w-4 h-4 text-amber-400" />
          <div>
            <div className="font-mono text-[10px] text-amber-400/70 tracking-wider">
              ADMIN CONSOLE
            </div>
            <div className="text-amber-300 text-sm font-bold">운영자</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {phase === "playing" && timer && <TimerDisplay timer={timer} compact />}
          <span className="font-mono text-[10px] text-white/50 tracking-wider px-2 py-1 border border-white/10">
            {phase === "lobby"
              ? "LOBBY"
              : phase === "playing"
                ? `R0${round}`
                : phase === "voting"
                  ? "VOTING"
                  : "RESULTS"}
          </span>
          <button onClick={onLeave} className="text-white/40 hover:text-white/80">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <nav className="border-b border-white/10 flex bg-black/30 overflow-x-auto">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          const badge = t.badgeKey ? badges[t.badgeKey] : null;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 min-w-[72px] px-2 py-2.5 flex flex-col items-center gap-1 border-b-2 transition-all ${
                active
                  ? "border-amber-400 bg-amber-400/5 text-amber-300"
                  : "border-transparent text-white/50 hover:text-white/80"
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {badge && (
                  <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-1 bg-rose-500 text-white text-[9px] flex items-center justify-center rounded-full font-mono font-bold">
                    {badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium tracking-wider">{t.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="flex-1 overflow-y-auto">
        {tab === "dashboard" && (
          <AdminDashboard
            phase={phase}
            round={round}
            players={players}
            roles={roles}
            votes={votes}
            config={config}
            timer={timer}
          />
        )}
        {tab === "config" && (
          <AdminConfig
            config={config}
            onUpdate={onUpdateConfig}
            phase={phase}
            playerCount={players.length}
          />
        )}
        {tab === "roles" && (
          <AdminRoles players={players} roles={roles} phase={phase} config={config} />
        )}
        {tab === "chat" && (
          <AdminChat
            chat={chat}
            myId={myId}
            myName={myName}
            onSend={onSendChat}
            phase={phase}
          />
        )}
        {tab === "control" && (
          <AdminControl
            phase={phase}
            round={round}
            players={players}
            votes={votes}
            config={config}
            timer={timer}
            onStart={onStart}
            onAdvance={onAdvance}
            onEndVoting={onEndVoting}
            onReset={onReset}
            onStartTimer={onStartTimer}
            onPauseTimer={onPauseTimer}
            onResumeTimer={onResumeTimer}
            onStopTimer={onStopTimer}
          />
        )}
        {tab === "voting" && phase === "voting" && (
          <AdminVotingMonitor
            players={players}
            votes={votes}
            config={config}
            onEndVoting={onEndVoting}
          />
        )}
        {tab === "results" && phase === "results" && (
          <ResultsView
            myId={myId}
            players={players}
            roles={roles}
            votes={votes}
            config={config}
            isAdmin={true}
          />
        )}
      </div>
    </div>
  );
}
