/* たびいろ帖 MVP 本体
   画面はこのファイルで描画します。データは js/data.js、色は css/style.css を編集してください。 */

const STORAGE_KEY = "tabiiro-cho-mvp-v1";
const appEl = document.getElementById("app");
const toastEl = document.getElementById("toast");
const stampOverlayEl = document.getElementById("stampOverlay");

let state = loadState();
let view = "map"; // map / list / album / record / share / my
let selectedPref = 26; // 京都
// 地図の表示状態。scale=1 が列島全体表示で、x/y は viewBox 座標での移動量です。
const MAP_MIN_SCALE = 1;
const MAP_MAX_SCALE = 5;
const MAP_WIDTH = 400;
const MAP_HEIGHT = 470;
let mapZoom = { scale: 1, x: 0, y: 0 };
let mapAnimationId = null;
let suppressMapClickUntil = 0;
let lastMapTap = { time: 0, x: 0, y: 0 };
let listQuery = "";
let listFilter = "all";
let editingRecordId = null;
let formPhotos = [];
let formPrefTouched = false; // 手で直した県・日付は写真の自動入力で上書きしません
let formDateTouched = false;
let toastTimer = null;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return clone(SAMPLE_STATE);
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.records) || !parsed.shared) return clone(SAMPLE_STATE);
    return parsed;
  } catch (error) {
    console.warn("保存データを読み込めなかったため、サンプルデータを使います。", error);
    return clone(SAMPLE_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error(error);
    showToast("保存容量を超えました。写真を減らして、もう一度お試しください。");
    const errorBox = document.getElementById("formError");
    if (errorBox) {
      errorBox.textContent = "保存容量を超えました。写真の枚数を減らすか、古い記録の写真を削除してから、もう一度「帖に貼る」を押してください。";
      errorBox.classList.add("show");
    }
    return false;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function prefByCode(code) {
  return PREFECTURES.find((pref) => pref.code === Number(code));
}

function levelByValue(value) {
  return LEVELS.find((level) => level.value === Number(value)) || LEVELS[0];
}

function recordsForPref(code) {
  return state.records
    .filter((record) => Number(record.pref) === Number(code))
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
}

function prefInfo(code) {
  const records = recordsForPref(code);
  const level = records.reduce((max, record) => Math.max(max, Number(record.level)), 0);
  return {
    records,
    level,
    count: records.length,
    firstDate: records.length ? records[records.length - 1].date : "",
    lastDate: records.length ? records[0].date : "",
    photoCount: records.reduce((sum, record) => sum + (record.photos?.length || 0), 0)
  };
}

function stats() {
  const infos = PREFECTURES.map((pref) => ({ pref, ...prefInfo(pref.code) }));
  const sightseeing = infos.filter((info) => info.level >= 3).length;
  const landed = infos.filter((info) => info.level >= 2).length;
  const stay = infos.filter((info) => info.level >= 4).length;
  const passOnly = infos.filter((info) => info.level === 1).length;
  return {
    infos,
    sightseeing,
    landed,
    stay,
    passOnly,
    percent: Math.round((sightseeing / 47) * 100)
  };
}

function formatDate(date) {
  if (!date) return "まだ記録がありません";
  return date.replaceAll("-", ".");
}

function todayValue() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function badge(levelValue) {
  const level = levelByValue(levelValue);
  return `<span class="badge ${level.key}">${level.label}</span>`;
}

function toneForPref(code) {
  const tones = ["bamboo", "sakura", "torii", "town", "matcha", "river"];
  return tones[Number(code) % tones.length];
}

let emblemInstanceCount = 0;
function emblemSvgHtml(pref, className = "pref-emblem", levelValue = null) {
  const emblem = PREF_EMBLEMS[pref.code];
  if (!emblem) return "";
  // 記録のある県は公式色、未踏の県は薄いグレーのシルエットで表示します。
  const level = levelValue === null ? prefInfo(pref.code).level : levelValue;
  const stateClass = level > 0 ? "emblem-color" : "emblem-gray";
  // 同じ県の標章を複数箇所に出しても、mask/clipPathのIDが衝突しないようにします。
  emblemInstanceCount += 1;
  const prefix = `e${pref.code}-${emblemInstanceCount}-`;
  const body = emblem.body
    .replaceAll(`id="e${pref.code}-`, `id="${prefix}`)
    .replaceAll(`url(#e${pref.code}-`, `url(#${prefix}`)
    .replaceAll(`href="#e${pref.code}-`, `href="#${prefix}`);
  return `<svg class="${className} ${stateClass}" style="color:${emblem.color || "#111111"}" viewBox="${emblem.viewBox}" fill="currentColor" role="img" aria-label="${escapeHtml(pref.name)}の標章" focusable="false">${body}</svg>`;
}

function thumbHtml(pref, label) {
  const info = prefInfo(pref.code);
  const level = levelByValue(info.level);
  return `<div class="thumb emblem-thumb level-${level.key}" role="img" aria-label="${escapeHtml(label || pref.name)}の標章・${level.label}">${emblemSvgHtml(pref)}</div>`;
}

function emblemCreditHtml() {
  return `<p class="emblem-credit">都道府県章：Wikimedia Commons収録の各標章・シンボルマークSVG（パブリックドメイン）を公式色で表示。公式標章・シンボルマークの使用規程にご注意ください。</p>`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

function setView(nextView, options = {}) {
  view = nextView;
  // 地図画面へ戻ったときは、列島全体が見える初期表示に戻します。
  if (nextView === "map") resetMapZoom(false);
  if (options.pref) selectedPref = Number(options.pref);
  render();
  appEl.scrollTo({ top: 0, behavior: "instant" });
}

function updateNav() {
  const active = view === "list" || view === "album" ? "map" : view;
  document.querySelectorAll("[data-nav]").forEach((button) => {
    button.classList.toggle("active", button.dataset.nav === active);
  });
}

function headerHtml(title, catchText, actionHtml = "") {
  return `
    <div class="top-row">
      <div class="brand">
        <div class="logo-mark" aria-hidden="true">⌖</div>
        <div>
          <h1>${escapeHtml(title)}</h1>
          <p class="catch">${escapeHtml(catchText)}</p>
        </div>
      </div>
      ${actionHtml}
    </div>`;
}

function progressHtml(compact = false) {
  const current = stats();
  return `
    <section class="card progress-card" aria-label="観光制覇率">
      <div class="progress-head">
        <div>
          <div class="eyebrow">観光制覇</div>
          <div class="big-number">${current.sightseeing}<small>/47</small></div>
        </div>
        <div class="percent">${current.percent}%</div>
        ${compact ? "" : `<div class="stamp small">旅<br>${current.sightseeing}県</div>`}
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${current.percent}%"></div></div>
      <p class="subtle" style="margin:0">47都道府県の旅。あと${47 - current.sightseeing}県で全国制覇です。</p>
    </section>`;
}

function renderMap() {
  const current = stats();
  const selected = prefByCode(selectedPref);
  const info = prefInfo(selectedPref);
  const paths = PREFECTURES.map((pref) => {
    const prefState = prefInfo(pref.code);
    const level = levelByValue(prefState.level);
    const opacity = prefState.level === 0 ? 1 : Math.min(1, 0.82 + prefState.count * 0.06);
    return `<path class="pref-path level-${level.key} ${pref.code === selectedPref ? "selected" : ""}"
      d="${pref.path}" data-pref="${pref.code}" tabindex="0" role="button"
      aria-label="${pref.name} ${level.label}" style="fill-opacity:${opacity}">
      <title>${pref.name}・${level.label}</title></path>
      <path class="pref-hit" d="${pref.path}" data-pref="${pref.code}" aria-hidden="true"></path>`;
  }).join("");

  appEl.innerHTML = `
    <section class="screen screen-map">
      ${headerHtml("たびいろ帖", "旅の記録を、色とスタンプで。", `<button class="icon-button" type="button" data-action="go-my" aria-label="マイページ">♡</button>`)}
      ${progressHtml()}
      <div class="segmented" aria-label="地図と一覧の切り替え">
        <button type="button" class="active">地図</button>
        <button type="button" data-action="go-list">一覧</button>
      </div>
      <section class="card map-card" aria-label="日本地図">
        <div class="map-wrap">
          <div class="map-scroll ${mapZoom.scale > 1 ? "zoomed" : ""}" tabindex="0"
               aria-label="日本地図。ピンチ、ドラッグ、ダブルタップで拡大縮小と移動ができます">
            <svg class="japan-map" viewBox="0 0 400 470" preserveAspectRatio="xMinYMid meet" role="group" aria-label="47都道府県の日本地図">
              <g class="map-viewport" transform="translate(${mapZoom.x} ${mapZoom.y}) scale(${mapZoom.scale})">
                <rect class="inset-box" x="258" y="326" width="132" height="132" rx="12"></rect>
                <text class="inset-label" x="270" y="346">沖縄</text>
                ${paths}
              </g>
            </svg>
          </div>
          <div class="map-tools" aria-label="地図の拡大縮小">
            <button type="button" data-action="zoom-in" aria-label="地図を拡大">＋</button>
            <button type="button" data-action="zoom-out" aria-label="地図を縮小">−</button>
            <button type="button" class="map-reset" data-action="zoom-reset" aria-label="地図全体を表示">全体</button>
          </div>
          <div class="map-scale-label" aria-hidden="true">${mapZoom.scale <= 1 ? "全体" : `${mapZoom.scale.toFixed(1)}×`}</div>
        </div>
        <div class="legend">
          ${LEVELS.map((level) => `<span><i class="dot ${level.key}"></i>${level.label}</span>`).join("")}
        </div>
        <p class="map-credit">地図データ：Natural Earth（パブリックドメイン）</p>
        ${emblemCreditHtml()}
      </section>
      <section class="card pref-card" aria-label="選択中の都道府県">
        ${thumbHtml(selected, selected.name)}
        <div>
          <h2 style="margin-bottom:4px">${selected.name} ${badge(info.level)}</h2>
          <p class="subtle" style="margin:0">${info.count ? `${formatDate(info.lastDate)} 記録済み・${info.count}回` : "まだ色がついていません"}</p>
          <div class="actions">
            <button class="button small" type="button" data-action="open-album" data-pref="${selected.code}">アルバムを見る</button>
            <button class="button small ghost" type="button" data-action="new-record" data-pref="${selected.code}">記録する</button>
            <button class="button small ghost" type="button" data-action="share-map">地図を画像で保存・共有</button>
          </div>
        </div>
        ${info.level >= 3 ? `<div class="stamp small">${info.level >= 4 ? "宿泊済" : "観光済"}</div>` : ""}
      </section>
      <p class="subtle" style="text-align:center">踏破 ${current.landed}県 ／ 宿泊 ${current.stay}県 ／ 通過のみ ${current.passOnly}県</p>
    </section>`;
  setupMapInteractions();
  applyMapTransform();
}

function renderListItems() {
  const container = document.getElementById("prefList");
  if (!container) return;
  const query = listQuery.trim();
  let html = "";
  let visibleCount = 0;

  REGIONS.forEach((region) => {
    const prefs = PREFECTURES.filter((pref) => {
      if (pref.region !== region) return false;
      if (query && !pref.name.includes(query)) return false;
      if (listFilter !== "all" && prefInfo(pref.code).level !== Number(listFilter)) return false;
      return true;
    });
    if (!prefs.length) return;
    visibleCount += prefs.length;
    const regionSightseeing = PREFECTURES
      .filter((pref) => pref.region === region && prefInfo(pref.code).level >= 3).length;
    const regionTotal = PREFECTURES.filter((pref) => pref.region === region).length;
    html += `<div class="region-head"><h3>${region}</h3><span>${regionSightseeing}/${regionTotal}</span></div>`;
    html += prefs.map((pref) => {
      const info = prefInfo(pref.code);
      return `
        <button class="pref-row" type="button" data-action="open-album" data-pref="${pref.code}">
          ${thumbHtml(pref, pref.name)}
          <span>
            <span class="pref-name">${pref.name}</span>${badge(info.level)}
            <span class="pref-sub">${info.count ? `${info.count}回　${formatDate(info.lastDate)}` : "まだ記録がありません"}</span>
          </span>
          <span class="chevron" aria-hidden="true">›</span>
        </button>`;
    }).join("");
  });

  container.innerHTML = visibleCount ? html : `
    <div class="empty">
      <div class="stamp">未踏</div>
      <h3>見つかりませんでした</h3>
      <p class="subtle">県名やフィルターを変えて探してみてください。</p>
    </div>`;
}

function renderList() {
  appEl.innerHTML = `
    <section class="screen">
      ${headerHtml("県名一覧", "小さい県も、ここから確実に選べます。")}
      <div class="segmented" aria-label="地図と一覧の切り替え">
        <button type="button" data-action="go-map">地図</button>
        <button type="button" class="active">一覧</button>
      </div>
      <div class="search-box">
        <input id="prefSearch" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" value="${escapeHtml(listQuery)}" placeholder="県名で探す" aria-label="県名で探す">
      </div>
      <div class="chips" aria-label="到達レベルフィルター">
        <button class="chip ${listFilter === "all" ? "active" : ""}" type="button" data-filter="all">すべて</button>
        ${LEVELS.map((level) => `<button class="chip ${listFilter === String(level.value) ? "active" : ""}" type="button" data-filter="${level.value}">${level.label}</button>`).join("")}
      </div>
      <div id="prefList"></div>
      ${emblemCreditHtml()}
    </section>`;
  renderListItems();
  document.getElementById("prefSearch").addEventListener("input", (event) => {
    listQuery = event.target.value;
    renderListItems();
  });
}

function recordPhotosHtml(record) {
  if (!record.photos?.length) return "";
  return `<div class="photo-grid">${record.photos.map((src, index) => `
    <div class="photo-tile" data-label="写真${index + 1}"><img src="${src}" alt="${escapeHtml(record.place || "旅")}の写真${index + 1}"></div>`).join("")}</div>`;
}

function renderAlbum() {
  const pref = prefByCode(selectedPref);
  const info = prefInfo(pref.code);
  const heroPhoto = info.records.flatMap((record) => record.photos || [])[0];
  const stampText = info.level >= 4 ? "宿泊済" : info.level >= 3 ? "観光済" : info.level >= 2 ? "上陸済" : info.level >= 1 ? "通過済" : "未踏";

  appEl.innerHTML = `
    <section class="screen">
      <div class="top-row">
        <button class="icon-button" type="button" data-action="go-map" aria-label="地図に戻る">‹</button>
        <h2 style="margin:8px 0 0">${pref.name}アルバム</h2>
        <button class="icon-button" type="button" data-action="new-record" data-pref="${pref.code}" aria-label="この県の旅を記録">＋</button>
      </div>
      <div class="thumb hero-photo ${heroPhoto ? "" : `emblem-hero level-${levelByValue(info.level).key}`}" data-label="${escapeHtml(info.records[0]?.place || pref.name)}">
        ${heroPhoto ? `<img src="${heroPhoto}" alt="${pref.name}の代表写真"><span class="hero-emblem-badge level-${levelByValue(info.level).key}">${emblemSvgHtml(pref)}</span>` : emblemSvgHtml(pref, "pref-emblem hero-emblem")}
      </div>
      <section class="card">
        <div class="album-head">
          <div>
            <h2 class="album-title"><span class="album-emblem level-${levelByValue(info.level).key}">${emblemSvgHtml(pref)}</span><span>${pref.name} ${badge(info.level)}</span></h2>
            <p class="subtle" style="margin:0">${info.count ? `最後に行ったのは ${formatDate(info.lastDate)}` : "まだ色がついていません"}</p>
          </div>
          <div class="stamp">${stampText}</div>
        </div>
        <div class="meta-grid">
          <div class="meta-box"><strong>${info.count}回</strong><span>訪問</span></div>
          <div class="meta-box"><strong>${info.photoCount}枚</strong><span>写真</span></div>
          <div class="meta-box"><strong>${info.firstDate ? formatDate(info.firstDate).slice(0, 4) : "—"}</strong><span>初回</span></div>
        </div>
        <button class="button" type="button" data-action="new-record" data-pref="${pref.code}">この県の旅を記録</button>
      </section>
      <h3 style="margin:22px 2px 12px">訪問履歴</h3>
      ${info.records.length ? info.records.map((record) => `
        <article class="card record-card">
          <div class="record-top">
            <div>
              <div class="record-date">${formatDate(record.date)}</div>
              <div class="record-place">${escapeHtml(record.place || pref.name)}</div>
            </div>
            ${badge(record.level)}
          </div>
          ${record.comment ? `<p class="record-comment">${escapeHtml(record.comment)}</p>` : ""}
          ${recordPhotosHtml(record)}
          <p class="subtle">
            ${record.companions ? `一緒に行った人：${escapeHtml(record.companions)}　` : ""}
            ${record.transport ? `移動：${escapeHtml(record.transport)}` : ""}
          </p>
          <div class="actions">
            <button class="button small ghost" type="button" data-action="edit-record" data-id="${record.id}">編集</button>
            <button class="button small danger" type="button" data-action="delete-record" data-id="${record.id}">削除</button>
          </div>
        </article>`).join("") : `
        <div class="empty">
          <div class="stamp">未踏</div>
          <h3>まだ色がついていません</h3>
          <p class="subtle">行った日、通過した日、降り立った日を貼ると、地図に色がつきます。</p>
          <button class="button" type="button" data-action="new-record" data-pref="${pref.code}">最初の記録を貼る</button>
        </div>`}
    </section>`;
}

function renderRecordForm() {
  const editing = editingRecordId ? state.records.find((record) => record.id === editingRecordId) : null;
  const prefCode = editing ? editing.pref : selectedPref;
  const date = editing ? editing.date : todayValue();
  const levelValue = editing ? editing.level : 3;
  formPhotos = editing ? [...(editing.photos || [])] : [];
  // 既存記録の編集では、写真を選んでも県・日付を勝手に変えません。
  formPrefTouched = Boolean(editing);
  formDateTouched = Boolean(editing);

  appEl.innerHTML = `
    <section class="screen">
      <div class="top-row">
        <button class="icon-button" type="button" data-action="cancel-record" aria-label="戻る">‹</button>
        <div style="text-align:center">
          <h2 style="margin-bottom:2px">${editing ? "記録を直す" : "旅を記録"}</h2>
          <p class="catch">選ぶだけで、かんたんに記録</p>
        </div>
        <span style="width:44px;flex:0 0 44px"></span>
      </div>
      <form id="recordForm" class="card form-card">
        <div class="field">
          <label for="recordPref">都道府県<span class="required">必須</span></label>
          <div class="pref-select-row">
            <span id="recordPrefEmblem" class="record-pref-emblem level-${levelByValue(prefInfo(prefCode).level).key}">${emblemSvgHtml(prefByCode(prefCode))}</span>
            <select id="recordPref" required>
              ${PREFECTURES.map((pref) => `<option value="${pref.code}" ${pref.code === prefCode ? "selected" : ""}>${pref.name}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="field">
          <label for="recordDate">日付<span class="required">必須</span></label>
          <input id="recordDate" type="date" value="${date}" required>
        </div>
        <div class="field">
          <span class="field-label">到達レベル<span class="required">必須</span></span>
          <div class="level-picker">
            ${LEVELS.slice(1).map((level) => `
              <label class="level-option">
                <input type="radio" name="recordLevel" value="${level.value}" ${level.value === levelValue ? "checked" : ""} required>
                <span><i class="dot ${level.key}"></i>${level.label}</span>
              </label>`).join("")}
          </div>
        </div>
        <div class="field">
          <label for="recordPlace">行き先</label>
          <input id="recordPlace" type="text" autocomplete="off" enterkeyhint="next" value="${escapeHtml(editing?.place || "")}" placeholder="例：嵐山">
        </div>
        <div class="field">
          <label for="recordComment">コメント</label>
          <textarea id="recordComment" enterkeyhint="next" placeholder="その日のことを、ひとことでも。">${escapeHtml(editing?.comment || "")}</textarea>
        </div>
        <div class="field">
          <label for="recordCompanions">一緒に行った人</label>
          <input id="recordCompanions" type="text" autocomplete="off" enterkeyhint="next" value="${escapeHtml(editing?.companions || "")}" placeholder="例：みんな">
        </div>
        <div class="field">
          <label for="recordTransport">移動手段</label>
          <select id="recordTransport">
            ${["", "電車", "新幹線", "車", "飛行機", "船", "バス", "徒歩", "その他"].map((transport) => `
              <option value="${transport}" ${transport === (editing?.transport || "") ? "selected" : ""}>${transport || "選ばない"}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <span class="field-label">写真</span>
          <label class="file-box">
            写真を追加<br><small>最大6枚まで。自動で縮小して保存します。</small>
            <input id="recordPhotos" type="file" accept="image/*" multiple>
          </label>
          <p id="photoAutoNote" class="auto-note" aria-live="polite">写真を選ぶと、撮影日と都道府県を自動で入力します。位置情報は端末の中だけで使い、外部へは送りません。</p>
          <div id="photoPreview" class="preview-grid"></div>
          <div class="actions" id="photoActions" style="display:none">
            <button class="button small ghost" type="button" data-action="clear-photos">写真を外す</button>
          </div>
        </div>
        <div id="formError" class="error" role="alert"></div>
        <button class="button submit-button" type="submit">帖に貼る</button>
        <p class="subtle" style="text-align:center;margin:12px 0 0">貼ると地図に色がつきます</p>
      </form>
    </section>`;

  renderPhotoPreview();
  document.getElementById("recordPref").addEventListener("change", (event) => {
    formPrefTouched = true;
    updateRecordPrefEmblem(event.target.value);
  });
  document.getElementById("recordDate").addEventListener("change", () => { formDateTouched = true; });
  document.getElementById("recordPhotos").addEventListener("change", handleRecordPhotos);
  document.getElementById("recordForm").addEventListener("submit", saveRecordFromForm);
}

function renderPhotoPreview() {
  const preview = document.getElementById("photoPreview");
  const actions = document.getElementById("photoActions");
  if (!preview) return;
  preview.innerHTML = formPhotos.map((src, index) => `
    <div class="photo-tile preview-tile" data-label="写真${index + 1}">
      <img src="${src}" alt="添付写真${index + 1}のプレビュー">
      <button class="photo-remove" type="button" data-remove-photo="${index}" aria-label="写真${index + 1}を削除">×</button>
    </div>`).join("");
  if (actions) actions.style.display = formPhotos.length ? "flex" : "none";
}

async function handleRecordPhotos(event) {
  const files = [...event.target.files].slice(0, Math.max(0, 6 - formPhotos.length));
  if (!files.length) {
    showToast("写真は最大6枚までです。");
    return;
  }
  try {
    await applyPhotoExif(files);
    for (const file of files) {
      formPhotos.push(await resizeImage(file));
    }
    renderPhotoPreview();
    showToast("写真を帖に挟みました。");
  } catch (error) {
    console.error(error);
    showToast("写真を読み込めませんでした。別の写真でお試しください。");
  } finally {
    event.target.value = "";
  }
}

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new Image();
      image.onerror = reject;
      image.onload = () => {
        const maxSize = 900;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function saveRecordFromForm(event) {
  event.preventDefault();
  const pref = Number(document.getElementById("recordPref").value);
  const date = document.getElementById("recordDate").value;
  const levelInput = document.querySelector('input[name="recordLevel"]:checked');
  const errorBox = document.getElementById("formError");
  if (!pref || !date || !levelInput) {
    errorBox.textContent = "都道府県、日付、到達レベルを選んでください。";
    errorBox.classList.add("show");
    return;
  }

  const record = {
    id: editingRecordId || `r-${Date.now()}`,
    pref,
    date,
    level: Number(levelInput.value),
    place: document.getElementById("recordPlace").value.trim(),
    comment: document.getElementById("recordComment").value.trim(),
    companions: document.getElementById("recordCompanions").value.trim(),
    transport: document.getElementById("recordTransport").value,
    photos: [...formPhotos]
  };

  const previousState = clone(state);
  if (editingRecordId) {
    const index = state.records.findIndex((item) => item.id === editingRecordId);
    if (index >= 0) state.records[index] = record;
  } else {
    state.records.push(record);
  }

  if (!saveState()) {
    state = previousState;
    return;
  }

  selectedPref = pref;
  editingRecordId = null;
  formPhotos = [];
  const stampText = record.level >= 4 ? "宿泊済" : record.level >= 3 ? "観光済" : record.level >= 2 ? "上陸済" : "通過済";
  stampOverlayEl.innerHTML = `<div class="stamp emblem-stamp-overlay level-${levelByValue(record.level).key}">${emblemSvgHtml(prefByCode(pref), "pref-emblem", record.level)}<span>${prefByCode(pref).name}<br>${stampText}</span></div>`;
  stampOverlayEl.classList.add("show");
  setTimeout(() => {
    stampOverlayEl.classList.remove("show");
    setView("map");
    showToast(`${prefByCode(pref).name}に色がつきました。`);
  }, 1150);
}

/* ---- 写真からの自動入力（EXIF） ----
   JPEGのEXIFから撮影日時とGPS位置だけを端末内で読み取ります。
   外部ライブラリは使わず、位置情報を外部へ送ることもありません。 */
function updateRecordPrefEmblem(code) {
  const pref = prefByCode(code);
  const emblemBox = document.getElementById("recordPrefEmblem");
  if (!pref || !emblemBox) return;
  emblemBox.className = `record-pref-emblem level-${levelByValue(prefInfo(pref.code).level).key}`;
  emblemBox.innerHTML = emblemSvgHtml(pref);
}

async function readPhotoExif(file) {
  try {
    const buffer = await file.arrayBuffer();
    const view = new DataView(buffer);
    if (view.byteLength < 4 || view.getUint16(0) !== 0xffd8) return null; // JPEG以外
    let offset = 2;
    while (offset + 4 <= view.byteLength) {
      const marker = view.getUint16(offset);
      if ((marker & 0xff00) !== 0xff00) break;
      const length = view.getUint16(offset + 2);
      if (length < 2 || offset + 2 + length > view.byteLength) break;
      if (marker === 0xffe1 && length > 8 &&
          view.getUint32(offset + 4) === 0x45786966 && view.getUint16(offset + 8) === 0) {
        return parseExifTiff(view, offset + 10);
      }
      if (marker === 0xffda) break; // 画像データ開始
      offset += 2 + length;
    }
    return null;
  } catch (error) {
    console.warn("EXIFを読み取れませんでした。", error);
    return null;
  }
}

function parseExifTiff(view, tiffStart) {
  const little = view.getUint16(tiffStart) === 0x4949;
  const u16 = (at) => view.getUint16(at, little);
  const u32 = (at) => view.getUint32(at, little);
  if (u16(tiffStart + 2) !== 42) return null;
  const typeSizes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

  function readIfd(ifdOffset) {
    const entries = {};
    const at = tiffStart + ifdOffset;
    if (at + 2 > view.byteLength) return entries;
    const count = u16(at);
    for (let i = 0; i < count; i += 1) {
      const entryAt = at + 2 + i * 12;
      if (entryAt + 12 > view.byteLength) break;
      const tag = u16(entryAt);
      const type = u16(entryAt + 2);
      const num = u32(entryAt + 4);
      const size = (typeSizes[type] || 1) * num;
      const valueAt = size <= 4 ? entryAt + 8 : tiffStart + u32(entryAt + 8);
      if (valueAt + size > view.byteLength) continue;
      if (type === 2) { // ASCII
        let text = "";
        for (let j = 0; j < num; j += 1) {
          const code = view.getUint8(valueAt + j);
          if (!code) break;
          text += String.fromCharCode(code);
        }
        entries[tag] = text;
      } else if (type === 5 || type === 10) { // RATIONAL
        const values = [];
        for (let j = 0; j < num; j += 1) {
          const numr = type === 5 ? u32(valueAt + j * 8) : view.getInt32(valueAt + j * 8, little);
          const den = type === 5 ? u32(valueAt + j * 8 + 4) : view.getInt32(valueAt + j * 8 + 4, little);
          values.push(den ? numr / den : 0);
        }
        entries[tag] = values;
      } else if (type === 3) {
        entries[tag] = u16(valueAt);
      } else if (type === 4) {
        entries[tag] = u32(valueAt);
      }
    }
    return entries;
  }

  const ifd0 = readIfd(u32(tiffStart + 4));
  const exifIfd = ifd0[0x8769] ? readIfd(ifd0[0x8769]) : {};
  const gpsIfd = ifd0[0x8825] ? readIfd(ifd0[0x8825]) : {};

  let date = null;
  const dateText = exifIfd[0x9003] || ifd0[0x0132] || "";
  const dateMatch = String(dateText).match(/^(\d{4}):(\d{2}):(\d{2})/);
  if (dateMatch) date = `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}`;

  let lat = null;
  let lon = null;
  const toDegrees = (values) => (Array.isArray(values) && values.length >= 3
    ? values[0] + values[1] / 60 + values[2] / 3600 : null);
  lat = toDegrees(gpsIfd[2]);
  lon = toDegrees(gpsIfd[4]);
  if (lat !== null && gpsIfd[1] === "S") lat = -lat;
  if (lon !== null && gpsIfd[3] === "W") lon = -lon;
  if (lat === 0 && lon === 0) { lat = null; lon = null; }

  if (!date && lat === null) return null;
  return { date, lat, lon };
}

/* GPS座標から都道府県を判定します。
   地図パス（viewBox 0 0 400 470）への投影は、県庁所在地46地点で
   適合させた式 x=(経度-128.2)*22.0 / y=(45.8-緯度)*26.9+6 を使い、
   実境界ポリゴンの中にあるかで判定します。海沿い・県境付近で
   ポリゴンの外に出た場合は、最も近い県境まで約14px（約0.5度）以内なら
   その県とみなします。沖縄はインセット表示のため緯度経度の範囲で判定します。 */
let prefPolygonsCache = null;
function prefPolygons() {
  if (prefPolygonsCache) return prefPolygonsCache;
  prefPolygonsCache = PREFECTURES.filter((pref) => pref.code !== 47).map((pref) => ({
    code: pref.code,
    rings: pref.path.split("M").slice(1).map((sub) => {
      const points = [];
      const matches = sub.matchAll(/(-?[\d.]+) (-?[\d.]+)/g);
      for (const match of matches) points.push([Number(match[1]), Number(match[2])]);
      return points;
    }).filter((ring) => ring.length >= 3)
  }));
  return prefPolygonsCache;
}

function pointInRing(x, y, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lengthSq = dx * dx + dy * dy;
  const t = lengthSq ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lengthSq)) : 0;
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function prefFromLatLon(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < 24 || lat > 46 || lon < 122 || lon > 146.5) return null;
  if (lat < 27.6 && lon < 132) return 47; // 沖縄（本島・宮古・八重山など）
  if (lat < 29.6 && lon >= 128.4 && lon < 131.2) return 46; // 奄美など鹿児島の島々
  const x = (lon - 128.2) * 22.0;
  const y = (45.8 - lat) * 26.9 + 6;
  let nearest = { code: null, distance: Infinity };
  for (const pref of prefPolygons()) {
    for (const ring of pref.rings) {
      if (pointInRing(x, y, ring)) return pref.code;
      for (let i = 0; i < ring.length; i += 1) {
        const [x1, y1] = ring[i];
        const [x2, y2] = ring[(i + 1) % ring.length];
        const distance = distanceToSegment(x, y, x1, y1, x2, y2);
        if (distance < nearest.distance) nearest = { code: pref.code, distance };
      }
    }
  }
  return nearest.distance <= 14 ? nearest.code : null;
}

async function applyPhotoExif(files) {
  const note = document.getElementById("photoAutoNote");
  let exif = null;
  for (const file of files) {
    exif = await readPhotoExif(file);
    if (exif && (exif.date || exif.lat !== null)) break;
  }
  if (!exif) {
    if (note) note.textContent = "この写真には撮影日・位置情報がなかったので、県と日付は手で選んでください。";
    return;
  }
  const filled = [];
  const skipped = [];
  const prefCode = exif.lat !== null ? prefFromLatLon(exif.lat, exif.lon) : null;
  if (prefCode) {
    if (!formPrefTouched) {
      document.getElementById("recordPref").value = String(prefCode);
      updateRecordPrefEmblem(prefCode);
      filled.push(`${prefByCode(prefCode).name}`);
    } else {
      skipped.push("都道府県");
    }
  }
  if (exif.date) {
    if (!formDateTouched) {
      document.getElementById("recordDate").value = exif.date;
      const [, month, day] = exif.date.split("-");
      filled.push(`${Number(month)}月${Number(day)}日`);
    } else {
      skipped.push("日付");
    }
  }
  if (!note) return;
  if (filled.length) {
    note.textContent = `写真から${filled.join("・")}を入力しました。違うときは手で直してください。`
      + (skipped.length ? `（手で直した${skipped.join("・")}はそのままにしました）` : "");
  } else if (exif.lat !== null && !prefCode) {
    note.textContent = "写真の場所から都道府県を判定できませんでした。県と日付は手で選んでください。";
  } else if (skipped.length) {
    note.textContent = `手で直した${skipped.join("・")}は、写真の情報で上書きしませんでした。`;
  } else {
    note.textContent = "この写真には撮影日・位置情報がなかったので、県と日付は手で選んでください。";
  }
}

/* ---- バックアップ書き出し／読み込み ---- */
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function exportBackup() {
  const payload = {
    app: "tabiiro-cho",
    kind: "backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    state: clone(state)
  };
  const filename = `tabiiro-cho-backup-${todayValue().replaceAll("-", "")}.json`;
  downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }), filename);
  const note = document.getElementById("backupNote");
  if (note) note.textContent = `バックアップを書き出しました（記録${state.records.length}件）。ファイルは大切な場所へ保管してください。`;
  showToast("バックアップを書き出しました。");
}

function normalizeBackupState(candidate) {
  if (!candidate || typeof candidate !== "object") throw new Error("データの形が違います");
  if (!Array.isArray(candidate.records)) throw new Error("記録が見つかりません");
  const records = candidate.records.map((record, index) => {
    const pref = Number(record?.pref);
    const level = Number(record?.level);
    if (!Number.isInteger(pref) || pref < 1 || pref > 47) throw new Error(`記録${index + 1}の都道府県が不正です`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(record?.date || ""))) throw new Error(`記録${index + 1}の日付が不正です`);
    if (!Number.isInteger(level) || level < 1 || level > 4) throw new Error(`記録${index + 1}の到達レベルが不正です`);
    const photos = Array.isArray(record.photos) ? record.photos.filter((src) => typeof src === "string") : [];
    return {
      id: typeof record.id === "string" && record.id ? record.id : `r-restored-${index}`,
      pref,
      date: String(record.date),
      level,
      place: String(record.place || ""),
      comment: String(record.comment || ""),
      companions: String(record.companions || ""),
      transport: String(record.transport || ""),
      photos
    };
  });
  const sharedIn = candidate.shared && typeof candidate.shared === "object" ? candidate.shared : {};
  const shared = {
    title: String(sharedIn.title || "共有アルバム"),
    date: String(sharedIn.date || ""),
    members: Array.isArray(sharedIn.members) ? sharedIn.members.map(String) : [],
    photos: Array.isArray(sharedIn.photos) ? sharedIn.photos.map((photo, index) => ({
      id: typeof photo?.id === "string" && photo.id ? photo.id : `sp-restored-${index}`,
      label: String(photo?.label || "写真"),
      tone: String(photo?.tone || "river"),
      src: typeof photo?.src === "string" ? photo.src : ""
    })) : [],
    comments: Array.isArray(sharedIn.comments) ? sharedIn.comments.map((comment, index) => ({
      id: typeof comment?.id === "string" && comment.id ? comment.id : `sc-restored-${index}`,
      author: String(comment?.author || ""),
      text: String(comment?.text || "")
    })) : []
  };
  return {
    version: Number(candidate.version) || 1,
    reflectShared: Boolean(candidate.reflectShared),
    records,
    shared
  };
}

