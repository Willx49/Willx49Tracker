// TTYD : thèmes, onglet Hint, onglets déplaçables et tailles (mêmes fonctions que le tracker OOTR).
// Utilise `state`, `save` de la page.
(() => {
  const app = document.getElementById("app"), wrap = document.getElementById("wrap"), map = document.getElementById("mappanel");
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

  const style = document.createElement("style");
  style.textContent = `
    :root { --page: #000000; --hdr: #151515; --btn: #2a2a2a; --txt: #eeeeee; --stars-a: #5a4426; --stars-b: #3d2f1c; --moves-a: #1f4a2a; --moves-b: #163520; --quest-a: #3b3560; --quest-b: #282441; --badges-a: #1f4a4f; --badges-b: #153236;
      --keys-a: #5c1f1f; --keys-b: #401515; --items-a: #1c2a3d; --items-b: #141e2c; --hint-a: #3a2440; --hint-b: #281a2d; }
    body { background: var(--page); color: var(--txt); }
    header { background: var(--hdr); }
    header button, header #objsize button { background: var(--btn); color: var(--txt); }
    header button.tgl { opacity: .6; } header button.tgl.active { opacity: 1; background: #1f6b57; border-color: #3fb391; color: #fff; }
    #objsize { white-space: nowrap; }
    #wrap { display: flex; justify-content: center; align-items: flex-start; }
    #app { display: flex; flex-wrap: wrap; justify-content: center; align-content: flex-start; width: 609px; flex: none; }
    #app > section { position: relative; flex: 0 0 100%; max-width: 609px; }
    #app.wide2 { width: 1218px; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 1px; }
    #app.wide2 > section.side { max-width: none; }
    #app.wide2 > section:not(.side) { justify-self: center; width: 609px; }
    .panel.stars { background: linear-gradient(var(--stars-a), var(--stars-b)); }
    .panel.quest { background: linear-gradient(var(--quest-a), var(--quest-b)); }
    .panel.badges { background: linear-gradient(var(--badges-a), var(--badges-b)); }
    .panel.moves { background: linear-gradient(var(--moves-a), var(--moves-b)); }
    .panel.keys { background: linear-gradient(var(--keys-a), var(--keys-b)); }
    .panel.items { background: linear-gradient(var(--items-a), var(--items-b)); }
    #sec-hints { padding: 4px 14px 8px; }
    .hintgrid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; }
    .hint { background: linear-gradient(var(--hint-a), var(--hint-b)); border-radius: 6px; padding: 5px 6px; }
    .hint .sname { font: bold 12px "Segoe UI", sans-serif; margin-bottom: 3px; }
    .hint textarea { display: block; width: 100%; height: 72px; resize: vertical; background: rgba(0,0,0,.4); color: #fff; border: 1px solid rgba(255,255,255,.18);
      border-radius: 4px; padding: 3px 5px; font: 12px "Segoe UI", sans-serif; user-select: text; }
    .sechandle { display: none; align-items: center; gap: 6px; padding: 3px 8px; background: #000c; border-radius: 6px; font: bold 12px "Segoe UI", sans-serif; color: #fff; }
    .sechandle .grip { cursor: grab; flex: 1; letter-spacing: 1px; }
    .sechandle button { background: #333; color: #fff; border: 1px solid #777; border-radius: 4px; padding: 0 8px; cursor: pointer; font-size: 13px; }
    .sechandle .side-only { display: none; } section.side .sechandle .side-only { display: inline-block; }
    body.unlocked .sechandle { display: flex; }
    body.unlocked #app > section { outline: 2px dashed rgba(255,215,120,.85); outline-offset: -4px; cursor: grab; }
    body.dragmode, body.dragmode * { cursor: grabbing !important; }
    #app > section.dragover { box-shadow: inset 0 0 0 6px #ffd54a; }
    #app > section.dragging { opacity: .45; }
    #themepanel { display: none; position: fixed; z-index: 60; top: 44px; right: 6px; width: min(360px, calc(100vw - 12px)); max-height: calc(100vh - 52px); overflow: auto;
      background: #1d1d22; color: #eee; border: 2px solid #777; border-radius: 10px; padding: 10px; box-shadow: 0 8px 28px rgba(0,0,0,.8); font: 13px "Segoe UI", sans-serif; }
    #themepanel.open { display: block; }
    #themepanel h4 { margin: 0 0 6px; }
    #themepanel .gomodes button { display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 70px; font-size: 11px; }
    #themepanel .gomodes img { width: 36px; height: 36px; object-fit: contain; }
    #themepanel .tabs, #themepanel .row { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; margin-bottom: 8px; }
    #themepanel button { background: #34343c; color: #eee; border: 1px solid #666; border-radius: 6px; padding: 4px 9px; cursor: pointer; }
    #themepanel button.sel { background: #2f7d5f; border-color: #8be0b8; font-weight: bold; }
    #themepanel .note { opacity: .75; font-size: 12px; margin: 4px 0 8px; }
    #themepanel .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 14px; margin-bottom: 8px; }
    #themepanel label.col { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    #themepanel input[type=color] { width: 40px; height: 24px; padding: 0; border: 1px solid #888; border-radius: 4px; background: none; cursor: pointer; }
    #app.strip { display: grid; grid-template-columns: repeat(var(--strip-cols), 609px); grid-auto-rows: auto; align-items: start; width: calc(var(--strip-cols) * 609px); }
    #app.strip > section { max-width: none; grid-row: 1; grid-column: auto; }
    /* place des barres de défilement toujours réservée : sinon elles apparaissent et disparaissent en boucle (le tracker tremble) */
    html, #mappanel { scrollbar-gutter: stable; }
    #mappanel { overflow: auto; }
    /* carte à côté : le panneau tient dans la fenêtre ; la carte défile en haut, la liste des checks a sa place en dessous */
    body.withmap #mappanel.beside { display: flex; flex-direction: column; overflow: hidden; scrollbar-gutter: auto; }
    #mappanel.beside > :not(#maps):not(#checks) { flex: none; }
    #mappanel.beside #maps { flex: 0 1 auto; min-height: 120px; overflow: auto; scrollbar-gutter: stable; }
    #mappanel.beside #checks { position: static; flex: 0 1 auto; min-height: 0; max-height: 40%; }
    #mapbar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin-bottom: 6px; }
    #mapbar button, #mapbar select { background: #2a2a2a; color: #eee; border: 1px solid #555; border-radius: 4px; cursor: pointer; }
    #maps { display: flex; flex-direction: column; }
    #wrap.strip #maps { flex-direction: row; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 6px; }
    #wrap.strip #maps .mapbox { margin: 6px 0 0; }`;
  document.head.appendChild(style);

  // ---------- Thèmes : Base, Remake, 3 personnalisés ----------
  const FIELDS = [["page", "Fond de page"], ["hdr", "En-tête"], ["btn", "Boutons"], ["txt", "Texte"],
    ["stars", "Étoiles et partenaires"], ["moves", "Capacités"], ["quest", "Objets de quête"], ["keys", "Clés"], ["badges", "Badges"], ["hint", "Hint"]];
  const PRESETS = {
    base: { page: "#000000", hdr: "#151515", btn: "#2a2a2a", txt: "#eeeeee", stars: "#5a4426", moves: "#1f4a2a", quest: "#3b3560", keys: "#5c1f1f", badges: "#1f4a4f", hint: "#3a2440" },
    remake: { page: "#140a05", hdr: "#4a2812", btn: "#5a3416", txt: "#f6e3b4", stars: "#35502c", moves: "#7a4420", quest: "#35565a", keys: "#7d2820", badges: "#6a5a20", hint: "#4e2e45" },
  };
  const CUSTOMS = ["c1", "c2", "c3"], THEME = "willxtracker.ttyd.theme", CUSTOM = "willxtracker.ttyd.customs";
  const customs = read(CUSTOM, {});
  CUSTOMS.forEach(id => { customs[id] = { ...PRESETS.base, ...customs[id] }; });
  let theme = localStorage.getItem(THEME) || "base";
  const colors = () => PRESETS[theme] || customs[theme] || PRESETS.base;
  const shade = (hex, f) => "#" + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f)).toString(16).padStart(2, "0")).join("");
  function paint() {
    const t = colors(), set = (name, value) => document.documentElement.style.setProperty("--" + name, value);
    ["page", "hdr", "btn", "txt"].forEach(k => set(k, t[k]));
    ["stars", "moves", "quest", "keys", "badges", "hint"].forEach(k => { set(k + "-a", t[k]); set(k + "-b", shade(t[k], .68)); });
  }
  // ---------- Images du Go Mode, une par jeu (classique ou image importée) ----------
  const CLASSIC = "items/Go_Mode.gif";
  const GO = [["tt", "Go Mode", "willxtracker.ttyd.gomodeimg"]];
  const goChoice = read("willxtracker.ttyd.gomode", {});
  const goCustom = game => localStorage.getItem(GO.find(g => g[0] === game)[2]);
  const goPicked = game => (goChoice[game] === "custom" && goCustom(game) ? "custom" : "classic");
  const goSrc = game => (goPicked(game) === "custom" ? goCustom(game) : CLASSIC);
  function applyGomode(game, choice) {
    goChoice[game] = choice; write("willxtracker.ttyd.gomode", goChoice);
    GOMODE_IMG[game].src = goSrc(game);
  }
  GO.forEach(([game]) => { GOMODE_IMG[game].src = goSrc(game); });
  const gomodeHtml = () => GO.map(([game, title, key]) => `<h4>${title}</h4><div class="tabs gomodes">`
    + [["classic", "Classique", CLASSIC], ...(goCustom(game) ? [["custom", "Mon image", goCustom(game)]] : [])]
      .map(([id, n, src]) => `<button type="button" data-go="${id}" data-game="${game}" class="${id === goPicked(game) ? "sel" : ""}"><img src="${src}" alt="">${n}</button>`).join("")
    + `</div><div class="row">Importer mon image : <input type="file" accept="image/*" data-gofile="${game}"></div>`).join("");
  // image importée : réduite à 128 px (les GIF sont gardés tels quels pour rester animés)
  function importGomode(game, file) {
    const reader = new FileReader();
    reader.onload = () => {
      const store = url => {
        try { localStorage.setItem(GO.find(g => g[0] === game)[2], url); } catch { tell("Image trop lourde : choisis-en une plus petite."); return; }
        applyGomode(game, "custom"); renderPanel();
      };
      if (file.type === "image/gif") return store(reader.result);
      const im = new Image();
      im.onload = () => {
        const s = Math.min(1, 128 / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        store(c.toDataURL("image/png"));
      };
      im.onerror = () => tell("Ce fichier n'est pas une image lisible.");
      im.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  const panel = document.getElementById("themepanel");
  function renderPanel() {
    const custom = CUSTOMS.includes(theme), t = colors();
    panel.className = "open";
    const tabs = [["base", "Base"], ["remake", "Remake"], ...CUSTOMS.map((id, i) => [id, "Custom " + (i + 1)])];
    panel.innerHTML = `<h4>Thème</h4>
      <div class="tabs">${tabs.map(([id, n]) => `<button type="button" data-t="${id}" class="${id === theme ? "sel" : ""}">${n}</button>`).join("")}</div>`
      + (custom ? `<div class="cols">${FIELDS.map(([k, n]) => `<label class="col">${n}<input type="color" data-k="${k}" value="${t[k]}"></label>`).join("")}</div>
          <div class="row"><span>Partir de :</span><button type="button" data-copy="base">Base</button><button type="button" data-copy="remake">Remake</button></div>
          <div class="note">Les changements s'appliquent tout de suite et sont enregistrés automatiquement.</div>`
        : `<div class="note">Thème prédéfini : choisis un « Custom » pour changer les couleurs toi-même.</div>`)
      + gomodeHtml()
      + `<div class="row"><button type="button" data-close>Fermer</button></div>`;
  }
  panel.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.go) applyGomode(b.dataset.game, b.dataset.go);
    else if (b.dataset.t) { theme = b.dataset.t; localStorage.setItem(THEME, theme); }
    else if (b.dataset.copy) { customs[theme] = { ...PRESETS[b.dataset.copy] }; write(CUSTOM, customs); }
    else return void (panel.className = "");
    paint(); renderPanel();
  });
  panel.addEventListener("change", e => { if (e.target.dataset.gofile && e.target.files[0]) importGomode(e.target.dataset.gofile, e.target.files[0]); });
  panel.addEventListener("input", e => {
    if (!e.target.dataset.k) return;
    customs[theme][e.target.dataset.k] = e.target.value; write(CUSTOM, customs); paint();
  });
  document.getElementById("theme").addEventListener("click", () => { if (panel.classList.contains("open")) panel.className = ""; else renderPanel(); });
  paint();

  // ---------- Hint : 4 zones de notes, enregistrées automatiquement ----------
  ["Étoiles / Partenaires", "Objets importants", "Zones vides", "Autre"].forEach((name, i) => {
    const box = document.createElement("div");
    box.className = "hint";
    box.innerHTML = `<div class="sname"></div><textarea spellcheck="false" placeholder="Notes…"></textarea>`;
    box.firstChild.textContent = name;
    const ta = box.querySelector("textarea"), k = "hint_" + i;
    ta.value = state[k] || "";
    ta.addEventListener("input", () => { if (ta.value) state[k] = ta.value; else delete state[k]; save(); });
    document.getElementById("g-hint").appendChild(box);
  });
  const HINT = "willxtracker.ttyd.showhint", hintBtn = document.getElementById("togglehint");
  function showHint(on) {
    document.getElementById("sec-hints").style.display = on ? "" : "none";
    hintBtn.classList.toggle("active", on);
    localStorage.setItem(HINT, on ? "1" : "0");
  }
  hintBtn.addEventListener("click", () => { showHint(!hintBtn.classList.contains("active")); layout(); });
  showHint(localStorage.getItem(HINT) === "1");

  const BADGES = "willxtracker.ttyd.showbadges", badgeBtn = document.getElementById("togglebadges");
  function showBadges(on) {
    document.getElementById("sec-badges").style.display = on ? "" : "none";
    badgeBtn.classList.toggle("active", on);
    localStorage.setItem(BADGES, on ? "1" : "0");
  }
  badgeBtn.addEventListener("click", () => { showBadges(!badgeBtn.classList.contains("active")); layout(); });
  showBadges(localStorage.getItem(BADGES) === "1");

  // ---------- Onglets déplaçables, côte à côte, verrou ----------
  const NAMES = { "sec-stars": "ÉTOILES", "sec-moves": "CAPACITÉS", "sec-quest": "QUÊTE", "sec-keys": "CLÉS", "sec-badges": "BADGES", "sec-hints": "HINT" }, IDS = Object.keys(NAMES);
  const ORDER = "willxtracker.ttyd.order", SIDES = "willxtracker.ttyd.sides", LOCK = "willxtracker.ttyd.locked";
  const sec = id => document.getElementById(id);
  let order = read(ORDER, []).filter(id => IDS.includes(id));
  IDS.forEach(id => { if (!order.includes(id)) order.push(id); });
  let sides = read(SIDES, []).filter(id => IDS.includes(id));

  function layout() {
    IDS.forEach(id => sec(id).classList.toggle("side", sides.includes(id)));
    app.classList.toggle("wide2", IDS.some(id => sides.includes(id) && sec(id).style.display !== "none"));
    fit();
  }
  function applyOrder() { order.forEach(id => app.appendChild(sec(id))); write(ORDER, order); layout(); }
  function move(id, target, after) {
    if (id === target) return;
    order = order.filter(x => x !== id);
    order.splice(order.indexOf(target) + (after ? 1 : 0), 0, id);
    applyOrder();
  }
  function step(id, dir) {
    let i = order.indexOf(id) + dir;
    while (order[i] && sec(order[i]).style.display === "none") i += dir;
    if (order[i]) move(id, order[i], dir > 0);
  }
  IDS.forEach(id => {
    const bar = document.createElement("div");
    bar.className = "sechandle";
    bar.innerHTML = `<span class="grip" title="Maintenir le clic et glisser pour déplacer cet onglet">⠿ ${NAMES[id]}</span><button type="button" class="side-only" data-a="up" title="Déplacer à gauche">◀</button><button type="button" class="side-only" data-a="down" title="Déplacer à droite">▶</button><button type="button" data-a="up" title="Monter">▲</button><button type="button" data-a="down" title="Descendre">▼</button><button type="button" data-a="side" title="Côte à côte / pleine largeur">◫</button>${id === "sec-hints" || id === "sec-badges" ? `<button type="button" data-a="hide" title="Retirer cet onglet (le bouton en haut le remet)">✕</button>` : ""}`;
    bar.addEventListener("click", e => {
      const a = e.target.dataset.a;
      if (a === "up") step(id, -1);
      else if (a === "down") step(id, 1);
      else if (a === "hide") (id === "sec-badges" ? badgeBtn : hintBtn).click();
      else if (a === "side") { sides = sides.includes(id) ? sides.filter(x => x !== id) : [...sides, id]; write(SIDES, sides); layout(); }
    });
    sec(id).prepend(bar);
  });

  // chaque onglet « côte à côte » va dans la colonne la moins remplie ; un onglet pleine largeur ferme les 2 colonnes
  function placeSections() {
    const all = IDS.map(sec);
    all.forEach(el => { el.style.gridRow = el.style.gridColumn = el.style.alignSelf = ""; });
    if (!app.classList.contains("wide2") || app.classList.contains("strip")) return;
    const shown = order.map(sec).filter(el => el.style.display !== "none");
    shown.forEach(el => { el.style.alignSelf = "start"; });
    const heights = shown.map(el => Math.ceil(el.offsetHeight));
    let h = [0, 0];
    shown.forEach((el, i) => {
      const col = el.classList.contains("side") ? (h[0] <= h[1] + 60 ? 0 : 1) : -1;
      const start = col < 0 ? Math.max(...h) : h[col];
      el.style.gridColumn = col < 0 ? "1 / -1" : String(col + 1);
      el.style.gridRow = `${start + 1} / span ${heights[i]}`;
      if (col < 0) h = [start + heights[i], start + heights[i]]; else h[col] += heights[i];
    });
  }

  let drag = null;
  const sectionAt = (x, y) => document.elementFromPoint(x, y)?.closest("#app > section");
  const clearMarks = () => IDS.forEach(id => sec(id).classList.remove("dragover", "dragging"));
  app.addEventListener("pointerdown", e => {
    const from = e.target.closest("#app > section");
    if (e.button !== 0 || !from || !document.body.classList.contains("unlocked") || e.target.closest("button, input, textarea")) return;
    drag = { id: from.id, x: e.clientX, y: e.clientY, moved: false };
  });
  addEventListener("pointermove", e => {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;   // simple clic : on ne déplace pas
    drag.moved = true; document.body.classList.add("dragmode");
    const target = sectionAt(e.clientX, e.clientY);
    clearMarks(); sec(drag.id).classList.add("dragging");
    if (target && target.id !== drag.id) target.classList.add("dragover");
  });
  const endDrag = () => { drag = null; clearMarks(); document.body.classList.remove("dragmode"); };
  addEventListener("pointerup", e => {
    if (!drag) return;
    const { id, moved } = drag, target = moved && sectionAt(e.clientX, e.clientY);
    endDrag();
    if (!moved) return;
    // le relâchement ne doit pas cocher l'objet qui se trouve sous la souris
    const swallow = ev => { ev.stopPropagation(); ev.preventDefault(); };
    addEventListener("click", swallow, true);
    setTimeout(() => removeEventListener("click", swallow, true), 0);
    if (target && target.id !== id) move(id, target.id, order.indexOf(id) < order.indexOf(target.id));
  });
  addEventListener("pointercancel", endDrag);

  const lockBtn = document.getElementById("lock"), resetOrder = document.getElementById("resetorder");
  function applyLock(locked) {
    document.body.classList.toggle("unlocked", !locked);
    lockBtn.textContent = locked ? "🔒" : "🔓 Déplacer";
    resetOrder.style.display = locked ? "none" : "";
    localStorage.setItem(LOCK, locked ? "1" : "0");
  }
  lockBtn.addEventListener("click", () => { applyLock(document.body.classList.contains("unlocked")); fit(); });
  resetOrder.addEventListener("click", () => { order = [...IDS]; sides = []; write(SIDES, sides); applyOrder(); });

  // ---------- Tailles, comme les autres trackers ----------
  // « Objets » : part de la largeur de la fenêtre prise par le tracker, retenue à part selon la place de la carte.
  // « Carte » : 100 % = carte entière visible ; au-delà, elle dépasse et on la fait défiler.
  const PREFS = "willxtracker.ttyd.sizes";
  const prefs = { objFull: 100, objSide: 38, objStrip: 100, map: 100, dot: 100, dock: "right", locked: false, cell: 44, ...read(PREFS, {}) };
  const objBox = document.getElementById("objsize"), mapBar = document.getElementById("mapbar");
  const sizeBtns = [...mapBar.querySelectorAll("[data-size]")], dock = mapBar.querySelector("select"), mapLock = mapBar.querySelector("#maplock");
  dock.value = prefs.dock;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const snap = (v, step) => (step > 0 ? Math.floor(v / step + 1) : Math.ceil(v / -step - 1)) * Math.abs(step);   // cran rond suivant ou précédent
  let objKey = "objFull";
  objBox.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => {
    prefs[objKey] = clamp(snap(prefs[objKey], +btn.dataset.obj), 20, 100); write(PREFS, prefs); fit();
  }));
  sizeBtns.forEach(btn => btn.addEventListener("click", () => { prefs.map = clamp(snap(prefs.map, 2 * +btn.dataset.size), 30, 400); write(PREFS, prefs); fit(); }));
  dock.addEventListener("change", () => { prefs.dock = dock.value; write(PREFS, prefs); fit(); });
  mapLock.addEventListener("click", () => { prefs.locked = !prefs.locked; write(PREFS, prefs); fit(); });

  // « Images », comme Z2R : au-delà de 44 px les cases grossissent dans les onglets ; en dessous, tout rapetisse sans se replacer.
  // « Carrés » : taille des carrés de checks posés sur la carte
  mapBar.insertAdjacentHTML("beforeend", ` <span id="dotsize" title="Taille des carrés de la carte" style="white-space:nowrap">Carrés <button type="button" data-dot="-25">−</button> <b></b> <button type="button" data-dot="25">+</button></span>`);
  const dotBox = mapBar.querySelector("#dotsize");
  dotBox.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => { prefs.dot = clamp(prefs.dot + +btn.dataset.dot, 50, 300); write(PREFS, prefs); fit(); }));

  const imgBox = document.getElementById("imgsize");
  imgBox.querySelectorAll("button").forEach(btn => btn.addEventListener("click", () => { prefs.cell = clamp(prefs.cell + 4 * +btn.dataset.img, 24, 96); write(PREFS, prefs); fit(); }));

  function sizeMap(height) {
    const box = map.querySelector(".mapbox"), image = box.querySelector("img");
    const ratio = image.naturalWidth ? image.naturalWidth / image.naturalHeight : 1.64;
    const size = Math.max(200, Math.floor(Math.min(map.classList.contains("beside") ? map.querySelector("#maps").clientWidth - 4 : map.clientWidth - 12, height * ratio) * prefs.map / 100));
    Object.assign(box.style, { maxWidth: "none", flex: "none", width: size + "px" });
  }
  function fit() {
    const withMap = document.body.classList.contains("withmap");
    const width = Math.floor(document.documentElement.getBoundingClientRect().width);
    // carte en haut / en bas (ou fenêtre étroite) : les onglets du tracker se placent en colonnes
    const strip = withMap && (width < 700 || prefs.dock === "top" || prefs.dock === "bottom");
    const beside = withMap && !strip;
    objKey = strip ? "objStrip" : beside ? "objSide" : "objFull";
    objBox.querySelector("b").textContent = prefs[objKey] + "%";
    mapBar.querySelector("b").textContent = prefs.map + "%";
    imgBox.querySelector("b").textContent = prefs.cell + "px";
    dotBox.querySelector("b").textContent = prefs.dot + "%";
    document.documentElement.style.setProperty("--dot", prefs.dot / 100);
    document.documentElement.style.setProperty("--cell", Math.max(44, prefs.cell) + "px");
    sizeBtns.forEach(btn => { btn.disabled = prefs.locked; });
    dock.disabled = prefs.locked;
    mapLock.textContent = prefs.locked ? "🔒 Carte" : "🔓 Carte";

    const shown = IDS.map(sec).filter(el => el.style.display !== "none");
    const columns = strip && width >= 700 ? shown.length : 1;
    app.classList.toggle("strip", columns > 1);
    app.style.setProperty("--strip-cols", columns);
    wrap.style.flexDirection = strip ? (prefs.dock === "top" && width >= 700 ? "column-reverse" : "column") : prefs.dock === "left" && beside ? "row-reverse" : "row";
    wrap.style.alignItems = strip ? "center" : "flex-start";
    app.style.zoom = 1;
    placeSections();
    let appWidth = Math.floor(width * prefs[objKey] / 100);
    if (beside) appWidth = Math.min(Math.max(appWidth, 200), width - 330);
    app.style.zoom = clamp(appWidth / app.offsetWidth, .2, 4) * Math.min(1, prefs.cell / 44);
    placeSections();
    if (!withMap) return;

    map.classList.toggle("beside", beside);
    Object.assign(map.style, {
      width: strip ? "100%" : "", maxWidth: "none", position: beside ? "sticky" : "static", top: "0", maxHeight: beside ? innerHeight - document.querySelector("header").offsetHeight + "px" : "none",
    });
    const bar = mapBar.offsetHeight + map.querySelector("#mapnav").offsetHeight + map.querySelector("#mapnote").offsetHeight + 28;
    sizeMap(beside ? Math.max(320, innerHeight - document.querySelector("header").offsetHeight - bar) : Math.max(360, innerHeight - app.getBoundingClientRect().height - bar));
  }
  window.TTYD_FIT = fit;
  addEventListener("resize", fit);
  // un contenu qui change de hauteur (cadenas, notes agrandies…) relance le placement
  let pending = 0;
  const watch = new ResizeObserver(() => { cancelAnimationFrame(pending); pending = requestAnimationFrame(fit); });
  IDS.forEach(id => [...sec(id).children].forEach(child => watch.observe(child)));

  applyOrder();
  applyLock(localStorage.getItem(LOCK) !== "0");   // verrouillé par défaut
  fit();
})();
