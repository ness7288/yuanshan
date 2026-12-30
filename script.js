/* 員山豆花（中和店）— 菜單資料集中管理，改價格只改這裡 */
const MENU = {
  toppings: ["花生", "紅豆", "薏仁", "花豆", "綠豆", "粉圓"],
  bases: [
    { id: "soy-sweet", name: "有糖豆漿", note: "招牌預設；冰的放一球乳白色豆漿冰，豆漿熬好結冰", extra: 0, temps: ["cold", "hot"] },
    { id: "sugar", name: "糖水", note: "清爽傳統味；冰的放一球琥珀色糖水冰，糖水熬好結冰", extra: 0, temps: ["cold", "hot"] },
    { id: "soy-plain", name: "無糖豆漿", note: "四季供應，僅冷、無負擔", extra: 0, temps: ["cold"] },
    { id: "ginger", name: "薑汁", note: "冬季限定、僅熱，竹薑熬煮 +5 元", extra: 5, temps: ["hot"] },
  ],
  // 冷熱依季節分開：冬天 冷（不加冰）/熱；夏天 冰（加冰）/冷（去冰）
  tempsBySeason: {
    winter: [
      { id: "cold", name: "冷（不加冰）", short: "冷" },
      { id: "hot", name: "熱", short: "熱" },
    ],
    summer: [
      { id: "ice", name: "冰（加冰・湯底冰一球）", short: "冰" },
      { id: "cold", name: "冷（去冰）", short: "冷" },
    ],
  },
  priceSingle: 45,
  priceCombo: 50,
  defaultToppings: ["紅豆", "綠豆", "花生", "花豆"],
  cards: [
    { name: "冰綜合豆花", price: "50", unit: "元", asset: "icedCombo", desc: "2～4 種配料自由搭，未指定預設紅豆、綠豆、花生、花豆。冰的放一球湯底冰：豆漿冰乳白、糖水冰琥珀色。" },
    { name: "單種配料豆花", price: "45", unit: "元", asset: "toppings", desc: "軟花生、小紅豆、薏仁、花豆、綠豆、黑粉圓，專情只愛一種就選它；冰的一樣有一球湯底冰。" },
    { name: "紅豆湯", price: "45", unit: "元起", asset: "redbeanPlain", desc: "僅熱供應。原味 45 元，可另加 1 種配料 50 元（限加一種）。" },
    { name: "薏仁湯", price: "45", unit: "元", asset: "yirenSoup", desc: "四季供應、僅冷。清爽退火，夏天尤其受歡迎。" },
    { name: "紅豆牛奶冰", price: "50", unit: "元", asset: "milkIce", tag: "招牌亮點", tagClass: "tag-summer", desc: "招牌亮點，夏季限定。我們用店裡熬的紅豆湯直接做成冰，不是一般的白冰，外面很少見。上面鋪滿紅豆、淋上煉乳，吃得到滿滿的紅豆香。" },
    { name: "紅豆湯圓", price: "50", unit: "元", asset: "redbeanSoup", tag: "冬至限定", tagClass: "tag-winter", desc: "熱紅豆湯配紅白小湯圓，冬季限定。" },
  ],
  seasons: {
    winter: { name: "薑汁豆花", price: "單料 50 元／綜合 55 元", asset: "gingerDouhua",
      desc: "冬天限定。用竹薑慢慢熬煮的薑汁，辛香溫潤、暖身不嗆辣，配上綿密豆花與花生，是寒流天最想念的那一碗。僅熱供應。" },
    summer: { name: "紅豆牛奶冰", price: "50 元", asset: "milkIce",
      desc: "招牌亮點，夏季限定。我們用店裡熬的紅豆湯直接做成冰，不是一般的白冰，外面很少見。上面鋪滿紅豆、淋上煉乳，冰涼又有紅豆香。冰豆花也一樣講究：豆漿冰、糖水冰都是湯底熬好再結冰，不會越吃越淡。" },
  },
};

/* 季節切換：season-config.js 手動設定優先（winter/summer），設 "auto" 才依月份（4–10 月冰品版、11–3 月熱食版）；?season=summer|winter 可強制預覽 */
const now = new Date();
const seasonParam = new URLSearchParams(location.search).get("season");
const SEASON = ["summer", "winter"].includes(seasonParam)
  ? seasonParam
  : ["summer", "winter"].includes(window.SITE_SEASON)
    ? window.SITE_SEASON
    : (now.getMonth() + 1 >= 4 && now.getMonth() + 1 <= 10) ? "summer" : "winter";