async function handleBackupFile(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  const note = document.getElementById("backupNote");
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || parsed.app !== "tabiiro-cho" || parsed.kind !== "backup" || !parsed.state) {
      throw new Error("たびいろ帖のバックアップファイルではありません");
    }
    const restored = normalizeBackupState(parsed.state);
    const ok = window.confirm(
      `バックアップ（記録${restored.records.length}件）を読み込みます。\n今の記録${state.records.length}件は上書きされます。よろしいですか？`);
    if (!ok) {
      if (note) note.textContent = "読み込みを取りやめました。今の記録はそのままです。";
      return;
    }
    const previousState = clone(state);
    state = restored;
    if (!saveState()) {
      state = previousState;
      if (note) note.textContent = "保存容量を超えたため、読み込みを戻しました。今の記録はそのままです。";
      return;
    }
    selectedPref = 26;
    setView("map");
    showToast(`バックアップから記録${restored.records.length}件を戻しました。`);
  } catch (error) {
    console.warn("バックアップを読み込めませんでした。", error);
    if (note) note.textContent = `読み込めませんでした（${error.message}）。今の記録はそのまま残っています。`;
    showToast("バックアップを読み込めませんでした。今の記録はそのままです。");
  }
}

/* ---- 地図画像の保存・共有 ----
   SVGを組み立ててcanvasでPNG化します。地図の形・縦横比は画面と同じ
   パスを等倍スケールするだけなので、歪みません。 */
