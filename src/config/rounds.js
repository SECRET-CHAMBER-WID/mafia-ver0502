/**
 * Narrative content shown to players during each round.
 * Index 0 is null (rounds start at 1).
 */
export const ROUNDS = [
  null,
  {
    code: "R01 // INFILTRATION",
    title: "접속 확인",
    label: "ROUND 01",
    text: [
      "당신은 익명의 초대장을 받았다.",
      "「24시간. 5개의 미션. 상금 10억.」",
      "그러나 마지막 줄이 있었다 —",
      "「당신들 중 누군가는 우리 측 사람이다.」",
    ],
    instruction: "역할이 부여되었습니다. 자신의 신분을 확인하세요.",
  },
  {
    code: "R02 // FIRST_BREACH",
    title: "첫 번째 신호",
    label: "ROUND 02",
    text: [
      "관리자 콘솔에서 침입 흔적이 감지되었다.",
      "누군가 — 이 안의 누군가가 — 외부로 데이터를 빼돌리려 했다.",
      "추적은 차단되었다. 신호의 주인은 알 수 없다.",
    ],
    instruction: "자유 토론. 의심되는 자를 추궁하라.",
  },
  {
    code: "R03 // FRACTURE",
    title: "균열",
    label: "ROUND 03",
    text: [
      "두 번째 미션 — 누군가가 의도적으로 실패시켰다.",
      "콘솔 로그에 짧은 외부 통신 흔적이 남았다.",
      "잠입자들은 서로 신호를 주고받고 있다.",
    ],
    instruction: "더 깊이 파고들어라.",
  },
  {
    code: "R04 // ENDGAME",
    title: "마지막 단서",
    label: "ROUND 04",
    text: [
      "마지막 정보가 도착했다.",
      "잠입자들에게는 시간이 없다.",
      "지금까지의 모든 발언, 모든 모순을 떠올려라.",
      "토론은 마지막이다. 다음은 — 투표다.",
    ],
    instruction: "마지막 토론. 지목할 자를 결정하라.",
  },
];
