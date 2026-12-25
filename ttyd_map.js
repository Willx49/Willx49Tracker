// Cartes de TTYD (pack PopTracker ttyd_ap) : un clic sur un point ouvre ses checks.
// Utilise `state`, `save` de la page, TTYD_DATA et TTYD_LOGIC.
(() => {
  const DATA = window.TTYD_DATA;
  const SHOW_KEY = "willxtracker.ttyd.map", AT_KEY = "willxtracker.ttyd.mapat", FOLLOW_KEY = "willxtracker.ttyd.follow";
  const byId = new Map(DATA.locations.map(l => [l.i, l]));
  const short = n => n.slice(n.indexOf(": ") + 1).trim();
  const area = n => (n.includes(": ") ? n.slice(0, n.indexOf(": ")) : n);
  const count = name => state[ITEM_ID(name)] || 0;

  const style = document.createElement("style");
  style.textContent = `
    #mappanel { display: none; flex: 1; min-width: 320px; max-width: 1100px; padding: 6px; font-size: 13px; }
    body.withmap #mappanel { display: block; }
    #mappanel label { margin-right: 10px; white-space: nowrap; cursor: pointer; }
    #mapnav { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
    #mapnav button, #mapnav select { background: #2a2a2a; color: #eee; border: 1px solid #555; border-radius: 4px; cursor: pointer; font: inherit; padding: 2px 8px; }
    .mapbox { position: relative; margin: 6px auto 0; width: 100%; max-width: max(360px, calc((100vh - 170px) * var(--ratio, 1))); border: 2px solid #555; border-radius: 6px; overflow: hidden; }
    .mapbox img { display: block; width: 100%; }
    .mark { position: absolute; transform: translate(-50%, -50%) scale(var(--dot, 1)); min-width: 14px; height: 14px; padding: 0 1px; border-radius: 4px; border: 2px solid #000;
      font: bold 9px/10px "Segoe UI", sans-serif; text-align: center; color: #000; cursor: pointer; }
    .mark.all { background: #3ddc4a; } .mark.some { background: #ffb21c; } .mark.none { background: #e0453a; color: #fff; }
    .mark.done { background: #777; opacity: .55; } .mark.sel { outline: 3px solid #fff; z-index: 2; }
    .here { position: absolute; transform: translate(-50%, -50%) scale(var(--dot, 1)); width: 16px; height: 16px; box-sizing: border-box;
      background: #1e6bff; border: 3px solid #fff; border-radius: 2px; box-shadow: 0 0 0 2px #000, 0 0 8px 4px #1e6bff; z-index: 3; pointer-events: none; }
    #checks { position: sticky; bottom: 0; max-height: 45vh; overflow: auto; margin-top: 6px; background: #151515; border: 1px solid #555; border-radius: 6px; padding: 6px 8px; }
    #checks:empty { display: none; }
    #checks h4 { margin: 0 0 4px; display: flex; justify-content: space-between; gap: 8px; }
    #checks button { background: #2a2a2a; color: #eee; border: 1px solid #555; border-radius: 4px; cursor: pointer; }
    #checks div.chkline { padding: 1px 0; cursor: pointer; } #checks div.chkline:hover { background: #ffffff18; }
    .chkline.yes { color: #5dff5d; } .chkline.no { color: #ff7b70; } .chkline.done { color: #888; text-decoration: line-through; }`;
  document.head.appendChild(style);

  const panel = document.getElementById("mappanel");
  panel.innerHTML = `<div id="mapbar"><span title="Taille de la carte dans la place qui lui reste">Carte <button type="button" data-size="-5">−</button> <b></b> <button type="button" data-size="5">+</button></span>
    <label>Place <select><option value="right">À droite</option><option value="left">À gauche</option><option value="top">En haut</option><option value="bottom">En bas</option></select></label>
    <button type="button" id="maplock" title="Verrouiller la taille et la place de la carte"></button></div>
    <div id="mapnav"><button type="button" data-step="-1" title="Carte précédente">◀</button> <select id="mapname"></select> <button type="button" data-step="1" title="Carte suivante">▶</button>
    <label title="Connecté à Archipelago, la carte suit la salle où tu es"><input type="checkbox" id="follow"> <span>Suivre Mario</span></label></div>
    <small id="mapnote"></small>
    <div id="maps"><div class="mapbox"><img alt=""></div></div><div id="checks"></div>`;
  const names = panel.querySelector("#mapname"), box = panel.querySelector(".mapbox"), img = box.querySelector("img");
  for (const [id, title] of DATA.maps) names.appendChild(new Option(title, id));
  const follow = panel.querySelector("#follow");
  follow.checked = localStorage.getItem(FOLLOW_KEY) !== "0";
  follow.addEventListener("change", () => { localStorage.setItem(FOLLOW_KEY, follow.checked ? "1" : "0"); if (follow.checked && lastRoom) room(lastRoom); });
  img.addEventListener("load", () => window.TTYD_FIT?.());

  let current = null, selected = null, solved = null, present = null, lastRoom = "";
  const done = id => !!state["done_" + id];
  const open = id => !!solved && solved.open.has(id);
  // connecté à Archipelago : les checks de la seed. Sinon : tout sauf les tattles (option désactivée par défaut).
  const seedIds = () => new Set(state.ap?.checks?.length ? state.ap.checks : DATA.locations.filter(l => l.r !== "Tattlesanity").map(l => l.i));
  const shown = p => p.l.filter(id => !present || present.has(id));
  // ce que la seed laisse non mélangé n'est pas affiché (la logique, elle, continue d'en tenir compte)
  const VANILLA = {
    piece: s => s.piecesanity === 0, panel: s => s.piecesanity === 0 || s.piecesanity === 1, shine: s => s.shinesanity === 0,
    dazzle: s => s.dazzle_rewards === 1 || s.dazzle_rewards === 2, pit: s => s.pit_items === 0 || s.pit_items === 1,
    star: s => s.star_shuffle === 1, shop: s => s.vanillaShops,
  };
  const visibleIds = () => new Set([...seedIds()].filter(id => !(state.ap && VANILLA[byId.get(id)?.c]?.(state.ap))));
  const checksOf = map => [...new Set(DATA.points.filter(p => p.m === map).flatMap(shown))];

  function goTo(map) {
    current = DATA.maps.some(m => m[0] === map) ? map : DATA.maps[0][0];
    selected = null;
    names.value = current;
    img.src = `items/ttyd/maps/${current}.jpg`;
    box.querySelectorAll(".mark").forEach(m => m.remove());
    for (const p of DATA.points.filter(p => p.m === current)) {
      const mark = document.createElement("div");
      mark.className = "mark";
      mark.style.left = p.x + "%"; mark.style.top = p.y + "%";
      mark.addEventListener("click", () => { selected = selected === p ? null : p; draw(); });
      mark.point = p;
      box.appendChild(mark);
    }
    localStorage.setItem(AT_KEY, current);
    here();
    draw();
  }
  const GOALS = { 1: "battre la Reine des Ombres", 2: "chasse aux étoiles", 3: "battre Bonetail" };
  function note() {
    const s = state.ap;
    if (!s) return "Réglages par défaut de l'apworld. Connecte-toi à Archipelago pour suivre ta seed.";
    const stars = s.goal === 2 ? `${s.goal_stars} étoiles` : `porte : ${s.palace_stars} étoiles, objectif : ${s.goal_stars} étoiles`;
    return `Seed Archipelago · Objectif : ${GOALS[s.goal] || "?"} (${stars})` + (solved?.goal ? " · Objectif faisable !" : "");
  }
  function draw() {
    present = visibleIds();
    panel.querySelector("#mapnote").textContent = note();
    for (const mark of box.querySelectorAll(".mark")) {
      const p = mark.point, checks = shown(p), left = checks.filter(id => !done(id)), ok = left.filter(open).length;
      mark.hidden = !checks.length;
      mark.className = "mark " + (!left.length ? "done" : !ok ? "none" : ok === left.length ? "all" : "some") + (p === selected ? " sel" : "");
      mark.textContent = left.length ? (checks.length > 1 ? ok || left.length : "") : "✔";
      mark.title = `${[...new Set(checks.map(id => area(byId.get(id).n)))].join(" / ")} : ${ok} / ${left.length}`;
    }
    // dans la liste des cartes : combien de checks sont faisables maintenant
    [...names.options].forEach((o, i) => {
      const all = checksOf(o.value), left = all.filter(id => !done(id));
      o.hidden = !all.length;
      o.textContent = `${DATA.maps[i][1]} (${left.filter(open).length} / ${left.length})`;
    });
    const list = panel.querySelector("#checks");
    list.replaceChildren();
    if (!selected) return;
    const ids = shown(selected), places = [...new Set(ids.map(id => area(byId.get(id).n)))];
    const head = document.createElement("h4");
    head.innerHTML = `<span></span><button type="button">✕</button>`;
    head.querySelector("span").textContent = places.length === 1 ? places[0] : `${ids.length} checks`;
    head.querySelector("button").addEventListener("click", () => { selected = null; draw(); });
    list.appendChild(head);
    for (const id of ids) {
      const line = document.createElement("div"), name = byId.get(id).n;
      line.className = "chkline " + (done(id) ? "done" : open(id) ? "yes" : "no");
      line.textContent = places.length === 1 ? short(name) : name;
      line.addEventListener("click", () => { if (done(id)) delete state["done_" + id]; else state["done_" + id] = 1; save(); });
      list.appendChild(line);
    }
  }
  names.addEventListener("change", () => goTo(names.value));
  panel.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => {
    const list = DATA.maps.map(m => m[0]).filter(m => m === current || checksOf(m).length);
    goTo(list[(list.indexOf(current) + Number(b.dataset.step) + list.length) % list.length]);
  }));

  // carré bleu : la salle où est Mario, si elle est sur la carte affichée
  function here() {
    box.querySelectorAll(".here").forEach(m => m.remove());
    for (const [map, x, y] of DATA.pos?.[lastRoom.toLowerCase()] || []) {
      if (map !== current) continue;
      const square = document.createElement("div");
      square.className = "here";
      square.title = "Mario est ici";
      square.style.left = x + "%"; square.style.top = y + "%";
      box.appendChild(square);
    }
  }

  // salle du jeu (« gor_01 »), publiée par le client TTYD dans le stockage de la partie
  function room(code) {
    lastRoom = String(code);
    here();
    const m = lastRoom.match(/^([a-z]+)_(\d+)/i);
    if (!m || !follow.checked) return;
    const hit = DATA.rooms.find(([prefix, from, to]) => prefix === m[1] && +m[2] >= from && +m[2] <= to);
    if (hit && hit[3] !== current) goTo(hit[3]);
  }

  let timer = null;
  function refresh() {
    clearTimeout(timer);
    if (!document.body.classList.contains("withmap")) return;
    timer = setTimeout(() => { solved = TTYD_LOGIC.solve(count, state.ap, seedIds()); draw(); }, 80);
  }
  const button = document.getElementById("togglemap");
  function show(on) {
    document.body.classList.toggle("withmap", on);
    button.textContent = on ? "Carte : ON" : "Carte : OFF";
    button.classList.toggle("active", on);
    localStorage.setItem(SHOW_KEY, on ? "1" : "0");
    window.dispatchEvent(new Event("resize"));
    refresh();
  }
  button.addEventListener("click", () => show(!document.body.classList.contains("withmap")));

  window.TTYD_MAP = { refresh, room, goTo };
  goTo(localStorage.getItem(AT_KEY));
  show(localStorage.getItem(SHOW_KEY) === "1");
})();