const LEVEL_FILL = { 0: "#CFC8BC", 1: "#7FC8E8", 2: "#69B578", 3: "#F28C28", 4: "#8B6FC7" };

function buildMapShareSvg() {
  const current = stats();
  const paths = PREFECTURES.map((pref) => {
    const level = prefInfo(pref.code).level;
    return `<path d="${pref.path}" fill="${LEVEL_FILL[level]}" stroke="#FFF7E8" stroke-width="1.1" stroke-linejoin="round"/>`;
  }).join("");
  const legend = LEVELS.map((level, index) => {
    const x = [90, 260, 430, 680, 850][index];
    return `<circle cx="${x}" cy="1218" r="13" fill="${LEVEL_FILL[level.value]}"/>`
      + `<text x="${x + 24}" y="1229" font-size="30" font-weight="700" fill="#8A6F5C">${level.label}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">`
    + `<rect width="1080" height="1350" fill="#FFF7E8"/>`
    + `<rect x="26" y="26" width="1028" height="1298" rx="36" fill="none" stroke="#E8D7BE" stroke-width="3"/>`
    + `<text x="72" y="118" font-size="68" font-weight="900" fill="#4A2C1A" font-family="sans-serif">たびいろ帖</text>`
    + `<text x="74" y="168" font-size="30" font-weight="700" fill="#8A6F5C" font-family="sans-serif">旅の記録を、色とスタンプで。</text>`
    + `<g transform="rotate(-8 928 132)">`
    + `<circle cx="928" cy="132" r="80" fill="none" stroke="#E4572E" stroke-width="5"/>`
    + `<circle cx="928" cy="132" r="67" fill="none" stroke="#E4572E" stroke-width="2"/>`
    + `<text x="928" y="122" text-anchor="middle" font-size="27" font-weight="900" fill="#E4572E" font-family="sans-serif">観光制覇</text>`
    + `<text x="928" y="164" text-anchor="middle" font-size="38" font-weight="900" fill="#E4572E" font-family="sans-serif">${current.sightseeing}/47</text></g>`
    + `<text x="72" y="252" font-size="52" font-weight="900" fill="#4A2C1A" font-family="sans-serif">観光制覇 ${current.sightseeing}/47（${current.percent}%）</text>`
    + `<text x="1008" y="252" text-anchor="end" font-size="30" font-weight="700" fill="#8A6F5C" font-family="sans-serif">${formatDate(todayValue())}</text>`
    + `<g transform="translate(170 282) scale(1.85)">`
    + `<rect x="258" y="326" width="132" height="132" rx="12" fill="rgba(255,253,247,0.72)" stroke="#E8D7BE" stroke-dasharray="5 5"/>`
    + `<text x="270" y="346" font-size="13" font-weight="800" fill="#8A6F5C" font-family="sans-serif">沖縄</text>`
    + `${paths}</g>`
    + `<g font-family="sans-serif">${legend}</g>`
    + `<text x="72" y="1292" font-size="27" font-weight="700" fill="#8A6F5C" font-family="sans-serif">踏破 ${current.landed}県 ／ 宿泊 ${current.stay}県 ／ 通過のみ ${current.passOnly}県</text>`
    + `<text x="1008" y="1292" text-anchor="end" font-size="22" fill="#B39B84" font-family="sans-serif">地図：Natural Earth</text>`
    + `</svg>`;
}

function svgToPngBlob(svgText) {
  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const image = new Image();
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("画像を作れませんでした")); };
    image.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 1080;
        canvas.height = 1350;
        const context = canvas.getContext("2d");
        context.fillStyle = "#FFF7E8";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNGを作れませんでした"))), "image/png");
      } catch (error) {
        URL.revokeObjectURL(url);
        reject(error);
      }
    };
    image.src = url;
  });
}

