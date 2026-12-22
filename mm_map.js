// Map-tracker MMR : cartes, lieux et logique du paquet PopTracker « Majora's Mask AP » (mm_mapdata.js, mm_logic.js).
// Utilise les globales de mmr.html : state, save, get, appEl, fitToWindow, updateLayout.
(() => {
  const PREF = "willxtracker.mm.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false, tab: "overworld" };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const IMGMAP = id => `items/mm/map/${id}.png`;

  // ----- Réglages de la seed (ceux que la logique et l'affichage des checks utilisent) -----
  const CHOICES = [
    ["logic", "Logique", [["normal_logic", "Normale"], ["easy_logic", "Facile"]]],
    ["shop", "Shopsanity", [["shopsanity_vanilla", "Non"], ["shopsanity_enabled", "Oui"], ["shopsanity_advanced", "Avancée"]]],
    ["skull", "Skullsanity", [["skullsanity_0", "Non"], ["skullsanity_1", "Oui"], ["skullsanity_2", "Ignorée"]]],
  ];
  const NUMBERS = [["moon_remains_required", "Restes pour la Lune", 4, 4], ["majora_remains_required", "Restes pour Majora", 4, 4],
    ["required_skull_tokens", "Jetons Skulltula requis", 30, 30], ["required_stray_fairies", "Fées égarées requises", 15, 15]];
  const FLAGS = [["scrubsanity", "Scrubsanity"], ["cowsanity", "Cowsanity"], ["curiosity_shop_trades", "Échanges du Curiosity Shop"],
    ["intro_checks", "Checks de l'intro"], ["small_key_sanity", "Petites clés mélangées"], ["boss_key_sanity", "Clés du boss mélangées"],
    ["boss_warps_with_remains", "Téléport au boss avec les restes"], ["start_with_soaring", "Commencer avec le Chant de l'Envol"]];
  const settings = () => (state.mm_set ||= {});
  const num = id => settings()[id] ?? NUMBERS.find(n => n[0] === id)[2];

  // ----- Objets du tracker -> codes du paquet -----
  // [case du tracker, code du paquet, niveau minimum]
  const ITEM_CODES = [
    ["ocarina", "ocarina"], ["bow", "bow"], ["fire_arrow", "firearrow"], ["ice_arrow", "icearrow"], ["light_arrow", "lightarrow"],
    ["hookshot", "hookshot"], ["bombbag", "bombs"], ["bombbag", "bombbag"], ["bombchu", "bombchu_bag"], ["beans", "beans"], ["keg", "keg"],
    ["picto", "pictobox"], ["lens", "lens"], ["gfsword", "fairysword"], ["gold_dust", "gold_dust"],
    ["sword", "sword"], ["sword", "sword2", 2], ["sword", "gildedsword", 3], ["shield", "shield"], ["shield", "mirrorshield", 2],
    ["wallet", "adultswallet"], ["wallet", "giantswallet", 2], ["dmagic", "magic"], ["dmagic", "magic2", 2], ["ddef", "double_defense"],
    ["fairy_clocktown", "fairy_ct"], ["notebook", "bombers_notebook"], ["moon_tear", "moontear"], ["deed_land", "landdeed"],
    ["deed_swamp", "swampdeed"], ["deed_mountain", "mountaindeed"], ["deed_ocean", "oceandeed"], ["room_key", "roomkey"],
    ["letter_mama", "express"], ["letter_kafei", "kafeiletter"], ["pendant", "pendant"],
    ["mask_1", "deku"], ["mask_2", "goron"], ["mask_3", "zora"], ["mask_4", "fiercedeity"], ["mask_5", "postman"], ["mask_6", "allnightmask"],
    ["mask_7", "blast"], ["mask_8", "stonemask"], ["mask_9", "fairymask"], ["mask_10", "keaton"], ["mask_11", "bremen"],
    ["mask_12", "bunnyhood"], ["mask_13", "dongero"], ["mask_14", "maskofscents"], ["mask_15", "romani"], ["mask_16", "circus"],
    ["mask_17", "kafeimask"], ["mask_18", "couple"], ["mask_19", "truth"], ["mask_20", "kamaro"], ["mask_21", "gibdo"],
    ["mask_22", "garo"], ["mask_23", "captainhat"], ["mask_24", "giantmask"],
    ["time", "time"], ["healing", "healing"], ["epona", "epona"], ["soaring", "soaring"], ["storms", "storms"], ["sonata", "sonata"],
    ["lullaby", "goronlullaby", 2], ["nova", "bossanova"], ["elegy", "elegy"], ["oath", "oath"],
    ["odolwa", "odolwa"], ["goht", "goht"], ["gyorg", "gyorg"], ["twinmold", "twinmold"],
    ["bk_woodfall", "bosskey_wf"], ["bk_snowhead", "bosskey_sh"], ["bk_greatbay", "bosskey_gb"], ["bk_stonetower", "bosskey_st"],
  ];
  // compteurs : la case donne le nombre
  const COUNT_CODES = { bottle: "bottles", skull_swamp: "skull_ss", skull_ocean: "skull_gb", sk_woodfall: "smallkey_wf",
    sk_snowhead: "smallkey_sh", sk_greatbay: "smallkey_gb", sk_stonetower: "smallkey_st", sf_woodfall: "fairy_wf",
    sf_snowhead: "fairy_sh", sf_greatbay: "fairy_gb", sf_stonetower: "fairy_st" };

  let codes = {};
  function computeCodes() {
    codes = {};
    const add = (code, n) => { for (const c of MMDATA.aliases[code] || [code]) codes[c] = Math.max(codes[c] || 0, n); };
    ITEM_CODES.forEach(([id, code, min = 1]) => { if (get(id) >= min) add(code, 1); });
    Object.entries(COUNT_CODES).forEach(([id, code]) => { if (get(id) > 0) add(code, get(id)); });
    const set = settings();
    CHOICES.forEach(([id, , list]) => add(set[id] || list[0][0], 1));
    FLAGS.forEach(([id]) => { if (set[id]) add(id, 1); });
    NUMBERS.forEach(([id]) => add(id, num(id)));
    if (set.start_with_soaring) add("soaring", 1);
    const remains = ["odolwa", "goht", "gyorg", "twinmold"].filter(id => get(id) > 0).length;
    if (remains >= num("moon_remains_required")) add("remains_moon", 1);
  }
  const count = c => codes[c] || 0;
  const has = (code, amount) => count(code) >= (amount === undefined ? 1 : +amount);

  // ----- Règles : section = groupes (ET) de règles (OU) de jetons (ET) -----
  const LOGIC = MMLOGIC(has);
  const BUILTIN = {
    has,
    checkRequirements: (need, have) => count(have) >= count(need),
    small_key_sanity_off: () => !has("small_key_sanity"),
    boss_key_sanity_off: () => !has("boss_key_sanity"),
    can_afford: () => true,   // le prix des boutiques est aléatoire et inconnu du tracker
  };
  let cache = new Map();
  function sectionOk(key) {
    const known = cache.get(key);
    if (known !== undefined) return known;
    cache.set(key, false);   // coupe les références en boucle
    const s = MMDATA.sections[key];
    const ok = !!s && s.groups.every(rules => rules.some(rule => rule.every(tokenOk)));
    cache.set(key, ok);
    return ok;
  }
  function tokenOk(t) {
    if (t[0] === "@") return sectionOk(t.slice(1));
    if (t[0] === "$") {
      const [name, ...args] = t.slice(1).split("|");
      const fn = BUILTIN[name] || LOGIC[name];
      return !!fn && !!fn(...args);
    }
    return has(t);
  }
  const shownSection = key => MMDATA.sections[key].vis.every(rules => rules.some(rule => rule.every(tokenOk)));

  // ----- Checks faits (les « hosted » partagent la même coche) -----
  const done = () => (state.mm_done ||= {});
  const doneKey = key => (MMDATA.sections[key].hosted ? "h:" + MMDATA.sections[key].hosted : key);
  const left = key => !done()[doneKey(key)];
  const setDone = (key, on) => { if (on) done()[doneKey(key)] = 1; else delete done()[doneKey(key)]; };

  // ----- Affichage -----
  const style = document.createElement("style");
  style.textContent = `
    #map { padding: 6px; flex: 0 0 auto; overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; background: #141416; box-sizing: border-box; }
    body.unlocked section#map { outline: none; cursor: auto; }
    #app.strip, #app.strip.wide2 { display: flex; flex-wrap: wrap; width: calc(var(--base-w) * var(--strip-cols) + 1px); }
    #app.strip > header { flex: 0 0 100%; }
    #app.strip > section, #app.strip > section.side { flex: 0 0 var(--base-w); max-width: var(--base-w); width: var(--base-w); margin: 0; }
    #mapbar, #maptabs, #mapfloors { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #maptabs, #mapfloors { gap: 3px; }
    #map button, #map select, #map input { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line, #555); border-radius: 4px; font: inherit; min-width: 26px; }
    #map button, #map select { cursor: pointer; }
    #map button:disabled, #map select:disabled { opacity: .4; cursor: default; }
    #map button.active { background: var(--on, #2f7d46); border-color: var(--on-line, #5c5); }
    #map [hidden] { display: none !important; }
    #worldmap { position: relative; margin: 0 auto; container-type: inline-size; }
    #worldmap > img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    #map .point { position: absolute; min-width: 0; padding: 0; border-radius: 0; border-style: solid; border-color: #000; transform: translate(-50%, -50%); }
    #map .point.trapezoid { clip-path: polygon(20% 0, 80% 0, 100% 100%, 0 100%); }
    #map .point.diamond { clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
    #map .point:hover { outline: 2px solid #fff; z-index: 2; }
    #map .point.yes { background: #17d417; }  #map .point.maybe { background: #f5d018; }
    #map .point.no { background: #e02a2a; }  #map .point.empty { background: #7a7a7a; }
    #mmopts { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; }
    #mmopts label { display: inline-flex; gap: 5px; align-items: center; margin: 3px 12px 3px 0; }
    #mmopts input[type=number] { width: 52px; }
    #mappop { position: fixed; z-index: 30; display: none; width: 340px; max-height: 60vh; overflow: auto; background: #151515f5; color: #fff; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .wwchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; }
    #mappop .wwchk:hover { background: #ffffff1c; }
    #mappop .wwchk.yes { color: #4cf04c; }  #mappop .wwchk.no { color: #ff6a6a; }
    #mappop .wwchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const MAPS = Object.fromEntries(MMDATA.maps.map(m => [m.id, m]));
  const view = document.getElementById("mapview");
  view.innerHTML = `<div id="mapbar">
    <button id="optbtn" title="Réglages de la seed">Options de seed</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${[["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]].map(([v, t]) => `<option value="${v}"${v === prefs.dock ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="mmopts" hidden></div>
    <div id="maptabs">${MMDATA.tabs.map((t, i) => `<button data-tab="${i}">${esc(t.title)}</button>`).join("")}</div>
    <div id="mapfloors"></div>
    <div id="worldmap"><img alt=""></div>`;
  const $ = s => view.querySelector(s);
  const world = $("#worldmap"), optBox = $("#mmopts"), floorBox = $("#mapfloors");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };
  const current = () => MAPS[prefs.tab] || MAPS.overworld;
  const tabOf = id => MMDATA.tabs.findIndex(t => t.maps.includes(id));

  const els = [];
  MMDATA.points.forEach(p => p.spots.forEach(sp => {
    const m = MAPS[sp.map];
    if (!m) return;
    const size = sp.size || m.size, el = document.createElement("button");
    el.className = "point";
    Object.assign(el.style, { left: `${sp.x / m.w * 100}%`, top: `${sp.y / m.h * 100}%`, width: `${size / m.w * 100}cqw`, height: `${size / m.w * 100}cqw`, borderWidth: `${m.border / m.w * 100}cqw` });
    el.addEventListener("click", e => {
      e.stopPropagation();
      if (sectionsOf(p).length > 1) { open = { p, el }; drawPop(); } else { closePop(); toggleAll(p); }
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });   // clic droit : fait / pas fait
    world.appendChild(el);
    els.push({ p, sp, el });
  }));

  const sectionsOf = p => p.sections.filter(k => window.apSeed?.has(k) ?? shownSection(k));
  function pointColor(list) {
    const rest = list.filter(left);
    if (!rest.length) return "empty";
    const yes = rest.filter(sectionOk).length;
    return yes === rest.length ? "yes" : yes ? "maybe" : "no";
  }

  function showTab() {
    const m = current();
    $("#worldmap > img").src = IMGMAP(m.id);
    world.style.aspectRatio = `${m.w} / ${m.h}`;
    const ti = Math.max(0, tabOf(m.id)), tab = MMDATA.tabs[ti];
    view.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", +b.dataset.tab === ti));
    floorBox.hidden = tab.maps.length < 2;
    floorBox.innerHTML = tab.maps.length < 2 ? "" : tab.maps.map(id => `<button data-map="${id}"${id === m.id ? ' class="active"' : ""}>${esc(MAPS[id].title)}</button>`).join("");
  }
  function goto(id) { prefs.tab = id; keep(); closePop(); showTab(); paint(); fitToWindow(); }
  view.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); goto(MMDATA.tabs[+b.dataset.tab].maps[0]); }));
  floorBox.addEventListener("click", e => { const b = e.target.closest("[data-map]"); if (b) { e.stopPropagation(); goto(b.dataset.map); } });

  function toggleAll(p) {
    const list = sectionsOf(p), all = list.every(k => !left(k));
    list.forEach(k => setDone(k, !all));
    save(); paint();
  }

  function drawPop() {
    if (!open) return;
    const { p, el } = open, list = sectionsOf(p);
    const scroll = pop.scrollTop;
    pop.innerHTML = `<h5>${esc(p.name)}<span data-close>✕</span></h5>`
      + list.map((k, i) => `<div class="wwchk ${left(k) ? (sectionOk(k) ? "yes" : "no") : "empty"}" data-i="${i}">${esc(MMDATA.sections[k].name)}</div>`).join("")
      + `<button class="all">Tout fait / tout remettre</button>`;
    pop.onclick = e => {
      e.stopPropagation();
      if (e.target.closest("[data-close]")) return closePop();
      if (e.target.closest(".all")) return toggleAll(p);
      const row = e.target.closest(".wwchk");
      if (!row) return;
      const k = list[+row.dataset.i];
      setDone(k, left(k));
      save(); paint();
    };
    pop.style.display = "block";
    const r = el.getBoundingClientRect(), box = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(4, Math.min(innerWidth - box.width - 4, r.right + 4))}px`;
    pop.style.top = `${Math.max(4, Math.min(innerHeight - box.height - 4, r.top))}px`;
    pop.scrollTop = scroll;
  }

  function paint() {
    computeCodes();
    cache = new Map();
    let can = 0, rest = 0;
    const counted = new Set(), now = current().id;
    els.forEach(({ p, sp, el }) => {
      const list = sectionsOf(p);
      list.forEach(k => {
        const id = doneKey(k);
        if (counted.has(id)) return;
        counted.add(id);
        if (left(k)) { rest++; if (sectionOk(k)) can++; }
      });
      el.hidden = !list.length || sp.map !== now;
      if (el.hidden) return;
      el.className = `point ${sp.shape || ""} ${pointColor(list)}`;
      el.title = list.length > 1 ? `${p.name} : ${list.filter(left).length}/${list.length} à faire` : `${p.name} — ${MMDATA.sections[list[0]].name}`;
    });
    $("#mapcount").textContent = `${can} faisables / ${rest} restants`;
    drawPop();
  }

  // ----- Options de seed -----
  function buildOptions() {
    const set = settings();
    optBox.innerHTML = CHOICES.map(([id, label, list]) => `<label>${label} <select data-set="${id}">${list.map(([v, t]) => `<option value="${v}"${(set[id] || list[0][0]) === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`).join("")
      + NUMBERS.map(([id, label, , max]) => `<label>${label} <input type="number" data-set="${id}" min="0" max="${max}" value="${num(id)}"></label>`).join("")
      + FLAGS.map(([id, label]) => `<label><input type="checkbox" data-set="${id}"${set[id] ? " checked" : ""}> ${esc(label)}</label>`).join("");
  }
  optBox.addEventListener("change", e => {
    const id = e.target.dataset.set;
    if (!id) return;
    if (e.target.type === "checkbox") settings()[id] = e.target.checked ? 1 : 0;
    else if (e.target.type === "number") settings()[id] = Math.max(0, Math.min(+e.target.max, +e.target.value || 0));
    else settings()[id] = e.target.value;
    save(); paint();
  });
  optBox.addEventListener("click", e => e.stopPropagation());
  $("#optbtn").addEventListener("click", e => {
    e.stopPropagation(); closePop();
    optBox.hidden = !optBox.hidden;
    $("#optbtn").classList.toggle("active", !optBox.hidden);
    if (!optBox.hidden) buildOptions();
    fitToWindow();
  });
  document.addEventListener("click", closePop);

  // ----- Taille et place de la carte, réglées à part du reste du tracker -----
  const section = document.getElementById("map"), button = document.getElementById("togglemap");
  const lockBtn = $("#maplock"), sizeBtns = [...view.querySelectorAll("[data-size]")];
  function showControls() {
    $("#mapsize").textContent = `${prefs.scale}%`;
    sizeBtns.forEach(b => { b.disabled = prefs.locked; });
    $('[data-pref="dock"]').disabled = prefs.locked;
    lockBtn.textContent = prefs.locked ? "🔒 Carte" : "🔓 Carte";
    lockBtn.classList.toggle("active", !prefs.locked);
  }
  sizeBtns.forEach(b => b.addEventListener("click", () => {
    prefs.scale = Math.max(30, Math.min(400, prefs.scale + 2 * +b.dataset.size));
    keep(); showControls(); closePop(); fitToWindow();
  }));
  lockBtn.addEventListener("click", () => { prefs.locked = !prefs.locked; keep(); showControls(); });
  $('[data-pref="dock"]').addEventListener("change", e => { prefs.dock = e.target.value; keep(); closePop(); updateLayout(); });
  const objBox = document.getElementById("objsize");
  let objKey = "objFull";
  objBox.querySelectorAll("button").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    prefs[objKey] = Math.max(20, Math.min(objKey === "objSide" ? 75 : 100, prefs[objKey] + +b.dataset.obj));
    keep(); closePop(); fitToWindow();
  }));
  // Carte à droite / à gauche : à côté du tracker. En haut / en bas : les onglets du tracker se placent en colonnes.
  const shownMap = () => section.style.display !== "none";
  const isStrip = () => shownMap() && (prefs.dock === "top" || prefs.dock === "bottom");
  window.apRepaint = () => { closePop(); paint(); };
  window.prepareMap = () => {
    appEl.classList.toggle("strip", isStrip());
    const cols = [...appEl.querySelectorAll(":scope > section")].filter(s => s.style.display !== "none").length;
    appEl.style.setProperty("--strip-cols", Math.max(1, cols));
  };
  // 100 % = carte entière visible ; au-delà, elle dépasse et on la fait défiler
  function sizeMap(h) {
    const w = section.clientWidth - 12, m = current();
    const size = Math.max(200, Math.floor(Math.min(w, h * m.w / m.h) * prefs.scale / 100));
    sizeBtns[1].disabled = prefs.locked || prefs.scale >= 400;
    world.style.width = `${size}px`;
  }
  const barHeight = () => $("#mapbar").offsetHeight + $("#maptabs").offsetHeight + (floorBox.hidden ? 0 : floorBox.offsetHeight) + (optBox.hidden ? 0 : optBox.offsetHeight + 8) + 28;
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
    if (beside) sizeMap(Math.max(320, height - barHeight()));
    return appWidth;
  };
  window.afterZoom = () => {
    if (isStrip()) sizeMap(Math.max(360, innerHeight - appEl.getBoundingClientRect().height - barHeight()));
  };
  button.addEventListener("click", closePop);

  showControls();
  showTab();
  paint();
  fitToWindow();
  // les objets cochés (à la main ou par l'auto-tracking) changent la logique
  let last = JSON.stringify(state);
  setInterval(() => {
    const now = JSON.stringify(state);
    if (now !== last) { last = now; paint(); }
  }, 400);
})();
