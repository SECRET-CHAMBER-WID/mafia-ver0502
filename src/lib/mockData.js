/**
 * Static mock data used by Test Mode (PIN: 0000) to preview each role's screen
 * without affecting real game state.
 */
export const MOCK_PLAYERS = [
  { id: "tp1", name: "김지훈", joinedAt: Date.now() - 600000 },
  { id: "tp2", name: "이서연", joinedAt: Date.now() - 540000 },
  { id: "tp3", name: "박민준", joinedAt: Date.now() - 480000 },
  { id: "tp4", name: "최유진", joinedAt: Date.now() - 420000 },
  { id: "tp5", name: "정도윤", joinedAt: Date.now() - 360000 },
  { id: "tp6", name: "강하은", joinedAt: Date.now() - 300000 },
];

export const MOCK_ROLES = {
  tp1: "mafia",
  tp2: "police",
  tp3: "doctor",
  tp4: "citizen",
  tp5: "mafia",
  tp6: "citizen",
};

export const MOCK_CHAT = [
  {
    id: "c1",
    senderId: "tp1",
    senderName: "김지훈",
    isAdmin: false,
    text: "지훈입니다. 마피아 동료 확인.",
    timestamp: Date.now() - 120000,
  },
  {
    id: "c2",
    senderId: "tp5",
    senderName: "정도윤",
    isAdmin: false,
    text: "정도윤이에요. 누구를 먼저 의심받게 만들까요?",
    timestamp: Date.now() - 90000,
  },
  {
    id: "c3",
    senderId: "tp1",
    senderName: "김지훈",
    isAdmin: false,
    text: "이서연이 너무 조용해요. 의심 유도해봐요.",
    timestamp: Date.now() - 60000,
  },
];

export const MOCK_VOTES = {
  tp4: ["tp1", "tp5"],
  tp6: ["tp1", "tp2"],
};

export const MOCK_CONFIG = {
  totalPlayers: 6,
  defaultTimerSec: 300,
  roleCounts: {
    mafia: 2,
    citizen: 2,
    police: 1,
    doctor: 1,
    soldier: 0,
    politician: 0,
  },
};