async function saveMapImage(mode) {
  try {
    const blob = await svgToPngBlob(buildMapShareSvg());
    const filename = `tabiiro-cho-map-${todayValue().replaceAll("-", "")}.png`;
    if (mode === "share" && typeof File !== "undefined" && navigator.canShare) {
      const file = new File([blob], filename, { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "たびいろ帖", text: "旅の記録を、色とスタンプで。" });
        return;
      }
    }
    downloadBlob(blob, filename);
    showToast("地図の画像を保存しました。");
  } catch (error) {
    if (error?.name === "AbortError") return; // 共有シートを閉じただけ
    console.error(error);
    showToast("地図の画像を作れませんでした。もう一度お試しください。");
  }
}

function renderShare() {
  const shared = state.shared;
  appEl.innerHTML = `
    <section class="screen">
      ${headerHtml("共有アルバム", "みんなで旅を共有する", `<button class="icon-button" type="button" data-action="copy-invite" aria-label="招待リンクをコピー">＋</button>`)}
      <section class="card">
        <div class="album-head">
          <div>
            <h2>${escapeHtml(shared.title)}</h2>
            <p class="subtle" style="margin:0">${escapeHtml(shared.date)}・${shared.members.length}人でおでかけ</p>
          </div>
          <div class="members" aria-label="同行者">
            ${shared.members.map((member) => `<span class="avatar" title="${escapeHtml(member)}">${escapeHtml(member.slice(0, 1))}</span>`).join("")}
          </div>
        </div>
        <p class="subtle">みんなで記録中。写真とコメントを追加できます。</p>
        <div class="actions">
          <button class="button secondary" type="button" data-action="copy-invite">一緒に行った人を招待</button>
          <button class="button ghost" type="button" data-action="add-member">メンバー追加</button>
        </div>
      </section>

      <section class="card">
        <div class="progress-head">
          <h3 style="margin:0">みんなの写真</h3>
          <span class="subtle">${shared.photos.length}枚</span>
        </div>
        <div class="photo-grid">
          ${shared.photos.map((photo) => `
            <div class="photo-tile tone-${escapeHtml(photo.tone || "river")}" data-label="${escapeHtml(photo.label || "写真")}">
              ${photo.src ? `<img src="${photo.src}" alt="${escapeHtml(photo.label || "共有写真")}">` : ""}
            </div>`).join("")}
        </div>
        <label class="file-box">
          共有アルバムに写真を追加
          <input id="sharedPhoto" type="file" accept="image/*">
        </label>
      </section>

      <section class="card">
        <h3>コメント</h3>
        <div id="sharedComments">
          ${shared.comments.map((comment) => `
            <div class="comment"><strong>${escapeHtml(comment.author)}</strong><p>${escapeHtml(comment.text)}</p></div>`).join("")}
        </div>
        <form id="commentForm" class="inline-form">
          <input id="commentText" type="text" autocomplete="off" enterkeyhint="send" placeholder="思い出をひとこと" aria-label="コメント">
          <button class="button" type="submit">送る</button>
        </form>
      </section>

      <section class="card">
        <div class="toggle-row">
          <div>
            <h3 style="margin-bottom:4px">自分の地図へ反映</h3>
            <p class="subtle" style="margin:0">ONにしても、勝手に制覇率は変わりません。反映したい記録を選ぶための設定です。</p>
          </div>
          <label class="switch" aria-label="自分の地図へ反映">
            <input id="reflectShared" type="checkbox" ${state.reflectShared ? "checked" : ""}>
            <span></span>
          </label>
        </div>
      </section>
      <p class="subtle" style="text-align:center">MVPでは招待リンクはダミーです。本物の共有は次の段階でつなげます。</p>
    </section>`;

  document.getElementById("commentForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.getElementById("commentText");
    const text = input.value.trim();
    if (!text) return;
    state.shared.comments.push({ id: `sc-${Date.now()}`, author: "やまだ", text });
    if (saveState()) {
      renderShare();
      showToast("コメントを貼りました。");
    }
  });

  document.getElementById("sharedPhoto").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      const src = await resizeImage(file);
      state.shared.photos.unshift({ id: `sp-${Date.now()}`, label: "新しい写真", tone: "river", src });
      if (saveState()) {
        renderShare();
        showToast("共有アルバムに写真を追加しました。");
      }
    } catch (error) {
      console.error(error);
      showToast("写真を読み込めませんでした。");
    }
  });

  document.getElementById("reflectShared").addEventListener("change", (event) => {
    state.reflectShared = event.target.checked;
    if (saveState()) {
      showToast(state.reflectShared ? "自分の地図への反映をONにしました。" : "自分の地図への反映をOFFにしました。");
    }
  });
}

