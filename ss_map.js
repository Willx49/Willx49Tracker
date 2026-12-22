// ---------- Onglet « Carte » de Skyward Sword : lieux et logique ----------
// Utilise SSDATA (ss_data.js, généré par ss_build.py) et l'état du tracker (state, cfg, get, save).
// Logique reprise de SS-Randomizer-Tracker (robojumper, GPL-3.0).
(() => {
  const PREF = "willxtracker.ss.map";
  let prefs = { scale: 100, objSide: 45, objFull: 100, objStrip: 100, dock: "right", locked: false, view: "all" };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREF)) || {}); } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const done = () => state.checked || (state.checked = {});   // identifiant du lieu -> 1

  const BIT = new Map(SSDATA.names.map((n, i) => [n, i]));
  const SOTH = ["Faron Song of the Hero Part", "Eldin Song of the Hero Part", "Lanayru Song of the Hero Part"];
  const TRIFORCE = ["Triforce of Power", "Triforce of Wisdom", "Triforce of Courage"];
  const SWORDS = ["Practice Sword", "Goddess Sword", "Goddess Longsword", "Goddess White Sword", "Master Sword", "True Master Sword"];
  const IN_TRACKER_ONLY = ["gomode"];
  const LMF_SECOND = "\\Lanayru Mining Facility\\Hall of Ancient Robots\\End\\Exit to Temple of Time";
  const BANNED_EXIT = "\\Lanayru\\Temple of Time\\Inside\\Exit to Lanayru Mining Facility";
  const dungeonNames = DUNGEONS.map(d => d[0]);

  const required = d => d === "Sky Keep" ? cfg.triforceRequired && cfg.triforceShuffle !== "Anywhere"
    : cfg.dungeonCount === 6 || !!state["req_" + d];
  const completed = d => !!(state["done_" + d] || done()[SSDATA.completion[d]]);

  // ----- Entrées : quel passage mène où -----
  function connections() {
    const to = { ...SSDATA.vanilla };
    delete to[BANNED_EXIT];
    const shuffle = (pool, active) => {
      const P = SSDATA.pools[pool], places = Object.keys(P).filter(active);
      if (!places.length) return;
      places.forEach(place => {   // on coupe les passages mélangés, puis on rebranche ceux qui sont connus
        P[place].out.forEach(o => delete to[o]);
        delete to[P[place].inn];
      });
      places.forEach(place => {
        const target = state["er_" + place];
        if (!target || !P[target]) return;
        P[place].out.forEach(o => { to[o] = P[target].inEnt; });
        to[P[target].inn] = P[place].outEnt;
      });
    };
    shuffle("dungeons", p => cfg.erDungeons === "all" || (cfg.erDungeons === "dungeons" && p !== "Sky Keep"));
    shuffle("silent_realms", () => cfg.erTrials);
    if (state.start) to["\\Start"] = state.start;
    Object.entries(SSDATA.statues).forEach(([province, s]) => {
      const target = state["statue_" + province];
      if (target) to[s.exit] = target;
      else if (cfg.statues) delete to[s.exit];   // mélangées et pas encore connue : rien au-delà du plongeon
    });
    const lmf = SSDATA.pools.dungeons["Lanayru Mining Facility"];
    if (to[lmf.out[0]] !== lmf.inEnt) delete to[LMF_SECOND];
    return to;
  }

  // ----- Logique : point fixe sur les règles « cible <- expression » -----
  function solve() {
    const facts = new Uint8Array(SSDATA.names.length);
    const has = name => { const i = BIT.get(name); return i !== undefined && !!facts[i]; };
    const set = name => { const i = BIT.get(name); if (i !== undefined) facts[i] = 1; };
    const amount = (name, n) => { for (let i = 1; i <= n; i++) set(i > 1 ? `${name} x ${i}` : name); };

    // objets
    [...ITEMS, ...EQUIP, ...QUEST].forEach(d => { if (!IN_TRACKER_ONLY.includes(d.id)) amount(d.id, get(d.id)); });
    DUNGEONS.forEach(([n]) => { amount(n + " Small Key", get(n + " Small Key")); amount(n + " Boss Key", get(n + " Boss Key")); });
    set("Sailcloth");
    for (let i = 0; i < get("Song of the Hero"); i++) set(SOTH[i]);
    TRIFORCE.forEach(t => { if (state[t]) set(t); });
    SSDATA.checks.forEach(c => { if (done()[c.id] && c.t === "cube") set(c.id + "_TR_Cube_Collected"); });
    // le compteur donne le total : on valide directement les paliers que la logique demande
    [5, 10, 30, 40, 50, 70, 80].forEach(n => { if (get("Gratitude Crystals") >= n) set(`\\${n} Gratitude Crystals`); });

    // réglages
    const opts = [["Open Thunderhead option", cfg.thunderhead === "Open"], ["Open ET option", cfg.openEt],
      ["Open LMF option", cfg.openLmf === "Open"], ["LMF Nodes On option", cfg.openLmf === "Main Node"],
      ["Open Lake Floria option", cfg.lake === "Open"], ["Talk to Yerbal option", cfg.lake === "Talk to Yerbal"],
      ["Vanilla Lake Floria option", cfg.lake === "Vanilla"], ["Randomized Beedle option", cfg.shop],
      ["Gondo Upgrades On option", !cfg.gondo], ["No BiT crashes", cfg.bitFix], ["Nonlethal Hot Cave", cfg.hotCave],
      ["Upgraded Skyward Strike option", cfg.upgradedStrike], ["FS Lava Flow option", cfg.fsLava],
      ["No Random Puzzles option", !cfg.randomPuzzles]];
    opts.forEach(([name, on]) => { if (on) set(name); });
    dungeonNames.forEach(d => set(`${d} ${required(d) ? "Required" : "Unrequired"}`));
    // tant qu'aucun donjon requis n'est coché (et qu'il en faut), la Porte du Temps reste fermée
    const asked = dungeonNames.filter(d => d !== "Sky Keep" && required(d));
    const allDone = (asked.length > 0 || cfg.dungeonCount === 0) && asked.every(completed);

    // passages mélangeables
    const rules = [...SSDATA.rules];
    const add = (target, e) => { const i = BIT.get(target); if (i !== undefined) rules.push([i, e]); };
    const swords = SWORDS.indexOf(cfg.gotSword) + 1;
    const swordBit = BIT.get(`Progressive Sword x ${swords}`);
    add("GoT Opening Requirement", cfg.gotDungeon === "Required" && !allDone ? false : swordBit);
    add("GoT Raising Requirement", cfg.gotStart === "Raised" ? true : BIT.get("\\Faron\\Sealed Grounds\\Sealed Temple\\Song from Impa"));
    add("Horde Door Requirement", cfg.gotDungeon === "Unrequired" && !allDone ? false
      : cfg.triforceRequired ? BIT.get("\\Complete Triforce") : true);
    for (const [exit, entrance] of Object.entries(connections())) {
      const src = SSDATA.exits[exit], dst = SSDATA.entrances[entrance];
      if (!src || !dst) continue;
      src.forEach((e, k) => { if (dst[k] !== null && e !== false) rules.push([dst[k], e]); });
    }

    const test = e => e === true ? true : e === false || e === undefined ? false : typeof e === "number" ? !!facts[e]
      : e[0] === "&" ? e.every((x, i) => !i || test(x)) : e.some((x, i) => i && test(x));
    let todo = rules, changed = true;
    while (changed) {
      changed = false;
      todo = todo.filter(([t, e]) => {
        if (facts[t]) return false;
        if (!test(e)) return true;
        facts[t] = 1; changed = true;
        return false;
      });
    }
    return { facts, has };
  }

  // ----- Quels lieux comptent dans cette seed -----
  // les donjons non requis ne sont masqués qu'une fois les donjons requis cochés
  const chosen = () => cfg.dungeonCount === 0 || dungeonNames.some(d => state["req_" + d]);
  function banned(c) {
    const inSeed = window.apSeed?.has(c.id);
    if (inSeed !== undefined) return !inSeed;
    // lieux exclus par le preset ; un cube ne sert à rien si son coffre est exclu
    const excluded = cfg.excluded;
    if (excluded && (excluded.includes(c.n) || (c.t === "cube" && excluded.includes(SSOPT.cubes[c.n])))) return true;
    if (c.r === "Sky Keep") { if (cfg.emptyUnrequired && !required("Sky Keep")) return true; }
    else if (dungeonNames.includes(c.r) && cfg.emptyUnrequired && chosen() && !required(c.r)) return true;
    if (c.t.startsWith("Rupees")) return !cfg.rupees;
    if (c.t.includes("Beedle")) return !cfg.shop;
    if (c.t === "Tadtones" && !c.n.includes("Water Dragon's Reward")) return !cfg.tadtones;
    if (c.t.includes("silent realm")) { const m = c.n.match(/Relic (\d+)/); return !!m && +m[1] > cfg.treasure; }
    return false;
  }
  const byRegion = {};
  SSDATA.checks.forEach(c => (byRegion[c.r] || (byRegion[c.r] = [])).push(c));
  const shortName = c => c.n.startsWith(c.r + " - ") ? c.n.slice(c.r.length + 3) : c.n;
  const counted = c => c.t !== "Loose Crystals" && c.t !== "cube";

  // cocher un cristal isolé sur la carte fait aussi monter (ou descendre) le compteur
  function mark(c, taken) {
    if (!!done()[c.id] === taken) return;
    if (taken) done()[c.id] = 1; else delete done()[c.id];
    if (c.t !== "Loose Crystals") return;
    state["Gratitude Crystals"] = Math.max(0, Math.min(80, get("Gratitude Crystals") + (taken ? 1 : -1)));
    CELLS["Gratitude Crystals"].update();
  }

  let logic = solve();
  const open = region => (byRegion[region] || []).filter(c => !banned(c) && !done()[c.id]);

  // ----- Affichage -----
  const COLORS = { done: "#555b", full: "#2ecc40", some: "#f5b301", none: "#e03131" };
  function regionState(region) {
    const rest = open(region), now = rest.filter(c => logic.facts[c.b]);
    const color = !rest.length ? COLORS.done : !now.length ? COLORS.none : now.length === rest.length ? COLORS.full : COLORS.some;
    return { color, now: now.filter(counted).length };
  }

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
    #maps { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 6px; }
    .worldmap { position: relative; flex: 0 0 auto; container-type: inline-size; }
    .worldmap > img { width: 100%; display: block; }
    .worldmap .mapstatue { position: absolute; top: 3px; left: 3px; max-width: 72%; background: #151515e6; color: #fff; border: 1px solid #d9a63c; border-radius: 4px; font: bold 11px "Segoe UI", sans-serif; padding: 1px 2px; cursor: pointer; }
    .worldmap h6 { position: absolute; left: 4px; bottom: 2px; margin: 0; font-size: 12px; text-shadow: 1px 1px 0 #000, -1px -1px 0 #000; pointer-events: none; }
    .mappoint { position: absolute; min-width: 7cqw; height: 7cqw; transform: translate(-50%, -50%); border: .5cqw solid #000; border-radius: 1.2cqw; cursor: pointer; padding: 0 .6cqw; font: bold 4.2cqw/1 "Segoe UI", sans-serif; color: #fff; text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000; }
    .mappoint.door { border-radius: 50%; }
    .mappoint:hover { border-color: #fff; z-index: 2; }
    #mappop { position: fixed; z-index: 30; display: none; width: 330px; max-width: 96vw; max-height: 70vh; overflow: auto; overscroll-behavior: contain; background: #151515f5; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 13px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 10px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .sec { padding: 2px 4px; border-radius: 3px; cursor: pointer; }
    #mappop .sec:hover { background: #ffffff1c; }
    #mappop .sec.taken { opacity: .45; text-decoration: line-through; }
    #mappop h6 { margin: 6px 0 2px; font-size: 11px; opacity: .7; text-transform: uppercase; }
    #mappop .note { opacity: .65; font-size: 11px; margin-top: 4px; }`;
  document.head.appendChild(style);

  // Les cinq cartes, avec les positions de mapData.json (en % de l'image)
  const M = SSDATA.maps;
  const point = (m, region, door) => ({ region, door, x: m.markerX, y: m.markerY });
  const MAPS = [["Sky", "Ciel", [point(M.thunderhead, "Thunderhead"), point(M.sky, "Sky")]],
    ...[["skyloftSubmap", "Skyloft"], ["faronSubmap", "Faron"], ["eldinSubmap", "Eldin"], ["lanayruSubmap", "Lanayru"]].map(([key, img]) =>
      [img, img, [...M[key].markers.map(m => point(m, m.region)), ...M[key].entranceMarkers.map(m => point(m, m.entryName, true))]])];

  const view = document.getElementById("mapview");
  const options = (list, value) => list.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? " selected" : ""}>${t}</option>`).join("");
  view.innerHTML = `<div id="mapbar">
    <label>Vue <select data-pref="view">${options([["all", "Toutes les cartes"], ...MAPS.map(m => [m[0], m[1]])], prefs.view)}</select></label>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${options([["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]], prefs.dock)}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="maps">${MAPS.map(([id, name]) => `<div class="worldmap" data-map="${id}"><img src="items/ss/map/${id}.png" alt="${name}"><h6>${name}</h6></div>`).join("")}</div>`;
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);

  Object.keys(SSDATA.statues).forEach(province => {   // "Faron Province" -> carte "Faron"
    const sel = statueSelect(province);
    sel.className = "mapstatue";
    view.querySelector(`.worldmap[data-map="${province.split(" ")[0]}"]`).appendChild(sel);
  });
  showStatues();

  let openPoint = null;
  const points = [];
  // porte mélangée : le point montre le donjon / l'épreuve vers qui elle mène
  function regionOf(p) {
    if (!p.door) return p.region;
    const dungeon = dungeonNames.includes(p.region);
    const shuffled = dungeon ? cfg.erDungeons === "all" || (cfg.erDungeons === "dungeons" && p.region !== "Sky Keep") : cfg.erTrials;
    return shuffled ? state["er_" + p.region] || null : p.region;
  }
  MAPS.forEach(([id, , list]) => list.forEach(p => {
    const el = document.createElement("button");
    el.className = "mappoint" + (p.door ? " door" : "");
    el.style.left = `${p.x}%`; el.style.top = `${p.y}%`;
    el.addEventListener("click", e => { e.stopPropagation(); openPoint = { p, el }; pop.scrollTop = 0; refresh(true); });
    el.addEventListener("contextmenu", e => {   // clic droit : tout cocher / tout décocher
      e.preventDefault();
      const region = regionOf(p);
      if (!region) return;
      const all = (byRegion[region] || []).filter(c => !banned(c));
      const take = all.some(c => !done()[c.id]);
      all.forEach(c => mark(c, take));
      save(); refresh(true);
    });
    view.querySelector(`.worldmap[data-map="${id}"]`).appendChild(el);
    points.push({ p, el });
  }));

  function drawPop() {
    if (!openPoint) { pop.style.display = "none"; return; }
    const { p, el } = openPoint, region = regionOf(p);
    const scroll = pop.scrollTop;
    const checks = region ? (byRegion[region] || []).filter(c => !banned(c)) : [];
    const row = c => `<div class="sec${done()[c.id] ? " taken" : ""}" data-b="${c.b}" style="color:${done()[c.id] ? "#aaa" : logic.facts[c.b] ? COLORS.full : COLORS.none}">${shortName(c)}</div>`;
    const group = (title, l) => l.length ? `${title ? `<h6>${title}</h6>` : ""}${l.map(row).join("")}` : "";
    pop.innerHTML = `<h5>${region || p.region + " : destination inconnue"}<span data-close>✕</span></h5>`
      + group("", checks.filter(counted)) + group("Cubes de la Déesse", checks.filter(c => c.t === "cube"))
      + group("Cristaux de gratitude", checks.filter(c => c.t === "Loose Crystals"))
      + `<div class="note">${!region ? "Choisis la destination dans l'onglet Donjons." : checks.length ? "clic : cocher / décocher" : "Aucun lieu avec ces réglages."}</div>`;
    pop.style.display = "block";
    const r = el.getBoundingClientRect(), box = pop.getBoundingClientRect();
    const x = Math.max(4, Math.min(innerWidth - box.width - 4, r.right + 6));
    const y = Math.max(4, Math.min(innerHeight - box.height - 4, r.top));
    pop.style.left = `${x}px`; pop.style.top = `${y}px`;
    pop.scrollTop = scroll;
  }

  let last = "";
  function refresh(force) {
    if (document.getElementById("map").style.display === "none") { openPoint = null; pop.style.display = "none"; return; }
    const key = JSON.stringify([state, cfg]);
    if (key !== last) { logic = solve(); last = key; }
    else if (force !== true && openPoint) return;
    const startRegion = (SSDATA.starts.find(s => s.id === (state.start || SSDATA.vanilla["\\Start"])) || {}).r;
    points.forEach(({ p, el }) => {
      const region = regionOf(p);
      const s = region ? regionState(region) : { color: "#555b", now: "?" };
      el.style.background = s.color;
      const here = !!region && region === startRegion;
      el.textContent = (here ? "★" : "") + (s.now || "");
      el.title = (region || `${p.region} : destination inconnue`) + (here ? " (point de départ)" : "");
    });
    let now = 0, rest = 0;
    SSDATA.checks.forEach(c => {
      if (!counted(c) || banned(c) || done()[c.id]) return;
      rest++;
      if (logic.facts[c.b]) now++;
    });
    view.querySelector("#mapcount").textContent = `${now} faisables / ${rest} restants`;
    drawPop();
  }
  pop.addEventListener("click", e => {
    e.stopPropagation();
    if (e.target.closest("[data-close]")) { openPoint = null; drawPop(); return; }
    const row = e.target.closest(".sec");
    if (!row) return;
    const c = SSDATA.checks.find(x => x.b === +row.dataset.b);
    mark(c, !done()[c.id]);
    save(); refresh(true);
  });
  document.addEventListener("click", () => { openPoint = null; pop.style.display = "none"; });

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
    keep(); showControls(); openPoint = null; pop.style.display = "none"; fitToWindow();
  }));
  lockBtn.addEventListener("click", () => { prefs.locked = !prefs.locked; keep(); showControls(); });
  view.querySelectorAll("select[data-pref]").forEach(sel => sel.addEventListener("change", () => {
    prefs[sel.dataset.pref] = sel.value;
    keep(); fitToWindow(); refresh(true);
  }));
  // taille des cases d'objets : % de la largeur de la fenêtre (une valeur avec la carte à côté, une autre sans)
  const objBox = document.getElementById("objsize");
  let objKey = "objFull";
  objBox.querySelectorAll("button").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    prefs[objKey] = Math.max(20, Math.min(objKey === "objSide" ? 75 : 100, prefs[objKey] + +b.dataset.obj));
    keep(); openPoint = null; pop.style.display = "none"; fitToWindow();
  }));
  // Carte à droite / à gauche : à côté du tracker. En haut / en bas : les onglets se placent en colonnes côte à côte.
  const shownMap = () => section.style.display !== "none";
  const isStrip = () => shownMap() && (prefs.dock === "top" || prefs.dock === "bottom");
  window.prepareMap = () => {
    appEl.classList.toggle("strip", isStrip());
    const cols = [...appEl.querySelectorAll(":scope > section")].filter(s => s.style.display !== "none").length;
    appEl.style.setProperty("--strip-cols", Math.max(1, cols));
  };
  function sizeMaps() {
    const w = section.clientWidth - 12;
    const maps = [...view.querySelectorAll(".worldmap")];
    maps.forEach(m => { m.style.display = prefs.view === "all" || prefs.view === m.dataset.map ? "" : "none"; });
    // toutes : 2 par rangée (3 si la place est large) ; une seule : toute la largeur
    const cols = prefs.view !== "all" ? 1 : w >= 900 ? 3 : w >= 420 ? 2 : 1;
    const full = (w - 6 * (cols - 1)) / cols;
    const size = Math.max(140, Math.floor(Math.min(full * prefs.scale / 100, w)));
    sizeBtns[1].disabled = prefs.locked || size >= Math.floor(w) - 1 || prefs.scale >= 300;
    maps.forEach(m => { m.style.width = `${size}px`; });
  }
  // place la carte et renvoie la largeur donnée au tracker
  window.placeMap = () => {
    const width = document.body.clientWidth, height = innerHeight;
    const shown = shownMap(), strip = isStrip(), beside = shown && !strip;
    document.body.style.flexDirection = strip ? "column" : beside && prefs.dock === "left" ? "row-reverse" : "row";
    document.body.style.alignItems = strip ? "center" : "flex-start";
    section.style.order = strip && prefs.dock === "top" ? "-1" : "0";
    objKey = strip ? "objStrip" : beside ? "objSide" : "objFull";
    objBox.querySelector("b").textContent = `${prefs[objKey]}%`;
    let appWidth = Math.floor(width * prefs[objKey] / 100);
    if (beside) appWidth = Math.min(Math.max(appWidth, 200), width - 160);
    const mapWidth = strip ? width : width - appWidth;
    Object.assign(section.style, { width: `${mapWidth}px`, position: beside ? "sticky" : "static", top: "0", height: beside ? `${height}px` : "auto" });
    if (shown) sizeMaps();
    return appWidth;
  };
  window.afterZoom = () => { if (shownMap()) sizeMaps(); };
  button.addEventListener("click", e => {
    e.stopPropagation(); openPoint = null; pop.style.display = "none";
    refresh(true);
    if (section.style.display !== "none") section.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  window.apRepaint = () => refresh(true);
  window.ssSolve = solve;
  window.ssRefresh = () => refresh(true);   // après une mise à jour par l'auto-tracking
  showControls();
  fitToWindow();
  refresh(true);
  setInterval(refresh, 400);   // les objets cochés et les réglages changent la logique
})();
