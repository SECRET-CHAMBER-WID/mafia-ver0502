import { PlayerHeader } from "./PlayerHeader.jsx";
import { PlayerLobby } from "./PlayerLobby.jsx";
import { PlayerGame } from "./PlayerGame.jsx";
import { PlayerVoting } from "./PlayerVoting.jsx";
import { ResultsView } from "../results/ResultsView.jsx";

/**
 * Top-level container for the player experience.
 * Routes to the right sub-screen based on game phase.
 *
 * Phase transitions:
 *   lobby   -> playing   (admin starts game)
 *   playing -> voting    (admin advances past round 4)
 *   voting  -> results   (admin closes voting)
 *   results -> lobby     (admin resets)
 */
export function PlayerScreen({
  myId,
  myName,
  myRole,
  gameState,
  config,
  players,
  chat,
  roles,
  votes,
  timer,
  onSendChat,
  onSubmitVote,
  onLeave,
}) {
  const phase = gameState?.phase || "lobby";

  return (
    <div className="min-h-screen flex flex-col">
      <PlayerHeader
        myName={myName}
        myRole={myRole}
        phase={phase}
        timer={timer}
        onLeave={onLeave}
      />

      {phase === "lobby" && (
        <PlayerLobby
          players={players}
          myId={myId}
          totalPlayers={config.totalPlayers}
        />
      )}
      {phase === "playing" && (
        <PlayerGame
          round={gameState.round}
          gameStartedAt={gameState.startedAt}
          myId={myId}
          myName={myName}
          myRole={myRole}
          players={players}
          chat={chat}
          onSendChat={onSendChat}
        />
      )}
      {phase === "voting" && (
        <PlayerVoting
          myId={myId}
          myName={myName}
          myRole={myRole}
          players={players}
          chat={chat}
          votes={votes}
          config={config}
          onSendChat={onSendChat}
          onSubmitVote={onSubmitVote}
        />
      )}
      {phase === "results" && (
        <ResultsView
          myId={myId}
          players={players}
          roles={roles}
          votes={votes}
          config={config}
          isAdmin={false}
        />
      )}
    </div>
  );
}