function renderMy() {
  const current = stats();
  const nextPref = prefInfo(30).level === 0
    ? prefByCode(30)
    : PREFECTURES.find((pref) => prefInfo(pref.code).level === 0) || prefByCode(30);
  const regionBars = REGIONS.map((region) => {
    const prefs = PREFECTURES.filter((pref) => pref.region === region);
    const done = prefs.filter((pref) => prefInfo(pref.code).level >= 3).length;
    const percent = Math.round((done / prefs.length) * 100);
    return `
      <div class="region-bar">
        <span>${region}</span>
        <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
        <span>${done}/${prefs.length}</span>
      </div>`;
  }).join("");

  const stamps = [];
  if (current.sightseeing >= 1) stamps.push({ text: "観光済", className: "" });
  if (current.stay >= 1) stamps.push({ text: "宿泊済", className: "blue" });
  if (state.records.some((record) => recordsForPref(record.pref).length >= 3)) stamps.push({ text: "再訪<br>3回", className: "green" });
  if (current.landed >= 10) stamps.push({ text: "踏破<br>10県", className: "brown" });
  if (!stamps.length) stamps.push({ text: "最初の<br>一県", className: "" });
  const collectedEmblems = current.infos.filter((info) => info.level >= 3);

  appEl.innerHTML = `
    <section class="screen">
      <div class="top-row">
        <div class="profile">
          <span class="avatar">や</span>
          <div>
            <h1 style="font-size:26px">やまだ</h1>
            <p class="catch">旅人 Lv.${Math.max(1, Math.floor(current.sightseeing / 4) + 1)}</p>
          </div>
        </div>
        <div class="stamp small">旅人</div>
      </div>
      ${progressHtml(true)}
      <div class="stats-grid">
        <div class="stat-card"><strong>${current.landed}県</strong><span>踏破</span></div>
        <div class="stat-card"><strong>${current.stay}県</strong><span>宿泊</span></div>
        <div class="stat-card"><strong>${current.passOnly}県</strong><span>通過のみ</span></div>
      </div>
      <section class="card">
        <h3>地方別制覇率</h3>
        ${regionBars}
      </section>
      <section class="card">
        <h3>獲得スタンプ</h3>
        <div class="stamp-row">
          ${stamps.map((stamp) => `<div class="stamp small ${stamp.className}">${stamp.text}</div>`).join("")}
        </div>
        <h4 class="emblem-stamps-title">集めた都道府県章</h4>
        ${collectedEmblems.length ? `<div class="emblem-stamp-grid">
          ${collectedEmblems.map((info) => `<button class="emblem-stamp level-${levelByValue(info.level).key}" type="button" data-action="open-album" data-pref="${info.pref.code}" aria-label="${info.pref.name}アルバムを開く">${emblemSvgHtml(info.pref)}<span>${info.pref.name}</span></button>`).join("")}
        </div>` : `<p class="subtle" style="margin:0">観光以上の記録を貼ると、その県の標章スタンプが集まります。</p>`}
      </section>
      <section class="card next-card">
        ${thumbHtml(nextPref, nextPref.name)}
        <div>
          <div class="eyebrow">次に狙う県</div>
          <h2>${nextPref.name}</h2>
          <p class="subtle">まだ色がついていません。次の旅で最初のスタンプを。</p>
          <button class="button small" type="button" data-action="new-record" data-pref="${nextPref.code}">記録する</button>
        </div>
      </section>
      <section class="card settings-list" aria-label="設定">
        <button type="button" data-action="save-map"><span>地図を画像で保存</span><span>›</span></button>
        <button type="button" data-action="share-map"><span>地図を共有する</span><span>›</span></button>
        <button type="button" data-action="export-backup"><span>バックアップを書き出す</span><span>›</span></button>
        <button type="button" data-action="import-backup"><span>バックアップから戻す</span><span>›</span></button>
        <input id="backupFile" type="file" accept="application/json,.json" hidden>
        <p id="backupNote" class="settings-note" aria-live="polite">記録と写真はこの端末の中に保存されています。機種変更の前にバックアップを書き出しておくと安心です。</p>
        <button type="button" data-action="go-list"><span>県名一覧を見る</span><span>›</span></button>
        <button type="button" data-action="copy-invite"><span>招待リンクをコピー</span><span>›</span></button>
        <button type="button" data-action="reset-sample"><span>サンプルデータに戻す</span><span>›</span></button>
        <button type="button" data-action="clear-records"><span>記録をすべて消す</span><span>›</span></button>
      </section>
      ${emblemCreditHtml()}
    </section>`;
  document.getElementById("backupFile").addEventListener("change", handleBackupFile);
}

