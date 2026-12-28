// Carte « Mixpool » d'OOTR : toutes les entrées du jeu, à noter à la main (rien n'est lu dans le jeu et aucune
// logique d'objets n'est appliquée), avec le chemin le plus court vers un endroit d'après les entrées notées.
// Données : ootr_mixpool_data.js ; images des cartes : items/ootr/map. Utilise `get` de la page pour les chants.
(() => {
  const DATA = window.MIXPOOL;
  if (!DATA || typeof OOTDATA === "undefined") return;
  const DOORS = DATA.doors, ONES = DATA.ones, KEY = "willxtracker.ootr.mixpool";
  let S = { links: {}, ones: {}, notes: {}, pos: "", view: "Kokiri Forest", names: true };
  try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
  const keep = () => localStorage.setItem(KEY, JSON.stringify(S));
  const MAPS = Object.fromEntries(OOTDATA.maps.map(m => [m.id, m]));
  // la carte où une porte est dessinée : une région (`a`) ou un donjon (`m`)
  const onMap = id => DOORS[id]?.a || DOORS[id]?.m;
  const inOrder = names => OOTDATA.maps.map(m => m.id).filter(id => names.includes(id));
  const ORDER = inOrder(Object.values(DOORS).map(d => d.a));
  const DUNGEONS = inOrder(Object.values(DOORS).map(d => d.m));
  const VIEWS = { inside: "Intérieurs et grottos", dungeon: "Donjons et boss", one: "Chants, hiboux et départs" };
  const COLORS = { Interior: "#3f7fe0", SpecialInterior: "#3f7fe0", Grotto: "#a0662a", Grave: "#a0662a", Dungeon: "#8a3fc8",
    DungeonSpecial: "#8a3fc8", Tower: "#8a3fc8", Boss: "#d02f2f", Overworld: "#2f9e44" };
  const ONE_NAMES = { "Child Spawn": "Départ enfant", "Adult Spawn": "Départ adulte", "Minuet of Forest Warp": "Menuet de la Forêt",
    "Bolero of Fire Warp": "Boléro du Feu", "Serenade of Water Warp": "Sérénade de l'Eau", "Requiem of Spirit Warp": "Requiem de l'Esprit",
    "Nocturne of Shadow Warp": "Nocturne de l'Ombre", "Prelude of Light Warp": "Prélude de Lumière", "LH Owl Flight": "Hibou du lac Hylia",
    "DMT Owl Flight": "Hibou du Mont du Péril", "GV Lower Stream": "Rivière de la vallée Gerudo" };
  const SONGS = { "Minuet of Forest Warp": "minuet", "Bolero of Fire Warp": "bolero", "Serenade of Water Warp": "serenade",
    "Requiem of Spirit Warp": "requiem", "Nocturne of Shadow Warp": "nocturne", "Prelude of Light Warp": "prelude" };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // ---------- régions : ce qu'on peut rejoindre à pied ----------
  const reachCache = {};
  function reach(region) {
    if (reachCache[region]) return reachCache[region];
    const seen = new Set([region]), queue = [region];
    while (queue.length) for (const next of DATA.walk[queue.pop()] || []) if (!seen.has(next)) { seen.add(next); queue.push(next); }
    return (reachCache[region] = seen);
  }
  const doorIds = Object.keys(DOORS);
  // salle de boss : on y entre par une porte, mais on n'en ressort que par le warp bleu (pas de sens inverse)
  const isRoom = id => DOORS[id].k === "Boss" && DOORS[id].f.endsWith(" Boss Room");
  const isInside = id => !DOORS[id].a && !DATA.zone[DOORS[id].f];
  const isDungeon = id => !DOORS[id].a && !isInside(id);

  // ---------- noms ----------
  // lieux affichés en français (ootr_mixpool_fr.js) ; en anglais, les noms du randomizer
  const FR = localStorage.getItem("willxtracker.lang") !== "en";
  const tn = name => (FR && window.MIXPOOL_FR?.[name]) || name;
  // recherche sans tenir compte des accents ni des majuscules
  const plain = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").toLowerCase();
  // porte : l'endroit où on est, puis où elle menait dans le jeu d'origine
  const doorName = id => { const d = DOORS[id]; return `${tn(d.a || d.f)} → ${tn(d.t)}`; };
  // arrivée par une porte : on se retrouve juste à côté d'elle
  const arrival = id => { const d = DOORS[id]; return d.a ? `${tn(d.a)} (devant ${tn(d.t)})` : `Dans ${tn(d.f)}`; };
  const shortArrival = id => { const d = DOORS[id]; if (FR) return tn(d.a || d.f); return (d.a || d.f).replace(/^(KF|Kak|GC|ZD|ZR|LH|HF|LLR|DMT|DMC|GV|GF|SFM|LW|Market|Graveyard) (?=.{4})/, "").replace(/ (Lobby|Beginning|Boss Room|Entryway)$/, ""); };
  const colorOf = id => { const d = DOORS[id], r = DOORS[d.r]; return d.a && d.k !== "Overworld" ? COLORS.Overworld : COLORS[r.k] || COLORS[d.k]; };

  // ---------- liaisons ----------
  function unlink(id) { const other = S.links[id]; if (!other) return; delete S.links[id]; delete S.links[other]; }
  function link(id, other) { unlink(id); unlink(other); S.links[id] = other; S.links[other] = id; keep(); }
  const note = region => S.notes[region] || "";

  // ---------- warp bleu (pas mélangé) ----------
  // Après le boss, il ressort du donjon d'où l'on est venu : là où mène la sortie de ce donjon. Si la salle du boss a été
  // atteinte par une porte qui n'est pas dans un donjon, il ramène devant cette porte.
  const roomDoor = region => doorIds.find(id => isRoom(id) && DOORS[id].f === region);
  function blueWarp(region) {
    const room = roomDoor(region), from = room && S.links[room];
    if (!from) return null;
    const dungeon = DATA.zone[DOORS[from].f];
    if (!dungeon) return { room, to: from };
    const exit = doorIds.find(id => DOORS[id].k.startsWith("Dungeon") && !DOORS[id].a && DATA.zone[DOORS[id].f] === dungeon);
    return { room, to: S.links[exit] || null };
  }

  // ---------- chemin le plus court (seulement avec ce qui est noté) ----------
  const songOk = one => !SONGS[one.n] || (typeof get === "function" && get(SONGS[one.n]) > 0);
  // `goal(region)` : vrai quand on est arrivé. Coût : marcher 1, une porte 100, un chant 150, repartir du départ 300.
  function route(goal) {
    const start = S.pos, best = new Map(), queue = [];
    const push = (region, cost, path) => {
      if (best.has(region) && best.get(region) <= cost) return;
      best.set(region, cost); queue.push({ region, cost, path });
    };
    if (start) push(start, 0, []);
    for (const one of ONES) {
      const to = S.ones[one.id];
      if (!to || (one.k !== "warp" && one.k !== "spawn") || !songOk(one)) continue;
      push(DOORS[to].f, one.k === "warp" ? 150 : 300, [{ one, to }]);
    }
    const byFrom = {};
    for (const id of doorIds) if (S.links[id] && !isRoom(id)) (byFrom[DOORS[id].f] ||= []).push(id);
    while (queue.length) {
      queue.sort((a, b) => b.cost - a.cost);
      const { region, cost, path } = queue.pop();
      if (cost > best.get(region)) continue;
      if (goal(region)) return path;
      for (const next of DATA.walk[region] || []) push(next, cost + 1, path);
      const blue = blueWarp(region);
      if (blue?.to) push(DOORS[blue.to].f, cost + 100, [...path, { blue: blue.room, to: blue.to }]);
      for (const id of byFrom[region] || []) push(DOORS[S.links[id]].f, cost + 100, [...path, { door: id, to: S.links[id] }]);
      for (const one of ONES) if (one.f === region && S.ones[one.id] && (one.k === "owl" || one.k === "stream"))
        push(DOORS[S.ones[one.id]].f, cost + 100, [...path, { one, to: S.ones[one.id] }]);
    }
    return null;
  }

  // ---------- sur quelle carte se trouve un endroit ----------
  // Une porte dessinée sur une carte, à côté de `region` ; sinon (intérieur, donjon) la porte par laquelle on en sort :
  // d'après les entrées notées d'abord, d'après le jeu d'origine en dernier recours.
  function locate(region) {
    for (const vanilla of [false, true]) {
      const seen = new Set(), queue = [region];
      while (queue.length) {
        const here = queue.shift();
        if (seen.has(here)) continue;
        seen.add(here);
        const near = reach(here), around = doorIds.filter(id => near.has(DOORS[id].f));
        const shown = id => onMap(id) && !isRoom(id);
        const drawn = around.find(id => shown(id) && DOORS[id].f === here) || around.find(shown);
        if (drawn) return drawn;
        for (const id of around) {
          const other = S.links[id] || (vanilla ? DOORS[id].r : null);
          if (!other) continue;
          if (onMap(other)) return other;
          queue.push(DOORS[other].f);
        }
      }
    }
    return null;
  }
  // la carte à montrer pour une porte : la sienne, sinon celle de l'endroit où elle se trouve
  function viewOf(id) {
    // salle de boss : on reste sur la carte de la porte par laquelle on y est entré
    if (isRoom(id) && S.links[id] && onMap(S.links[id])) return onMap(S.links[id]);
    if (onMap(id)) return onMap(id);
    const other = S.links[id];
    if (other && onMap(other)) return onMap(other);
    const at = locate(DOORS[id].f);
    return at ? onMap(at) : isInside(id) ? "inside" : "dungeon";
  }

  // ---------- page ----------
  const style = document.createElement("style");
  style.textContent = `
    #mixpool { display: none; color: #eee; font: 13px "Segoe UI", sans-serif; }
    #mapview.mix > :not(#mixpool) { display: none !important; }
    #mapview.mix > #mixpool { display: block; }
    #mixpool button, #mixpool select, #mixpool input, #mixpool textarea { background: #2a2a30; color: #eee; border: 1px solid #555; border-radius: 4px; font: inherit; padding: 3px 7px; }
    #mixpool button { cursor: pointer; } #mixpool button:disabled { opacity: .4; cursor: default; } #mixpool button.active { background: #2f6f4a; border-color: #6c9; }
    #mixhead, #mixtabs, #mixplace { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 6px; }
    #mixhead b.title { font-size: 16px; margin-right: 6px; }
    #mixbody { display: flex; flex-wrap: wrap; align-items: flex-start; gap: 8px; }
    #mixmain { flex: 1 1 320px; min-width: 0; overflow: auto; }
    #mixmap { position: relative; margin: 0 auto; container-type: inline-size; }
    #mixmap img { display: block; width: 100%; border-radius: 6px; }
    #mixside { flex: 1 1 260px; min-width: 0; max-height: calc(100vh - 20px); overflow: auto; background: #17171c; border: 1px solid #444; border-radius: 6px; padding: 8px; }
    #mixside h4 { margin: 10px 0 4px; font-size: 13px; color: #ffd778; } #mixside h4:first-child { margin-top: 0; }
    #mixside input, #mixside textarea { width: 100%; box-sizing: border-box; }
    .mixsq { position: absolute; transform: translate(-50%, -50%); min-width: 0 !important; width: 18px; height: 18px; box-sizing: border-box; padding: 0 !important;
      border: 2px solid #000 !important; border-radius: 4px !important; font: bold 11px/13px "Segoe UI", sans-serif !important; }
    #mixpool .mixsq { background: #eee; color: #000; }
    #mixpool .mixsq.sel { outline: 3px solid #fff; z-index: 3; }
    #mixpool .mixsq.way { outline: 3px solid #ffd21c; box-shadow: 0 0 8px 3px #ffd21c; z-index: 2; }
    #mixpool .mixsq.goal { outline: 3px solid #ff4d4d; box-shadow: 0 0 8px 3px #ff4d4d; z-index: 2; }
    #mixpool .mixsq.here { outline: 3px solid #35d6ff; box-shadow: 0 0 10px 4px #35d6ff; z-index: 3; }
    #mixtrip { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 6px; }
    #mixtrip label { display: flex; flex: 1 1 200px; align-items: center; gap: 6px; font-weight: bold; }
    #mixtrip input { flex: 1; min-width: 0; }
    .mixsq.noted::after { content: "★"; position: absolute; top: -11px; right: -9px; color: #ffd21c; font-size: 13px; text-shadow: 0 0 2px #000; }
    .mixsq span { position: absolute; top: 100%; left: 50%; transform: translateX(-50%); white-space: nowrap; font: bold 11px/13px "Segoe UI", sans-serif;
      color: #fff; background: #000c; border-radius: 3px; padding: 0 3px; pointer-events: none; }
    .mixrow { display: flex; gap: 6px; align-items: center; padding: 2px 4px; border-radius: 4px; cursor: pointer; }
    .mixrow:hover { background: #ffffff18; } .mixrow.sel { background: #2f6f4a; }
    .mixrow i { flex: none; width: 11px; height: 11px; border-radius: 3px; border: 1px solid #000; background: #eee; }
    .mixrow small { margin-left: auto; text-align: right; color: #aaa; }
    .mixgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 2px 14px; }
    .mixgrid h4 { grid-column: 1 / -1; margin: 8px 0 2px; color: #ffd778; }`;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "mixpool";
  root.innerHTML = `<div id="mixhead"><b class="title">Mixpool</b>
      <button id="mixnear" title="Chemin vers la porte pas encore visitée la plus proche">Porte inconnue la plus proche</button>
      <label><input type="checkbox" id="mixnames"> Noms</label>
      <span id="mixcount"></span>
      <button id="mixreset">Reset Mixpool</button> <button id="mixclose">✕ Fermer</button></div>
    <div id="mixtrip">
      <label>${FR ? "De" : "From"} <input id="mixpos" list="mixplaces" placeholder="Où tu es (ex. : Kakariko Village)" autocomplete="off"></label>
      <label>${FR ? "À" : "To"} <input id="mixgoal" list="mixplaces" placeholder="Où tu veux aller" autocomplete="off"></label><datalist id="mixplaces"></datalist></div>
    <div id="mixplace"></div>
    <div id="mixtabs"></div>
    <div id="mixbody"><div id="mixmain"></div><div id="mixside"></div></div>`;
  const view = document.getElementById("mapview"), section = document.getElementById("map");
  view.appendChild(root);
  const $ = s => root.querySelector(s);
  root.addEventListener("click", e => e.stopPropagation());
  root.addEventListener("wheel", e => e.stopPropagation());

  // goal = { name, test(region), at (endroit visé, ou null) } ; le chemin est recalculé à chaque affichage
  let sel = null, choosing = false, path = null, goal = null;

  // endroits : chaque côté de porte est un endroit où l'on peut arriver
  const places = new Map();
  for (const id of doorIds) {
    const region = DOORS[id].f;
    const area = DOORS[id].a, name = tn(region);
    if (!places.has(region)) places.set(region, area && area !== region && tn(area) !== name ? `${name} (${tn(area)})` : name);
  }
  // nom affiché → région ; les noms de cartes sans région du même nom mènent à l'une de leurs portes
  const byName = new Map([...places].map(([region, name]) => [name, region]));
  const aliases = [];   // noms anglais des cartes, acceptés aussi dans la recherche
  for (const area of [...ORDER, ...DUNGEONS]) if (!places.has(area)) {
    const region = DOORS[doorIds.find(id => onMap(id) === area)].f;
    if (!byName.has(tn(area))) byName.set(tn(area), region);
    aliases.push([area, tn(area)]);
  }
  for (const name of [...byName.keys()].sort((a, b) => a.localeCompare(b))) $("#mixplaces").appendChild(new Option(name, name));
  const nameOf = region => places.get(region) || tn(region);
  function findPlace(text) {
    const t = plain(text.trim()), all = [...byName];
    if (!t) return null;
    const alias = aliases.find(([en]) => plain(en) === t);
    if (alias) return [alias[1], byName.get(alias[1])];
    // nom affiché d'abord, puis le nom anglais (la région)
    return all.find(([n]) => plain(n) === t) || all.find(([, r]) => plain(r) === t) || all.find(([n]) => plain(n).startsWith(t)) ||
      all.find(([n, r]) => t.split(/\s+/).every(w => plain(`${n} ${r}`).includes(w))) || null;
  }

  // départ, chant ou hibou choisi dans les menus : noté, on y va ; sinon on demande où l'on est sorti
  function goOne(one) {
    const from = here(), to = S.ones[one.id];
    sel = one.id; choosing = false;
    if (!to) return draw();
    S.pos = DOORS[to].f; S.at = to; S.view = viewOf(to);
    if (S.view !== from.view || S.pos !== from.pos) remember(from);
    keep(); draw();
  }
  function oneMenu(title, kinds) {
    const el = document.createElement("select"), list = ONES.filter(o => kinds.includes(o.k));
    el.append(new Option(title, ""), ...list.map(o =>
      new Option(`${ONE_NAMES[o.n] || o.n} → ${S.ones[o.id] ? shortArrival(S.ones[o.id]) : "?"}`, o.id)));
    el.value = "";
    el.addEventListener("change", () => { const one = list.find(o => o.id === el.value); if (one) goOne(one); });
    return el;
  }
  const doorsOf = view => doorIds.filter(id => !isRoom(id) && (view === "inside" ? isInside(id) : view === "dungeon" ? isDungeon(id) : onMap(id) === view));
  const onWay = id => !!path && path.some(s => s.door === id);
  function select(id) { sel = id; choosing = false; draw(); }
  // « Retour » : les endroits d'où l'on est parti (après avoir noté une porte, suivi un trajet…)
  const history = [];
  const here = () => ({ view: S.view, pos: S.pos, at: S.at || "" });
  function remember(spot) { history.push(spot); if (history.length > 30) history.shift(); }
  function back() {
    const spot = history.pop();
    if (!spot) return;
    Object.assign(S, spot); sel = null; choosing = false; keep(); draw();
  }
  function show(view) { S.view = view; keep(); draw(); }
  function showDoor(id, from) {
    const next = viewOf(id);
    if (from) remember(from); else if (next !== S.view) remember(here());
    S.view = next; keep(); select(id);
  }
  function pick(id) {
    if (choosing && sel && id !== sel) {
      // on reviendra à la porte qu'on est en train de noter, pas à la carte où on a cliqué la sortie
      const from = DOORS[sel] ? { view: viewOf(sel), pos: DOORS[sel].f, at: sel } : here();
      if (ONES.some(o => o.id === sel)) { S.ones[sel] = id; keep(); }
      else link(sel, id);
      S.pos = DOORS[id].f; S.at = id; choosing = false;   // on vient de passer la porte : on est de l'autre côté
      return showDoor(id, from);
    }
    const to = S.links[id];
    if (!to) return select(id);
    // porte déjà notée : on va directement dans la zone ; le panneau reste sur la porte (notes, effacer)
    const from = { ...here(), view: S.view };
    S.pos = DOORS[to].f; S.at = to; S.view = viewOf(to);
    if (S.view !== from.view || S.pos !== from.pos) remember(from);
    keep(); select(id);
  }

  // portes à marquer : celle à côté de laquelle on est, et celle de la destination
  let hereDoor = null, goalDoor = null;
  function square(id) {
    const d = DOORS[id], to = S.links[id], m = MAPS[onMap(id)], el = document.createElement("button");
    el.type = "button";
    el.className = "mixsq" + (sel === id ? " sel" : "") + (onWay(id) ? " way" : "") + (to && note(DOORS[to].f) ? " noted" : "") +
      (id === goalDoor ? " goal" : "") + (id === hereDoor ? " here" : "");
    el.style.left = `${d.x / m.w * 100}%`; el.style.top = `${d.y / m.h * 100}%`;
    el.textContent = to ? "" : "?";
    if (to) el.style.background = colorOf(to);
    el.title = `${doorName(id)}\n${to ? "Mène à : " + arrival(to) : "Pas encore visitée"}` + (id === hereDoor ? "\nTu es ici" : "");
    if (to && S.names) { const t = document.createElement("span"); t.textContent = shortArrival(to); el.appendChild(t); }
    el.addEventListener("click", () => pick(id));
    el.addEventListener("contextmenu", e => { e.preventDefault(); unlink(id); keep(); select(id); });
    return el;
  }
  function row(id, label = doorName(id), run = pick) {
    const to = S.links[id], el = document.createElement("div");
    el.className = "mixrow" + (sel === id ? " sel" : "");
    el.innerHTML = `<i></i><span>${esc(label)}</span><small>${to ? esc(arrival(to)) : "?"}</small>`;
    if (to) el.querySelector("i").style.background = colorOf(to);
    el.addEventListener("click", () => run(id));
    return el;
  }
  function oneRow(one) {
    const to = S.ones[one.id], el = document.createElement("div");
    el.className = "mixrow" + (sel === one.id ? " sel" : "");
    el.innerHTML = `<i></i><span>${esc(ONE_NAMES[one.n] || one.n)}</span><small>${to ? esc(arrival(to)) : "?"}</small>`;
    if (to) el.querySelector("i").style.background = colorOf(to);
    el.addEventListener("click", () => select(one.id));
    return el;
  }
  const heading = text => Object.assign(document.createElement("h4"), { textContent: text });

  // même taille que la carte des checks : w, h = place disponible, scale = « Carte − % + »
  let room = null;
  function sizeMix() {
    const box = root.querySelector("#mixmap");
    if (!box || !room || !isOpen()) return;
    const [w, h, scale] = room, m = MAPS[S.view], wide = w >= 700;
    const free = h - $("#mixhead").offsetHeight - $("#mixplace").offsetHeight - $("#mixtabs").offsetHeight;
    const size = Math.floor(Math.min(wide ? w - 300 : w, Math.max(240, free) * m.w / m.h) * scale / 100);
    box.style.width = `${Math.max(200, size)}px`;
    // carte agrandie au point de ne plus tenir à côté : le panneau passe dessous
    $("#mixmain").style.flex = wide ? `0 1 ${Math.min(Math.max(200, size), w)}px` : "1 1 100%";
  }
  window.OOTR_MIX_SIZE = (w, h, scale) => { room = [w, h, scale]; sizeMix(); };

  function drawMain() {
    const main = $("#mixmain"), view = S.view;
    main.style.flex = "";
    main.replaceChildren();
    if (MAPS[view]) {
      const m = MAPS[view], box = document.createElement("div");
      box.id = "mixmap";
      box.style.aspectRatio = `${m.w} / ${m.h}`;
      box.innerHTML = `<img alt="" src="items/ootr/map/${m.f}.jpg">`;
      // la salle du boss n'apparaît que pour la désigner comme sortie (« Choisir sur la carte »)
      const rooms = choosing ? doorIds.filter(id => isRoom(id) && onMap(id) === view) : [];
      [...doorsOf(view), ...rooms].forEach(id => box.appendChild(square(id)));
      main.appendChild(box);
      return;
    }
    const grid = document.createElement("div");
    grid.className = "mixgrid";
    if (view === "one") ONES.forEach(one => grid.appendChild(oneRow(one)));
    else {
      let group = "";
      const groupOf = id => view === "dungeon" ? DATA.zone[DOORS[id].f] || DOORS[id].f : DOORS[id].t;
      for (const id of doorsOf(view).sort((a, b) => groupOf(a).localeCompare(groupOf(b)))) {
        if (view === "dungeon" && groupOf(id) !== group) grid.appendChild(heading(tn((group = groupOf(id)))));
        grid.appendChild(row(id, view === "inside" ? `${tn(DOORS[id].f)} (sortie)` : doorName(id)));
      }
    }
    main.appendChild(grid);
  }

  // liste de choix : les arrivées possibles, filtrées par ce qu'on tape
  function chooser(side) {
    const input = Object.assign(document.createElement("input"), { placeholder: "Où es-tu sorti ? (tape un nom)" });
    const list = document.createElement("div");
    const fill = () => {
      const words = plain(input.value).split(/\s+/).filter(Boolean);
      const found = id => plain(`${arrival(id)} ${doorName(id)} ${DOORS[id].f} ${DOORS[id].t} ${DOORS[id].a || ""}`);
      const hits = doorIds.filter(id => id !== sel && words.every(w => found(id).includes(w)))
        .sort((a, b) => !!S.links[a] - !!S.links[b] || arrival(a).localeCompare(arrival(b)));
      list.replaceChildren(...hits.slice(0, words.length ? 40 : 0).map(id => {
        const el = document.createElement("div");
        el.className = "mixrow";
        el.innerHTML = `<span>${esc(arrival(id))}</span><small>${S.links[id] ? "déjà notée" : ""}</small>`;
        el.addEventListener("click", () => { choosing = true; pick(id); });
        return el;
      }));
    };
    input.addEventListener("input", fill);
    input.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") list.firstChild?.click(); });
    const onMap = Object.assign(document.createElement("button"), { type: "button", textContent: "Choisir sur la carte" });
    onMap.className = choosing ? "active" : "";
    onMap.addEventListener("click", () => { choosing = !choosing; draw(); });
    side.append(input, onMap, list);
    if (!choosing) setTimeout(() => input.focus(), 0);
  }
  const button = (text, run) => { const b = Object.assign(document.createElement("button"), { type: "button", textContent: text }); b.addEventListener("click", run); return b; };
  const line = text => Object.assign(document.createElement("div"), { textContent: text });

  function noteBox(side, region) {
    side.appendChild(heading(`Notes : ${tn(region)}`));
    const area = document.createElement("textarea");
    area.rows = 2;
    area.placeholder = "Ce que tu as trouvé ici…";
    area.value = note(region);
    area.addEventListener("keydown", e => e.stopPropagation());
    area.addEventListener("input", () => { if (area.value) S.notes[region] = area.value; else delete S.notes[region]; keep(); });
    area.addEventListener("change", draw);
    side.appendChild(area);
  }

  function drawSide() {
    const side = $("#mixside");
    side.replaceChildren();
    if (goal) {
      side.appendChild(heading(`Chemin vers ${goal.name}`));
      if (!path) side.appendChild(line(S.pos ? "Aucun chemin avec les entrées notées." : "Choisis d'abord ton départ (De)."));
      else if (!path.length) side.appendChild(line("Tu peux y aller à pied, sans passer de porte."));
      else path.forEach((step, i) => {
        const el = document.createElement("div");
        el.className = "mixrow";
        const what = step.blue ? "Warp bleu" : step.one ? ONE_NAMES[step.one.n] || step.one.n : doorName(step.door);
        el.innerHTML = `<b>${i + 1}.</b><span>${esc(what)}<br><small>↳ ${esc(arrival(step.to))}</small></span>`;
        el.addEventListener("click", () => step.one ? (S.view = "one", select(step.one.id)) : showDoor(step.door || step.blue));
        side.appendChild(el);
      });
      side.appendChild(button("Effacer le chemin", () => { goal = null; $("#mixgoal").value = ""; draw(); }));
    }
    const one = ONES.find(o => o.id === sel);
    if (one) {
      side.appendChild(heading(ONE_NAMES[one.n] || one.n));
      const to = S.ones[one.id];
      if (to) {
        side.append(line(`Mène à : ${arrival(to)}`), button("J'y suis", () => { const from = here(); S.pos = DOORS[to].f; S.at = to; showDoor(to, from); }),
          button("Effacer", () => { delete S.ones[one.id]; keep(); draw(); }));
        noteBox(side, DOORS[to].f);
      } else chooser(side);
    } else if (sel && isRoom(sel)) {
      const d = DOORS[sel], to = S.links[sel];
      side.appendChild(heading(tn(d.f)));
      if (to) side.appendChild(line(`Entrée par : ${doorName(to)}`));
      side.appendChild(button("Chemin jusqu'ici", () => { $("#mixgoal").value = nameOf(d.f); goTo(d.f, nameOf(d.f)); }));
      if (to) side.appendChild(button("Effacer", () => { unlink(sel); keep(); draw(); }));
      noteBox(side, d.f);
    } else if (sel) {
      const d = DOORS[sel], to = S.links[sel];
      side.appendChild(heading(`Porte : ${doorName(sel)}`));
      const bring = button("Chemin jusqu'ici", () => { $("#mixgoal").value = nameOf(d.f); goTo(d.f, nameOf(d.f)); });
      if (to) {
        side.append(line(`Mène à : ${arrival(to)}`), button("J'y vais", () => { const from = here(); S.pos = DOORS[to].f; S.at = to; showDoor(to, from); }),
          button("Je suis ici", () => { S.pos = d.f; S.at = sel; keep(); draw(); }), bring, button("Effacer", () => { unlink(sel); keep(); draw(); }));
        noteBox(side, DOORS[to].f);
      } else {
        side.append(button("Je suis ici", () => { S.pos = d.f; S.at = sel; keep(); draw(); }), bring,
          button("Pas mélangée (normale)", () => { choosing = true; pick(d.r); }));
        chooser(side);
      }
    }
    // dans une salle de boss (ou sur sa porte) : le warp bleu
    const room = roomDoor(S.pos || "") ? S.pos : sel && DOORS[sel] && roomDoor(DOORS[sel].f) ? DOORS[sel].f : null;
    if (room) {
      const blue = blueWarp(room);
      side.appendChild(heading("Warp bleu"));
      if (!blue) side.appendChild(line("Note d'abord par quelle porte tu entres dans cette salle."));
      else if (!blue.to) side.appendChild(line("Note d'abord où mène la sortie du donjon."));
      else side.append(line(`Mène à : ${arrival(blue.to)}`), button("Prendre le warp bleu", () => {
        const from = here(); S.pos = DOORS[blue.to].f; S.at = blue.to; showDoor(blue.to, from);
      }));
    }
    if (S.pos) {
      const near = reach(S.pos), here = doorIds.filter(id => !isRoom(id) && near.has(DOORS[id].f));
      side.appendChild(heading(`Portes à pied d'ici (${here.filter(id => !S.links[id]).length} inconnues)`));
      here.sort((a, b) => !S.links[a] - !S.links[b]).forEach(id => {
        side.appendChild(row(id, doorName(id), showDoor));
      });
    } else if (!sel && !goal) side.appendChild(line("Clique une porte « ? » quand tu la prends, puis indique où tu es sorti."));
  }

  function draw() {
    path = goal ? route(goal.test) : null;
    // on ne marque une porte que si on sait laquelle : une région au complet n'en désigne aucune
    hereDoor = S.at && DOORS[S.at]?.f === S.pos ? (onMap(S.at) && !isRoom(S.at) ? S.at : locate(S.pos)) : S.pos && !ORDER.includes(S.pos) ? locate(S.pos) : null;
    goalDoor = goal?.at && !ORDER.includes(goal.at) ? locate(goal.at) : null;
    const count = view => {
      const list = view === "one" ? ONES.map(o => !!S.ones[o.id]) : doorsOf(view).map(id => !!S.links[id]);
      return `${list.filter(Boolean).length}/${list.length}`;
    };
    // les régions dans une liste (comme la carte des checks), les autres vues en boutons
    const list = (title, names) => {
      const el = document.createElement("select");
      el.append(new Option(title, ""), ...names.map(id => new Option(`${tn(id)} ${count(id)}`, id)));
      el.value = names.includes(S.view) ? S.view : "";
      el.className = el.value ? "active" : "";
      el.addEventListener("change", () => { if (el.value) show(el.value); });
      return el;
    };
    const areas = list("Régions…", ORDER), dungeons = list("Donjons…", DUNGEONS);
    const last = history[history.length - 1];
    const undo = button(last ? `◀ Retour à ${VIEWS[last.view] || tn(last.view)}` : "◀ Retour", back);
    undo.id = "mixback";
    undo.disabled = !last;
    $("#mixtabs").replaceChildren(undo, areas, dungeons, ...Object.keys(VIEWS).map(view => {
      const b = button(`${VIEWS[view]} ${count(view)}`, () => show(view));
      if (S.view === view) b.className = "active";
      return b;
    }), oneMenu("Retour au départ…", ["spawn"]), oneMenu("Song warp…", ["warp", "owl"]));
    if (document.activeElement !== $("#mixpos")) $("#mixpos").value = S.pos ? nameOf(S.pos) : "";
    $("#mixnames").checked = S.names;
    $("#mixcount").textContent = `${Object.keys(S.links).length / 2} / ${doorIds.length / 2} passages notés`;
    const scroll = $("#mixmain").scrollTop;
    drawMain();
    $("#mixmain").scrollTop = scroll;
    drawSide();
    sizeMix();
  }

  // la carte suit : la prochaine porte à prendre, sinon la destination
  function go(next) {
    const from = here();
    goal = next; sel = null; choosing = false;
    path = route(goal.test);
    const step = path?.find(s => onMap(s.door || s.blue));
    const at = (step && (step.door || step.blue)) || (path?.length === 0 && S.pos && locate(S.pos)) || (goal.at && locate(goal.at));
    if (at) S.view = onMap(at);
    if (S.view !== from.view) remember(from);
    keep(); draw();
  }
  const goTo = (region, name) => go({ name, at: region, test: r => r === region });
  $("#mixgoal").addEventListener("change", e => {
    if (!e.target.value.trim()) { goal = null; return draw(); }
    const hit = findPlace(e.target.value);
    if (hit) { e.target.value = hit[0]; goTo(hit[1], hit[0]); }
  });
  $("#mixpos").addEventListener("change", e => {
    const hit = findPlace(e.target.value);
    if (!hit && e.target.value.trim()) return;
    S.pos = hit ? hit[1] : ""; S.at = "";
    if (hit) e.target.value = hit[0];
    sel = null; choosing = false;
    const at = S.pos && locate(S.pos);
    if (at) S.view = onMap(at);
    keep();
    if (goal) go(goal); else draw();
  });
  // un clic dans un champ le sélectionne au complet : on retape directement, la liste s'ouvre en entier
  for (const field of [$("#mixpos"), $("#mixgoal")]) {
    field.addEventListener("keydown", e => e.stopPropagation());
    field.addEventListener("focus", () => field.select());
  }
  $("#mixnear").addEventListener("click", () => { $("#mixgoal").value = ""; go({ name: "la porte inconnue la plus proche", at: null,
    test: region => doorIds.some(id => !isRoom(id) && DOORS[id].f === region && !S.links[id]) }); });
  $("#mixnames").addEventListener("change", e => { S.names = e.target.checked; keep(); draw(); });
  $("#mixreset").addEventListener("click", async () => {
    const text = "Effacer toutes les entrées et les notes Mixpool ? Le reste du tracker est gardé.";
    if (!await (typeof askConfirm === "function" ? askConfirm(text) : confirm(text))) return;
    S.links = {}; S.ones = {}; S.notes = {}; S.pos = ""; history.length = 0; sel = null; goal = null; $("#mixgoal").value = ""; keep(); draw();
  });
  // ---------- ouvrir / fermer : Mixpool prend la place de la carte, avec ses réglages de placement ----------
  const openBtn = document.getElementById("togglemix"), mapBtn = document.getElementById("togglemap");
  const mapShown = () => localStorage.getItem("willxtracker.ootr.showmap") !== "0";
  // « Carte − % + », « Place » et le verrou de la carte sont déplacés ici, puis remis à leur place
  const bar = view.querySelector("#mapbar");
  const controls = [view.querySelector("[data-size]").parentElement, view.querySelector('[data-pref="dock"]').parentElement, view.querySelector("#maplock")];
  const after = bar.querySelector("#optbtn");
  function setOpen(on) {
    S.open = on; keep();
    view.classList.toggle("mix", on);
    openBtn.classList.toggle("active", on);
    mapBtn.classList.toggle("active", !on && mapShown());
    if (on) $("#mixplace").append(...controls); else after.after(...controls);
    section.style.display = on || mapShown() ? "" : "none";
    if (on) draw();
    updateLayout();
    if (on) updateLayout();   // la hauteur des boutons est connue : la carte prend la bonne taille
  }
  function isOpen() { return view.classList.contains("mix"); }
  $("#mixclose").addEventListener("click", () => setOpen(false));
  openBtn.addEventListener("click", e => { e.stopPropagation(); setOpen(!isOpen()); });
  // « Carte » pendant que Mixpool est affiché : retour à la carte des checks
  mapBtn.addEventListener("click", e => {
    if (!isOpen()) return;
    if (mapShown()) e.stopImmediatePropagation();
    setOpen(false);
  }, true);
  window.OOTR_MIX = { draw, route, link, state: S, open: () => setOpen(true), close: () => setOpen(false) };
  if (S.open) setOpen(true);
})();
