// Authentication PINs
export const PLAYER_PIN = "1004";
export const ADMIN_PIN = "4001";
export const TEST_PIN = "0000";

// Polling interval for shared state (ms). Lower = more responsive, more reads.
export const POLL_MS = 1200;

// Shared storage keys (synced across all devices)
export const SHARED_KEYS = {
  state: "dn_state",
  config: "dn_config",
  players: "dn_players",
  roles: "dn_roles",
  chat: "dn_chat",
  votes: "dn_votes",
  timer: "dn_timer",
};

// Personal storage keys (per-device only)
export const PERSONAL_KEYS = {
  id: "dn_my_id",
  auth: "dn_my_auth",
  name: "dn_my_name",
  reveal: "dn_last_reveal",
};

// Total game rounds before voting phase
export const TOTAL_ROUNDS = 4;

// Default game configuration (used if no config has been saved yet)
export const DEFAULT_CONFIG = {
  totalPlayers: 6,
  defaultTimerSec: 300, // 5 minutes per round
  roleCounts: {
    mafia: 2,
    citizen: 2,
    police: 1,
    doctor: 1,
    soldier: 0,
    politician: 0,
  },
};

// Player count limits in admin config
export const MIN_PLAYERS = 4;
export const MAX_PLAYERS = 12;

// Timer duration limits (seconds)
export const MIN_TIMER_SEC = 30;
export const MAX_TIMER_SEC = 1800; // 30 minutes
