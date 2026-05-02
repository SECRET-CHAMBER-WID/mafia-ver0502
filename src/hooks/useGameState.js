import { useEffect, useState } from "react";
import { getKey } from "../lib/storage.js";
import {
  SHARED_KEYS as K,
  POLL_MS,
  DEFAULT_CONFIG,
} from "../config/constants.js";

/**
 * Polls all shared game state from the storage adapter on a fixed interval.
 * Exposes the latest known values plus a manual refresh.
 *
 * `enabled` lets callers pause polling when they aren't on a game screen
 * (e.g. on splash/PIN screens) to save reads.
 */
export function useGameState(enabled = true) {
  const [gameState, setGameState] = useState({ phase: "lobby", round: 0 });
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [players, setPlayers] = useState([]);
  const [roles, setRoles] = useState({});
  const [chat, setChat] = useState([]);
  const [votes, setVotes] = useState({});
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    async function poll() {
      try {
        const [s, cfg, p, r, c, v, t] = await Promise.all([
          getKey(K.state),
          getKey(K.config),
          getKey(K.players),
          getKey(K.roles),
          getKey(K.chat),
          getKey(K.votes),
          getKey(K.timer),
        ]);
        if (cancelled) return;
        setGameState(s || { phase: "lobby", round: 0 });
        setConfig(cfg || DEFAULT_CONFIG);
        setPlayers(p || []);
        setRoles(r || {});
        setChat(c || []);
        setVotes(v || {});
        setTimer(t || null);
      } catch (err) {
        console.warn("[useGameState] poll failed:", err);
      }
    }

    poll();
    const id = setInterval(poll, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [enabled]);

  return { gameState, config, players, roles, chat, votes, timer };
}
