// ---------- Onglet « Carte » d'ALTTPR : lieux, logique et auto-tracking des coffres ----------
// Utilise MAPDATA / MAPCHECKS / MAPBOSSES (alttp_mapdata.js) et l'état du tracker (state, get, save).
(() => {
  const NONE = 0, INSPECT = 1, BREAK = 2, FULL = 3;
  const PREF = "willxtracker.alttp.map";
  let prefs = { mode: "standard", logic: "advanced", gt: 7, scale: 100, objSide: 45, objFull: 100, objStrip: 100, dock: "right", locked: false };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(PREF)) || {}); } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const done = () => state.map_done || (state.map_done = {});   // « Lieu/Section » -> nombre de coffres pris

  // ----- Donjons : TOUS les coffres + l'objet du boss, avec leurs drapeaux de salle (« salle:bit ») -----
  // Adresses tirées de l'auto-tracking du pack PopTracker ALttP (SNESautotracking_ROMdata.lua).
  const EP = "185:4 168:4 169:4 170:4 184:4 200:11", DP = "133:4 115:4 115:10 116:4 117:4 51:11",
    POD = "58:4 42:5 42:4 43:4 25:4 25:5 26:4 26:5 26:6 9:4 10:4 106:4 106:5 90:11",
    IP = "174:4 158:4 126:4 95:4 63:4 46:4 31:4 222:11", MM = "162:4 179:4 193:4 194:4 195:5 195:4 209:4 144:11",
    TR = "214:4 182:4 183:4 183:5 20:4 213:4 213:5 213:6 213:7 36:4 4:4 164:11",
    GT = "140:10 125:4 123:4 123:5 123:6 123:7 124:4 124:5 124:6 124:7 139:4 140:5 140:6 141:4 157:4 157:5 157:6 157:7 140:7 140:4 28:4 28:5 28:6",
    GT_TOP = "61:4 61:5 61:6 77:4";
  const BOTH = { "Eastern Palace/Dungeon": EP, "Desert Palace/Dungeon": DP, "Palace of Darkness/Dungeon": POD,
    "Ice Palace/Dungeon": IP, "Misery Mire/Dungeon": MM, "Turtle Rock/Dungeon": TR,
    "Ganon's Tower/Dungeon": GT, "Ganon's Tower/Tower": GT_TOP };
  const STANDARD = { ...BOTH,
    "Hyrule Castle & Sanctuary/Escape": "114:4 113:4 128:4 50:4 17:4 17:5 17:6 18:4",
    "Agahnim/Coffres": "224:4 208:4",
    "Tower of Hera/Dungeon": "135:10 119:4 135:4 39:4 39:5 7:11",
    "Swamp Palace/Dungeon": "40:4 55:4 54:4 53:4 52:4 70:4 118:4 118:5 102:4 6:11",
    "Skull Woods/Dungeon": "103:4 104:4 87:4 87:5 88:4 88:5 89:4 41:11",
    "Thieves Town/Dungeon": "203:4 219:4 219:5 220:4 101:4 69:4 68:4 172:11" };
  const KEYSANITY = { ...BOTH,
    "Hyrule Castle & Sanctuary/Escape": "114:4 113:4 128:4 50:4", "Hyrule Castle & Sanctuary/Back": "17:4 17:5 17:6",
    "Hyrule Castle & Sanctuary/Sanctuary": "18:4",
    "Agahnim's Tower/Front": "224:4", "Agahnim's Tower/Back": "208:4", "Agahnim/Front": "224:4", "Agahnim/Back": "208:4",
    "Tower of Hera/Lower": "135:10 119:4 135:4", "Tower of Hera/Upper": "39:4 39:5 7:11",
    "Swamp Palace/Entrance": "40:4", "Swamp Palace/Bomb Wall": "55:4",
    "Swamp Palace/Dungeon": "54:4 53:4 52:4 70:4 118:4 118:5 102:4 6:11",
    "Skull Woods/Front": "103:4 104:4 87:4 87:5 88:4 88:5", "Skull Woods/Back": "89:4 41:11",
    "Thieves Town/Front": "203:4 219:4 219:5 220:4", "Thieves Town/Back": "101:4 69:4 68:4 172:11" };
  const roomFlag = t => { const [room, bit] = t.split(":").map(Number); return [room * 2 + (bit > 7 ? 1 : 0), 1 << (bit % 8)]; };
  for (const [mode, map] of Object.entries(MAPDATA)) {
    const table = mode.includes("keysanity") ? KEYSANITY : STANDARD;
    const aga = map["Agahnim"];   // hors keysanity, les 2 coffres de la tour d'Agahnim manquaient
    if (table === STANDARD && aga && !aga.sections.some(s => s.name === "Coffres")) aga.sections.unshift({ name: "Coffres", rules: [], count: 2 });
    for (const [name, node] of Object.entries(map)) for (const s of node.sections) {
      const list = table[`${name}/${s.name}`];
      if (list) { s.flags = list.split(" ").map(roomFlag); s.count = s.flags.length; }
    }
  }

  // ----- Condition de chaque coffre (une fois dans le donjon), dans le même ordre que les drapeaux ci-dessus -----
  // « a,b » = a et b ; « a|b » = a ou b ; [x] = faisable sans x, mais hors logique. Logique sans glitch.
  // Après « + » : ce qu'il faut en plus en keysanity (clés).
  {
    const DARK = "[lamp]", F = "", TOWER = "[bow],firesource";
    const ARRGUS = "hammer,hookshot|[hammer],sword,hookshot|[hammer],silvers,hookshot";
    const EYE = "[lamp],[cape]|[lamp],[byrna]|[lamp],[mirrorshield]";
    const LEFT = "[hammer],[hookshot]|[hammer],boots", MID = "[hammer],[hookshot]|[somaria],[firerod]";
    const rep = (r, n) => Array(n).fill(r);
    const C = {
      "Hyrule Castle & Sanctuary/Escape": [F, F, F, DARK, ...rep("lift1|[lamp]", 3), F],
      "Hyrule Castle & Sanctuary/Back": rep("lift1+|[lamp]+hc_smallkey", 3),
      "Hyrule Castle & Sanctuary/Sanctuary": [F],
      "Agahnim/Coffres": [F, DARK], "Agahnim's Tower/Front": [F], "Agahnim's Tower/Back": ["[lamp]+at_smallkey"],
      "Eastern Palace/Dungeon": [F, F, "[lamp]+ep_bigkey", F, DARK, "bow,[lamp]+ep_bigkey|bow,[firerod],item_placement_advanced+ep_bigkey"],
      "Desert Palace/Dungeon": ["+dp_smallkey", "+dp_bigkey", "[boots]", F, "+dp_smallkey",
        "lift1,firesource,[boots],sword+dp_bigkey|lift1,firesource,[boots],hammer+dp_bigkey|lift1,firesource,[boots],firerod+dp_bigkey|lift1,firesource,[boots],icerod+dp_bigkey|lift1,firesource,[boots],bow+dp_bigkey|lift1,firesource,[boots],somaria+dp_bigkey"],
      "Tower of Hera/Dungeon": [F, "[firesource]", F, "+toh_bigkey", "+toh_bigkey", "sword,[firesource]+toh_bigkey|hammer,[firesource]+toh_bigkey"],
      "Tower of Hera/Lower": [F, "[firesource]+toh_smallkey", F],
      "Tower of Hera/Upper": ["+toh_bigkey", "+toh_bigkey", "sword+toh_bigkey|hammer+toh_bigkey"],
      "Palace of Darkness/Dungeon": ["+pod_smallkey", "+pod_smallkey", "+pod_smallkey", "[bow]+pod_smallkey",
        "[lamp]+pod_smallkey:4", "[lamp]+pod_smallkey:4", "[lamp]+pod_bigkey,pod_smallkey:6", "+pod_smallkey:4", "+pod_smallkey:4", F,
        "+pod_smallkey", "[lamp]+pod_smallkey:4", "[lamp]+pod_smallkey:4", "bow,hammer,[lamp]+pod_bigkey,pod_smallkey"],
      "Swamp Palace/Dungeon": [F, "+sp_smallkey", "[hammer]+sp_smallkey,sp_bigkey", "[hammer]+sp_smallkey", "[hammer]+sp_smallkey",
        "[hammer]+sp_smallkey", "hammer,hookshot+sp_smallkey", "hammer,hookshot+sp_smallkey", "hammer,hookshot+sp_smallkey", ARRGUS],
      "Swamp Palace/Entrance": [F], "Swamp Palace/Bomb Wall": ["+sp_smallkey"],
      "Skull Woods/Dungeon": [...rep(F, 4), "+sw_bigkey", F, "firerod", "firerod,$canRemoveCurtains"],
      "Skull Woods/Front": [...rep(F, 4), "+sw_bigkey", F], "Skull Woods/Back": ["firerod", "firerod,$canRemoveCurtains"],
      "Thieves Town/Dungeon": [...rep(F, 4), "+tt_bigkey", "+tt_bigkey", "[hammer]+tt_bigkey,tt_smallkey",
        "sword+tt_bigkey|hammer+tt_bigkey|somaria+tt_bigkey|byrna+tt_bigkey"],
      "Ice Palace/Dungeon": [F, "hammer+ip_bigkey", "firerod|bombos,$canUseMedallions", "[hookshot]", "[hammer],[hookshot]", F,
        "[hammer],[hookshot]", "hammer,firerod|hammer,bombos,$canUseMedallions"],
      "Misery Mire/Dungeon": [F, F, "[firesource]", "+mm_smallkey", "+mm_smallkey", "+mm_bigkey", "[firesource]+mm_smallkey",
        "somaria,[lamp]+mm_bigkey"],
      "Turtle Rock/Dungeon": [F, "+tr_smallkey", "firerod", "firerod", "+tr_smallkey:2",
        ...rep(EYE.split("|").map(a => a + "+tr_bigkey,tr_smallkey:3").join("|"), 4),
        "+tr_bigkey,tr_smallkey:2", "+tr_bigkey,tr_smallkey:2", "firerod,icerod,[lamp]+tr_bigkey,tr_smallkey:3"],
      "Ganon's Tower/Dungeon": ["[boots]", "[hookshot]", ...rep(LEFT, 4), ...rep("[hammer],[hookshot]", 4), LEFT, F, F, "[somaria]",
        ...rep("[somaria],[firerod]", 4), MID, MID.split("|").map(a => a + "+gt_bigkey").join("|"), MID, MID, MID],
      "Ganon's Tower/Tower": [...rep(TOWER + "+gt_bigkey,gt_smallkey", 3), "[bow],firesource,[hookshot]+gt_bigkey,gt_smallkey"],
    };
    C["Thieves Town/Front"] = rep(F, 4);
    C["Thieves Town/Back"] = C["Thieves Town/Dungeon"].slice(4);
    // en keysanity ces deux sections ne contiennent qu'une partie des coffres
    const KS = { "Hyrule Castle & Sanctuary/Escape": C["Hyrule Castle & Sanctuary/Escape"].slice(0, 4),
      "Swamp Palace/Dungeon": C["Swamp Palace/Dungeon"].slice(2) };
    for (const [mode, map] of Object.entries(MAPDATA)) {
      const keys = mode.includes("keysanity");
      for (const [name, node] of Object.entries(map)) for (const s of node.sections) {
        const list = (keys && KS[`${name}/${s.name}`]) || C[`${name}/${s.name}`];
        if (!list || list.length !== s.count) continue;
        s.chests = list.map(rule => rule.split("|").map(alt => {
          const [base, extra] = alt.split("+");
          return [base, keys ? extra : ""].filter(Boolean).join(",");
        }));
      }
    }
  }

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
    if (key) {
      const d = DUNGEON[key[1]];
      // la logique ne compte que les clés de coffres : on retire celles des pots / ennemis
      return key[2] === "bigkey" ? get("bk_" + d) : Math.max(0, get("sk_" + d) - (state["drop_" + d] || 0));
    }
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
      case "aga1": return get("aga") ? 1 : 0;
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
  const total = (n, s) => window.apSeed && !s.hosted ? window.apSeed.total(sectionKey(n, s), s.count) : s.count;
  const left = (n, s) => s.hosted === "aga1" ? (get("aga") ? 0 : 1) : Math.max(0, total(n, s) - (done()[sectionKey(n, s)] || 0));
  // la ligne « Agahnim » de la carte et la case du tracker vont ensemble
  const syncAga = (s, v) => { if (s.hosted === "aga1") { state.aga = v ? 1 : 0; CELLS.aga?.update(); } };

  // pour un donjon : combien de coffres restants sont faisables (ok) ou au moins atteignables (maybe)
  function chestState(n, s) {
    const rest = left(n, s), taken = total(n, s) - rest, top = locationLevel(nameOf.get(n));
    const levels = s.chests.map(list => Math.min(top, rules(list)));
    const stillOpen = min => Math.max(0, Math.min(rest, levels.filter(l => l >= min).length - taken));
    return { rest, ok: stillOpen(FULL), maybe: stillOpen(BREAK), look: levels.includes(INSPECT) };
  }
  function shownLevel(n, s) {
    if (!s.chests) return sectionLevel(n, s);
    const c = chestState(n, s);
    return c.ok === c.rest ? FULL : c.maybe ? BREAK : c.look ? INSPECT : NONE;
  }
  // couleur d'un point : gris = vidé, vert = tout faisable, orange = une partie ou hors logique, bleu = visible, rouge = rien
  const COLORS = { done: "#555b", full: "#2ecc40", some: "#f5b301", look: "#2f8cff", none: "#e03131" };
  const LEVEL_COLOR = [COLORS.none, COLORS.look, COLORS.some, COLORS.full];
  function pointColor(n) {
    const open = n.sections.filter(s => left(n, s) > 0).map(s => shownLevel(n, s));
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
      let flags = s.flags || CHECKS[key.toLowerCase()], taken;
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
      done()[key] = window.apLive ? Math.max(taken, done()[key] || 0) : taken;
      changed = true;
    }));
    if (changed) { save(); refresh(); }
  };

  window.mapRefresh = () => refresh();
  window.apRepaint = () => { open = null; refresh(); };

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
        n.sections.forEach(s => { done()[sectionKey(n, s)] = empty ? 0 : s.count; syncAga(s, !empty); });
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
      if (!total(n, s)) return "";
      const rest = left(n, s), color = rest ? LEVEL_COLOR[shownLevel(n, s)] : "#888";
      const amount = s.chests && rest ? `${chestState(n, s).ok} faisables / ${rest}` : `${rest}/${total(n, s)}`;
      return `<div class="sec" data-i="${i}" style="color:${color}"><span>${s.name}</span><b>${s.hosted ? (rest ? "à battre" : "✔") : amount}</b></div>`;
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
    points.forEach(p => { p.el.style.background = pointColor(p.n); p.el.hidden = p.n.sections.every(s => !total(p.n, s)); });
    let now = 0, rest = 0;
    Object.values(nodes()).forEach(n => n.sections.forEach(s => {
      if (s.hosted) return;
      rest += left(n, s);
      now += s.chests ? chestState(n, s).ok : sectionLevel(n, s) === FULL ? left(n, s) : 0;
    }));
    view.querySelector("#mapcount").textContent = `${now} faisables / ${rest} restants`;
    drawPop();
  }
  function pick(e, dir) {
    const row = e.target.closest(".sec");
    if (e.target.closest("[data-close]")) { open = null; drawPop(); return; }
    if (!row || !open) return;
    const s = open.n.sections[+row.dataset.i], key = sectionKey(open.n, s);
    const taken = total(open.n, s) - left(open.n, s);
    done()[key] = Math.max(0, Math.min(total(open.n, s), taken + dir));
    syncAga(s, done()[key]);
    save(); refresh();
  }
  pop.addEventListener("click", e => { e.stopPropagation(); pick(e, 1); });
  pop.addEventListener("contextmenu", e => { e.preventDefault(); pick(e, -1); });
  document.addEventListener("click", () => { open = null; pop.style.display = "none"; });
  view.querySelectorAll("select[data-pref]").forEach(sel => sel.addEventListener("change", () => {
    prefs[sel.dataset.pref] = sel.dataset.pref === "gt" ? +sel.value : sel.value;
    keep();
    if (sel.dataset.pref === "mode") { build(); window.apReseed?.(); window.apResync?.(); }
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
  // ancienne sauvegarde : Agahnim déjà coché sur la carte
  if (state.aga === undefined && hostedDone("aga1")) { state.aga = 1; CELLS.aga?.update(); save(); }
  build();
  showControls();
  fitToWindow();
  refresh();
  setInterval(refresh, 500);   // les objets cochés (à la main ou par l'auto-tracking) changent la logique
})();
