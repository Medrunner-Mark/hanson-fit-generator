// 漢森初階全馬課表模板（依 Hanson_FullMarathon_Beginner.pdf）。強化跑=配速表強化跑欄(MP-10s/英里)。
// 結構固定，配速隨使用者目標時間查表變動（與進階版共用同一張配速表）。

export const BEGINNER_FULL_WORKOUTS = [
  // ─── 速度跑（5-10K配速）───
  { id: "speed_12x400", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 400, paceKey: "speed" },
    { kind: "jog", dist: 400 },
    { kind: "repeat", backTo: 1, times: 12 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "speed_8x600", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 600, paceKey: "speed" },
    { kind: "jog", dist: 400 },
    { kind: "repeat", backTo: 1, times: 8 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "speed_6x800", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 800, paceKey: "speed" },
    { kind: "jog", dist: 400 },
    { kind: "repeat", backTo: 1, times: 6 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "speed_5x1000", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 1000, paceKey: "speed" },
    { kind: "jog", dist: 400 },
    { kind: "repeat", backTo: 1, times: 5 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "speed_4x1200", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 1200, paceKey: "speed" },
    { kind: "jog", dist: 400 },
    { kind: "repeat", backTo: 1, times: 4 },
    { kind: "cd", dist: 2000 },
  ]},

  // ─── 強化跑 ───
  { id: "str_6x2000", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 2000, paceKey: "strength" },
    { kind: "jog", dist: 400 },
    { kind: "repeat", backTo: 1, times: 6 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "str_4x2000", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 2000, paceKey: "strength" },
    { kind: "jog", dist: 800 },
    { kind: "repeat", backTo: 1, times: 4 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "str_3x3000", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 3000, paceKey: "strength" },
    { kind: "jog", dist: 800 },
    { kind: "repeat", backTo: 1, times: 3 },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "str_2x5000", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 5000, paceKey: "strength" },
    { kind: "jog", dist: 2000 },
    { kind: "repeat", backTo: 1, times: 2 },
    { kind: "cd", dist: 2000 },
  ]},

  // ─── 節奏跑 ───
  { id: "tempo_8k", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 8000, paceKey: "tempo" },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "tempo_13k", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 13000, paceKey: "tempo" },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "tempo_14k", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 14000, paceKey: "tempo" },
    { kind: "cd", dist: 2000 },
  ]},
  { id: "tempo_16k", steps: [
    { kind: "wu", dist: 2000 },
    { kind: "main", dist: 16000, paceKey: "tempo" },
    { kind: "cd", dist: 2000 },
  ]},

  // ─── 長跑 ───
  { id: "long_16k", steps: [
    { kind: "main", dist: 16000, paceKey: "long" },
  ]},
  { id: "long_24k", steps: [
    { kind: "main", dist: 24000, paceKey: "long" },
  ]},
  { id: "long_26k", steps: [
    { kind: "main", dist: 26000, paceKey: "long" },
  ]},

  // ─── 輕鬆跑（輕鬆有氧A~B 區間）───
  // 距離由該份課表 schedule 裡實際出現的輕鬆跑日推導，不手寫。
  // 放在陣列最後 → 課表清單的「輕鬆跑」卡片排在質量課表之後。
  { id: "easy_3k", steps: [
    { kind: "easy", dist: 3000 },
  ]},
  { id: "easy_5k", steps: [
    { kind: "easy", dist: 5000 },
  ]},
  { id: "easy_6k", steps: [
    { kind: "easy", dist: 6000 },
  ]},
  { id: "easy_8k", steps: [
    { kind: "easy", dist: 8000 },
  ]},
  { id: "easy_10k", steps: [
    { kind: "easy", dist: 10000 },
  ]},
  { id: "easy_11k", steps: [
    { kind: "easy", dist: 11000 },
  ]},
  { id: "easy_13k", steps: [
    { kind: "easy", dist: 13000 },
  ]},
];
