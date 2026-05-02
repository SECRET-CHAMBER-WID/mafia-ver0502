import { useEffect, useState } from "react";
import {
  PLAYER_PIN,
  ADMIN_PIN,
  TEST_PIN,
  PERSONAL_KEYS as M,
  SHARED_KEYS as K,
  DEFAULT_CONFIG,
} from "./config/constants.js";
import { getKey, setKey } from "./lib/storage.js";
import { genId } from "./lib/utils.js";
import { useGameState } from "./hooks/useGameState.js";
import { createGameActions } from "./hooks/useGameActions.js";
import { BackgroundFX } from "./components/common/BackgroundFX.jsx";
import { LoadingScreen } from "./components/common/LoadingScreen.jsx";
import { SplashScreen } from "./components/auth/SplashScreen.jsx";
import { PinScreen } from "./components/auth/PinScreen.jsx";
import { NameEntryScreen } from "./components/auth/NameEntryScreen.jsx";
import { TestModeScreen } from "./components/test/TestModeScreen.jsx";
import { PlayerScreen } from "./components/player/PlayerScreen.jsx";
import { AdminScreen } from "./components/admin/AdminScreen.jsx";

/**
 * Top-level router. Routes:
 *   loading -> waiting for identity bootstrap
 *   splash  -> pick player/admin/test
 *   pin     -> 4-digit PIN entry
 *   name    -> player nickname entry (player-only, after PIN)
 *   test    -> Test Mode preview
 *   game    -> live player UI (lobby/playing/voting/results)
 *   admin   -> live admin console
 *
 * Identity (myId) is generated once and persisted per device. The user's
 * authenticated role and chosen name are also persisted so reloads return
 * straight to their seat.
 */
export default function App() {
  const [route, setRoute] = useState("loading");
  const [pinFor, setPinFor] = useState(null);
  const [myId, setMyId] = useState(null);
  const [myName, setMyName] = useState("");
  const [authedAs, setAuthedAs] = useState(null);

  const isPolling = route === "game" || route === "admin";
  const state = useGameState(isPolling);

  // ---------- Bootstrap identity on first render ----------
  useEffect(() => {
    (async () => {
      // Persistent device id
      let id = await getKey(M.id, false);
      if (!id) {
        id = genId();
        await setKey(M.id, id, false);
      }
      setMyId(id);

      // Initialize default game config if none exists
      const cfg = await getKey(K.config);
      if (!cfg) await setKey(K.config, DEFAULT_CONFIG);

      // Restore previous session if user reloaded mid-game
      const auth = await getKey(M.auth, false);
      const name = await getKey(M.name, false);
      if (auth) setAuthedAs(auth);
      if (name) setMyName(name);

      if (auth === "admin") setRoute("admin");
      else if (auth === "player" && name) setRoute("game");
      else setRoute("splash");
    })();
  }, []);

  // ---------- Build action handlers from current state ----------
  const actions = createGameActions({
    myId,
    myName,
    authedAs,
    gameState: state.gameState,
    config: state.config,
    timer: state.timer,
    players: state.players,
  });

  // ---------- Auth handlers ----------
  function handlePickRole(kind) {
    setPinFor(kind);
    setRoute("pin");
  }

  async function handlePinSuccess(kind) {
    if (kind === "test") {
      setRoute("test");
      return;
    }
    setAuthedAs(kind);
    await setKey(M.auth, kind, false);
    if (kind === "admin") {
      setMyName("운영자");
      await setKey(M.name, "운영자", false);
      setRoute("admin");
    } else {
      const existing = await getKey(M.name, false);
      if (existing) {
        setMyName(existing);
        setRoute("game");
      } else {
        setRoute("name");
      }
    }
  }

  async function handleNameSubmit(name) {
    const result = await actions.joinAsPlayer(name);
    if (result.ok) {
      setMyName(name.trim());
      setRoute("game");
    }
    return result;
  }

  async function handleLeave() {
    await actions.leave();
    setAuthedAs(null);
    setMyName("");
    setRoute("splash");
  }

  // ---------- Render ----------
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <BackgroundFX />

      <div className="relative z-10 min-h-screen">
        {route === "loading" && <LoadingScreen />}

        {route === "splash" && <SplashScreen onPick={handlePickRole} />}

        {route === "pin" && (
          <PinScreen
            kind={pinFor}
            expected={
              pinFor === "admin"
                ? ADMIN_PIN
                : pinFor === "test"
                  ? TEST_PIN
                  : PLAYER_PIN
            }
            onSuccess={() => handlePinSuccess(pinFor)}
            onBack={() => setRoute("splash")}
          />
        )}

        {route === "test" && <TestModeScreen onBack={() => setRoute("splash")} />}

        {route === "name" && (
          <NameEntryScreen onSubmit={handleNameSubmit} onBack={handleLeave} />
        )}

        {route === "game" && authedAs === "player" && (
          <PlayerScreen
            myId={myId}
            myName={myName}
            myRole={state.roles[myId]}
            gameState={state.gameState}
            config={state.config}
            players={state.players}
            chat={state.chat}
            roles={state.roles}
            votes={state.votes}
            timer={state.timer}
            onSendChat={actions.sendChat}
            onSubmitVote={actions.submitVote}
            onLeave={handleLeave}
          />
        )}

        {route === "admin" && authedAs === "admin" && (
          <AdminScreen
            myId={myId}
            myName={myName}
            gameState={state.gameState}
            config={state.config}
            players={state.players}
            roles={state.roles}
            chat={state.chat}
            votes={state.votes}
            timer={state.timer}
            onUpdateConfig={actions.updateConfig}
            onStart={actions.startGame}
            onAdvance={actions.advanceRound}
            onEndVoting={actions.endVoting}
            onReset={actions.resetGame}
            onSendChat={actions.sendChat}
            onLeave={handleLeave}
            onStartTimer={actions.startTimer}
            onPauseTimer={actions.pauseTimer}
            onResumeTimer={actions.resumeTimer}
            onStopTimer={actions.stopTimer}
          />
        )}
      </div>
    </div>
  );
}
