// Map-tracker Z1R : monde (16 x 8 écrans) et donjons (8 x 8 salles).
// Utilise les globales de z1r.html : state, save, get, appEl, fitToWindow, updateLayout.
(() => {
  const PREF = "willxtracker.z1.map";
  let prefs = { view: "world", quest: "1", mirrored: false, hidden: [], level: 1,
    scale: 100, objSide: 40, objFull: 100, objStrip: 100, dock: "bottom", locked: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const DIR = "items/z1/map/";

  // Zones à vérifier : type de secret + objet nécessaire (les écrans viennent de Z1CHECKS)
  const SECRETS = [
    ["open", "Ouvert", []], ["bomb", "Bombes", ["bomb"]], ["candle", "Bougie", ["candle"]], ["recorder", "Flûte", ["recorder"]],
    ["raft", "Radeau", ["raft"]], ["ladder", "Échelle", ["ladder"]], ["powerbracelet", "Bracelet", ["bracelet"]],
    ["bombladder", "Bombes + échelle", ["bomb", "ladder"]],
  ];
  const checkSet = () => Z1CHECKS[prefs.quest + (prefs.mirrored ? "m" : "")] || [];
  const typeOf = c => c.need.length > 1 ? "bombladder" : c.need.length === 0 ? "open" : c.need[0] === "bracelet" ? "powerbracelet" : c.need[0];
  // couleur comme dans le paquet : vert, jaune (sans épée), bleu (visible seulement), rouge
  const colorOf = c => c.need.every(item => get(item) > 0) ? (c.sword && !get("sword") ? "maybe" : "yes") : c.look ? "look" : "no";
  const RANK = { yes: 3, maybe: 2, look: 1, no: 0 };
  // carrés d'un écran (sans les types masqués) ; en quête mixte, un seul par emplacement
  function squaresOf(key, all) {
    const spots = new Map();
    checkSet().filter(c => c.k === key && (all || !prefs.hidden.includes(typeOf(c)))).forEach(c => {
      const at = `${c.x},${c.y}`, color = colorOf(c), old = spots.get(at);
      if (!old || RANK[color] > RANK[old.color]) spots.set(at, { c, color });
    });
    return [...spots.values()];
  }

  const ITEM_NAMES = { bomb: "bombes", candle: "bougie", recorder: "flûte", raft: "radeau", ladder: "échelle", bracelet: "bracelet" };
  const MARK_NAMES = {
    levelone: "Niveau 1", leveltwo: "Niveau 2", levelthree: "Niveau 3", levelfour: "Niveau 4", levelfive: "Niveau 5",
    levelsix: "Niveau 6", levelseven: "Niveau 7", leveleight: "Niveau 8", levelnine: "Niveau 9", levelunknown: "Niveau inconnu",
    woodswordcave: "Épée de bois", whiteswordcave: "Épée blanche", magicswordcave: "Épée magique", lettercave: "Lettre",
    takeany: "Take Any", shopkey: "Boutique : clé", shoparrow: "Boutique : flèche", shopbait: "Boutique : appât",
    shopbluering: "Boutique : anneau bleu", shopbomb: "Boutique : bombes", shopcandle: "Boutique : bougie",
    shopmagicshield: "Boutique : bouclier magique", shopmedicine: "Potions", shophint: "Indice payant",
    moneymakinggame: "Jeu d'argent", rupees: "Rubis", warpone: "Escalier 1", warptwo: "Escalier 2",
    warpthree: "Escalier 3", warpfour: "Escalier 4", nothing: "Rien ici",
  };
  const MARKS = Object.keys(MARK_NAMES).filter(n => n !== "nothing" && Z1DATA.marks.includes(n));   // plus de croix : le clic droit valide
  const ROOM_ORDER = ["entrance", "item", "triforce", "stairs1", "stairs2", "stairs3", "stairs4", "stairs5", "stairs6", "stairs7", "stairs8", "stairs9", "stairsunknown", "nothing"];
  const ROOMS = [...ROOM_ORDER, ...Z1DATA.rooms.filter(n => !ROOM_ORDER.includes(n))].filter(n => Z1DATA.rooms.includes(n));
  const ROOM_NAMES = { entrance: "Entrée", item: "Objet", triforce: "Triforce", nothing: "Rien", stairsunknown: "Escalier ?",
    baitblock: "Monstre affamé", bombupgrade: "Plus de bombes", chevy: "Salle en chevron", digdogger: "Digdogger", ganon: "Ganon",
    gohma: "Gohma", moneyorlife: "Argent ou vie", zelda: "Zelda", n: "Salle en N", t: "Salle en T" };

  // ----- Affichage -----
  const style = document.createElement("style");
  style.textContent = `
    #map { padding: 6px; flex: 0 0 auto; overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; background: #141416; }
    body.unlocked section#map { outline: none; cursor: auto; }
    #app.strip, #app.strip.wide2 { display: flex; flex-wrap: wrap; width: calc(var(--base-w) * var(--strip-cols) + 1px); }
    #app.strip > header { flex: 0 0 100%; }
    #app.strip > section, #app.strip > section.side { flex: 0 0 var(--base-w); max-width: var(--base-w); width: var(--base-w); margin: 0; }
    #mapbar, #secretbar, #levelbar { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #map button, #map select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; cursor: pointer; font: inherit; min-width: 26px; }
    #map button:disabled, #map select:disabled { opacity: .4; cursor: default; }
    #map button.active { background: var(--on); border-color: var(--on-line); }
    #map [hidden] { display: none !important; }
    #world, #dungeon { position: relative; margin: 0 auto; }
    #world { aspect-ratio: 768 / 264; container-type: inline-size; }
    #world > img { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; pointer-events: none; }
    #map .screen { position: absolute; width: 6.25%; height: 12.5%; min-width: 0; padding: 0; background: none; border: 0; border-radius: 0; }
    #map .screen:hover { background: #ffffff40; }
    .screen img { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
    .screen i { position: absolute; width: 30%; aspect-ratio: 1; transform: translate(-50%, -50%); box-sizing: border-box; border: .22cqw solid #000; box-shadow: .15cqw .15cqw 0 #000a; pointer-events: none; }
    .screen i.icon { width: 52%; aspect-ratio: 48 / 33; padding: .22cqw; }
    .screen i.empty { background: #7a7a7a; }
    .screen i.empty img { filter: grayscale(1) brightness(.6); }
    .screen i.yes { background: #17d417; }
    .screen i.no { background: #e02a2a; }
    .screen i.maybe { background: #f5d018; }
    .screen i.look { background: #3b8cff; }
    #dungeon { aspect-ratio: 344 / 224; }
    #map .room, #map .link { position: absolute; min-width: 0; padding: 0; border: 0; border-radius: 0; }
    #map .room { background: #3a3a40; }
    #map .link { background: #26262b; }
    #map .room:hover, #map .link:hover { outline: 2px solid #fff; z-index: 2; }
    .room img, .link img { display: block; width: 100%; height: 100%; image-rendering: pixelated; }
    #mappop { position: fixed; z-index: 30; display: none; max-width: 330px; background: #151515f5; border: 1px solid #777; border-radius: 6px; padding: 6px; font-size: 12px; }
    #mappop h5 { margin: 0 0 5px; font-size: 13px; }
    #mappop .choices { display: flex; flex-wrap: wrap; gap: 4px; max-width: 316px; }
    #mappop button { background: #2c2c32; border: 1px solid #666; border-radius: 4px; padding: 2px; cursor: pointer; color: #fff; }
    #mappop button:hover { border-color: #fff; background: #44444c; }
    #mappop img { display: block; width: 48px; image-rendering: pixelated; }`;
  document.head.appendChild(style);

  const view = document.getElementById("mapview");
  const options = (list, value) => list.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? " selected" : ""}>${t}</option>`).join("");
  view.innerHTML = `<div id="mapbar">
    <button data-view="world">Monde</button><button data-view="dungeon">Donjons</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${options([["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]], prefs.dock)}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="secretbar">
      <label>Quête <select data-pref="quest">${options([["1", "1"], ["2", "2"], ["mix", "Mixte"]], prefs.quest)}</select></label>
      <button id="mirror" title="Carte en miroir">Miroir</button>
      ${SECRETS.filter(([id]) => id !== "bombladder").map(([id, name]) => `<button data-secret="${id}" title="Afficher / masquer ces secrets">${name}</button>`).join("")}
    </div>
    <div id="levelbar">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<button data-level="${i}">Niv. ${i}</button>`).join("")}
      <button id="clearlevel" title="Effacer la carte de ce donjon">Effacer</button></div>
    <div id="world"></div><div id="dungeon"></div>`;

  const $ = s => view.querySelector(s);
  const world = $("#world"), dungeon = $("#dungeon");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  const closePop = () => { pop.style.display = "none"; };

  // marques rangées dans state : effacées par le bouton Reset
  const worldMarks = () => ((state.map_world ||= {})[prefs.quest] ||= {});
  const worldDone = () => ((state.map_done ||= {})[prefs.quest] ||= {});   // zones validées (clic droit)
  const levelMarks = () => ((state.map_levels ||= {})[prefs.level] ||= {});

  function palette(anchor, title, folder, names, labels, onPick) {
    pop.innerHTML = `<h5>${title}</h5><div class="choices">${names.map(n => `<button data-n="${n}" title="${labels[n] || n}"><img src="${DIR}${folder}/${n}.png" alt="${labels[n] || n}"></button>`).join("")}<button data-n="">Effacer</button></div>`;
    pop.onclick = e => {
      e.stopPropagation();
      const b = e.target.closest("button");
      if (b) { onPick(b.dataset.n); closePop(); }
    };
    pop.style.display = "block";
    const r = anchor.getBoundingClientRect(), box = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(4, Math.min(innerWidth - box.width - 4, r.left))}px`;
    pop.style.top = `${r.bottom + box.height + 4 < innerHeight ? r.bottom + 4 : Math.max(4, r.top - box.height - 4)}px`;
  }

  // une case de carte : clic = choisir, clic droit = effacer
  function spot(parent, cls, title, store, key, folder, names, labels) {
    const el = document.createElement("button");
    el.className = cls;
    el.dataset.key = key;
    const draw = () => {
      const mark = store()[key];
      el.innerHTML = mark && folder !== "marks" ? `<img src="${DIR}${folder}/${mark}.png" alt="">` : "";
      el.title = mark ? `${title} : ${labels[mark] || mark}` : title;
      if (folder !== "marks") return;
      // monde : le carré reste à l'endroit exact ; l'icône choisie se met dedans
      const done = !!worldDone()[key] || mark === "nothing";   // "Rien ici" : vide d'office
      const squares = squaresOf(key, !!mark);
      if ((mark || done) && !squares.length) squares.push({ c: null, color: "yes" });   // écran sans lieu connu : au centre
      const col = key.charCodeAt(0) - 65, row = +key.slice(1) - 1;
      squares.forEach(({ c, color }, i) => {
        const square = document.createElement("i");
        square.className = done ? "empty" : color;
        if (!c) square.classList.add("extra");
        const x = c ? (c.x * .16 - col) * 100 : 50, y = c ? (c.y * .08 - row) * 100 : 50;
        Object.assign(square.style, { left: `${x}%`, top: `${y}%` });
        if (mark && i === 0) {
          square.classList.add("icon");
          square.style.left = `${Math.max(26, Math.min(74, x))}%`; square.style.top = `${Math.max(30, Math.min(70, y))}%`;
          square.innerHTML = `<img src="${DIR}marks/${mark}.png" alt="">`;
        }
        el.appendChild(square);
      });
      if (!mark && squares.length) el.title = squares.map(({ c }) => c ? c.n + (c.need.length ? ` (${c.need.map(i => ITEM_NAMES[i] || i).join(" + ")})` : "") : title).join("\n");
      if (squares.length) el.title += done ? "\nFait (clic droit pour annuler)" : "\nClic droit : marquer comme fait";
    };
    const set = v => {
      if (v) store()[key] = v;
      else { delete store()[key]; if (folder === "marks") delete worldDone()[key]; }   // « Effacer » : tout remettre
      save(); draw(); count();
    };
    el.addEventListener("click", e => { e.stopPropagation(); palette(el, title, folder, names, labels, set); });
    el.addEventListener("contextmenu", e => {
      e.preventDefault(); closePop();
      if (folder !== "marks") return set("");
      if (worldDone()[key]) delete worldDone()[key];
      else if (el.querySelector("i")) worldDone()[key] = 1;
      else return;
      save(); draw(); count();
    });
    // donjons : la roulette fait défiler les choix (vide compris)
    if (folder !== "marks") el.addEventListener("wheel", e => {
      e.preventDefault(); closePop();
      const list = ["", ...names], i = Math.max(0, list.indexOf(store()[key] || ""));
      set(list[(i + (e.deltaY > 0 ? 1 : list.length - 1)) % list.length]);
    }, { passive: false });
    el.draw = draw;
    parent.appendChild(el);
    draw();
    return el;
  }

  function buildWorld() {
    world.innerHTML = `<img alt="Hyrule" src="${DIR}z1q${prefs.quest === "2" ? 2 : 1}${prefs.mirrored ? "m" : ""}.png">`;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) {
      const key = String.fromCharCode(65 + c) + (r + 1);
      const el = spot(world, "screen", `Écran ${key}`, worldMarks, key, "marks", MARKS, MARK_NAMES);
      el.style.left = `${c * 6.25}%`; el.style.top = `${r * 12.5}%`;
    }
    showLayers();
  }

  // redessine les carrés (objets cochés, types masqués)
  function showLayers() {
    world.querySelectorAll(".screen").forEach(el => el.draw());
    SECRETS.forEach(([id]) => $(`[data-secret="${id}"]`)?.classList.toggle("active", !prefs.hidden.includes(id)));
    $("#mirror").classList.toggle("active", prefs.mirrored);
    count();
  }

  // donjon : salles 36x21 et liaisons 8x8, comme les images
  function buildDungeon() {
    dungeon.innerHTML = "";
    const place = (el, x, y, w, h) => Object.assign(el.style, { left: `${x / 3.44}%`, top: `${y / 2.24}%`, width: `${w / 3.44}%`, height: `${h / 2.24}%` });
    const linkNames = Object.fromEntries(Z1DATA.links.map(n => [n, n]));
    Object.assign(linkNames, { horizontal: "Passage", vertical: "Passage", locked: "Porte à clé", unknown: "Inconnu",
      horizontalshutter: "Porte fermée", verticalshutter: "Porte fermée", horizontalarrow1: "Sens unique", horizontalarrow2: "Sens unique",
      verticalarrow1: "Sens unique", verticalarrow2: "Sens unique" });
    const dirLinks = d => Z1DATA.links.filter(n => n.startsWith(d) || n === "locked" || n === "unknown");
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const where = `Niveau ${prefs.level}, salle ${String.fromCharCode(65 + c)}${r + 1}`;
      place(spot(dungeon, "room", where, levelMarks, `${c},${r}`, "rooms", ROOMS, ROOM_NAMES), c * 44, r * 29, 36, 21);
      if (c < 7) place(spot(dungeon, "link", "Liaison", levelMarks, `h${c},${r}`, "links", dirLinks("horizontal"), linkNames), c * 44 + 36, r * 29 + 6.5, 8, 8);
      if (r < 7) place(spot(dungeon, "link", "Liaison", levelMarks, `v${c},${r}`, "links", dirLinks("vertical"), linkNames), c * 44 + 14, r * 29 + 21, 8, 8);
    }
  }

  function count() {
    const found = new Set(Object.values(worldMarks()).filter(m => m.startsWith("level") && m !== "levelunknown"));
    const left = [...world.querySelectorAll(".screen i:not(.empty):not(.extra)")];
    $("#mapcount").textContent = prefs.view === "world"
      ? `${left.filter(i => i.className === "yes").length} faisables${get("sword") > 0 ? "" : ` (+ ${left.filter(i => i.className === "maybe").length} sans épée)`} / ${left.length} restants · ${found.size}/9 niveaux`
      : `Niveau ${prefs.level}`;
  }

  function showView() {
    const isWorld = prefs.view === "world";
    $("#secretbar").hidden = world.hidden = !isWorld;
    $("#levelbar").hidden = dungeon.hidden = isWorld;
    view.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === prefs.view));
    view.querySelectorAll("[data-level]").forEach(b => b.classList.toggle("active", +b.dataset.level === prefs.level));
    count();
  }

  view.addEventListener("click", async e => {
    const b = e.target.closest("button");
    if (!b || b.closest("#world, #dungeon")) return;
    e.stopPropagation(); closePop();
    if (b.dataset.view) prefs.view = b.dataset.view;
    else if (b.dataset.level) { prefs.level = +b.dataset.level; buildDungeon(); }
    else if (b.dataset.secret) {
      const id = b.dataset.secret;
      prefs.hidden = prefs.hidden.includes(id) ? prefs.hidden.filter(x => x !== id) : [...prefs.hidden, id];
    }
    else if (b.id === "mirror") { prefs.mirrored = !prefs.mirrored; buildWorld(); }
    else if (b.id === "clearlevel") {
      if (!await askConfirm(`Effacer la carte du niveau ${prefs.level} ?`)) return;
      delete (state.map_levels || {})[prefs.level]; save(); buildDungeon();
    }
    else return;   // taille et cadenas : traités plus bas
    keep(); showView(); showLayers(); fitToWindow();
  });
  view.querySelectorAll("select[data-pref]").forEach(sel => sel.addEventListener("change", () => {
    prefs[sel.dataset.pref] = sel.value;
    keep(); closePop();
    if (sel.dataset.pref === "quest") { buildWorld(); count(); }
    if (sel.dataset.pref === "dock") updateLayout();
  }));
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
    const w = section.clientWidth - 12;
    const ratio = prefs.view === "world" ? 768 / 264 : 344 / 224;
    const size = Math.max(160, Math.floor(Math.min(Math.min(w, h * ratio) * prefs.scale / 100, w)));
    sizeBtns[1].disabled = prefs.locked || size >= Math.floor(w) - 1 || prefs.scale >= 300;
    (prefs.view === "world" ? world : dungeon).style.width = `${size}px`;
  }
  // hauteur prise par les barres au-dessus de la carte
  const barHeight = () => [...view.children].filter(el => el !== world && el !== dungeon)
    .reduce((sum, el) => sum + (el.offsetHeight ? el.offsetHeight + 6 : 0), 16);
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
    if (beside) sizeMap(height - barHeight());
    return appWidth;
  };
  window.afterZoom = () => {
    if (isStrip()) sizeMap(Math.max(200, innerHeight - appEl.getBoundingClientRect().height - barHeight()));
  };
  button.addEventListener("click", closePop);

  buildWorld();
  buildDungeon();
  showControls();
  showView();
  fitToWindow();
  // les objets cochés (à la main ou par l'auto-tracking) changent les secrets affichés
  let items = "";
  setInterval(() => {
    const now = ["sword", "bomb", "candle", "recorder", "raft", "ladder", "bracelet"].map(get).join();
    if (now !== items) { items = now; showLayers(); }
  }, 500);
})();