const IS_WINTER = SEASON !== "summer";
document.documentElement.dataset.season = SEASON;
document.title = IS_WINTER ? "員山豆花（中和店）｜熱薑汁豆花・紅豆湯・紅豆湯圓" : "員山豆花（中和店）｜冰豆花・紅豆湯冰・湯底冰一球";

const SEASON_CONTENT = {
  summer: {
    heroAsset: "hero", videoFile: "hero-video.js", defaultTemp: "ice", seasonTab: "summer",
    eyebrow: "新北中和・員山路冰豆花專賣",
    title: "一球湯底冰，<br>冰涼一整個下午",
    sub: "我們的冰不是白冰：豆漿底是豆漿做的冰、糖水底是糖水做的冰，<br class=\"br-desktop\">招牌紅豆牛奶冰更是用紅豆湯製冰——湯底熬好再結冰，不會越吃越淡。",
    facts: ["招牌紅豆牛奶冰 50 元", "冰綜合豆花 50 元", "滿 10 杯外送", "週二～週日 11:00–20:30", "每週一公休"],
    builderTitle: "三步驟，點出你的那一杯冰豆花",
    builderLead: "單種配料 45 元、綜合（2～4 種）50 元；未指定時，綜合預設為紅豆、綠豆、花生、花豆。選冰的，杯上會放一球湯底冰——豆漿冰乳白、糖水冰琥珀色，都是湯底熬好再結冰。",
    storyAsset: "icedSugar", storyAlt: "糖水冰豆花：琥珀色糖水冰一球、軟花生與豆花，紙杯盛裝",
    storyTitle: "在員山路，守一球湯底冰",
    story: [
      "員山豆花是中和在地的傳統甜品小店。我們選用非基改黃豆，每天手作豆花——豆香要濃、口感要綿。店裡賣得最好的是冰品，而我們的冰，有一點不一樣。",
      "冰豆花上那一球冰，不是白冰：豆漿底用豆漿做的冰、糖水底用糖水做的冰，各自熬好再結冰，融化了還是原來的味道，不會越吃越淡。招牌紅豆牛奶冰更是用店裡熬的紅豆湯直接做成冰，外面很少見，上面鋪滿紅豆、淋上煉乳，是很多客人專程來吃的一杯。",
      "配料是熟悉的老朋友：米白色軟花生、小紅豆、薏仁、花豆、綠豆、黑粉圓。冬天也有熱的：紅豆湯、竹薑薑汁豆花、冬至紅豆湯圓。不管是下課下班繞過來吃一杯，還是公司學校團體訂購外送，我們都希望這一杯，能冰涼你一整個下午。",
    ],
    points: ["非基改黃豆・傳統手作", "湯底冰：豆漿冰、糖水冰、紅豆湯冰", "企業與學校團體外送"],
  },
  winter: {
    heroAsset: "heroHot", videoFile: "hero-video-winter.js", defaultTemp: "hot", seasonTab: "winter",
    eyebrow: "新北中和・員山路上的老味道",
    title: "一碗熱豆花，<br>暖一個中和的冬天",
    sub: "冬天來一碗熱的：綿密豆花配米白色軟花生，<br class=\"br-desktop\">還有竹薑慢慢熬煮的薑汁豆花與小紅豆湯，暖身又暖心。",
    facts: ["薑汁豆花 50 元起", "紅豆湯 45 元", "滿 10 杯外送", "週二～週日 11:00–20:30", "每週一公休"],
    builderTitle: "三步驟，點出你的那一碗熱豆花",
    builderLead: "單種配料 45 元、綜合（2～4 種）50 元；未指定時，綜合預設為紅豆、綠豆、花生、花豆。冬天推薦薑汁湯底（竹薑熬煮、僅熱，+5 元）；冷的也有供應，冬天不加冰。",
    storyAsset: "gingerDouhua", storyAlt: "冬季薑汁豆花：熱薑汁、米白色軟花生與薑片",
    storyTitle: "在員山路，守一鍋豆香",
    story: [
      "員山豆花是中和在地的傳統甜品小店。我們選用非基改黃豆，每天手作豆花——豆香要濃、口感要綿，入口即化卻不失豆味。",
      "天冷的時候，店裡飄的是竹薑的香氣：薑汁用竹薑慢慢熬煮，辛香溫潤，配上綿密豆花與米白色軟花生，是寒流天最想念的那一碗；小紅豆熬的紅豆湯、冬至的紅白湯圓，也都是冬天限定的溫暖。",
      "夏天我們賣冰、冬天我們賣熱——冰品一樣講究，豆漿冰、糖水冰、紅豆湯冰都是湯底熬好再結冰。不管哪個季節繞過來，或是公司學校團體訂購外送，我們都希望這一碗，能陪你一整個下午。",
    ],
    points: ["非基改黃豆・傳統手作", "冬季限定：竹薑薑汁、紅豆湯、冬至湯圓", "企業與學校團體外送"],
  },
};
const CONTENT = SEASON_CONTENT[IS_WINTER ? "winter" : "summer"];

