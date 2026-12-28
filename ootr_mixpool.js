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
  const AREAS = [...new Set(Object.values(DOORS).map(d => d.a).filter(Boolean))];
  const ORDER = OOTDATA.maps.map(m => m.id).filter(id => AREAS.includes(id));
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
  const isInside = id => !DOORS[id].a && !DATA.zone[DOORS[id].f];
  const isDungeon = id => !DOORS[id].a && !isInside(id);

  // ---------- noms ----------
  // porte : l'endroit où on est, puis où elle menait dans le jeu d'origine
  const doorName = id => { const d = DOORS[id]; return `${d.a || d.f} → ${d.t}`; };
  // arrivée par une porte : on se retrouve juste à côté d'elle
  const arrival = id => { const d = DOORS[id]; return d.a ? `${d.a} (devant ${d.t})` : `Dans ${d.f}`; };
  const shortArrival = id => { const d = DOORS[id]; return (d.a || d.f).replace(/^(KF|Kak|GC|ZD|ZR|LH|HF|LLR|DMT|DMC|GV|GF|SFM|LW|Market|Graveyard) (?=.{4})/, "").replace(/ (Lobby|Beginning|Boss Room|Entryway)$/, ""); };
  const colorOf = id => { const d = DOORS[id], r = DOORS[d.r]; return d.a && d.k !== "Overworld" ? COLORS.Overworld : COLORS[r.k] || COLORS[d.k]; };

  // ---------- liaisons ----------
  function unlink(id) { const other = S.links[id]; if (!other) return; delete S.links[id]; delete S.links[other]; }
  function link(id, other) { unlink(id); unlink(other); S.links[id] = other; S.links[other] = id; keep(); }
  const note = region => S.notes[region] || "";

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
    for (const id of doorIds) if (S.links[id]) (byFrom[DOORS[id].f] ||= []).push(id);
    while (queue.length) {
      queue.sort((a, b) => b.cost - a.cost);
      const { region, cost, path } = queue.pop();
      if (cost > best.get(region)) continue;
      if (goal(region)) return path;
      for (const next of DATA.walk[region] || []) push(next, cost + 1, path);
      for (const id of byFrom[region] || []) push(DOORS[S.links[id]].f, cost + 100, [...path, { door: id, to: S.links[id] }]);
      for (const one of ONES) if (one.f === region && S.ones[one.id] && (one.k === "owl" || one.k === "stream"))
        push(DOORS[S.ones[one.id]].f, cost + 100, [...path, { one, to: S.ones[one.id] }]);
    }
    return null;
  }

  // ---------- page ----------
  const style = document.createElement("style");
  style.textContent = `
    #mixpool { position: fixed; inset: 0; z-index: 900; display: none; flex-direction: column; background: #101014; color: #eee; font: 13px "Segoe UI", sans-serif; }
    #mixpool.open { display: flex; }
    #mixpool button, #mixpool select, #mixpool input, #mixpool textarea { background: #2a2a30; color: #eee; border: 1px solid #555; border-radius: 4px; font: inherit; padding: 3px 7px; }
    #mixpool button { cursor: pointer; } #mixpool button.active { background: #2f6f4a; border-color: #6c9; }
    #mixhead, #mixtabs { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px 8px 0; }
    #mixhead b.title { font-size: 16px; margin-right: 6px; }
    #mixbody { flex: 1; min-height: 0; display: flex; gap: 8px; padding: 8px; }
    #mixmain { flex: 1 1 0; min-width: 0; overflow: auto; }
    #mixmap { position: relative; margin: 0 auto; container-type: inline-size; }
    #mixmap img { display: block; width: 100%; border-radius: 6px; }
    #mixside { width: 330px; flex: none; overflow: auto; background: #17171c; border: 1px solid #444; border-radius: 6px; padding: 8px; }
    #mixside h4 { margin: 10px 0 4px; font-size: 13px; color: #ffd778; } #mixside h4:first-child { margin-top: 0; }
    #mixside input, #mixside textarea { width: 100%; box-sizing: border-box; }
    .mixsq { position: absolute; transform: translate(-50%, -50%); width: 18px; height: 18px; box-sizing: border-box; padding: 0 !important;
      border: 2px solid #000 !important; border-radius: 4px !important; font: bold 11px/13px "Segoe UI", sans-serif !important; }
    #mixpool .mixsq { background: #eee; color: #000; }
    #mixpool .mixsq.sel { outline: 3px solid #fff; z-index: 3; }
    #mixpool .mixsq.way { outline: 3px solid #ffd21c; box-shadow: 0 0 8px 3px #ffd21c; z-index: 2; }
    .mixsq.noted::after { content: "★"; position: absolute; top: -11px; right: -9px; color: #ffd21c; font-size: 13px; text-shadow: 0 0 2px #000; }
    .mixsq span { position: absolute; top: 100%; left: 50%; transform: translateX(-50%); white-space: nowrap; font: bold 11px/13px "Segoe UI", sans-serif;
      color: #fff; background: #000c; border-radius: 3px; padding: 0 3px; pointer-events: none; }
    .mixrow { display: flex; gap: 6px; align-items: center; padding: 2px 4px; border-radius: 4px; cursor: pointer; }
    .mixrow:hover { background: #ffffff18; } .mixrow.sel { background: #2f6f4a; }
    .mixrow i { flex: none; width: 11px; height: 11px; border-radius: 3px; border: 1px solid #000; background: #eee; }
    .mixrow small { margin-left: auto; text-align: right; color: #aaa; }
    .mixgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2px 14px; }
    .mixgrid h4 { grid-column: 1 / -1; margin: 8px 0 2px; color: #ffd778; }
    @media (max-width: 800px) { #mixbody { flex-direction: column; } #mixside { width: auto; max-height: 45%; } }`;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.id = "mixpool";
  root.innerHTML = `<div id="mixhead"><b class="title">Mixpool</b>
      <label>Je suis <select id="mixpos"></select></label>
      <label>Aller à <input id="mixgoal" list="mixplaces" placeholder="Chercher un endroit…" autocomplete="off"></label><datalist id="mixplaces"></datalist>
      <button id="mixnear" title="Chemin vers la porte pas encore visitée la plus proche">Porte inconnue la plus proche</button>
      <label><input type="checkbox" id="mixnames"> Noms</label>
      <span id="mixcount"></span>
      <button id="mixreset">Reset Mixpool</button> <button id="mixclose">✕ Fermer</button></div>
    <div id="mixtabs"></div>
    <div id="mixbody"><div id="mixmain"></div><div id="mixside"></div></div>`;
  document.body.appendChild(root);
  const $ = s => root.querySelector(s);
  root.addEventListener("click", e => e.stopPropagation());
  root.addEventListener("wheel", e => e.stopPropagation());

  let sel = null, choosing = false, path = null, goalName = "";

  // endroits : chaque côté de porte est un endroit où l'on peut arriver
  const places = new Map();
  for (const id of doorIds) {
    const region = DOORS[id].f;
    if (!places.has(region)) places.set(region, DOORS[id].a && DOORS[id].a !== region ? `${region} (${DOORS[id].a})` : region);
  }
  for (const [region, name] of [...places].sort((a, b) => a[1].localeCompare(b[1]))) {
    $("#mixplaces").appendChild(new Option(name, name));
    $("#mixpos").appendChild(new Option(name, region));
  }
  $("#mixpos").prepend(new Option("— je ne sais pas —", ""));

  const doorsOf = view => doorIds.filter(id => view === "inside" ? isInside(id) : view === "dungeon" ? isDungeon(id) : DOORS[id].a === view);
  const onWay = id => !!path && path.some(s => s.door === id);
  function select(id) { sel = id; choosing = false; draw(); }
  function show(view) { S.view = view; keep(); draw(); }
  function showDoor(id) { const d = DOORS[id]; S.view = d.a || (isInside(id) ? "inside" : "dungeon"); keep(); select(id); }
  function pick(id) {
    if (choosing && sel && id !== sel) {
      if (ONES.some(o => o.id === sel)) { S.ones[sel] = id; keep(); }
      else link(sel, id);
      S.pos = DOORS[id].f; choosing = false; path = null;   // on vient de passer la porte : on est de l'autre côté
      return showDoor(id);
    }
    select(id);
  }

  function square(id) {
    const d = DOORS[id], to = S.links[id], m = MAPS[d.a], el = document.createElement("button");
    el.type = "button";
    el.className = "mixsq" + (sel === id ? " sel" : "") + (onWay(id) ? " way" : "") + (to && note(DOORS[to].f) ? " noted" : "");
    el.style.left = `${d.x / m.w * 100}%`; el.style.top = `${d.y / m.h * 100}%`;
    el.textContent = to ? "" : "?";
    if (to) el.style.background = colorOf(to);
    el.title = `${doorName(id)}\n${to ? "Mène à : " + arrival(to) : "Pas encore visitée"}`;
    if (to && S.names) { const t = document.createElement("span"); t.textContent = shortArrival(to); el.appendChild(t); }
    el.addEventListener("click", () => pick(id));
    el.addEventListener("contextmenu", e => { e.preventDefault(); unlink(id); keep(); path = null; select(id); });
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

  function drawMain() {
    const main = $("#mixmain"), view = S.view;
    main.replaceChildren();
    if (MAPS[view]) {
      const m = MAPS[view], box = document.createElement("div");
      box.id = "mixmap";
      box.style.aspectRatio = `${m.w} / ${m.h}`;
      box.style.maxWidth = `calc((100vh - 130px) * ${m.w / m.h})`;
      box.innerHTML = `<img alt="" src="items/ootr/map/${m.f}.jpg">`;
      doorsOf(view).forEach(id => box.appendChild(square(id)));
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
        if (view === "dungeon" && groupOf(id) !== group) grid.appendChild(heading((group = groupOf(id))));
        grid.appendChild(row(id, view === "inside" ? `${DOORS[id].f} (sortie)` : doorName(id)));
      }
    }
    main.appendChild(grid);
  }

  // liste de choix : les arrivées possibles, filtrées par ce qu'on tape
  function chooser(side) {
    const input = Object.assign(document.createElement("input"), { placeholder: "Où es-tu sorti ? (tape un nom)" });
    const list = document.createElement("div");
    const fill = () => {
      const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = doorIds.filter(id => id !== sel && words.every(w => `${arrival(id)} ${doorName(id)}`.toLowerCase().includes(w)))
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
    side.appendChild(heading(`Notes : ${region}`));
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
    if (goalName) {
      side.appendChild(heading(`Chemin vers ${goalName}`));
      if (!path) side.appendChild(line("Aucun chemin avec les entrées notées."));
      else if (!path.length) side.appendChild(line("Tu peux y aller à pied, sans passer de porte."));
      else path.forEach((step, i) => {
        const el = document.createElement("div");
        el.className = "mixrow";
        const what = step.one ? ONE_NAMES[step.one.n] || step.one.n : doorName(step.door);
        el.innerHTML = `<b>${i + 1}.</b><span>${esc(what)}<br><small>↳ ${esc(arrival(step.to))}</small></span>`;
        el.addEventListener("click", () => step.door ? showDoor(step.door) : (S.view = "one", select(step.one.id)));
        side.appendChild(el);
      });
      side.appendChild(button("Effacer le chemin", () => { path = null; goalName = ""; $("#mixgoal").value = ""; draw(); }));
    }
    const one = ONES.find(o => o.id === sel);
    if (one) {
      side.appendChild(heading(ONE_NAMES[one.n] || one.n));
      const to = S.ones[one.id];
      if (to) {
        side.append(line(`Mène à : ${arrival(to)}`), button("J'y suis", () => { S.pos = DOORS[to].f; path = null; showDoor(to); }),
          button("Effacer", () => { delete S.ones[one.id]; keep(); path = null; draw(); }));
        noteBox(side, DOORS[to].f);
      } else chooser(side);
    } else if (sel) {
      const d = DOORS[sel], to = S.links[sel];
      side.appendChild(heading(`Porte : ${doorName(sel)}`));
      if (to) {
        side.append(line(`Mène à : ${arrival(to)}`), button("J'y vais", () => { S.pos = DOORS[to].f; path = null; showDoor(to); }),
          button("Je suis ici", () => { S.pos = d.f; path = null; draw(); }), button("Effacer", () => { unlink(sel); keep(); path = null; draw(); }));
        noteBox(side, DOORS[to].f);
      } else {
        side.append(button("Je suis ici", () => { S.pos = d.f; path = null; draw(); }),
          button("Pas mélangée (normale)", () => { choosing = true; pick(d.r); }));
        chooser(side);
      }
    }
    if (S.pos) {
      const near = reach(S.pos), here = doorIds.filter(id => near.has(DOORS[id].f));
      side.appendChild(heading(`Portes à pied d'ici (${here.filter(id => !S.links[id]).length} inconnues)`));
      here.sort((a, b) => !S.links[a] - !S.links[b]).forEach(id => {
        side.appendChild(row(id, doorName(id), showDoor));
      });
    } else if (!sel && !goalName) side.appendChild(line("Clique une porte « ? » quand tu la prends, puis indique où tu es sorti."));
  }

  function draw() {
    const tabs = $("#mixtabs");
    tabs.replaceChildren(...[...ORDER, ...Object.keys(VIEWS)].map(view => {
      const list = view === "one" ? ONES.map(o => !!S.ones[o.id]) : doorsOf(view).map(id => !!S.links[id]);
      const b = button(`${VIEWS[view] || view} ${list.filter(Boolean).length}/${list.length}`, () => show(view));
      if (S.view === view) b.className = "active";
      return b;
    }));
    $("#mixpos").value = S.pos;
    $("#mixnames").checked = S.names;
    $("#mixcount").textContent = `${Object.keys(S.links).length / 2} / ${doorIds.length / 2} passages notés`;
    const scroll = $("#mixmain").scrollTop;
    drawMain();
    $("#mixmain").scrollTop = scroll;
    drawSide();
  }

  function go(goal, name) { goalName = name; path = route(goal); sel = null; choosing = false; draw(); }
  $("#mixgoal").addEventListener("change", e => {
    const text = e.target.value.trim().toLowerCase();
    if (!text) { path = null; goalName = ""; return draw(); }
    const hit = [...places].find(([, n]) => n.toLowerCase() === text) || [...places].find(([, n]) => n.toLowerCase().includes(text));
    if (hit) go(region => region === hit[0], hit[1]);
  });
  $("#mixgoal").addEventListener("keydown", e => e.stopPropagation());
  $("#mixnear").addEventListener("click", () => {
    const unknown = new Set(doorIds.filter(id => !S.links[id]).map(id => DOORS[id].f));
    go(region => unknown.has(region), "la porte inconnue la plus proche");
  });
  $("#mixpos").addEventListener("change", e => { S.pos = e.target.value; keep(); path = null; goalName = ""; draw(); });
  $("#mixnames").addEventListener("change", e => { S.names = e.target.checked; keep(); draw(); });
  $("#mixreset").addEventListener("click", async () => {
    const text = "Effacer toutes les entrées et les notes Mixpool ? Le reste du tracker est gardé.";
    if (!await (typeof askConfirm === "function" ? askConfirm(text) : confirm(text))) return;
    S.links = {}; S.ones = {}; S.notes = {}; S.pos = ""; sel = null; path = null; goalName = ""; keep(); draw();
  });
  const close = () => root.classList.remove("open");
  $("#mixclose").addEventListener("click", close);
  const openBtn = document.getElementById("togglemix");
  openBtn?.addEventListener("click", e => { e.stopPropagation(); root.classList.add("open"); draw(); });
  window.OOTR_MIX = { draw, route, link, state: S, open: () => openBtn.click() };
})();