function render() {
  updateNav();
  if (view === "map") renderMap();
  else if (view === "list") renderList();
  else if (view === "album") renderAlbum();
  else if (view === "record") renderRecordForm();
  else if (view === "share") renderShare();
  else if (view === "my") renderMy();
}

async function copyInvite() {
  const dummyLink = "https://example.com/tabiiro-cho/invite/kyoto-sanpo";
  try {
    await navigator.clipboard.writeText(dummyLink);
    showToast("招待リンクをコピーしました（MVP用ダミー）。");
  } catch (error) {
    window.prompt("招待リンクをコピーしてください（MVP用ダミー）", dummyLink);
  }
}

document.querySelectorAll("[data-nav]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.nav === "record") editingRecordId = null;
    setView(button.dataset.nav);
  });
});

appEl.addEventListener("click", (event) => {
  const removePhotoButton = event.target.closest("[data-remove-photo]");
  if (removePhotoButton) {
    formPhotos.splice(Number(removePhotoButton.dataset.removePhoto), 1);
    renderPhotoPreview();
    showToast("写真を外しました。");
    return;
  }

  const prefPath = event.target.closest("[data-pref].pref-path, [data-pref].pref-hit");
  if (prefPath && Date.now() < suppressMapClickUntil) return;
  if (prefPath) {
    selectedPref = Number(prefPath.dataset.pref);
    renderMap();
    return;
  }

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    listFilter = filterButton.dataset.filter;
    renderList();
    return;
  }

  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "go-map") setView("map");
  else if (action === "go-list") setView("list");
  else if (action === "go-my") setView("my");
  else if (action === "open-album") setView("album", { pref: button.dataset.pref });
  else if (action === "new-record") {
    editingRecordId = null;
    setView("record", { pref: button.dataset.pref || selectedPref });
  } else if (action === "cancel-record") {
    editingRecordId = null;
    setView("album");
  } else if (action === "edit-record") {
    const record = state.records.find((item) => item.id === button.dataset.id);
    if (record) {
      editingRecordId = record.id;
      selectedPref = record.pref;
      setView("record");
    }
  } else if (action === "delete-record") {
    const record = state.records.find((item) => item.id === button.dataset.id);
    if (record && window.confirm(`${prefByCode(record.pref).name}の記録を削除しますか？`)) {
      state.records = state.records.filter((item) => item.id !== record.id);
      if (saveState()) {
        renderAlbum();
        showToast("記録を削除し、色と制覇率を再計算しました。");
      }
    }
  } else if (action === "clear-photos") {
    formPhotos = [];
    renderPhotoPreview();
  } else if (action === "zoom-in") {
    zoomMapBy(1.5, { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 }, true);
  } else if (action === "zoom-out") {
    zoomMapBy(1 / 1.5, { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 }, true);
  } else if (action === "zoom-reset") {
    resetMapZoom(true);
  } else if (action === "save-map") {
    saveMapImage("download");
  } else if (action === "share-map") {
    saveMapImage("share");
  } else if (action === "export-backup") {
    exportBackup();
  } else if (action === "import-backup") {
    document.getElementById("backupFile")?.click();
  } else if (action === "copy-invite") {
    copyInvite();
  } else if (action === "add-member") {
    const name = window.prompt("追加するメンバーの名前を入れてください", "あたらしい人");
    if (name?.trim()) {
      state.shared.members.push(name.trim());
      if (saveState()) {
        renderShare();
        showToast(`${name.trim()}さんを追加しました。`);
      }
    }
  } else if (action === "reset-sample") {
    if (window.confirm("サンプルデータに戻しますか？今の記録は消えます。")) {
      state = clone(SAMPLE_STATE);
      selectedPref = 26;
      if (saveState()) {
        setView("map");
        showToast("サンプルデータに戻しました。");
      }
    }
  } else if (action === "clear-records") {
    if (window.confirm("記録をすべて消しますか？共有アルバムは残ります。")) {
      state.records = [];
      if (saveState()) {
        setView("map");
        showToast("記録をすべて消しました。");
      }
    }
  }
});

