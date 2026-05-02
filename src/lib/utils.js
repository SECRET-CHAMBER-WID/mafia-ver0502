/**
 * Generate a short unique-ish id. Combines random base36 with a timestamp suffix
 * so collisions are extremely unlikely within a single game session.
 */
export function genId() {
  return (
    Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
  );
}

/** Truncate an id to 4 uppercase chars for compact display. */
export function shortId(id) {
  return id ? id.slice(0, 4).toUpperCase() : "----";
}

/**
 * Human-friendly relative time, Korean.
 * Used for "joined 2분 전", "last message 30초 전", etc.
 */
export function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 5) return "방금";
  if (s < 60) return `${s}초 전`;
  if (s < 3600) return `${Math.floor(s / 60)}분 전`;
  return `${Math.floor(s / 3600)}시간 전`;
}

/** Format seconds as MM:SS, clamped to >= 0. */
export function fmtTime(sec) {
  const safe = sec == null || sec < 0 ? 0 : sec;
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Compute current timer state from a stored timer object.
 * Stateless — caller is responsible for re-rendering on tick.
 */
export function computeTimerState(timer) {
  if (!timer || !timer.startedAt) {
    return { running: false, remaining: null, expired: false };
  }
  if (timer.paused) {
    const r = timer.pausedRemaining ?? 0;
    return { running: false, remaining: r, expired: r <= 0 };
  }
  const elapsed = Math.floor((Date.now() - timer.startedAt) / 1000);
  const remaining = Math.max(0, timer.durationSec - elapsed);
  return { running: true, remaining, expired: remaining <= 0 };
}

/**
 * Pure tally function. Given the current votes object and roles map,
 * returns an array of {playerId, votes} sorted by votes desc.
 * Vote weight is honored (politicians count for 2).
 */
export function tallyVotes(players, votes, roles, getRoleFn) {
  const tally = {};
  players.forEach((p) => {
    tally[p.id] = 0;
  });
  Object.entries(votes).forEach(([voterId, targets]) => {
    const voterRole = getRoleFn(roles[voterId]);
    const weight = voterRole?.voteWeight || 1;
    if (Array.isArray(targets)) {
      targets.forEach((t) => {
        tally[t] = (tally[t] || 0) + weight;
      });
    }
  });
  return players
    .map((p) => ({ ...p, votes: tally[p.id] || 0, role: roles[p.id] }))
    .sort((a, b) => b.votes - a.votes);
}
