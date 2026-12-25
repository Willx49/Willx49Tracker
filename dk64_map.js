// Carte de DK64 : cartes et emplacements de dk64pt (UmedMuzl, MIT) ; un clic sur un point ouvre ses checks.
// Utilise `state`, `save` de la page et DK64_LOGIC.solve.
(() => {
  const DATA = window.DK64_MAP_DATA;
  const SHOW_KEY = "willxtracker.dk64.map", AT_KEY = "willxtracker.dk64.mapat", OPT_KEY = "willxtracker.dk64.mapopts";
  let options = { keepers: false };
  try { Object.assign(options, JSON.parse(localStorage.getItem(OPT_KEY))); } catch {}

  // ---------- Ce que le tracker possède, avec les noms de la logique ----------
  const CODES = {
    donkey: "dk_kong", diddy: "diddy_kong", lanky: "lanky_kong", tiny: "tiny_kong", chunky: "chunky_kong",
    grab: "dk_move", blast: "dk_pad", strong: "dk_barrel", charge: "diddy_move", spring: "diddy_pad", rocket: "diddy_barrel",
    orangstand: "lanky_move", balloon: "lanky_pad", sprint: "lanky_barrel", twirl: "tiny_move", port: "tiny_pad", mini: "tiny_barrel",
    punch: "chunky_move", gone: "chunky_pad", big: "chunky_barrel", coconut: "dk_gun", peanuts: "diddy_gun", grape: "lanky_gun",
    feather: "tiny_gun", pineapple: "chunky_gun", bongos: "dk_instrument", guitar: "diddy_instrument", trombone: "lanky_instrument",
    sax: "tiny_instrument", triangle: "chunky_instrument", vine: "vines", dive: "diving", oranges: "oranges", barrel: "barrels",
    climb: "climbing", camera: "fairy_camera", shockwave: "shockwave", sniper: "sniper_scope", homing: "homing_ammo",
    nintendo: "nintendo_coin", rareware: "rareware_coin", slam: "prog_slam", bean: "bean", pearl: "total_pearls",
    cranky: "cranky_keeper", funky: "funky_keeper", candy: "candy_keeper", snide: "snide_keeper", medals: "total_medals",
    fairies: "total_fairies", dkbp: "dk_total_bps", diddybp: "diddy_total_bps", lankybp: "lanky_total_bps",
    tinybp: "tiny_total_bps", chunkybp: "chunky_total_bps", gb: "total_gbs", crowns: "total_crowns", rainbow: "total_rainbow_coins",
    cannons: "ap_cannons", day: "ap_day", night: "ap_night",   // sans case : reçus d'Archipelago
  };
  for (let n = 1; n <= 8; n++) CODES["k" + n] = "key" + n;
  const count = code => state[CODES[code]] || 0;

  // ---------- Affichage ----------
  const style = document.createElement("style");
  style.textContent = `
    #mappanel { display: none; flex: 1; min-width: 320px; max-width: 1100px; padding: 6px; font-size: 13px; }
    body.withmap #mappanel { display: block; }
    #mappanel label { margin-right: 10px; white-space: nowrap; cursor: pointer; }
    #mapnav { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; }
    #mapnav button, #mapnav select { background: #2a2a2a; color: #eee; border: 1px solid #555; border-radius: 4px; cursor: pointer; font: inherit; padding: 2px 8px; }
    .mapbox { position: relative; margin: 6px auto 0; width: 100%; max-width: max(360px, calc((100vh - 170px) * var(--ratio, 1))); border: 2px solid #555; border-radius: 6px; overflow: hidden; }
    .mapbox img { display: block; width: 100%; }
    .mark { position: absolute; transform: translate(-50%, -50%) scale(var(--dot, 1)); min-width: 16px; height: 16px; padding: 0 2px; border-radius: 4px; border: 2px solid #000;
      font: bold 10px/12px "Segoe UI", sans-serif; text-align: center; color: #000; cursor: pointer; }
    .mark.all { background: #3ddc4a; } .mark.some { background: #ffb21c; } .mark.none { background: #e0453a; color: #fff; }
    .mark.done { background: #777; opacity: .55; } .mark.sel { outline: 3px solid #fff; z-index: 2; }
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
    <label><input type="checkbox" id="keepers"> <span>Commerçants mélangés</span></label></div>
    <small id="mapnote"></small>
    <div id="maps"><div class="mapbox"><img alt=""></div></div><div id="checks"></div>`;
  const names = panel.querySelector("#mapname"), box = panel.querySelector(".mapbox"), img = box.querySelector("img");
  for (const [id, title] of DATA.maps) names.appendChild(new Option(title, id));
  const keepers = panel.querySelector("#keepers");
  keepers.checked = options.keepers;
  keepers.addEventListener("change", () => { options.keepers = keepers.checked; localStorage.setItem(OPT_KEY, JSON.stringify(options)); refresh(); });
  img.addEventListener("load", () => box.style.setProperty("--ratio", img.naturalWidth / img.naturalHeight));

  let current = null, selected = null, solved = null;
  const done = id => !!state["done_" + id];
  const open = id => !!solved && solved.accessible(id);
  // connecté à Archipelago, la carte ne montre que les checks de la seed
  let inSeed = null;
  const shown = p => (inSeed ? p.s.filter(([id]) => inSeed.has(id)) : p.s);
  const checksOf = map => [...new Set(DATA.points.filter(p => p.m === map).flatMap(p => shown(p).map(c => c[0])))];
  function goTo(map) {
    current = DATA.maps.some(m => m[0] === map) ? map : DATA.maps[0][0];
    selected = null;
    names.value = current;
    img.src = `items/dk64/maps/${current}.jpg`;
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
    draw();
  }
  function draw() {
    inSeed = state.ap?.checks?.length ? new Set(state.ap.checks) : null;
    const note = panel.querySelector("#mapnote");
    note.textContent = state.ap ? "Logique du randomizer avec les réglages de la seed Archipelago."
      : "Logique du randomizer avec les réglages par défaut : sans glitches, entrées dans l'ordre, B. Lockers et bananes de Troff 'n' Scoff ignorés.";
    keepers.disabled = !!state.ap?.keepers;
    keepers.checked = options.keepers || !!state.ap?.keepers;
    for (const mark of box.querySelectorAll(".mark")) {
      const p = mark.point, checks = shown(p), left = checks.filter(([id]) => !done(id)), ok = left.filter(([id]) => open(id)).length;
      mark.hidden = !checks.length;
      mark.className = "mark " + (!left.length ? "done" : !ok ? "none" : ok === left.length ? "all" : "some") + (p === selected ? " sel" : "");
      mark.textContent = left.length ? (checks.length > 1 ? ok || left.length : "") : "✔";
      mark.title = `${p.n} : ${ok} / ${left.length}`;
    }
    // dans la liste des cartes : combien de checks sont faisables maintenant
    [...names.options].forEach((o, i) => {
      const left = checksOf(o.value).filter(id => !done(id));
      o.textContent = `${DATA.maps[i][1]} (${left.filter(open).length} / ${left.length})`;
    });
    const list = panel.querySelector("#checks");
    list.replaceChildren();
    if (!selected) return;
    const head = document.createElement("h4");
    head.innerHTML = `<span></span><button type="button">✕</button>`;
    head.querySelector("span").textContent = selected.n;
    head.querySelector("button").addEventListener("click", () => { selected = null; draw(); });
    list.appendChild(head);
    for (const [id, label] of shown(selected)) {
      const line = document.createElement("div");
      line.className = "chkline " + (done(id) ? "done" : open(id) ? "yes" : "no");
      line.textContent = label;
      line.addEventListener("click", () => { if (done(id)) delete state["done_" + id]; else state["done_" + id] = 1; save(); });
      list.appendChild(line);
    }
  }
  names.addEventListener("change", () => goTo(names.value));
  panel.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => {
    const n = DATA.maps.length;
    goTo(DATA.maps[(DATA.maps.findIndex(m => m[0] === current) + Number(b.dataset.step) + n) % n][0]);
  }));

  let timer = null;
  function refresh() {
    clearTimeout(timer);
    if (!document.body.classList.contains("withmap")) return;
    timer = setTimeout(() => { solved = DK64_LOGIC.solve(count, { keepers: options.keepers, seed: state.ap }); draw(); }, 80);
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

  // ---------- Auto-tracking : drapeaux permanents du jeu (0x7ECEA8), à la position 0x29 du relevé ----------
  // Ne coche qu'à l'apparition d'un drapeau et ne décoche jamais : un check décoché à la main reste décoché.
  let flagged = new Set();
  function applyFlags(hex) {
    let changed = false;
    for (const [id, flag] of Object.entries(DATA.flags)) {
      if (flagged.has(id) || !((parseInt(hex.substr((0x29 + (flag >> 3)) * 2, 2), 16) >> (flag & 7)) & 1)) continue;
      flagged.add(id);
      if (!done(id)) { state["done_" + id] = 1; changed = true; }
    }
    if (changed) save();
  }

  window.DK64_MAP = { refresh, applyFlags, resetFlags: () => { flagged = new Set(); }, count };
  goTo(localStorage.getItem(AT_KEY));
  show(localStorage.getItem(SHOW_KEY) === "1");
})();