appEl.addEventListener("keydown", (event) => {
  const prefPath = event.target.closest?.("[data-pref].pref-path");
  if (prefPath && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    selectedPref = Number(prefPath.dataset.pref);
    renderMap();
  }
});

/* ---- 地図ズーム ----
   列島そのものの形は変えず、SVG全体へ translate + scale を掛けるだけです。
   初期表示（scale=1）では viewBox 0 0 400 470 の中に北海道から九州・
   沖縄インセットまでが収まり、左端は九州側に寄せてあります。 */
function clampMapZoom(zoom) {
  const scale = Math.min(MAP_MAX_SCALE, Math.max(MAP_MIN_SCALE, zoom.scale));
  return {
    scale,
    x: Math.min(0, Math.max(MAP_WIDTH - MAP_WIDTH * scale, zoom.x)),
    y: Math.min(0, Math.max(MAP_HEIGHT - MAP_HEIGHT * scale, zoom.y))
  };
}

function applyMapTransform() {
  const viewport = document.querySelector(".map-viewport");
  if (viewport) {
    viewport.setAttribute("transform", `translate(${mapZoom.x} ${mapZoom.y}) scale(${mapZoom.scale})`);
  }
  const scroller = document.querySelector(".map-scroll");
  if (scroller) scroller.classList.toggle("zoomed", mapZoom.scale > 1);
  const label = document.querySelector(".map-scale-label");
  if (label) label.textContent = mapZoom.scale <= 1 ? "全体" : `${mapZoom.scale.toFixed(1)}×`;
  const zoomOut = document.querySelector('[data-action="zoom-out"]');
  const zoomIn = document.querySelector('[data-action="zoom-in"]');
  const zoomReset = document.querySelector('[data-action="zoom-reset"]');
  if (zoomOut) zoomOut.disabled = mapZoom.scale <= MAP_MIN_SCALE;
  if (zoomReset) zoomReset.disabled = mapZoom.scale <= MAP_MIN_SCALE && mapZoom.x === 0 && mapZoom.y === 0;
  if (zoomIn) zoomIn.disabled = mapZoom.scale >= MAP_MAX_SCALE;
}

