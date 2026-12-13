// ---------- Onglet « Carte » d'ALTTPR : lieux, logique et auto-tracking des coffres ----------
// Utilise MAPDATA / MAPCHECKS / MAPBOSSES (alttp_mapdata.js) et l'état du tracker (state, get, save).
(() => {
  const NONE = 0, INSPECT = 1, BREAK = 2, FULL = 3;
  const PREF = "willxtracker.alttp.map";
  let prefs = { mode: "standard", logic: "advanced", gt: 7, scale: 100, objSide: 45, objFull: 100, objStrip: 100, dock: "right", locked: false };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREF)) || {}); } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const done = () => state.map_done || (state.map_done = {});   // « Lieu/Section » -> nombre de coffres pris

  // ----- Codes de la logique -> état du tracker -----
  const SAME = ["hookshot", "mushroom", "powder", "shovel", "lamp", "hammer", "flute", "net", "book", "mirror", "somaria", "byrna", "cape",
    "firerod", "icerod", "bombos", "ether", "quake", "boots", "flippers", "bottle", "pearl"];
  const ALIAS = { moonpearl: "pearl", ocarina: "flute", activated_flute: "flute", halfmagic: "magic" };
  const DUNGEON = { hc: "hc", ep: "ep", dp: "dp", toh: "th", at: "at", pod: "pd", sp: "sp", sw: "sw", tt: "tt", ip: "ip", mm: "mm", tr: "tr", gt: "gt" };
  const crystals = from => [1, 2, 3, 4, 5, 6, 7].slice(from).filter(i => get(`crystal${i}_m`)).length;
  const medallion = tag => ["bombos", "ether", "quake"].filter(id => get(id) && String(state["req_" + id] || "").includes(tag)).length;
  const hostedDone = code => Object.values(MAPDATA[prefs.mode]).some(n =>
    n.sections.some(s => s.hosted === code && done()[sectionKey(n, s)]));
  function count(code) {
    code = ALIAS[code] || code;
    if (SAME.includes(code)) return get(code);
    const key = code.match(/^(\w+)_(bigkey|smallkey)$/);
    if (key) return get((key[2] === "bigkey" ? "bk_" : "sk_") + DUNGEON[key[1]]);
    switch (code) {
      case "bow": return get("bow") >= 1 ? 1 : 0;
      case "silvers": return get("bow") >= 3 ? 1 : 0;
      case "bombs": return get("bombs");
      case "firesource": return get("lamp") + get("firerod");
      case "lift1": return get("glove") >= 1 ? 1 : 0;
      case "lift2": return get("glove") >= 2 ? 1 : 0;
      case "sword": return get("sword");
      case "sword2": return get("sword") >= 2 ? 1 : 0;
      case "mirrorshield": return get("shield") >= 3 ? 1 : 0;
      case "greenpendant": return get("green_p");
      case "pendant": return get("blue_p") + get("red_p");
      case "crystal": return crystals(0);
      case "crystal56": return crystals(5);
      case "mm_medallion": return medallion("MM");
      case "tr_medallion": return medallion("TR");
      case "item_placement_advanced": return prefs.logic === "advanced" ? 1 : 0;
      case "aga1": return hostedDone("aga1") ? 1 : 0;
      default: return 0;
    }
  }
  const FUNCS = {
    canUseMedallions: () => count("sword") > 0,
    canRemoveCurtains: () => count("sword") > 0,
    canActivateTablets: () => count("sword2") > 0,
    canClearAgaTowerBarrier: () => count("cape") > 0 || count("sword2") > 0,
    gtCrystalCount: () => crystals(0) >= prefs.gt,
  };

  // ----- Évaluation des règles -----
  let memo = new Map();
  const nodes = () => MAPDATA[prefs.mode];
  const sectionKey = (n, s) => `${n.name}/${s.name}`;
  function term(t) {
    t = t.trim();
    if (!t) return FULL;
    if (t[0] === "[") { const l = term(t.slice(1, -1)); return l === NONE ? BREAK : l; }
    if (t[0] === "{") return term(t.slice(1, -1));
    if (t[0] === "$") return FUNCS[t.slice(1)]?.() ? FULL : NONE;
    if (t[0] === "@") {
      const [loc, sec] = t.slice(1).split("/");
      return sec ? sectionLevel(nodes()[loc], nodes()[loc].sections.find(s => s.name === sec)) : locationLevel(loc);
    }
    const [code, need] = t.split(":");
    return count(code) >= (+need || 1) ? FULL : NONE;
  }
  function rule(r) {
    if (r.startsWith("{") && r.endsWith("}")) return r.slice(1, -1).split(",").every(t => term(t) > NONE) ? INSPECT : NONE;
    return r.split(",").reduce((l, t) => Math.min(l, term(t)), FULL);
  }
  const rules = list => (list.length ? list.reduce((l, r) => Math.max(l, rule(r)), NONE) : FULL);
  function locationLevel(name) {
    if (memo.has(name)) return memo.get(name);
    memo.set(name, NONE);   // coupe les références circulaires
    const n = nodes()[name];
    let l = n.own.reduce((a, list) => Math.min(a, rules(list)), FULL);
    if (n.up) l = Math.min(l, locationLevel(n.up));
    memo.set(name, l);
    return l;
  }
  const nameOf = new Map();
  Object.values(MAPDATA).forEach(m => Object.entries(m).forEach(([k, n]) => nameOf.set(n, k)));
  function sectionLevel(n, s) { return Math.min(locationLevel(nameOf.get(n)), rules(s.rules)); }
  const left = (n, s) => Math.max(0, s.count - (done()[sectionKey(n, s)] || 0));

  // couleur d'un point : gris = vidé, vert = tout faisable, orange = une partie ou hors logique, bleu = visible, rouge = rien
  const COLORS = { done: "#555b", full: "#2ecc40", some: "#f5b301", look: "#2f8cff", none: "#e03131" };
  const LEVEL_COLOR = [COLORS.none, COLORS.look, COLORS.some, COLORS.full];
  function pointColor(n) {
    const open = n.sections.filter(s => left(n, s) > 0).map(s => sectionLevel(n, s));
    if (!open.length) return COLORS.done;
    const min = Math.min(...open), max = Math.max(...open);
    if (min === max) return LEVEL_COLOR[min];
    return max >= BREAK ? COLORS.some : COLORS.look;
  }

  // ----- Auto-tracking : drapeaux de la sauvegarde (mem commence à 0x7EF000) -----
  const CHECKS = Object.fromEntries(Object.entries(MAPCHECKS).map(([k, v]) => [k.toLowerCase(), v]));
  window.mapAuto = mem => {
    let changed = false;
    const seen = new Set();
    Object.values(nodes()).forEach(n => n.sections.forEach(s => {
      const key = sectionKey(n, s);
      let flags = CHECKS[key.toLowerCase()], taken;
      if (flags) taken = flags.filter(([a, m]) => mem[a] & m).length;
      else if (s.hosted === "aga1") taken = mem[0x3C5] >= 3 ? 1 : 0;
      else if (MAPBOSSES[s.hosted]) taken = mem[MAPBOSSES[s.hosted][0]] & MAPBOSSES[s.hosted][1] ? 1 : 0;
      else return;
      if (seen.has(key)) return;
      seen.add(key);
      taken = Math.min(taken, s.count);
      const prev = AUTO.last["map:" + key];
      AUTO.last["map:" + key] = taken;
      if (taken === prev || (prev === undefined && !taken)) return;
      done()[key] = taken;
      changed = true;
    }));
    if (changed) { save(); refresh(); }
  };

  // ----- Affichage -----
  const style = document.createElement("style");
  style.textContent = `
    #map { padding: 6px; flex: 0 0 auto; overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; }
    body.unlocked section#map { outline: none; cursor: auto; }
    #app.strip, #app.strip.wide2 { display: flex; flex-wrap: wrap; width: calc(var(--base-w) * var(--strip-cols) + 1px); }
    #app.strip > header { flex: 0 0 100%; }
    #app.strip > section, #app.strip > section.side { flex: 0 0 var(--base-w); max-width: var(--base-w); width: var(--base-w); margin: 0; }
    #mapbar button { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; cursor: pointer; font: inherit; min-width: 26px; }
    #mapbar :disabled { opacity: .4; cursor: default; }
    #mapbar button.active { background: var(--on); border-color: var(--on-line); }
    #mapbar { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #mapbar select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; font: inherit; }
    #maps { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
    .worldmap { position: relative; flex: 0 0 auto; aspect-ratio: 1; container-type: inline-size; }
    .worldmap img { width: 100%; height: 100%; display: block; }
    .mappoint { position: absolute; width: 3.2cqw; height: 3.2cqw; transform: translate(-50%, -50%); border: .35cqw solid #000; cursor: pointer; padding: 0; }
    .mappoint:hover { border-color: #fff; z-index: 2; }
    #mappop { position: fixed; z-index: 30; display: none; min-width: 190px; max-width: 280px; background: #151515f5; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 13px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 10px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .sec { display: flex; justify-content: space-between; gap: 10px; padding: 2px 4px; border-radius: 3px; cursor: pointer; }
    #mappop .sec:hover { background: #ffffff1c; }
    #mappop .note { opacity: .65; font-size: 11px; margin-top: 4px; }`;
  document.head.appendChild(style);

  const view = document.getElementById("mapview");
  const options = (list, value) => list.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? " selected" : ""}>${t}</option>`).join("");
  view.innerHTML = `<div id="mapbar">
    <label>Mode <select data-pref="mode">${options([["standard", "Standard / Open"], ["keysanity", "Keysanity"], ["inverted", "Inversé"], ["inverted_keysanity", "Inversé + Keysanity"]], prefs.mode)}</select></label>
    <label>Logique <select data-pref="logic">${options([["advanced", "Avancée"], ["basic", "Basique"]], prefs.logic)}</select></label>
    <label>Cristaux GT <select data-pref="gt">${options([0, 1, 2, 3, 4, 5, 6, 7].map(i => [i, i]), prefs.gt)}</select></label>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${options([["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]], prefs.dock)}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="maps"><div class="worldmap" data-map="l"><img src="items/alttp/map/light.jpg" alt="Monde de la Lumière"></div><div class="worldmap" data-map="d"><img src="items/alttp/map/dark.jpg" alt="Monde des Ténèbres"></div></div>`;
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);

  let points = [], open = null;
  function build() {
    points.forEach(p => p.el.remove());
    points = []; open = null; pop.style.display = "none";
    Object.values(nodes()).forEach(n => n.maps.forEach(([m, x, y]) => {
      const el = document.createElement("button");
      el.className = "mappoint";
      el.title = n.name;
      el.style.left = `${x / 20.07}%`; el.style.top = `${y / 20.07}%`;
      el.addEventListener("click", e => { e.stopPropagation(); open = { n, el }; refresh(); });
      el.addEventListener("contextmenu", e => {   // clic droit : tout vider / tout remettre
        e.preventDefault();
        const empty = n.sections.every(s => !left(n, s));
        n.sections.forEach(s => { done()[sectionKey(n, s)] = empty ? 0 : s.count; });
        save(); refresh();
      });
      view.querySelector(`.worldmap[data-map="${m}"]`).appendChild(el);
      points.push({ n, el });
    }));
  }
  function drawPop() {
    if (!open) { pop.style.display = "none"; return; }
    const { n, el } = open;
    pop.innerHTML = `<h5>${n.name}<span data-close>✕</span></h5>` + n.sections.map((s, i) => {
      const rest = left(n, s), color = rest ? LEVEL_COLOR[sectionLevel(n, s)] : "#888";
      return `<div class="sec" data-i="${i}" style="color:${color}"><span>${s.name}</span><b>${s.hosted ? (rest ? "à battre" : "✔") : `${rest}/${s.count}`}</b></div>`;
    }).join("") + `<div class="note">clic : prendre · clic droit : remettre</div>`;
    pop.style.display = "block";
    const r = el.getBoundingClientRect();
    const box = pop.getBoundingClientRect();
    const x = Math.max(4, Math.min(innerWidth - box.width - 4, r.left));
    const y = r.bottom + box.height + 4 < innerHeight ? r.bottom + 4 : Math.max(4, r.top - box.height - 4);
    pop.style.left = `${x}px`; pop.style.top = `${y}px`;
  }
  function refresh() {
    if (document.getElementById("map").style.display === "none") { open = null; pop.style.display = "none"; return; }
    memo = new Map();
    points.forEach(p => { p.el.style.background = pointColor(p.n); });
    let now = 0, rest = 0;
    Object.values(nodes()).forEach(n => n.sections.forEach(s => {
      if (s.hosted) return;
      rest += left(n, s);
      if (sectionLevel(n, s) === FULL) now += left(n, s);
    }));
    view.querySelector("#mapcount").textContent = `${now} faisables / ${rest} restants`;
    drawPop();
  }
  function pick(e, dir) {
    const row = e.target.closest(".sec");
    if (e.target.closest("[data-close]")) { open = null; drawPop(); return; }
    if (!row || !open) return;
    const s = open.n.sections[+row.dataset.i], key = sectionKey(open.n, s);
    const taken = done()[key] || 0;
    done()[key] = Math.max(0, Math.min(s.count, taken + dir));
    save(); refresh();
  }
  pop.addEventListener("click", e => { e.stopPropagation(); pick(e, 1); });
  pop.addEventListener("contextmenu", e => { e.preventDefault(); pick(e, -1); });
  document.addEventListener("click", () => { open = null; pop.style.display = "none"; });
  view.querySelectorAll("select[data-pref]").forEach(sel => sel.addEventListener("change", () => {
    prefs[sel.dataset.pref] = sel.dataset.pref === "gt" ? +sel.value : sel.value;
    keep();
    if (sel.dataset.pref === "mode") build();
    if (sel.dataset.pref === "dock") updateLayout();
    refresh();
  }));

  // ----- Taille et place de la carte, réglées à part du reste du tracker -----
  const section = document.getElementById("map"), button = document.getElementById("togglemap");
  const lockBtn = view.querySelector("#maplock"), sizeBtns = [...view.querySelectorAll("[data-size]")];
  function showControls() {
    view.querySelector("#mapsize").textContent = `${prefs.scale}%`;
    sizeBtns.forEach(b => { b.disabled = prefs.locked; });
    view.querySelector('[data-pref="dock"]').disabled = prefs.locked;
    lockBtn.textContent = prefs.locked ? "🔒 Carte" : "🔓 Carte";
    lockBtn.classList.toggle("active", !prefs.locked);
  }
  sizeBtns.forEach(b => b.addEventListener("click", () => {
    prefs.scale = Math.max(30, Math.min(300, prefs.scale + 2 * +b.dataset.size));
    keep(); showControls(); open = null; pop.style.display = "none"; fitToWindow();
  }));
  lockBtn.addEventListener("click", () => { prefs.locked = !prefs.locked; keep(); showControls(); });
  // taille des cases d'objets : % de la largeur de la fenêtre (une valeur avec la carte à côté, une autre sans)
  const objBox = document.getElementById("objsize");
  let objKey = "objFull";
  objBox.querySelectorAll("button").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    prefs[objKey] = Math.max(20, Math.min(objKey === "objSide" ? 75 : 100, prefs[objKey] + +b.dataset.obj));
    keep(); open = null; pop.style.display = "none"; fitToWindow();
  }));
  // Carte à droite / à gauche : à côté du tracker. En haut / en bas : les onglets du tracker se placent en colonnes
  // côte à côte (jamais empilés), la carte au-dessus ou en dessous.
  const shownMap = () => section.style.display !== "none";
  const isStrip = () => shownMap() && (prefs.dock === "top" || prefs.dock === "bottom");
  window.prepareMap = () => {
    appEl.classList.toggle("strip", isStrip());
    const cols = [...appEl.querySelectorAll(":scope > section")].filter(s => s.style.display !== "none").length;
    appEl.style.setProperty("--strip-cols", Math.max(1, cols));
  };
  function sizeMaps(h) {
    const w = section.clientWidth - 12;
    // en haut / en bas : mondes côte à côte ; à droite / à gauche : l'un sur l'autre.
    // 100 % = les deux mondes visibles en entier ; au-delà, la carte remplit la place vide (et on fait défiler)
    const row = isStrip(), max = row ? (w - 6) / 2 : w;
    const fit = row ? Math.min(max, h) : Math.min(w, (h - 6) / 2);
    const size = Math.max(120, Math.floor(Math.min(fit * prefs.scale / 100, max)));
    sizeBtns[1].disabled = prefs.locked || size >= Math.floor(max) - 1 || prefs.scale >= 300;   // toute la largeur est prise
    const maps = view.querySelector("#maps");
    maps.style.flexDirection = row ? "row" : "column";
    maps.style.alignItems = "center";
    maps.querySelectorAll(".worldmap").forEach(m => { m.style.width = `${size}px`; });
  }
  const barHeight = () => view.querySelector("#mapbar").offsetHeight + 22;
  // place la carte et renvoie la largeur donnée au tracker
  window.placeMap = () => {
    const width = document.body.clientWidth, height = innerHeight;   // body : sans la place réservée à la barre de défilement
    const shown = shownMap(), strip = isStrip(), beside = shown && !strip;
    document.body.style.flexDirection = strip ? "column" : beside && prefs.dock === "left" ? "row-reverse" : "row";
    document.body.style.alignItems = strip ? "center" : "flex-start";
    section.style.order = strip && prefs.dock === "top" ? "-1" : "0";
    objKey = strip ? "objStrip" : beside ? "objSide" : "objFull";
    objBox.querySelector("b").textContent = `${prefs[objKey]}%`;
    let appWidth = Math.floor(width * prefs[objKey] / 100);
    if (beside) appWidth = Math.min(Math.max(appWidth, 200), width - 160);   // assez large pour les boutons, sans chasser la carte
    const mapWidth = strip ? width : width - appWidth;
    Object.assign(section.style, { width: `${mapWidth}px`, position: beside ? "sticky" : "static", top: "0", height: beside ? `${height}px` : "auto" });
    if (beside) sizeMaps(height - barHeight());
    return appWidth;
  };
  window.afterZoom = () => {
    if (isStrip()) sizeMaps(Math.max(260, innerHeight - appEl.getBoundingClientRect().height - barHeight()));
  };
  button.addEventListener("click", e => {
    e.stopPropagation(); open = null; pop.style.display = "none";
    refresh();
    if (section.style.display !== "none") section.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  build();
  showControls();
  fitToWindow();
  refresh();
  setInterval(refresh, 500);   // les objets cochés (à la main ou par l'auto-tracking) changent la logique
})();
