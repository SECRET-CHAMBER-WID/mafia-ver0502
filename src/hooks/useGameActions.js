import { getKey, setKey, delKey } from "../lib/storage.js";
import {
  SHARED_KEYS as K,
  PERSONAL_KEYS as M,
  TOTAL_ROUNDS,
} from "../config/constants.js";
import { genId } from "../lib/utils.js";

/**
 * Returns a handlers object closed over the current identity (myId, myName, authedAs)
 * and live state references. We intentionally pass live state via refs/closures so the
 * caller can pass fresh values without rebuilding the handlers each render.
 *
 * All handlers persist to storage. Updates propagate to other devices via the polling
 * loop in useGameState.
 */
export function createGameActions({ myId, myName, authedAs, gameState, config, timer, players }) {
  // --------- Identity / lifecycle ---------

  async function joinAsPlayer(name) {
    const trimmed = name.trim();
    if (!trimmed) return { ok: false, msg: "이름을 입력하세요." };

    const cfg = (await getKey(K.config)) || config;
    const current = (await getKey(K.players)) || [];
    const state = (await getKey(K.state)) || { phase: "lobby", round: 0 };
    const existing = current.find((p) => p.id === myId);

    if (!existing) {
      if (state.phase !== "lobby") return { ok: false, msg: "게임이 이미 진행 중입니다." };
      if (current.length >= cfg.totalPlayers) return { ok: false, msg: "정원이 가득 찼습니다." };
      if (current.find((p) => p.name === trimmed)) {
        return { ok: false, msg: "이미 사용 중인 이름입니다." };
      }
      current.push({ id: myId, name: trimmed, joinedAt: Date.now() });
      await setKey(K.players, current);
    } else {
      existing.name = trimmed;
      await setKey(K.players, current);
    }
    await setKey(M.name, trimmed, false);
    return { ok: true };
  }

  async function leave() {
    if (authedAs === "player" && myId) {
      const current = (await getKey(K.players)) || [];
      const state = (await getKey(K.state)) || { phase: "lobby" };
      // Only allow leaving (and removing self from roster) during lobby
      if (state.phase === "lobby") {
        await setKey(K.players, current.filter((p) => p.id !== myId));
      }
    }
    await delKey(M.auth, false);
    await delKey(M.name, false);
  }

  // --------- Admin actions ---------

  async function updateConfig(newConfig) {
    await setKey(K.config, newConfig);
  }

  async function startGame() {
    const totalRoles = Object.values(config.roleCounts).reduce((a, b) => a + b, 0);
    if (players.length !== config.totalPlayers || totalRoles !== config.totalPlayers) {
      return { ok: false, msg: "구성이 일치하지 않습니다." };
    }

    // Build a flat list of role IDs based on configured counts, then shuffle
    // and assign one to each player.
    const roleList = [];
    Object.entries(config.roleCounts).forEach(([roleId, count]) => {
      for (let i = 0; i < count; i++) roleList.push(roleId);
    });
    const shuffled = [...players].sort(() => Math.random() - 0.5);
    const newRoles = {};
    shuffled.forEach((p, i) => {
      newRoles[p.id] = roleList[i];
    });

    await setKey(K.roles, newRoles);
    await setKey(K.chat, []);
    await setKey(K.votes, {});
    await setKey(K.timer, null);
    await setKey(K.state, {
      phase: "playing",
      round: 1,
      startedAt: Date.now(),
    });
    return { ok: true };
  }

  async function advanceRound() {
    if (gameState.round < TOTAL_ROUNDS) {
      await setKey(K.state, { ...gameState, round: gameState.round + 1 });
      // Auto-start round timer with default duration
      if (config.defaultTimerSec > 0) {
        await setKey(K.timer, {
          startedAt: Date.now(),
          durationSec: config.defaultTimerSec,
          paused: false,
          pausedRemaining: null,
        });
      }
    } else {
      await setKey(K.state, { ...gameState, phase: "voting" });
      await setKey(K.timer, null);
    }
  }

  async function endVoting() {
    await setKey(K.state, { ...gameState, phase: "results" });
    await setKey(K.timer, null);
  }

  async function resetGame() {
    await setKey(K.state, { phase: "lobby", round: 0 });
    await setKey(K.players, []);
    await setKey(K.roles, {});
    await setKey(K.chat, []);
    await setKey(K.votes, {});
    await setKey(K.timer, null);
  }

  // --------- Timer actions ---------

  async function startTimer(durationSec) {
    await setKey(K.timer, {
      startedAt: Date.now(),
      durationSec,
      paused: false,
      pausedRemaining: null,
    });
  }

  async function pauseTimer() {
    if (!timer || timer.paused) return;
    const elapsed = Math.floor((Date.now() - timer.startedAt) / 1000);
    const remaining = Math.max(0, timer.durationSec - elapsed);
    await setKey(K.timer, { ...timer, paused: true, pausedRemaining: remaining });
  }

  async function resumeTimer() {
    if (!timer || !timer.paused) return;
    const remaining = timer.pausedRemaining ?? 0;
    await setKey(K.timer, {
      startedAt: Date.now(),
      durationSec: remaining,
      paused: false,
      pausedRemaining: null,
    });
  }

  async function stopTimer() {
    await setKey(K.timer, null);
  }

  // --------- Communication ---------

  async function sendChat(text) {
    if (!text.trim()) return;
    const current = (await getKey(K.chat)) || [];
    current.push({
      id: genId(),
      senderId: myId,
      senderName: myName,
      isAdmin: authedAs === "admin",
      text: text.trim(),
      timestamp: Date.now(),
    });
    await setKey(K.chat, current);
  }

  async function submitVote(targetIds) {
    const current = (await getKey(K.votes)) || {};
    current[myId] = targetIds;
    await setKey(K.votes, current);
  }

  return {
    joinAsPlayer,
    leave,
    updateConfig,
    startGame,
    advanceRound,
    endVoting,
    resetGame,
    startTimer,
    pauseTimer,
    resumeTimer,
    stopTimer,
    sendChat,
    submitVote,
  };
}