function cancelMapAnimation() {
  if (mapAnimationId !== null) cancelAnimationFrame(mapAnimationId);
  mapAnimationId = null;
}

function animateMapTo(target) {
  cancelMapAnimation();
  const from = { ...mapZoom };
  const to = clampMapZoom(target);
  const start = performance.now();
  const duration = 260;
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    mapZoom = clampMapZoom({
      scale: from.scale + (to.scale - from.scale) * eased,
      x: from.x + (to.x - from.x) * eased,
      y: from.y + (to.y - from.y) * eased
    });
    applyMapTransform();
    mapAnimationId = t < 1 ? requestAnimationFrame(step) : null;
  };
  mapAnimationId = requestAnimationFrame(step);
}

// focal は viewBox 座標。その点を画面上で固定したまま倍率を変えます。
function zoomMapBy(factor, focal, animate = false) {
  const scale = Math.min(MAP_MAX_SCALE, Math.max(MAP_MIN_SCALE, mapZoom.scale * factor));
  const ratio = scale / mapZoom.scale;
  const target = {
    scale,
    x: focal.x - (focal.x - mapZoom.x) * ratio,
    y: focal.y - (focal.y - mapZoom.y) * ratio
  };
  if (animate) animateMapTo(target);
  else { cancelMapAnimation(); mapZoom = clampMapZoom(target); applyMapTransform(); }
}

function resetMapZoom(animate = true) {
  if (animate && document.querySelector(".map-viewport")) animateMapTo({ scale: 1, x: 0, y: 0 });
  else { cancelMapAnimation(); mapZoom = { scale: 1, x: 0, y: 0 }; applyMapTransform(); }
}

function mapPointFromEvent(scroller, clientX, clientY) {
  const rect = scroller.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * MAP_WIDTH,
    y: ((clientY - rect.top) / rect.height) * MAP_HEIGHT,
    pxPerUnit: rect.width / MAP_WIDTH
  };
}

function setupMapInteractions() {
  const scroller = document.querySelector(".map-scroll");
  if (!scroller) return;
  const pointers = new Map();
  let dragStart = null;   // {clientX, clientY, zoom, moved}
  let pinchStart = null;  // {distance, midpoint, zoom}
  let gestureMoved = false;

  scroller.addEventListener("pointerdown", (event) => {
    cancelMapAnimation();
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    gestureMoved = false;
    if (pointers.size === 1) {
      dragStart = { clientX: event.clientX, clientY: event.clientY, time: Date.now(), zoom: { ...mapZoom }, moved: false };
      pinchStart = null;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = {
        distance: Math.hypot(a.x - b.x, a.y - b.y),
        midpoint: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
        zoom: { ...mapZoom }
      };
      dragStart = null;
      gestureMoved = true;
      pointers.forEach((_, id) => { try { scroller.setPointerCapture(id); } catch (e) {} });
    }
  });

  scroller.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 2 && pinchStart) {
      const [a, b] = [...pointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      const midpoint = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (pinchStart.distance > 0) {
        // ピンチ開始時点の倍率・位置を基準にすると、指のぶれで跳ねません。
        const startFocal = mapPointFromEvent(scroller, pinchStart.midpoint.x, pinchStart.midpoint.y);
        const scale = Math.min(MAP_MAX_SCALE, Math.max(MAP_MIN_SCALE,
          pinchStart.zoom.scale * (distance / pinchStart.distance)));
        const ratio = scale / pinchStart.zoom.scale;
        const focal = mapPointFromEvent(scroller, midpoint.x, midpoint.y);
        mapZoom = clampMapZoom({
          scale,
          x: focal.x - (startFocal.x - pinchStart.zoom.x) * ratio,
          y: focal.y - (startFocal.y - pinchStart.zoom.y) * ratio
        });
        applyMapTransform();
      }
      return;
    }

    if (pointers.size === 1 && dragStart) {
      const dx = event.clientX - dragStart.clientX;
      const dy = event.clientY - dragStart.clientY;
      if (!dragStart.moved && Math.hypot(dx, dy) > 8) {
        dragStart.moved = true;
        gestureMoved = true;
        // 動き始めてから捕捉するので、普通のタップは県のクリックとして届きます。
        try { scroller.setPointerCapture(event.pointerId); } catch (e) {}
      }
      if (dragStart.moved && mapZoom.scale > 1) {
        const { pxPerUnit } = mapPointFromEvent(scroller, event.clientX, event.clientY);
        mapZoom = clampMapZoom({
          scale: dragStart.zoom.scale,
          x: dragStart.zoom.x + dx / pxPerUnit,
          y: dragStart.zoom.y + dy / pxPerUnit
        });
        applyMapTransform();
      }
    }
  });

  const endPointer = (event) => {
    const wasPinching = pointers.size >= 2;
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinchStart = null;

    if (event.type === "pointerup" && !wasPinching && dragStart && !dragStart.moved
        && Date.now() - dragStart.time < 400) {
      // ダブルタップ／ダブルクリック：拡大と全体表示を切り替えます。
      const now = Date.now();
      if (now - lastMapTap.time < 350
          && Math.hypot(event.clientX - lastMapTap.x, event.clientY - lastMapTap.y) < 48) {
        suppressMapClickUntil = now + 450;
        lastMapTap = { time: 0, x: 0, y: 0 };
        if (mapZoom.scale > 1.05) resetMapZoom(true);
        else zoomMapBy(2.5, mapPointFromEvent(scroller, event.clientX, event.clientY), true);
      } else {
        lastMapTap = { time: now, x: event.clientX, y: event.clientY };
      }
    }
    if (gestureMoved) suppressMapClickUntil = Date.now() + 350;
    if (pointers.size === 0) { dragStart = null; gestureMoved = false; }
    else if (pointers.size === 1) {
      // ピンチから指1本に戻ったら、その位置からドラッグを続けられるようにします。
      const [remaining] = [...pointers.values()];
      dragStart = { clientX: remaining.x, clientY: remaining.y, time: Date.now(), zoom: { ...mapZoom }, moved: true };
    }
  };
  scroller.addEventListener("pointerup", endPointer);
  scroller.addEventListener("pointercancel", endPointer);

  scroller.addEventListener("wheel", (event) => {
    event.preventDefault();
    const factor = Math.exp(-event.deltaY * 0.0016);
    zoomMapBy(factor, mapPointFromEvent(scroller, event.clientX, event.clientY), false);
  }, { passive: false });

  scroller.addEventListener("dblclick", (event) => event.preventDefault());
  scroller.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") { event.preventDefault(); zoomMapBy(1.5, { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 }, true); }
    else if (event.key === "-") { event.preventDefault(); zoomMapBy(1 / 1.5, { x: MAP_WIDTH / 2, y: MAP_HEIGHT / 2 }, true); }
    else if (event.key === "0") { event.preventDefault(); resetMapZoom(true); }
  });
}

function updateViewportHeight() {
  const viewport = window.visualViewport;
  const height = viewport ? viewport.height : window.innerHeight;
  document.documentElement.style.setProperty("--viewport-height", `${Math.round(height)}px`);
  document.body.classList.toggle("keyboard-open", window.innerHeight - height > 120);
}

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", updateViewportHeight);
  window.visualViewport.addEventListener("scroll", updateViewportHeight);
}
window.addEventListener("resize", updateViewportHeight);
window.addEventListener("orientationchange", () => setTimeout(updateViewportHeight, 80));
updateViewportHeight();

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  if (!/^https?:$/.test(window.location.protocol)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.warn("オフライン用キャッシュを登録できませんでした。", error);
    });
  });
}
registerServiceWorker();

function updateStatusTime() {
  const now = new Date();
  document.getElementById("statusTime").textContent =
    `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
}

updateStatusTime();
setInterval(updateStatusTime, 30000);
render();
