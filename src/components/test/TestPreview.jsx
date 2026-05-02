import { useMemo, useState } from "react";
import { ChevronLeft, FlaskConical } from "lucide-react";
import { ROLE_DEFS } from "../../config/roles.js";
import {
  MOCK_PLAYERS,
  MOCK_ROLES,
  MOCK_CHAT,
  MOCK_VOTES,
  MOCK_CONFIG,
} from "../../lib/mockData.js";
import { AdminScreen } from "../admin/AdminScreen.jsx";
import { PlayerScreen } from "../player/PlayerScreen.jsx";
import { RoleRevealOverlay } from "../player/RoleRevealOverlay.jsx";

/**
 * Renders the requested view (admin or any role) with mock data.
 * For role views, adds a phase switcher so you can preview lobby/playing/voting/results.
 *
 * All onSomething handlers are no-ops since this is preview-only.
 */
export function TestPreview({ view, onBack }) {
  const myPlayerId = useMemo(() => {
    if (view === "admin") return "admin-test";
    const found = Object.entries(MOCK_ROLES).find(([, role]) => role === view);
    return found ? found[0] : "tp4";
  }, [view]);

  const myName =
    view === "admin"
      ? "운영자(테스트)"
      : MOCK_PLAYERS.find((p) => p.id === myPlayerId)?.name || "테스터";
  const myRole = view === "admin" ? null : view;

  const mockTimer = {
    startedAt: Date.now() - 60000,
    durationSec: 300,
    paused: false,
    pausedRemaining: null,
  };
  const mockState = {
    phase: "playing",
    round: 2,
    startedAt: Date.now() - 600000,
  };

  const noop = () => {};
  const noopAsync = async () => {};

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-purple-900/40 border-b border-purple-500/40 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FlaskConical className="w-3.5 h-3.5 text-purple-300" />
          <span className="font-mono text-[10px] text-purple-300 tracking-[0.2em]">
            TEST MODE ·{" "}
            {view === "admin"
              ? "ADMIN VIEW"
              : `${ROLE_DEFS[view]?.name || view} VIEW`}
          </span>
        </div>
        <button
          onClick={onBack}
          className="font-mono text-[10px] text-purple-300/80 hover:text-purple-200 tracking-wider flex items-center gap-1"
        >
          <ChevronLeft className="w-3 h-3" /> MENU
        </button>
      </div>

      {view === "admin" ? (
        <AdminScreen
          myId="admin-test"
          myName={myName}
          gameState={mockState}
          config={MOCK_CONFIG}
          players={MOCK_PLAYERS}
          roles={MOCK_ROLES}
          chat={MOCK_CHAT}
          votes={MOCK_VOTES}
          timer={mockTimer}
          onUpdateConfig={noopAsync}
          onStart={noop}
          onAdvance={noop}
          onEndVoting={noop}
          onReset={noop}
          onSendChat={noop}
          onLeave={onBack}
          onStartTimer={noop}
          onPauseTimer={noop}
          onResumeTimer={noop}
          onStopTimer={noop}
        />
      ) : (
        <TestPlayerView
          myId={myPlayerId}
          myName={myName}
          myRole={myRole}
          gameState={mockState}
          config={MOCK_CONFIG}
          players={MOCK_PLAYERS}
          roles={MOCK_ROLES}
          chat={MOCK_CHAT}
          votes={MOCK_VOTES}
          timer={mockTimer}
          onLeave={onBack}
        />
      )}
    </div>
  );
}

function TestPlayerView({
  myId,
  myName,
  myRole,
  gameState,
  config,
  players,
  roles,
  chat,
  votes,
  timer,
  onLeave,
}) {
  const [phase, setPhase] = useState(gameState.phase);
  const [showRoleCard, setShowRoleCard] = useState(false);

  return (
    <div className="flex-1 flex flex-col">
      <div className="bg-black/60 border-b border-white/10 px-4 py-2 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] text-white/50 tracking-wider">PHASE:</span>
        {["lobby", "playing", "voting", "results"].map((p) => (
          <button
            key={p}
            onClick={() => setPhase(p)}
            className={`px-2 py-0.5 font-mono text-[10px] tracking-wider transition ${
              phase === p
                ? "bg-purple-500/30 border border-purple-400 text-purple-200"
                : "border border-white/10 text-white/40 hover:text-white/70"
            }`}
          >
            {p.toUpperCase()}
          </button>
        ))}
        <button
          onClick={() => setShowRoleCard(true)}
          className="ml-auto px-2 py-0.5 font-mono text-[10px] tracking-wider border border-purple-400/40 text-purple-300 hover:bg-purple-500/10"
        >
          🎭 ROLE CARD
        </button>
      </div>

      {showRoleCard && (
        <RoleRevealOverlay
          role={myRole}
          myName={myName}
          onClose={() => setShowRoleCard(false)}
        />
      )}

      <PlayerScreen
        myId={myId}
        myName={myName}
        myRole={myRole}
        gameState={{ ...gameState, phase }}
        config={config}
        players={players}
        chat={chat}
        roles={roles}
        votes={votes}
        timer={timer}
        onSendChat={() => {}}
        onSubmitVote={() => {}}
        onLeave={onLeave}
      />
    </div>
  );
}
