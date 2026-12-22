// Map-tracker WWR : cartes, logique du paquet PopTracker, réglages de seed et entrées mélangées.
// Utilise les globales de wwr.html : state, save, get, ITEMS, IMG, appEl, fitToWindow, updateLayout.
(() => {
  const PREF = "willxtracker.ww.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false, tab: "seachart" };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const NODES = WWDATA.nodes;

  // ----- Réglages et codes possédés -----
  const SETTINGS = Object.fromEntries(WWDATA.settings.map(s => [s.id, s]));
  const sval = id => state["set_" + id] ?? SETTINGS[id].init;
  let codes = {};
  function collect() {
    codes = {};
    const add = (list, n = 1) => list.forEach(c => { codes[c] = (codes[c] || 0) + n; });
    WWDATA.items.forEach(d => {
      const v = get(d.id);
      if (d.kind === "progressive") {
        if (!d.off) add(d.stages[v]);
        else if (v > 0) add(d.stages[v - 1]);
      } else if (v > 0) add(d.codes, d.kind === "consumable" ? v : 1);
    });
    WWDATA.settings.forEach(s => {
      if (s.kind === "progressive") add(s.stages[sval(s.id)]);
      else if (sval(s.id)) add(s.codes);
    });
  }

  // ----- Entrées : à leur place tant que leur catégorie n'est pas mélangée -----
  const ER_TYPES = [["dungeon", "Donjons"], ["miniboss", "Minibosses"], ["boss", "Boss"], ["secret_cave", "Grottes secrètes"], ["inner", "Grottes intérieures"], ["fairy", "Fontaines de fées"]];
  const shuffled = type => !!state["er_on_" + type];
  const behind = i => shuffled(WWDATA.entrances[i].type) ? state["er_" + i] || "" : WWDATA.entrances[i].exit;

  // ----- Logique : 0 impossible, 1 visible seulement, 2 hors logique, 3 faisable -----
  let level = [], exits = {};
  function value([type, ref, count]) {
    if (type === "c") return (codes[ref] || 0) >= count ? 3 : 0;
    if (type === "r") return level[ref];
    if (type === "n") return 3;
    const v = exits[ref] === undefined ? 0 : level[exits[ref]];
    return type === "f" ? v : v === 3 ? 3 : 0;
  }
  function ruleValue(tokens) {
    let plain = 3, brace = 3, hasBrace = false, hasPlain = false;
    for (const t of tokens) {
      const v = value(t);
      if (t[3] === "{") { hasBrace = true; brace = Math.min(brace, v); continue; }
      hasPlain = true;
      plain = Math.min(plain, t[3] === "[" ? v || 2 : v);
    }
    if (!hasBrace) return plain;
    if (!hasPlain) return brace ? 1 : 0;
    const both = Math.min(plain, brace);
    return both > 1 ? both : brace ? 1 : 0;
  }
  const best = (rules, empty) => {
    if (!rules.length) return empty;
    let v = 0;
    for (const r of rules) { v = Math.max(v, ruleValue(r)); if (v === 3) break; }
    return v;
  };
  // les accès se débloquent les uns les autres : on répète jusqu'à stabilité
  function solve() {
    collect();
    exits = {};
    WWDATA.entrances.forEach((e, i) => { const x = behind(i); if (x) exits[x] = e.node; });
    level = NODES.map(() => 0);
    for (let round = 0; round < 80; round++) {
      let changed = false;
      NODES.forEach((n, i) => {
        let v = best(n.r, 3);
        if (n.p >= 0) v = Math.min(v, level[n.p]);
        if (v > level[i]) { level[i] = v; changed = true; }
      });
      if (!changed) break;
    }
  }
  const visCache = new Map();
  function visible(i) {
    if (i < 0) return true;
    if (!visCache.has(i)) visCache.set(i, visible(NODES[i].p) && best(NODES[i].v, 3) > 0);
    return visCache.get(i);
  }

  // ----- Checks -----
  const done = () => (state.ww_done ||= {});
  const taken = id => done()[NODES[id].k] || 0;
  const setTaken = (id, n) => { if (n) done()[NODES[id].k] = n; else delete done()[NODES[id].k]; };
  const total = id => window.apSeed ? window.apSeed.total(NODES[id].k, NODES[id].c) : NODES[id].c;
  const left = id => taken(id) < total(id);
  const pointShown = p => (!p.show.length || best(p.show, 0) > 0) && !(p.hide.length && best(p.hide, 0) > 0);
  // checks exclus par le preset chargé : jamais affichés ni comptés
  const excluded = new Set(state.ww_excluded || []);
  const checksOf = p => p.checks.filter(([id]) => window.apSeed?.has(NODES[id].k) ?? (visible(id) && !excluded.has(NODES[id].k)));
  const COLOR = ["no", "look", "seq", "yes"];
  function pointColor(list) {
    const rest = list.filter(([id]) => left(id)).map(([id]) => level[id]);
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
    #mapbar, #maptabs { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #maptabs { gap: 3px; }
    #map button, #map select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; cursor: pointer; font: inherit; min-width: 26px; }
    #map button:disabled, #map select:disabled { opacity: .4; cursor: default; }
    #map button.active { background: var(--on); border-color: var(--on-line); }
    #map [hidden] { display: none !important; }
    #worldmap { position: relative; margin: 0 auto; container-type: inline-size; }
    #worldmap > img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    #map .point { position: absolute; min-width: 0; padding: 0; border-radius: 0; border: .22cqw solid #000; transform: translate(-50%, -50%); }
    #map .point:hover { outline: 2px solid #fff; z-index: 2; }
    #map .yes { background: #17d417; }  #map .maybe { background: #f5d018; }  #map .seq { background: #ff8a1c; }
    #map .look { background: #3b8cff; } #map .no { background: #e02a2a; }  #map .empty { background: #7a7a7a; }
    #options { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; max-height: 60vh; overflow: auto; }
    #options h4 { margin: 8px 0 4px; font-size: 13px; }
    #options .rules { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 2px 10px; }
    #options label { display: flex; gap: 5px; align-items: center; cursor: pointer; }
    #options label { min-width: 0; }
    #options label span { flex: 0 1 auto; }
    #options label select { flex: 1 1 0; width: 0; min-width: 90px; }
    #map .tally { position: absolute; transform: translate(-50%, -100%); z-index: 1; pointer-events: none; white-space: nowrap; font: bold max(9px, 2.4cqw)/1 "Segoe UI", sans-serif; color: #111; text-shadow: 0 0 2px #fff, 0 0 2px #fff, 0 0 3px #fff; }
    #map .tally.can { color: #1522d6; }  #map .tally.none { color: #c80000; }
    #map .tally[data-dark] { color: #ddd; text-shadow: 0 0 3px #000, 0 0 3px #000; }
    #map .tally[data-dark].can { color: #6d8cff; }  #map .tally[data-dark].none { color: #ff5a5a; }
    #mappop { position: fixed; z-index: 30; display: none; width: 320px; max-height: 60vh; overflow: auto; background: #151515f5; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .wwchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; }
    #mappop .wwchk:hover { background: #ffffff1c; }
    #mappop .wwchk.yes { color: #4cf04c; }  #mappop .wwchk.seq { color: #ffa64d; }  #mappop .wwchk.look { color: #6aa8ff; }
    #mappop .wwchk.no { color: #ff6a6a; }  #mappop .wwchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const options = (list, value) => list.map(([v, t]) => `<option value="${esc(String(v))}"${String(v) === String(value) ? " selected" : ""}>${esc(t)}</option>`).join("");
  const view = document.getElementById("mapview");
  view.innerHTML = `<div id="mapbar">
    <button id="optbtn" title="Réglages de la seed">Options de seed</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${options([["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]], prefs.dock)}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="options" hidden></div>
    <div id="maptabs">${WWDATA.maps.map(m => `<button data-map="${m.id}">${m.name}</button>`).join("")}</div>
    <div id="worldmap"><img alt=""></div>`;
  const $ = s => view.querySelector(s);
  const world = $("#worldmap"), optBox = $("#options");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };
  const current = () => WWDATA.maps.find(m => m.id === prefs.tab) || WWDATA.maps[0];

  const els = WWDATA.points.map(p => {
    const m = WWDATA.maps.find(m => m.id === p.map);
    const el = document.createElement("button");
    el.className = "point";
    Object.assign(el.style, { left: `${p.x / m.w * 100}%`, top: `${p.y / m.h * 100}%`, width: `${p.size / m.w * 100}cqw`, height: `${p.size / m.w * 100}cqw` });
    el.addEventListener("click", e => {
      e.stopPropagation();
      if (checksOf(p).length > 1) { open = { p, el }; drawPop(); } else { closePop(); toggleAll(p); }
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });   // clic droit : fait / pas fait
    world.appendChild(el);
    return { p, el };
  });

  // ----- Compte de checks par case de la Grande Mer (« faisables / restants ») -----
  // la carte de la mer et celle du repêchage ont la même grille 7 × 7, avec des bords différents
  const GRID = { x: [11, 98, 182, 269, 356, 443, 530, 617], y: [12, 95, 177, 259, 341, 423, 505, 587] };
  const slot = (v, edges) => edges.findIndex((e, i) => i < 7 && v >= e && v < edges[i + 1]);
  function sectorOf(p) {
    if (p.map === "salvage") return Math.floor(p.y / (778 / 7)) * 7 + Math.floor(p.x / (778 / 7));
    if (p.map !== "seachart") return -1;
    // colonne de droite : la boîte aux lettres et le bateau ont aussi leur compte (cases 49 et 50)
    if (p.x > GRID.x[7] && p.name in SIDE) return 49 + Object.keys(SIDE).indexOf(p.name);
    const c = slot(p.x, GRID.x), r = slot(p.y, GRID.y);   // à droite de la grille : les raccourcis de donjons
    return c < 0 || r < 0 ? -1 : r * 7 + c;
  }
  const SIDE = { "Mailbox": 505, "Great Sea": 592 };   // nom du point : bas de son icône
  const SEA = WWDATA.maps.find(m => m.id === "seachart");
  const tallies = Array.from({ length: 49 }, (_, i) => {
    const el = document.createElement("span"), c = i % 7, r = Math.floor(i / 7);
    el.className = "tally";
    el.style.left = `${(GRID.x[c] + GRID.x[c + 1]) / 2 / SEA.w * 100}%`;
    el.style.top = `${(GRID.y[r + 1] - 2) / SEA.h * 100}%`;
    world.appendChild(el);
    return el;
  });
  Object.values(SIDE).forEach(y => {
    const el = document.createElement("span");
    el.className = "tally";
    Object.assign(el.style, { left: `${662 / SEA.w * 100}%`, top: `${y / SEA.h * 100}%` });
    el.dataset.dark = 1;   // fond noir : couleurs claires
    world.appendChild(el);
    tallies.push(el);
  });
  function paintTallies() {
    const sets = tallies.map(() => new Set());
    els.forEach(({ p }) => {
      const s = sectorOf(p);
      if (s >= 0 && pointShown(p)) checksOf(p).forEach(([id]) => sets[s].add(id));
    });
    tallies.forEach((el, i) => {
      el.hidden = current().id !== "seachart";
      let can = 0, rest = 0;
      sets[i].forEach(id => {
        const n = Math.max(0, total(id) - taken(id));
        rest += n; if (level[id] === 3) can += n;
      });
      el.textContent = `${can}/${rest}`;
      el.className = `tally ${can ? "can" : rest ? "none" : ""}`;
    });
  }

  function showTab() {
    const m = current();
    $("#worldmap > img").src = IMG(m.image);
    $("#worldmap > img").alt = m.name;
    world.style.aspectRatio = `${m.w} / ${m.h}`;
    view.querySelectorAll("[data-map]").forEach(b => b.classList.toggle("active", b.dataset.map === m.id));
  }
  view.querySelectorAll("[data-map]").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation(); prefs.tab = b.dataset.map; keep(); closePop(); showTab(); paint(); fitToWindow();
  }));

  function toggleAll(p) {
    const list = checksOf(p), all = list.every(([id]) => !left(id));
    list.forEach(([id]) => setTaken(id, all ? 0 : total(id)));
    save(); paint();
  }

  function drawPop() {
    if (!open) return;
    const { p, el } = open, list = checksOf(p);
    const scroll = pop.scrollTop;
    pop.innerHTML = `<h5>${esc(p.name)}<span data-close>✕</span></h5>`
      + list.map(([id, label], i) => `<div class="wwchk ${left(id) ? COLOR[level[id]] : "empty"}" data-i="${i}">${esc(label)}${total(id) > 1 ? ` (${taken(id)}/${total(id)})` : ""}</div>`).join("")
      + `<button class="all">Tout fait / tout remettre</button>`;
    pop.onclick = e => {
      e.stopPropagation();
      if (e.target.closest("[data-close]")) return closePop();
      if (e.target.closest(".all")) return toggleAll(p);
      const row = e.target.closest(".wwchk");
      if (!row) return;
      const id = list[+row.dataset.i][0];
      setTaken(id, left(id) ? taken(id) + 1 : 0);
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
    visCache.clear();
    let can = 0, rest = 0;
    const counted = new Set();
    els.forEach(({ p, el }) => {
      const list = pointShown(p) ? checksOf(p) : [];
      // le compteur porte sur toutes les cartes, l'affichage sur celle qui est ouverte
      list.forEach(([id]) => {
        if (counted.has(id)) return;
        counted.add(id);
        const n = total(id) - taken(id);
        if (n > 0) { rest += n; if (level[id] === 3) can += n; }
      });
      el.hidden = !list.length || p.map !== current().id;
      if (el.hidden) return;
      el.className = `point ${pointColor(list)}`;
      el.title = list.length > 1 ? `${p.name} : ${list.filter(([id]) => left(id)).length}/${list.length} à faire` : `${p.name} — ${list[0][1]}`;
    });
    paintTallies();
    $("#mapcount").textContent = `${can} faisables / ${rest} restants`;
    drawPop();
  }

  // ----- Options de seed -----
  const FALLBACK = { required_bosses: ["Désactivé (Puppet Ganon ouvert)", "Activé (battre les boss requis)"] };
  const stageNames = s => FALLBACK[s.id] || (s.names.length === 2 && !s.names.some(Boolean) && !s.id.startsWith("required_") ? ["Non", "Oui"] : null) || s.names.map((n, k) => n || (s.id.startsWith("required_bosses_") ? ["Non requis", "Requis"][k] : String(k)));
  const GROUPS = [
    ["Emplacements mélangés", s => s.codes?.some(c => c.endsWith("_on"))],
    ["Boss requis (Race Mode)", s => s.id.startsWith("required_bosses")],
    ["Logique", s => /^(tww_|swift_sail|tunerlogic)/.test(s.id)],
    ["Tracker", () => true],
  ];
  function control(s) {
    if (s.kind !== "progressive") return `<label><input type="checkbox" data-set="${s.id}"${sval(s.id) ? " checked" : ""}> ${esc(s.name)}</label>`;
    return `<label><span>${esc(s.name)}</span><select data-set="${s.id}">${options(stageNames(s).map((n, k) => [k, n]), sval(s.id))}</select></label>`;
  }
  function drawOptions() {
    const seen = new Set();
    const settings = GROUPS.map(([title, match]) => {
      const list = WWDATA.settings.filter(s => !seen.has(s.id) && match(s));
      list.forEach(s => seen.add(s.id));
      return `<h4>${title}</h4><div class="rules">${list.map(control).join("")}</div>`;
    }).join("");
    const exitNames = WWDATA.entrances.map(e => e.exit);
    const entrances = `<h4>Entrées mélangées</h4><div class="rules">${ER_TYPES.map(([t, n]) =>
      `<label><input type="checkbox" data-eron="${t}"${shuffled(t) ? " checked" : ""}> ${n}</label>`).join("")}</div>`
      + ER_TYPES.filter(([t]) => shuffled(t)).map(([t, n]) => `<h4>${n} : où mène chaque entrée ?</h4><div class="rules">${WWDATA.entrances.map((e, i) => e.type !== t ? "" :
        `<label><span title="${esc(e.name)}">${esc(e.name.replace(/^(Dungeon|Miniboss|Boss|Secret Cave|Inner|Fairy Fountain) Entrance (on |in )?/, ""))}</span><select data-er="${i}">${options([["", "?"], ...exitNames.map(x => [x, x])], behind(i))}</select></label>`).join("")}</div>`).join("");
    const scroll = optBox.scrollTop;
    optBox.innerHTML = entrances + settings + `<p>Données : paquet PopTracker « Wind Waker » 1.3.0 de Mysteryem et Ouro (licence MIT).</p>`;
    optBox.scrollTop = scroll;
  }
  optBox.addEventListener("click", e => e.stopPropagation());
  optBox.addEventListener("change", e => {
    const el = e.target, { set, er, eron } = el.dataset;
    if (set) state["set_" + set] = el.type === "checkbox" ? +el.checked : +el.value;
    else if (eron) state["er_on_" + eron] = +el.checked;
    else if (er) {
      // une sortie ne peut être derrière qu'une seule entrée
      if (el.value) WWDATA.entrances.forEach((_, i) => { if (state["er_" + i] === el.value) delete state["er_" + i]; });
      if (el.value) state["er_" + er] = el.value; else delete state["er_" + er];
    }
    save(); drawOptions(); paint();
  });
  $("#optbtn").addEventListener("click", e => {
    e.stopPropagation(); closePop();
    optBox.hidden = !optBox.hidden;
    $("#optbtn").classList.toggle("active", !optBox.hidden);
    if (!optBox.hidden) drawOptions();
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
    prefs.scale = Math.max(30, Math.min(300, prefs.scale + 2 * +b.dataset.size));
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
    const size = Math.max(200, Math.floor(Math.min(Math.min(w, h * m.w / m.h) * prefs.scale / 100, w)));
    sizeBtns[1].disabled = prefs.locked || size >= Math.floor(w) - 1 || prefs.scale >= 300;
    world.style.width = `${size}px`;
  }
  const barHeight = () => $("#mapbar").offsetHeight + $("#maptabs").offsetHeight + (optBox.hidden ? 0 : optBox.offsetHeight + 8) + 28;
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

  // auto-tracking : ouvre la carte du lieu où se trouve le joueur
  window.apRepaint = () => { closePop(); paint(); };
  window.wwMap = { follow(tab) {
    if (prefs.tab === tab) return;
    prefs.tab = tab; keep(); closePop(); showTab(); paint(); fitToWindow();
  } };

  showControls();
  showTab();
  paint();
  fitToWindow();
  // les objets cochés changent la logique
  let last = JSON.stringify(state);
  setInterval(() => {
    const now = JSON.stringify(state);
    if (now !== last) { last = now; paint(); }
  }, 400);
})();