/* 圖片素材（AI 生成、壓縮後內嵌於 assets-data.js） */
document.querySelectorAll("img[data-asset]").forEach((img) => {
  const src = window.ASSETS && window.ASSETS[img.dataset.asset];
  if (src) img.src = src;
});

/* 依季節套用 Hero／招牌／品牌故事文案 */
(function applySeasonContent() {
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  set("heroEyebrow", CONTENT.eyebrow);
  set("heroTitle", CONTENT.title);
  set("heroSub", CONTENT.sub);
  set("heroFacts", CONTENT.facts.map((f) => `<li>${f}</li>`).join(""));
  set("builderTitle", CONTENT.builderTitle);
  set("builderLead", CONTENT.builderLead);
  set("storyTitle", CONTENT.storyTitle);
  CONTENT.story.forEach((p, i) => set("storyP" + (i + 1), p));
  set("storyPoints", CONTENT.points.map((p) => `<li>${p}</li>`).join(""));
  const img = document.getElementById("storyImg");
  if (img && window.ASSETS && window.ASSETS[CONTENT.storyAsset]) {
    img.src = window.ASSETS[CONTENT.storyAsset];
    img.alt = CONTENT.storyAlt;
  }
})();

/* Hero 影片：延後載入，尊重 reduced-motion */
(function loadHeroVideo() {
  const video = document.getElementById("heroVideo");
  const heroImg = window.ASSETS && window.ASSETS[CONTENT.heroAsset];
  if (heroImg) document.querySelector(".hero").style.backgroundImage = `url(${heroImg})`;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const start = () => {
    const s = document.createElement("script");
    s.src = CONTENT.videoFile;
    s.onload = () => {
      if (window.HERO_VIDEO) { video.src = window.HERO_VIDEO; video.play().catch(() => {}); }
    };
    document.body.appendChild(s);
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();

/* 三步驟點法 */
const state = {
  toppings: new Set(MENU.defaultToppings),
  base: MENU.bases[0],
  temp: CONTENT.defaultTemp,
};
const $ = (id) => document.getElementById(id);

function chip(label, pressed, onClick, disabled = false) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.textContent = label;
  b.setAttribute("aria-pressed", String(pressed));
  b.disabled = disabled;
  b.addEventListener("click", onClick);
  return b;
}

function renderBuilder() {
  const tc = $("toppingChips"); tc.innerHTML = "";
  MENU.toppings.forEach((t) => {
    const active = state.toppings.has(t);
    tc.appendChild(chip(t, active, () => {
      if (active) { if (state.toppings.size > 1) state.toppings.delete(t); }
      else if (state.toppings.size < 4) state.toppings.add(t);
      renderBuilder();
    }, !active && state.toppings.size >= 4));
  });

  const seasonTemps = MENU.tempsBySeason[IS_WINTER ? "winter" : "summer"];
  const allowedTemps = (base) =>
    base.id === "ginger" ? ["hot"] :
    base.id === "soy-plain" ? ["cold"] :
    seasonTemps.map((t) => t.id);

  const bc = $("baseChips"); bc.innerHTML = "";
  MENU.bases.filter((base) => IS_WINTER || base.id !== "ginger").forEach((base) => {
    const baseAllowed = allowedTemps(base).some((id) => seasonTemps.some((t) => t.id === id));
    bc.appendChild(chip(base.name + (base.extra ? ` +${base.extra}` : ""), state.base.id === base.id, () => {
      state.base = base;
      if (!allowedTemps(base).includes(state.temp)) state.temp = allowedTemps(base)[0];
      renderBuilder();
    }, !baseAllowed));
  });
  $("baseHint").textContent = state.base.note;

  const tempBox = $("tempChips"); tempBox.innerHTML = "";
  seasonTemps.forEach((temp) => {
    const allowed = allowedTemps(state.base).includes(temp.id);
    tempBox.appendChild(chip(temp.name, state.temp === temp.id, () => {
      state.temp = temp.id; renderBuilder();
    }, !allowed));
  });
  $("tempHint").textContent =
    state.base.id === "ginger" ? "薑汁冬季限定，僅熱供應。" :
    state.base.id === "soy-plain" ? "無糖豆漿四季供應，僅冷。" :
    IS_WINTER ? "冬天冷的不加冰；想暖一點選熱的。" :
    "夏天冰的會放一球湯底冰（豆漿冰／糖水冰），不會越吃越淡；冷的是去冰。";

  const count = state.toppings.size;
  const price = (count === 1 ? MENU.priceSingle : MENU.priceCombo) + state.base.extra;
  $("resultName").textContent = count === 1 ? "單種配料豆花" : "綜合豆花";
  $("resultDetail").textContent =
    `${[...state.toppings].join("、")}・${state.base.name}・${(MENU.tempsBySeason[IS_WINTER ? "winter" : "summer"].find((t) => t.id === state.temp) || {}).short || state.temp}`;
  $("resultPrice").textContent = price;
}
renderBuilder();

/* 菜單卡片（依季節排序） */
const GINGER_CARD = { name: "薑汁豆花", price: "50", unit: "元起", asset: "gingerDouhua", tag: "冬季限定", tagClass: "tag-winter", desc: "竹薑熬煮薑汁、僅熱供應，配米白色軟花生最對味。單料 50 元、綜合 55 元。" };
function seasonalCards() {
  const by = (name) => MENU.cards.find((c) => c.name.includes(name));
  if (IS_WINTER) {
    return [GINGER_CARD, by("紅豆湯"), { ...by("綜合"), name: "綜合豆花", asset: "heroHot", desc: "2～4 種配料自由搭，未指定預設紅豆、綠豆、花生、花豆。熱的暖心，冰的放一球湯底冰。" }, by("單種"), by("紅豆湯圓"), by("薏仁"), { ...by("紅豆牛奶冰"), tag: "夏季供應" }];
  }
  return MENU.cards;
}
$("menuGrid").innerHTML = seasonalCards().map((c) => `
  <article class="menu-card">
    <img src="${(window.ASSETS || {})[c.asset] || ""}" alt="${c.name}" loading="lazy">
    <div class="menu-card-body">
      <h3>${c.name}${c.tag ? `<span class="tag ${c.tagClass || ""}">${c.tag}</span>` : ""}</h3>
      <p>${c.desc}</p>
      <p class="menu-price">${c.price} <small>${c.unit}</small></p>
    </div>
  </article>`).join("");

/* 季節限定 */
function renderSeason(key) {
  const s = MENU.seasons[key];
  $("seasonCard").innerHTML = `
    <img src="${(window.ASSETS || {})[s.asset] || ""}" alt="${s.name}" loading="lazy">
    <div class="season-body">
      <h3>${s.name}</h3>
      <p class="menu-price">${s.price}</p>
      <p>${s.desc}</p>
      <a class="btn btn-line" href="https://line.me/R/ti/p/@qiu7451w" target="_blank" rel="noopener">LINE 訂餐</a>
    </div>`;
  document.querySelectorAll(".season-tabs button").forEach((b) =>
    b.setAttribute("aria-selected", String(b.dataset.season === key)));
}
document.querySelectorAll(".season-tabs button").forEach((b) =>
  b.addEventListener("click", () => renderSeason(b.dataset.season)));
renderSeason(CONTENT.seasonTab);

/* 即時營業狀態：以台北時間計算，週二～週日 11:00–20:30、週一公休 */
let CLOSURES = [];
function closureStatus(now = new Date()) {
  const today = now.toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
  const fmt = (d) => {
    const [y, m, dd] = d.split("-").map(Number);
    const wd = "日一二三四五六"[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()];
    return `${m}/${dd}（${wd}）`;
  };
  for (const c of CLOSURES) {
    if (today >= c.from && today <= c.to) {
      const reopen = c.reopen || (() => { const d = new Date(c.to + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); })();
      return { open: false, text: `${c.label || "公休"}・${fmt(reopen)}開工` };
    }
  }
  return null;
}
function openStatus(now = new Date()) {
  const closure = closureStatus(now);
  if (closure) return closure;
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Taipei", weekday: "short",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(now);
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(get("weekday"));
  const mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const OPEN = 11 * 60, CLOSE = 20 * 60 + 30;
  if (day === 1) return { open: false, text: "今日公休・週二 11:00 開門" };
  if (mins < OPEN) return { open: false, text: "今日 11:00 開門" };
  if (mins < CLOSE) return { open: true, text: "營業中・到 20:30" };
  return { open: false, text: day === 0 ? "今日已打烊・週二 11:00 開門（週一公休）" : "今日已打烊・明天 11:00 開門" };
}
(function showOpenStatus() {
  // 提早打烊覆蓋：讀 HA 經 Cloudflare Worker 中繼的即時狀態，每 30 秒更新一次
  function refreshOpenStatus() {
    fetch("https://yuanshan-status.ness7288.workers.dev/status", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        const t = openStatus();
        if (!t.open) return renderOpenStatus(t); // 營業時間外用時間計算文案
        // 營業時間內鐵門關著：16:00 前「外送準備中」，16:00 後「今日已售完」
        if (d.state === "not_open" || d.state === "soldout" || (!d.state && d.closed)) {
          const hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Taipei", hour: "2-digit", hour12: false }).format(new Date())) % 24;
          return renderOpenStatus({ open: false, text: hour < 16 ? "外送準備中" : "今日已售完" });
        }
        renderOpenStatus(t);
      })
      .catch(() => renderOpenStatus(openStatus()));
  }
  renderOpenStatus(openStatus());
  fetch("closures.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : []))
    .then((items) => { if (Array.isArray(items)) CLOSURES = items; renderOpenStatus(openStatus()); refreshOpenStatus(); })
    .catch(() => refreshOpenStatus());
  setInterval(refreshOpenStatus, 30000);
})();
function renderOpenStatus(s) {
  const badge = document.getElementById("openBadge");
  if (badge) {
    document.getElementById("openBadgeText").textContent = s.text;
    badge.classList.toggle("is-open", s.open); badge.classList.toggle("is-closed", !s.open);
    badge.hidden = false;
  }
  const store = document.getElementById("openStatusStore");
  if (store) store.textContent = s.text;
}

// Announcements: reads announcements.json (manual updates, newest first).
(function () {
  fetch("announcements.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : []))
    .then((items) => {
      if (!Array.isArray(items) || items.length === 0) return;
      const list = document.getElementById("announceList");
      const section = document.getElementById("announcements");
      if (!list || !section) return;
      const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Taipei" });
      const isPinned = (it) => it.pinned && (!it.pinUntil || today <= it.pinUntil);
      const sorted = items
        .map((it, i) => ({ it, i }))
        .sort((a, b) => (isPinned(b.it) - isPinned(a.it)) || (a.i - b.i))
        .map((x) => x.it);
      sorted.slice(0, 5).forEach((it) => {
        const li = document.createElement("li");
        li.className = "announce-item";
        const date = document.createElement("span");
        date.className = "announce-date";
        date.textContent = it.date || "";
        const body = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = (isPinned(it) ? "📌 " : "") + (it.title || "");
        const text = document.createElement("p");
        text.textContent = it.text || "";
        body.append(title, text);
        if (it.link) {
          const a = document.createElement("a");
          a.href = it.link; a.target = "_blank"; a.rel = "noopener";
          a.textContent = it.linkText || "看詳情";
          body.appendChild(a);
        }
        li.append(date, body);
        list.appendChild(li);
      });
      section.hidden = false;
    })
    .catch(() => {});
})();
