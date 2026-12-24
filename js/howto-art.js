// 匯入教學的示意圖：每一步一張，全部是向量圖，顏色走網站的 CSS 變數（深淺色自動切換）。
// 每張圖只有「這一步要做的事」用琥珀色。w = 該語言的字。
// 漢森、丹尼爾斯兩站用同一份檔案，改了要兩邊都換（丹尼爾斯用 d2q 那組字）。
export const WORDS = {
  zh: { unzipped: "解壓縮後", watch: "Garmin 手錶", list: "訓練課表", easy: "輕鬆跑 10K", tempo: "節奏跑 13K", long: "長跑 26K",
        onWatch: "手錶看得到", noPhone: "Connect 看不到", onPhone: "Connect 看得到", create: "建立課表", add: "加到 Chrome", ext: "瀏覽器外掛", dl: "JSON 全部下載" },
  en: { unzipped: "Unzipped", watch: "Garmin watch", list: "Workouts", easy: "Easy 10K", tempo: "Tempo 13K", long: "Long 26K",
        onWatch: "On the watch", noPhone: "Not in Connect", onPhone: "In Connect", create: "Create", add: "Add to Chrome", ext: "Extension", dl: "Download all JSON" },
  ja: { unzipped: "解凍したもの", watch: "Garmin", list: "ワークアウト", easy: "ジョグ 10K", tempo: "テンポ 13K", long: "ロング 26K",
        onWatch: "ウォッチに表示", noPhone: "Connect になし", onPhone: "Connect に表示", create: "作成", add: "Chrome に追加", ext: "拡張機能", dl: "JSON を一括保存" },
  d2q: { unzipped: "Q課表", watch: "Garmin 手錶", list: "訓練課表", easy: "W18Q1 10M", tempo: "W18Q2 6.5T", long: "W17Q1 5T", files: ["W18Q1", "W18Q2", "W17Q1"],
        onWatch: "手錶看得到", noPhone: "Connect 看不到", onPhone: "Connect 看得到", create: "建立課表", add: "加到 Chrome", ext: "瀏覽器外掛", dl: "JSON 全部下載" },
};
const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size ?? 11}" font-weight="${o.w ?? 500}" text-anchor="${o.a ?? "start"}" fill="${o.fill ?? "var(--ink)"}">${s}</text>`;
const box = (x, y, w, h, r, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${o.fill ?? "var(--surface)"}" stroke="${o.stroke ?? "var(--ink-3)"}" stroke-width="${o.sw ?? 1.4}"${o.more ?? ""}/>`;
const svg = body => `<svg viewBox="0 0 260 164" aria-hidden="true" focusable="false">${body}</svg>`;
const arrow = (d, tip, rot) => `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round"/><path d="M-7 -6 L2 0 L-7 6" transform="translate(${tip}) rotate(${rot})" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
const folder = (x, y, on) => `<path d="M${x} ${y + 2.5}a1.5 1.5 0 0 1 1.5-1.5h3.6l1.6 1.8h5.3a1.5 1.5 0 0 1 1.5 1.5v5.7a1.5 1.5 0 0 1-1.5 1.5h-10.5a1.5 1.5 0 0 1-1.5-1.5z" fill="${on ? "var(--accent)" : "none"}" stroke="${on ? "var(--accent)" : "var(--ink-2)"}" stroke-width="1.2"/>`;
const file = (x, y, ext, o = {}) => `<g transform="translate(${x} ${y})"><path d="M0 3a3 3 0 0 1 3-3h20l9 9v28a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3z" fill="var(--surface)" stroke="${o.stroke ?? "var(--ink-2)"}" stroke-width="1.4"/><path d="M23 0v9h9" fill="none" stroke="${o.stroke ?? "var(--ink-2)"}" stroke-width="1.4"/>${tx(16, 27, ext, { size: 10, w: 700, a: "middle" })}</g>`;
const win = (x, y, w, h) => `${box(x, y, w, h, 6)}<path d="M${x} ${y + 17}h${w}" stroke="var(--line)" stroke-width="1.4"/>`;
const badge = (x, y, ok) => `<circle cx="${x}" cy="${y}" r="7" fill="${ok ? "#3d9a6c" : "var(--ink-3)"}"/><path d="${ok ? `M${x - 3.2} ${y + .2}l2.3 2.4 4-4.8` : `M${x - 2.4} ${y - 2.4}l4.8 4.8m0 -4.8l-4.8 4.8`}" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
// 手錶：錶帶、錶身、五顆按鈕（右二左三），螢幕固定深色
const watch = (cx, cy, r, inner = "") => {
  const s = r * .62, b = (deg, w = 4) => `<rect x="${r - 1}" y="-4" width="${w}" height="8" rx="1.6" fill="var(--ink-2)" transform="translate(${cx} ${cy}) rotate(${deg})"/>`;
  const strap = k => `<path d="M${cx - s} ${cy + k * r * .7} L${cx - s * .82} ${cy + k * r * 1.5} H${cx + s * .82} L${cx + s} ${cy + k * r * .7}z" fill="var(--line)" stroke="var(--ink-3)" stroke-width="1.4" stroke-linejoin="round"/>`;
  return `${strap(-1)}${strap(1)}${[-32, 32, 148, 180, 212].map(d => b(d)).join("")}<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r - 4.5}" fill="#0f161c"/>${inner}`;
};
const menu = (cx, cy, w) => tx(cx, cy - 21, w.list, { size: w.list.length > 5 && w.list > "~" ? 8.4 : 9.5, w: 700, a: "middle", fill: "#e8a33d" }) + [w.easy, w.tempo, w.long].map((s, i) => `<rect x="${cx - 31}" y="${cy - 14 + i * 15.5}" width="62" height="13" rx="3" fill="${i === 1 ? "#3f7fc4" : "#24313c"}"/>${tx(cx, cy - 4.4 + i * 15.5, s, { size: 9, w: 600, a: "middle", fill: "#fff" })}`).join("");
const phone = (x, y, inner, off) => `${box(x, y, 60, 104, 9, off ? { more: ' stroke-dasharray="4 3"' } : { stroke: "var(--ink-2)", sw: 1.8 })}<path d="M${x + 23} ${y + 6}h14" stroke="var(--ink-3)" stroke-width="2" stroke-linecap="round"/>${tx(x + 30, y + 21, "Connect", { size: 9.5, w: 700, a: "middle", fill: off ? "var(--ink-3)" : "var(--ink)" })}${inner}`;
const caption = (x, y, ok, s) => badge(x, y - 3.6, ok) + tx(x + 11, y, s, { size: 11, w: 700, fill: ok ? "var(--ink)" : "var(--ink-3)" });

export const ART = {
  // 接電腦
  fit1: w => svg(`${box(24, 38, 108, 70, 6, { stroke: "var(--ink-2)", sw: 1.8 })}<path d="M12 108h132l-6 9H18z" fill="var(--line)" stroke="var(--ink-2)" stroke-width="1.6" stroke-linejoin="round"/>
    ${box(38, 58, 80, 30, 5, { fill: "var(--surface-2)", stroke: "var(--line)" })}<circle cx="51" cy="73" r="6" fill="none" stroke="var(--ink-2)" stroke-width="1.6"/><path d="M48.5 66.5v-3h5v3M48.5 79.5v3h5v-3" fill="none" stroke="var(--ink-2)" stroke-width="1.3"/>${tx(62, 77, "Garmin", { size: 11.5, w: 700 })}
    <path d="M143 112C172 112 146 78 171 78" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>${watch(210, 78, 32, `<path d="M212.5 64l-9 15.5h6l-2 12.5 10-16h-6.2z" fill="#e8a33d"/>`)}<rect x="166" y="71" width="13" height="14" rx="3" fill="var(--accent)"/>`),
  // 拖進 GARMIN／Workouts
  fit2: w => svg(`${win(10, 24, 92, 112)}${tx(18, 36, w.unzipped, { size: 10, w: 700, fill: "var(--ink-2)" })}
    ${[0, 1, 2].map(i => `<rect x="17" y="${49 + i * 27}" width="78" height="22" rx="4" fill="color-mix(in oklab, var(--blue) 26%, transparent)"/><rect x="23" y="${54 + i * 27}" width="9" height="12" rx="1.5" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="1.2"/>${tx(38, 64 + i * 27, (w.files ?? ["10K", "13K", "26K"])[i] + ".fit", { size: 11 })}`).join("")}
    ${win(146, 24, 104, 112)}${tx(154, 36, w.watch, { size: 10, w: 700, fill: "var(--ink-2)" })}${folder(155, 52)}${tx(174, 62, "GARMIN", { size: 11 })}
    <rect x="169" y="77" width="77" height="22" rx="5" fill="color-mix(in oklab, var(--accent) 22%, transparent)" stroke="var(--accent)" stroke-width="1.6"/>${folder(174, 82, 1)}${tx(191, 92, "Workouts", { size: 11, w: 700 })}
    ${arrow("M106 108C124 120 142 112 160 94", "161.5 92.5", -44)}`),
  // 手錶有、手機沒有
  fit3: w => svg(`${watch(78, 72, 44, menu(78, 72, w))}${phone(170, 20, [0, 1, 2].map(i => `<rect x="178" y="${52 + i * 18}" width="44" height="11" rx="3" fill="var(--line)"/>`).join(""), 1)}${caption(38, 156, 1, w.onWatch)}${caption(152, 156, 0, w.noPhone)}`),
  // 裝外掛
  json1: w => svg(`${win(14, 20, 232, 124)}${box(24, 24.5, 166, 9, 4.5, { fill: "var(--surface-2)", stroke: "none" })}<path d="M214 25.5h3.2a2.6 2.6 0 1 1 4.6 0h3.2v3.4a2.5 2.5 0 1 1 0 4.3v1.3h-11z" fill="var(--accent)"/>
    ${box(62, 54, 136, 74, 8, { stroke: "var(--ink-2)" })}${box(74, 65, 22, 22, 5, { fill: "var(--accent)", stroke: "none" })}<path d="M80 71h3a2.5 2.5 0 1 1 4.4 0h3v3.2a2.4 2.4 0 1 1 0 4.2v2.6h-10.4z" fill="#152c3f"/>${tx(104, 74, w.ext, { size: 11.5, w: 700 })}<rect x="104" y="80" width="78" height="5" rx="2.5" fill="var(--line)"/>
    <rect x="74" y="98" width="112" height="20" rx="10" fill="var(--accent)"/>${tx(130, 112, w.add, { size: 11.5, w: 700, a: "middle", fill: "#152c3f" })}`),
  // 下載
  json2: w => svg(`<rect x="50" y="22" width="160" height="32" rx="8" fill="var(--blue)"/>${tx(130, 42.5, w.dl, { size: 13, w: 700, a: "middle", fill: "#fff" })}${arrow("M130 62v18", "130 83", 90)}${file(76, 98, ".json")}${file(114, 98, ".json")}${file(152, 98, ".json")}`),
  // Import Workout
  json3: w => svg(`${win(14, 16, 232, 132)}${tx(24, 28, "connect.garmin.com", { size: 9.5, fill: "var(--ink-2)" })}${tx(24, 55, w.list, { size: w.list.length > 5 && w.list > "~" ? 10.5 : 13, w: 700 })}
    ${box(96, 41, 50, 21, 5, { fill: "var(--surface-2)", stroke: "var(--line)" })}${tx(121, 55, w.create, { size: 9.5, w: 600, a: "middle", fill: "var(--ink-3)" })}<rect x="151" y="41" width="88" height="21" rx="5" fill="var(--accent)"/>${tx(195, 55, "Import Workout", { size: 10.5, w: 700, a: "middle", fill: "#152c3f" })}
    <path d="M24 72h212" stroke="var(--line)" stroke-width="1.4"/>${file(112, 88, ".json", { stroke: "var(--accent)" })}${arrow("M150 108C178 108 195 98 195 72", "195 69", -90)}<rect x="24" y="84" width="70" height="7" rx="3.5" fill="var(--line)"/><rect x="24" y="102" width="58" height="7" rx="3.5" fill="var(--line)"/><rect x="24" y="120" width="66" height="7" rx="3.5" fill="var(--line)"/>`),
  // 行事曆 → 手錶
  json4: w => svg(`${phone(34, 20, [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => { const on = [1, 6, 8, 15].includes(r * 4 + c); return `<rect x="${41 + c * 12}" y="${50 + r * 15}" width="10" height="12" rx="2" fill="${on ? "var(--accent)" : "var(--line)"}"/>`; }).join("")).join(""))}${arrow("M104 72h22", "129 72", 0)}${watch(188, 72, 44, menu(188, 72, w))}${caption(18, 156, 1, w.onPhone)}${caption(150, 156, 1, w.onWatch)}`),
};

// 把 <div class="step-art" data-art="fit1"> 填上圖；換語言時再叫一次
export function renderArt(key) {
  document.querySelectorAll("[data-art]").forEach(el => { el.innerHTML = ART[el.dataset.art](WORDS[key]); });
}
