// Map-tracker TMCR : cartes du paquet PopTracker « Minish Cap Randomizer », avec sa logique (Lua traduit en JavaScript, tm_logic.js).
// Utilise les globales de tmcr.html : state, save, get, put, ITEMS, IMG, codes, refreshAll, makeCell, appEl, fitToWindow, updateLayout.
(() => {
  const PREF = "willxtracker.tmcr.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false, tab: "map" };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));

  // ----- Environnement du Lua traduit -----
  const G = Object.create(null);
  const R = {
    second: undefined,
    r1: v => { R.second = undefined; return v; },
    r2: (v, s) => { R.second = s; return v; },
    t: v => v !== undefined && v !== null && v !== false,
    and: (a, f) => (R.t(a) ? f() : a),
    or: (a, f) => (R.t(a) ? a : f()),
    cat: (a, b) => String(a) + String(b),
    len: v => v.length,
    method: (o, name, ...args) => o[name](...args),
    iter: o => Object.entries(o),
  };
  G.AccessibilityLevel = { None: 0, Inspect: 1, SequenceBreak: 2, Normal: 3 };   // mêmes niveaux que le reste du tracker
  G.math = Math;
  const count = c => codes()[c] || 0;
  G.has = (item, amount) => count(item) >= (amount ?? 1);
  G.hassetting = G.has;
  G.hasnot = item => count(item) === 0;
  let fcache = {};
  G.function_data_fusion = {};
  G.function_Cached = name => {
    if (!(name in fcache)) {
      let f = G[name]();
      if (G.has("out_logic_no") && f === 2) f = 0;
      fcache[name] = f;
    }
    return fcache[name];
  };
  // « objets » du Lua : Kinstones (nombre / total) et options de regroupement
  const kin = id => ({
    getActive: () => Math.min(get(id), maxCount(ITEMS[id])), getActiveCount: () => maxCount(ITEMS[id]),
    setActive: n => { put(id, Math.max(0, Math.min(maxCount(ITEMS[id]), +n || 0))); },
  });
  Object.keys(KIN_GROUP).forEach(id => { G[id] = kin(id); });
  // épées du paquet : cinq cases séparées (setActive vrai/faux) ou l'épée progressive (étape 0 à 5)
  ["smithsword", "greensword", "redsword", "bluesword", "foursword"].forEach(id => { G[id] = { code: id, setActive: on => { put(id, on ? 1 : 0); }, getActive: () => get(id) > 0 }; });
  G.sword = { get InfoStage() { return get("sword0"); }, setActive: n => { put("sword0", Math.max(0, Math.min(5, +n || 0))); }, getActive: () => get("sword0") };
  G.print = () => {};
  Object.assign(G, { AUTOTRACKER_ENABLE_ITEM_TRACKING: true, AUTOTRACKER_ENABLE_LOCATION_TRACKING: true, AUTOTRACKER_ENABLE_FUSER_TRACKING: true });
  ["gold", "red", "green", "blue"].forEach(g => { G[`fusion${g}combined`] = { getActive: () => count(`fusion${g}combined`) > 0, updateMax: () => {} }; });

  const SECTIONS = {};
  // section = « lieu » du paquet ; l'auto-tracking y écrit AvailableChestCount (ce qui reste à faire)
  const sectionObject = s => ({
    get AvailableChestCount() { return Math.max(0, total(s) - taken(s)); },
    set AvailableChestCount(n) { if (Number.isFinite(n)) setTaken(s, total(s) - Math.max(0, Math.min(total(s), n))); },
    get ChestCount() { return total(s); },
    Owner: { get ModifiedByUser() { return !!(state.tm_user && state.tm_user[s.key]); } },   // coché à la main : l'auto-tracking n'y touche plus
  });
  // objet = case du tracker ; Active / CurrentStage / AcquiredCount comme dans PopTracker
  const pending = {};
  const itemObject = d => ({
    Name: d.name,
    get Active() { return d.k === "b" ? !!state[d.id] : d.k === "p" && !d.off ? true : get(d.id) > 0; },
    set Active(on) {
      if (d.k === "b") { if (on) state[d.id] = 1; else delete state[d.id]; }
      else if (d.k === "p") { if (d.off) put(d.id, on ? (get(d.id) > 0 ? get(d.id) : (pending[d.id] ?? 0) + 1) : 0); }
      else if (d.k === "c") put(d.id, on ? Math.max(1, get(d.id)) : 0);
      else put(d.id, on ? 1 : 0);
    },
    get CurrentStage() { return d.k === "p" ? (d.off ? Math.max(0, get(d.id) - 1) : get(d.id)) : get(d.id); },
    set CurrentStage(n) {
      if (!Number.isFinite(n)) return;
      if (d.k === "p") {
        const s = Math.max(0, Math.min(d.stages.length - 1, n));
        if (d.off) { if (get(d.id) > 0) put(d.id, s + 1); else pending[d.id] = s; } else put(d.id, s);
      } else put(d.id, Math.max(0, n));
    },
    get AcquiredCount() { return get(d.id); },
    set AcquiredCount(n) { if (Number.isFinite(n)) put(d.id, Math.max(d.min ?? 0, Math.min(maxOf(d), n))); },
  });
  const NOTHING = { Active: false, CurrentStage: 0, AcquiredCount: 0, AvailableChestCount: 0, Owner: { ModifiedByUser: false } };
  G.Tracker = {
    ProviderCountForCode: c => count(c),
    FindObjectForCode: name => {
      if (name[0] === "@") return SECTIONS[name] ? sectionObject(SECTIONS[name]) : { ...NOTHING };
      const d = ITEMS[ITEMS[name] ? name : BYCODE[name]];
      return d ? itemObject(d) : { ...NOTHING };
    },
  };
  TMLOGIC(G, R);

  // ----- Auto-tracking BizHawk : le script du paquet (tm_autotrack.js) lit une copie de la mémoire du GBA -----
  const MEM_BASE = 0x2002ac0, MEM_SIZE = 0x440;   // la plage que le paquet lit (lua/tmcr_autotracker.lua l'envoie)
  const watches = [];
  let mem = null;
  G.ScriptHost = { AddMemoryWatch: (name, addr, len, cb) => { watches.push({ name, addr, len, cb, last: null }); return true; } };
  G.AutoTracker = { ReadU8: a => (mem ? mem[a - MEM_BASE] ?? 0 : 0) };
  const segment = { ReadUInt8: a => G.AutoTracker.ReadU8(a) };
  G.items_codes_autotracking = {};
  TMAUTO(G, R);
  let wasLive = false;
  // ram = texte hexadécimal ; retourne vrai si quelque chose a changé dans l'état du tracker
  function feed(ram) {
    const bytes = new Uint8Array(MEM_SIZE);
    for (let i = 0; i < MEM_SIZE; i++) bytes[i] = parseInt(ram.substr(i * 2, 2), 16) || 0;
    mem = bytes;
    if (!wasLive) { wasLive = true; G.autotracker_started?.(); watches.forEach(w => { w.last = null; }); }
    const before = JSON.stringify(state);
    for (const w of watches) {
      const cut = ram.substr((w.addr - MEM_BASE) * 2, w.len * 2);
      if (cut === w.last) continue;
      w.last = cut;
      codesCache = null;
      try { w.cb(segment); } catch (e) { console.warn("auto-tracking", w.name, e); }
    }
    return JSON.stringify(state) !== before;
  }
  // Cœurs : le paquet écrit (vie max ÷ 8) − 3, ce qui donne 0 pour les 3 cœurs de départ ; la case commence à l'étape « 3 cœurs »
  G.updateHearts = (seg, address) => {
    const hp = G.AutoTracker.ReadU8(address);
    if (hp >= 8) G.Tracker.FindObjectForCode("hearts").CurrentStage = Math.floor(hp / 8) - 1;
  };
  window.tmAuto = { feed, lost: () => { wasLive = false; }, watches };

  // ----- Règles : une liste de règles (OU) de jetons (ET) ; 0 impossible, 1 visible, 2 hors logique, 3 faisable -----
  function tokenLevel([type, name, arg]) {
    if (type === "C") return count(name) > 0 ? 3 : 0;
    if (allPools && name === "has" && POOLS.has(arg)) return 3;
    const fn = G[name];
    if (typeof fn !== "function") return 0;
    const r = fn(...(arg ? arg.split("|") : []));
    if (type === "L") return typeof r === "number" ? r : r === true ? 3 : 0;
    if (!(r === true || (typeof r === "number" && r > 0))) return 0;
    return R.second ?? 3;
  }
  const ruleLevel = tokens => { let v = 3; for (const t of tokens) { v = Math.min(v, tokenLevel(t)); if (!v) break; } return v; };
  const best = (rules, empty) => {
    if (!rules.length) return empty;
    let v = 0;
    for (const r of rules) { v = Math.max(v, ruleLevel(r)); if (v === 3) break; }
    return v;
  };

  // ----- Checks -----
  let seed = null, allPools = false;
  const POOLS = new Set(["rupees_on", "digging_on", "underwater_on", "golden_enemy_on", "specialpot_on", "shopbag_extra_on", "ped_items_on"]);
  const done = () => (state.tm_done ||= {});
  const hosted = s => s.hosted && ITEMS[s.hosted];
  const total = s => (hosted(s) ? 1 : seed?.counts.get(s.key) ?? s.count ?? 1);
  const taken = s => (hosted(s) ? (get(s.hosted) > 0 ? 1 : 0) : done()[s.key] || 0);
  const byHand = s => { (state.tm_user ||= {})[s.key] = 1; };   // coché par toi : l'auto-tracking n'y touche plus
  const setTaken = (s, n) => {
    if (hosted(s)) put(s.hosted, n ? 1 : 0);
    else if (n) done()[s.key] = n; else delete done()[s.key];
  };
  const left = s => taken(s) < total(s);
  const MAPS = Object.fromEntries(TMDATA.maps.map(m => [m.id, m]));
  TMDATA.points.forEach(p => p.sections.forEach(s => { SECTIONS[s.key] ||= s; }));

  let levels = new Map(), visible = new Map();
  function solve() {
    fcache = {};
    G.function_data_fusion = {};
    levels = new Map(); visible = new Map();
    TMDATA.points.forEach(p => p.sections.forEach(s => {
      // connecté à Archipelago : un check de la carte n'est montré que s'il existe dans la seed
      visible.set(s, seed?.mapped.has(s.key) ? seed.counts.has(s.key) : best(s.vis, 3) > 0);
      levels.set(s, best(s.access, 3));
    }));
  }
  const spotShown = sp => (!sp.vis.length || best(sp.vis, 0) > 0) && !(sp.hide.length && best(sp.hide, 0) > 0);
  // un point qui porte un check de la seed reste affiché même si l'option de pool du tracker est décochée
  const shownInSeed = (p, sp) => {
    allPools = !!seed && p.sections.some(s => seed.counts.has(s.key));
    const shown = spotShown(sp);
    allPools = false;
    return shown;
  };
  // liste des lieux Archipelago de la seed (table : id -> sections) ; null = hors connexion
  window.tmSeed = (table, ids) => {
    seed = null;
    if (table) {
      const key = path => (SECTIONS[path] ? path : path.slice(1));
      const counts = new Map();
      ids.forEach(id => (table[id] || []).forEach(path => counts.set(key(path), (counts.get(key(path)) || 0) + 1)));
      if (counts.size) seed = { counts, mapped: new Set(Object.values(table).flat().map(key)) };
    }
    paint();
  };
  const sectionsOf = p => p.sections.filter(s => visible.get(s));
  const COLOR = ["no", "look", "seq", "yes"];
  function pointColor(list) {
    const rest = list.filter(left).map(s => levels.get(s));
    if (!rest.length) return "empty";
    const yes = rest.filter(v => v === 3).length;
    return yes === rest.length ? "yes" : yes ? "maybe" : COLOR[Math.max(...rest)];
  }

  // ----- Affichage -----
  const style = document.createElement("style");
  style.textContent = `
    #map { padding: 6px; flex: 0 0 auto; overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; background: #141416; }
    body.unlocked section#map { outline: none; cursor: auto; }
    #app.strip, #app.strip.wide2 { display: flex; flex-wrap: wrap; width: calc(var(--base-w) * var(--strip-cols) + 1px); }
    #app.strip > header { flex: 0 0 100%; }
    #app.strip > section, #app.strip > section.side { flex: 0 0 var(--base-w); max-width: var(--base-w); width: var(--base-w); margin: 0; }
    #mapbar, #maptabs, #mapfloors { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #maptabs, #mapfloors { gap: 3px; }
    #map button, #map select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; cursor: pointer; font: inherit; min-width: 26px; }
    #map button:disabled, #map select:disabled { opacity: .4; cursor: default; }
    #map button.active { background: var(--on); border-color: var(--on-line); }
    #maptabs button img { height: 18px; vertical-align: middle; margin-right: 4px; }
    #map [hidden] { display: none !important; }
    #worldmap { position: relative; margin: 0 auto; container-type: inline-size; }
    #worldmap > img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    #map .point { position: absolute; min-width: 0; padding: 0; border-radius: 0; border-style: solid; border-color: #000; transform: translate(-50%, -50%); }
    #map .point.diamond { clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%); }
    #map .point.trapezoid { clip-path: polygon(20% 0, 80% 0, 100% 100%, 0 100%); }
    #map .point:hover { outline: 2px solid #fff; z-index: 2; }
    #map .yes { background: #17d417; }  #map .maybe { background: #f5d018; }  #map .seq { background: #ff8a1c; }
    #map .look { background: #3b8cff; } #map .no { background: #e02a2a; }  #map .empty { background: #7a7a7a; }
    #options { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; max-height: 60vh; overflow: auto; }
    #options .srow { display: flex; flex-wrap: wrap; gap: 4px; margin: 4px 0; }
    #options .cell { width: 54px; height: 54px; flex: 0 0 auto; }
    #options .sbar { display: flex; gap: 8px; align-items: center; }
    #options select { flex: 1 1 auto; max-width: 340px; }
    #mappop { position: fixed; z-index: 30; display: none; width: 320px; max-height: 60vh; overflow: auto; background: #151515f5; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .wwchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; display: flex; gap: 5px; align-items: center; }
    #mappop .wwchk img { width: 18px; height: 18px; object-fit: contain; flex: 0 0 auto; }
    #mappop .wwchk:hover { background: #ffffff1c; }
    #mappop .wwchk.yes { color: #4cf04c; }  #mappop .wwchk.seq { color: #ffa64d; }  #mappop .wwchk.look { color: #6aa8ff; }
    #mappop .wwchk.no { color: #ff6a6a; }  #mappop .wwchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const view = document.getElementById("mapview");
  view.innerHTML = `<div id="mapbar">
    <button id="optbtn" title="Réglages de la seed">Options de seed</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${[["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]].map(([v, t]) => `<option value="${v}"${v === prefs.dock ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="options" hidden></div>
    <div id="maptabs">${TMDATA.tabs.map((t, i) => `<button data-tab="${i}">${t.icon ? `<img src="${IMG(t.icon)}" alt="">` : ""}${esc(t.title)}</button>`).join("")}</div>
    <div id="mapfloors"></div>
    <div id="worldmap"><img alt=""></div>`;
  const $ = s => view.querySelector(s);
  const world = $("#worldmap"), optBox = $("#options"), floorBox = $("#mapfloors");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };
  const current = () => MAPS[prefs.tab] || MAPS.map;
  const tabOf = id => TMDATA.tabs.findIndex(t => t.maps.some(m => m.id === id));

  const els = [];
  TMDATA.points.forEach(p => p.spots.forEach(sp => {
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
    els.push({ p, sp, el, map: sp.map });
  }));

  function showTab() {
    const m = current();
    $("#worldmap > img").src = IMG(m.img);
    world.style.aspectRatio = `${m.w} / ${m.h}`;
    const ti = Math.max(0, tabOf(m.id)), tab = TMDATA.tabs[ti];
    view.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", +b.dataset.tab === ti));
    floorBox.hidden = tab.maps.length < 2;
    floorBox.innerHTML = tab.maps.length < 2 ? "" : tab.maps.map(f => `<button data-map="${f.id}"${f.id === m.id ? ' class="active"' : ""}>${esc(f.title)}</button>`).join("");
  }
  function goto(id) { prefs.tab = id; keep(); closePop(); showTab(); paint(); fitToWindow(); }
  view.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); goto(TMDATA.tabs[+b.dataset.tab].maps[0].id); }));
  floorBox.addEventListener("click", e => { const b = e.target.closest("[data-map]"); if (b) { e.stopPropagation(); goto(b.dataset.map); } });

  function toggleAll(p) {
    const list = sectionsOf(p), all = list.every(s => !left(s));
    list.forEach(s => { byHand(s); setTaken(s, all ? 0 : total(s)); });
    save(); paint();
  }

  function drawPop() {
    if (!open) return;
    const { p, el } = open, list = sectionsOf(p);
    const scroll = pop.scrollTop;
    pop.innerHTML = `<h5>${esc(p.name)}<span data-close>✕</span></h5>`
      + list.map((s, i) => `<div class="wwchk ${left(s) ? COLOR[levels.get(s)] : "empty"}" data-i="${i}">${s.img ? `<img src="${IMG(left(s) ? s.img : s.done || s.img)}" alt="">` : ""}<span>${esc(s.name)}${total(s) > 1 ? ` (${taken(s)}/${total(s)})` : ""}</span></div>`).join("")
      + `<button class="all">Tout fait / tout remettre</button>`;
    pop.onclick = e => {
      e.stopPropagation();
      if (e.target.closest("[data-close]")) return closePop();
      if (e.target.closest(".all")) return toggleAll(p);
      const row = e.target.closest(".wwchk");
      if (!row) return;
      const s = list[+row.dataset.i];
      byHand(s); setTaken(s, left(s) ? taken(s) + 1 : 0);
      save(); paint();
    };
    pop.oncontextmenu = e => {
      e.preventDefault();
      const row = e.target.closest(".wwchk");
      if (!row) return;
      const s = list[+row.dataset.i];
      byHand(s); setTaken(s, Math.max(0, taken(s) - 1));
      save(); paint();
    };
    pop.style.display = "block";
    const r = el.getBoundingClientRect(), box = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(4, Math.min(innerWidth - box.width - 4, r.right + 4))}px`;
    pop.style.top = `${Math.max(4, Math.min(innerHeight - box.height - 4, r.top))}px`;
    pop.scrollTop = scroll;
  }

  function paint() {
    solve();
    refreshAll();
    let can = 0, rest = 0;
    const counted = new Set(), now = current().id;
    els.forEach(({ p, sp, el, map }) => {
      const shown = shownInSeed(p, sp), list = shown ? sectionsOf(p) : [];
      list.forEach(s => {
        if (counted.has(s)) return;
        counted.add(s);
        const n = total(s) - taken(s);
        if (n > 0) { rest += n; if (levels.get(s) === 3) can += n; }
      });
      el.hidden = !list.length || map !== now;
      if (el.hidden) return;
      el.className = `point ${sp.shape || ""} ${pointColor(list)}`;
      el.title = list.length > 1 ? `${p.name} : ${list.filter(left).length}/${list.length} à faire` : `${p.name} — ${list[0].name}`;
    });
    $("#mapcount").textContent = `${can} faisables / ${rest} restants`;
    drawPop();
  }

  // ----- Options de seed : les réglages du paquet, sous forme d'images à cliquer -----
  let optReady = false;
  function buildOptions() {
    optReady = true;
    const tabs = TMDATA.settings, names = { main: "Principal", world: "Monde", logic: "Logique", settings: "Pool d'objets", tracker: "Hors logique" };
    optBox.innerHTML = `<div class="sbar"><b>Preset</b><select id="tmpreset"><option value="">— choisir —</option>${Object.keys(TMPRESETS).map(n => `<option${n === state.tm_preset ? " selected" : ""}>${esc(n)}</option>`).join("")}</select>
      <button id="tmcopy" title="Copie tes réglages dans une chaîne à partager">Copier la chaîne</button>
      <input id="tmstring" placeholder="Coller une chaîne de réglages…" spellcheck="false"><button id="tmapply">Appliquer</button><span id="tmmsg"></span></div>
      <div class="sbar"><b>Réglage</b><select id="tmtab">${tabs.map((t, i) => `<option value="${i}">${esc(names[t.group] || t.group)} › ${esc(t.title)}</option>`).join("")}</select></div>`
      + tabs.map((t, i) => `<div class="spane" data-p="${i}" ${i ? "hidden" : ""}>${t.rows.map(() => `<div class="srow"></div>`).join("")}</div>`).join("")
      + `<p>Données : paquet PopTracker « Minish Cap Randomizer » 1.0.0.50 de Deoxis Hysteria (licence MIT).</p>`;
    tabs.forEach((t, i) => {
      const rows = optBox.querySelectorAll(`.spane[data-p="${i}"] .srow`);
      t.rows.forEach((r, k) => r.forEach(id => rows[k].appendChild(makeCell(id))));
    });
    $("#tmtab").addEventListener("change", e => {
      optBox.querySelectorAll(".spane").forEach(p => { p.hidden = p.dataset.p !== e.target.value; });
    });
    const msg = t => { $("#tmmsg").textContent = t; };
    $("#tmpreset").addEventListener("change", e => {
      if (!e.target.value) return;
      resetSettings();
      applyValues(TMPRESETS[e.target.value]);
      state.tm_preset = e.target.value; save();
      msg(`Preset « ${e.target.value} » appliqué`);
    });
    $("#tmcopy").addEventListener("click", async () => {
      const s = exportString();
      $("#tmstring").value = s;
      try { await navigator.clipboard.writeText(s); msg("Chaîne copiée"); } catch { $("#tmstring").select(); msg("Chaîne prête à copier"); }
    });
    $("#tmapply").addEventListener("click", () => {
      const r = importString($("#tmstring").value.trim());
      msg(r ? `Chaîne appliquée (${r} réglages)` : "Chaîne illisible");
    });
    refreshAll();
  }

  // ----- Presets et chaîne de réglages -----
  const settingItems = () => TMDATA.items.filter(d => d.group === "setting" && d.k !== "k");
  function resetSettings() { settingItems().forEach(d => delete state[d.id]); delete state.tm_preset; }
  // valeurs des presets du paquet : numéro d'étape / 0-1 / nombre ; la clé peut être n'importe quel code de l'objet
  function applyValues(vals) {
    for (const [code, v] of Object.entries(vals)) {
      const d = ITEMS[ITEMS[code] ? code : BYCODE[code]];
      if (!d) continue;
      let n;
      if (d.k === "p") n = Math.max(0, Math.min(d.stages.length - 1, v)) + (d.off ? 1 : 0);
      else if (d.k === "c") n = Math.max(d.min, Math.min(d.max, v));
      else n = v ? 1 : 0;
      put(d.id, n);
    }
    save(); refreshAll(); paint();
  }
  const b64 = s => btoa(unescape(encodeURIComponent(s))), unb64 = s => decodeURIComponent(escape(atob(s)));
  function exportString() {
    const o = {};
    settingItems().forEach(d => { if (state[d.id] !== undefined) o[d.id] = state[d.id]; });
    return "TMCR1:" + b64(JSON.stringify(o));
  }
  function importString(s) {
    try {
      const o = JSON.parse(unb64(s.replace(/^TMCR1:/, "")));
      resetSettings();
      let n = 0;
      for (const [id, v] of Object.entries(o)) if (ITEMS[id] && ITEMS[id].group === "setting" && Number.isFinite(v)) { state[id] = v; n++; }
      save(); refreshAll(); paint();
      return n;
    } catch { return 0; }
  }
  optBox.addEventListener("click", e => e.stopPropagation());
  $("#optbtn").addEventListener("click", e => {
    e.stopPropagation(); closePop();
    optBox.hidden = !optBox.hidden;
    $("#optbtn").classList.toggle("active", !optBox.hidden);
    if (!optBox.hidden && !optReady) buildOptions();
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
  window.prepareMap = () => {
    appEl.classList.toggle("strip", isStrip());
    const cols = [...appEl.querySelectorAll(":scope > section")].filter(s => s.style.display !== "none").length;
    appEl.style.setProperty("--strip-cols", Math.max(1, cols));
  };
  // 100 % = carte entière visible ; au-delà, elle remplit la largeur (et on fait défiler)
  function sizeMap(h) {
    const w = section.clientWidth - 12, m = current();
    // au-delà de 100 %, la carte dépasse et on la fait défiler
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
  // les objets cochés changent la logique
  let last = JSON.stringify(state);
  setInterval(() => {
    const now = JSON.stringify(state);
    if (now !== last) { last = now; codesCache = null; paint(); }
  }, 400);

  // ----- Bouton Auto-tracking : relit /tmcr (écrit par lua/tmcr_autotracker.lua dans BizHawk) -----
  const autoBtn = document.getElementById("auto");
  if (autoBtn) {
    const AUTO = "willxtracker.tmcr.auto";
    let on = false, timer = null, busy = false;
    const status = (text, level) => {
      autoBtn.textContent = text;
      autoBtn.classList.toggle("active", level === "ok");
      autoBtn.style.background = level === "wait" ? "#8a6a1c" : level === "err" ? "#7a2a2a" : "";
    };
    async function tick() {
      if (busy) return;
      busy = true;
      try {
        const s = await (await fetch("/tmcr", { cache: "no-store" })).json();
        if (!on) return;
        if (s.fresh && s.ram) {
          const changed = window.tmAuto.feed(s.ram);
          if (changed) { save(); refreshAll(); last = JSON.stringify(state); paint(); }
          status("Auto-tracking : ON · jeu connecté", "ok");
        } else {
          window.tmAuto.lost();
          status("Auto-tracking : ON · lance BizHawk + le script tmcr_autotracker.lua", "wait");
        }
      } catch {
        if (on) status("Auto-tracking : ON · WillxTracker.exe requis", "err");
      } finally { busy = false; }
    }
    function toggle(value) {
      on = value;
      localStorage.setItem(AUTO, on ? "1" : "0");
      clearInterval(timer);
      if (on) { status("Auto-tracking : ON · connexion…", "wait"); tick(); timer = setInterval(tick, 1000); }
      else status("Auto-tracking : OFF", "off");
      fitToWindow();
    }
    autoBtn.addEventListener("click", () => toggle(!on));
    toggle(localStorage.getItem(AUTO) === "1");
  }
})();
