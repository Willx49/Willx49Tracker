// Map-tracker LBWR : cartes et checks de lbwr_mapdata.js (couleurs selon la logique de lbwr_logic.js).
// Utilise les globales de lbwr.html : state, save, appEl, fitToWindow, updateLayout.
(() => {
  const PREF = "willxtracker.lbwr.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false, tab: "hyrule", show: { maiamai: true, ghost: false, minigame: true } };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const IMGMAP = id => `items/lbwr/map/${id}.png`;

  // ----- Checks faits (un même check sur plusieurs cartes partage sa coche) -----
  const done = () => (state.lbwr_done ||= {});
  const left = name => !done()[name];
  const setDone = (name, on) => { if (on) done()[name] = 1; else delete done()[name]; };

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
    #map .point.empty { background: #5a5a5a; }
    #map .point.no { background: #d03a3a; }  #map .point.seq { background: #f08a1d; }  #map .point.look { background: #3a7bd5; }
    #mappop .wwchk.no { color: #ff6b6b; }  #mappop .wwchk.seq { color: #ffa94d; }  #mappop .wwchk.look { color: #6aa8ff; }
    #worldmap > img { image-rendering: pixelated; }
    #mmopts { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; }
    #mmopts label { display: inline-flex; gap: 5px; align-items: center; margin: 3px 12px 3px 0; }
    #mmopts input[type=number] { width: 52px; }
    #mappop { position: fixed; z-index: 30; display: none; width: 340px; max-height: 60vh; overflow: auto; background: #151515f5; color: #fff; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .wwchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; }
    #mappop .wwchk:hover { background: #ffffff1c; }
    #mappop .wwchk.yes { color: #4cf04c; }
    #mappop .wwchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const MAPS = Object.fromEntries(LBWRMAP.maps.map(m => [m.id, m]));
  const view = document.getElementById("mapview");
  view.innerHTML = `<div id="mapbar">
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${[["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]].map(([v, t]) => `<option value="${v}"${v === prefs.dock ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    ${[["maiamai", "Maïamaïs"], ["ghost", "Fantômes"], ["minigame", "Mini-jeux"]].map(([c, t]) => `<button data-cat="${c}" title="Afficher / masquer sur la carte">${t}</button>`).join("")}
    <button id="logicbtn" title="Réglages de la logique">Logique ⚙</button>
    <b id="mapcount"></b></div>
    <div id="maptabs">${LBWRMAP.tabs.map((t, i) => `<button data-tab="${i}">${esc(t.title)}</button>`).join("")}</div>
    <div id="mapfloors"></div>
    <div id="worldmap"><img alt=""></div>`;
  const $ = s => view.querySelector(s);
  const world = $("#worldmap"), floorBox = $("#mapfloors");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };
  const current = () => MAPS[prefs.tab] || LBWRMAP.maps[0];
  const tabOf = id => LBWRMAP.tabs.findIndex(t => t.maps.includes(id));

  const els = [];
  LBWRMAP.points.forEach(p => {
    const m = MAPS[p.map], size = m.size, el = document.createElement("button");
    el.className = "point";
    Object.assign(el.style, { left: `${p.x / m.w * 100}%`, top: `${p.y / m.h * 100}%`, width: `${size / m.w * 100}cqw`, height: `${size / m.w * 100}cqw`, borderWidth: `${m.border / m.w * 100}cqw` });
    el.addEventListener("click", e => {
      e.stopPropagation();
      if (p.checks.length > 1) { open = { p, el }; drawPop(); } else { closePop(); toggleAll(p); }
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });   // clic droit : fait / pas fait
    world.appendChild(el);
    els.push({ p, el });
  });

  // Maïamaïs, fantômes et mini-jeux se masquent selon les réglages de la partie
  LBWRMAP.points.forEach(p => { p.all = p.checks; });
  const shownCheck = k => (!LBWRMAP.cats[k] || prefs.show[LBWRMAP.cats[k]]) && window.apSeed?.has(k) !== false;
  let ALL = [], tabChecks = [];
  function applyFilter() {
    LBWRMAP.points.forEach(p => { p.checks = p.all.filter(shownCheck); });
    ALL = [...new Set(LBWRMAP.points.flatMap(p => p.checks))];
    tabChecks = LBWRMAP.tabs.map(checksOfTab);
    view.querySelectorAll("[data-cat]").forEach(b => b.classList.toggle("active", !!prefs.show[b.dataset.cat]));
  }
  view.querySelectorAll("[data-cat]").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    prefs.show[b.dataset.cat] = !prefs.show[b.dataset.cat];
    keep(); closePop(); applyFilter(); paint(); fitToWindow();
  }));
  const checksOfTab = tab => new Set(LBWRMAP.points.filter(p => tab.maps.includes(p.map)).flatMap(p => p.checks));

  function showTab() {
    const m = current();
    $("#worldmap > img").src = IMGMAP(m.id);
    world.style.aspectRatio = `${m.w} / ${m.h}`;
    const ti = Math.max(0, tabOf(m.id)), tab = LBWRMAP.tabs[ti];
    view.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", +b.dataset.tab === ti));
    floorBox.hidden = tab.maps.length < 2;
    floorBox.innerHTML = tab.maps.length < 2 ? "" : tab.maps.map(id => `<button data-map="${id}"${id === m.id ? ' class="active"' : ""}>${esc(MAPS[id].name)}</button>`).join("");
  }
  function goto(id) { prefs.tab = id; keep(); closePop(); showTab(); paint(); fitToWindow(); }
  view.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); goto(LBWRMAP.tabs[+b.dataset.tab].maps[0]); }));
  floorBox.addEventListener("click", e => { const b = e.target.closest("[data-map]"); if (b) { e.stopPropagation(); goto(b.dataset.map); } });

  function toggleAll(p) {
    const all = p.checks.every(k => !left(k));
    p.checks.forEach(k => setDone(k, !all));
    save(); paint();
  }

  const LBWRLOGIC = () => !!window.lbwrLogic?.on;
  const lv = k => window.lbwrLogic ? window.lbwrLogic.level(k) : 3;
  $("#logicbtn").addEventListener("click", e => { e.stopPropagation(); window.lbwrLogic?.toggle(); });

  function drawPop() {
    if (!open) return;
    const { p, el } = open;
    const scroll = pop.scrollTop;
    pop.innerHTML = `<h5>${esc(p.name)}<span data-close>✕</span></h5>`
      + p.checks.map((k, i) => `<div class="wwchk ${left(k) ? ["no", "look", "seq", "yes"][lv(k)] : "empty"}" data-i="${i}">${esc(k.replace(/^[^/]*\//, ""))}</div>`).join("")
      + `<button class="all">Tout fait / tout remettre</button>`;
    pop.onclick = e => {
      e.stopPropagation();
      if (e.target.closest("[data-close]")) return closePop();
      if (e.target.closest(".all")) return toggleAll(p);
      const row = e.target.closest(".wwchk");
      if (!row) return;
      const k = p.checks[+row.dataset.i];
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
    const now = current().id;
    els.forEach(({ p, el }) => {
      el.hidden = p.map !== now || !p.checks.length;
      if (el.hidden) return;
      const rest = p.checks.filter(left);
      const levels = rest.map(lv), low = Math.min(...levels), high = Math.max(...levels);
      // gris : fait ; vert : tout est prenable ; rouge : rien ; jaune : en partie ; orange : astuce ; bleu : visible seulement
      const color = !rest.length ? "empty" : high === 0 ? "no" : low === 3 ? (rest.length === p.checks.length || LBWRLOGIC() ? "yes" : "maybe")
        : high === 3 || low === 0 ? "maybe" : high === 2 ? "seq" : "look";
      el.className = `point ${color}`;
      el.title = p.checks.length > 1 ? `${p.name} : ${rest.length}/${p.checks.length} à faire` : p.name;
    });
    view.querySelectorAll("[data-tab]").forEach(b => {
      const n = [...tabChecks[+b.dataset.tab]].filter(left).length;
      const can = [...tabChecks[+b.dataset.tab]].filter(k => left(k) && lv(k) === 3).length;
      b.textContent = `${LBWRMAP.tabs[+b.dataset.tab].title} (${LBWRLOGIC() ? `${can}/${n}` : n})`;
    });
    const rest = ALL.filter(left).length;
    const open_ = ALL.filter(k => left(k) && lv(k) === 3).length;
    $("#mapcount").textContent = `${ALL.length - rest} faits / ${rest} restants${LBWRLOGIC() ? ` · ${open_} accessibles` : ""}`;
    drawPop();
  }

  document.addEventListener("click", closePop);
  window.lbwrPaint = paint;
  window.apRepaint = () => { closePop(); applyFilter(); paint(); };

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
  // 100 % = carte entière visible ; au-delà, elle dépasse et on la fait défiler
  function sizeMap(h) {
    const w = section.clientWidth - 12, m = current();
    const size = Math.max(200, Math.floor(Math.min(w, h * m.w / m.h) * prefs.scale / 100));
    sizeBtns[1].disabled = prefs.locked || prefs.scale >= 400;
    world.style.width = `${size}px`;
  }
  const barHeight = () => $("#mapbar").offsetHeight + $("#maptabs").offsetHeight + (floorBox.hidden ? 0 : floorBox.offsetHeight) + 28;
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

  applyFilter();
  showControls();
  showTab();
  paint();
  fitToWindow();
})();
