// Map-tracker OOTR : cartes et lieux (ootr_mapdata.js) et auto-tracking des checks depuis la mémoire N64 (BizHawk).
// Utilise les globales de ootr.html : state, save, appEl, fitToWindow, updateLayout.
(() => {
  const PREF = "willxtracker.ootr.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false, tab: "Overworld", follow: true, gs: true, cow: true, scrub: true, shop: true };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const CATS = [["gs", "Skulltulas"], ["cow", "Vaches"], ["scrub", "Scrubs"], ["shop", "Boutiques"]];
  const MAPS = Object.fromEntries(OOTDATA.maps.map(m => [m.id, m]));
  const CHECKS = OOTDATA.checks;

  // ----- Checks faits -----
  const done = () => (state.ootr_done ||= {});
  const left = id => !done()[id];
  const setDone = (id, on) => { if (on) done()[id] = 1; else delete done()[id]; };
  const shown = id => { const c = CHECKS[id].cat; return (!c || prefs[c]) && window.apSeed?.has(id) !== false; };

  // ----- Logique : objets cochés + réglages de la seed -----
  const CHOICES = [
    ["starting_age", "Âge de départ", [["child", "Enfant"], ["adult", "Adulte"]]],
    ["open_forest", "Forêt Kokiri", [["closed", "Fermée"], ["closed_deku", "Deku fermé seulement"], ["open", "Ouverte"]]],
    ["open_kakariko", "Porte de Kakariko", [["closed", "Fermée"], ["zelda", "Avec la lettre de Zelda"], ["open", "Ouverte"]]],
    ["open_door_of_time", "Porte du Temps", [["", "Fermée"], ["1", "Ouverte"]]],
    ["zora_fountain", "Fontaine Zora", [["closed", "Fermée"], ["adult", "Ouverte adulte"], ["open", "Ouverte"]]],
    ["gerudo_fortress", "Forteresse Gerudo", [["normal", "Normale"], ["fast", "1 charpentier"], ["open", "Ouverte"]]],
    ["bridge", "Pont arc-en-ciel", [["medallions", "Médaillons"], ["stones", "Pierres"], ["dungeons", "Récompenses"], ["tokens", "Skulltulas"], ["vanilla", "Vanilla"], ["open", "Ouvert"]]],
    ["shuffle_ganon_bosskey", "Clé du boss de Ganon", [["vanilla", "Normale"], ["medallions", "Médaillons"], ["stones", "Pierres"], ["dungeons", "Récompenses"], ["tokens", "Skulltulas"], ["remove", "Déjà donnée"]]],
  ];
  const NUMBERS = [["bridge_medallions", "Médaillons pour le pont", 6, 6], ["bridge_stones", "Pierres pour le pont", 3, 3],
    ["bridge_rewards", "Récompenses pour le pont", 9, 9], ["bridge_tokens", "Skulltulas pour le pont", 100, 100],
    ["ganon_bosskey_medallions", "Médaillons pour la clé", 6, 6], ["ganon_bosskey_stones", "Pierres pour la clé", 3, 3],
    ["ganon_bosskey_rewards", "Récompenses pour la clé", 9, 9], ["ganon_bosskey_tokens", "Skulltulas pour la clé", 100, 100]];
  const FLAGS = [["skip_zelda", "Zelda déjà rencontrée (Skip Child Zelda)"], ["plant_beans", "Haricots déjà plantés"], ["complete_mask_quest", "Quête des masques finie"],
    ["free_scarecrow", "Épouvantail gratuit"], ["blue_fire_arrows", "Flèches de feu bleu"], ["bombchus_in_logic", "Bombchus dans la logique"],
    ["skip_trials", "Épreuves de Ganon passées"]];
  const saved = () => (state.ootr_set ||= {});
  const choice = (id, list) => saved()[id] ?? list[0][0];
  const number = n => saved()[n[0]] ?? n[2];
  function settings() {
    const set = { shuffle_child_trade: "vanilla", lacs_condition: "vanilla", hints: "none", damage_multiplier: "normal", deadly_bonks: "none",
      big_poe_count: 10, chicken_count: 7, dungeon_shortcuts: [], shuffle_scrubs: "off", triforce_goal_per_world: 20,
      lacs_medallions: 6, lacs_stones: 3, lacs_rewards: 9, lacs_tokens: 100, lacs_hearts: 20, bridge_hearts: 20, ganon_bosskey_hearts: 20 };
    CHOICES.forEach(([id, , list]) => { set[id] = choice(id, list); });
    NUMBERS.forEach(n => { set[n[0]] = number(n); });
    FLAGS.forEach(([id]) => { set[id] = !!saved()[id]; });
    set.open_door_of_time = !!set.open_door_of_time;
    if (set.skip_zelda) set.shuffle_child_trade = "skip_child_zelda";
    set.skipped_trials = Object.fromEntries(["Forest", "Fire", "Water", "Shadow", "Spirit", "Light"].map(t => [t, set.skip_trials]));
    return set;
  }
  // case du tracker -> nom de l'objet dans la logique
  const SIMPLE = { sword: "Kokiri_Sword", slingshot: "Slingshot", boomerang: "Boomerang", bow: "Bow", bombbag: "Bomb_Bag", hookshot: "Progressive_Hookshot",
    strength: "Progressive_Strength_Upgrade", scale: "Progressive_Scale", wallet: "Progressive_Wallet", ocarina: "Ocarina", lens: "Lens_of_Truth",
    hammer: "Megaton_Hammer", dins: "Dins_Fire", farore: "Farores_Wind", nayru: "Nayrus_Love", fire_arrow: "Fire_Arrows", ice_arrow: "Ice_Arrows",
    light_arrow: "Light_Arrows", dmagic: "Magic_Meter", iron: "Iron_Boots", hover: "Hover_Boots", mirror: "Mirror_Shield", gerudo: "Gerudo_Membership_Card",
    agony: "Stone_of_Agony", deku: "Deku_Shield", hylian: "Hylian_Shield", goron_tunic: "Goron_Tunic", zora_tunic: "Zora_Tunic", bombchu: "Bombchus",
    bottle: "Bottle", ruto_letter: "Rutos_Letter", beans: "Magic_Bean", gs: "Gold_Skulltula_Token",
    lullaby: "Zeldas_Lullaby", epona: "Eponas_Song", saria: "Sarias_Song", sun: "Suns_Song", time: "Song_of_Time", storms: "Song_of_Storms",
    minuet: "Minuet_of_Forest", bolero: "Bolero_of_Fire", serenade: "Serenade_of_Water", requiem: "Requiem_of_Spirit", nocturne: "Nocturne_of_Shadow", prelude: "Prelude_of_Light",
    kokiri: "Kokiri_Emerald", goron: "Goron_Ruby", zora: "Zora_Sapphire", forest_m: "Forest_Medallion", fire_m: "Fire_Medallion", water_m: "Water_Medallion",
    spirit_m: "Spirit_Medallion", shadow_m: "Shadow_Medallion", light_m: "Light_Medallion" };
  const KEYS = { forest: "Forest_Temple", fire: "Fire_Temple", water: "Water_Temple", spirit: "Spirit_Temple", shadow: "Shadow_Temple",
    botw: "Bottom_of_the_Well", gtg: "Gerudo_Training_Ground", fortress: "Thieves_Hideout", ganon: "Ganons_Castle" };
  const TRADE = ["Pocket_Egg", "Pocket_Cucco", "Cojiro", "Odd_Mushroom", "Odd_Potion", "Poachers_Saw", "Broken_Sword", "Prescription", "Eyeball_Frog", "Eyedrops", "Claim_Check"];
  function counts() {
    const c = {};
    Object.entries(SIMPLE).forEach(([id, name]) => { if (get(id) > 0) c[name] = get(id); });
    Object.entries(KEYS).forEach(([id, name]) => {
      if (get("sk_" + id) > 0) c["Small_Key_" + name] = get("sk_" + id);
      if (get("bk_" + id) > 0) c["Boss_Key_" + name] = 1;
    });
    const child = get("child_trade"), adult = get("adult_trade");
    if (child >= 1) c.Weird_Egg = 1;
    if (child >= 2) c.Chicken = 1;
    if (child >= 3 || saved().skip_zelda) c.Zeldas_Letter = 1;
    if (child >= 11) c.Mask_of_Truth = 1;
    TRADE.slice(0, adult).forEach(n => { c[n] = 1; });
    return c;
  }
  let now = new Set(), maybe = new Set(), stamp = "";
  function solve() {
    const c = counts(), set = settings(), s = JSON.stringify([c, set]);
    if (s === stamp) return;
    stamp = s;
    now = OOTEngine.solve(c, set, false);
    maybe = OOTEngine.solve(c, set, true);   // accessible avec plus de petites clés
  }
  const access = id => now.has(id) ? "yes" : maybe.has(id) ? "maybe" : "no";

  // ----- Affichage -----
  const style = document.createElement("style");
  style.textContent = `
    #map { padding: 6px; flex: 0 0 auto; overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; background: #141416; box-sizing: border-box; }
    body.unlocked section#map { outline: none; cursor: auto; }
    #app.strip, #app.strip.wide2 { display: flex; flex-wrap: wrap; width: calc(var(--base-w) * var(--strip-cols) + 1px); }
    #app.strip > header { flex: 0 0 100%; }
    #app.strip > section, #app.strip > section.side { flex: 0 0 var(--base-w); max-width: var(--base-w); width: var(--base-w); margin: 0; }
    #mapbar, #maptabs { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #map label { display: inline-flex; gap: 4px; align-items: center; }
    #map button, #map select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line, #555); border-radius: 4px; font: inherit; min-width: 26px; cursor: pointer; }
    #map button:disabled, #map select:disabled { opacity: .4; cursor: default; }
    #map button.active, #map select.active { background: var(--on, #2f7d46); border-color: var(--on-line, #5c5); }
    #worldmap { position: relative; margin: 0 auto; container-type: inline-size; }
    #worldmap > img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    #map .point { position: absolute; min-width: 0; padding: 0; border-radius: 0; border-style: solid; border-color: #000; transform: translate(-50%, -50%); }
    #map .point:hover { outline: 2px solid #fff; z-index: 2; }
    #map .point.yes { background: #17d417; }  #map .point.maybe { background: #f5d018; }  #map .point.no { background: #e02a2a; }  #map .point.empty { background: #7a7a7a; }
    #map [hidden] { display: none !important; }
    #mappop { position: fixed; z-index: 30; display: none; width: 340px; max-height: 60vh; overflow: auto; background: #151515f5; color: #fff; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .wwchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; color: #4cf04c; }
    #mappop .wwchk.maybe { color: #f5d018; }  #mappop .wwchk.no { color: #ff6a6a; }
    #mmopts { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; }
    #mmopts label { margin: 3px 12px 3px 0; }  #mmopts input[type=number] { width: 52px; }
    #mappop .wwchk:hover { background: #ffffff1c; }
    #mappop .wwchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const view = document.getElementById("mapview");
  const group = (g, label) => `<select data-group="${g}"><option value="">${label}</option>${OOTDATA.maps.filter(m => m.group === g).map(m => `<option value="${esc(m.id)}">${esc(m.id)}</option>`).join("")}</select>`;
  view.innerHTML = `<div id="mapbar">
    <button id="optbtn" title="Réglages de la seed, utilisés par la logique">Options de seed</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${[["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]].map(([v, t]) => `<option value="${v}"${v === prefs.dock ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <label title="Avec l'auto-tracking : la carte montre l'endroit où tu es"><input type="checkbox" data-opt="follow"${prefs.follow ? " checked" : ""}> Suivre le jeu</label>
    <b id="mapcount"></b></div>
    <div id="mmopts" hidden></div>
    <div id="maptabs"><button data-map="Overworld">Monde</button>${group("area", "Régions…")}${group("dungeon", "Donjons…")}
      ${CATS.map(([k, t]) => `<label><input type="checkbox" data-opt="${k}"${prefs[k] ? " checked" : ""}> ${t}</label>`).join("")}</div>
    <div id="worldmap"><img alt=""></div>`;
  const $ = s => view.querySelector(s);
  const world = $("#worldmap");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };
  const current = () => MAPS[prefs.tab] || MAPS.Overworld;

  const els = OOTDATA.points.filter(p => MAPS[p.m]).map(p => {
    const m = MAPS[p.m], size = p.s || m.size, el = document.createElement("button");
    el.className = "point";
    Object.assign(el.style, { left: `${p.x / m.w * 100}%`, top: `${p.y / m.h * 100}%`, width: `${size / m.w * 100}cqw`, height: `${size / m.w * 100}cqw`, borderWidth: `${m.border / m.w * 100}cqw` });
    el.addEventListener("click", e => {
      e.stopPropagation();
      if (checksOf(p).length > 1) { open = { p, el }; drawPop(); } else { closePop(); toggleAll(p); }
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });   // clic droit : fait / pas fait
    world.appendChild(el);
    return { p, el };
  });
  const checksOf = p => p.c.filter(shown);

  function showTab() {
    const m = current();
    $("#worldmap > img").src = `items/ootr/map/${m.f}.jpg`;
    world.style.aspectRatio = `${m.w} / ${m.h}`;
    $('[data-map="Overworld"]').classList.toggle("active", m.group === "world");
    view.querySelectorAll("[data-group]").forEach(s => { s.value = s.dataset.group === m.group ? m.id : ""; s.classList.toggle("active", s.dataset.group === m.group); });
  }
  function goto(id) { if (!MAPS[id]) return; prefs.tab = id; keep(); closePop(); showTab(); paint(); fitToWindow(); }
  $('[data-map="Overworld"]').addEventListener("click", e => { e.stopPropagation(); goto("Overworld"); });
  view.querySelectorAll("[data-group]").forEach(s => s.addEventListener("change", () => goto(s.value)));
  view.querySelectorAll("[data-opt]").forEach(box => box.addEventListener("change", () => { prefs[box.dataset.opt] = box.checked; keep(); closePop(); paint(); }));

  function toggleAll(p) {
    const list = checksOf(p), all = list.every(k => !left(k));
    list.forEach(k => setDone(k, !all));
    save(); paint();
  }

  function drawPop() {
    if (!open) return;
    const { p, el } = open, list = checksOf(p);
    const scroll = pop.scrollTop;
    pop.innerHTML = `<h5>${esc(p.n)}<span data-close>✕</span></h5>`
      + list.map((k, i) => `<div class="wwchk ${left(k) ? access(k) : "empty"}" data-i="${i}">${esc(k)}</div>`).join("")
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
    solve();
    const tab = current().id;
    els.forEach(({ p, el }) => {
      const list = checksOf(p);
      el.hidden = !list.length || p.m !== tab;
      if (el.hidden) return;
      const rest = list.filter(left), open = rest.filter(k => access(k) === "yes").length;
      el.className = `point ${!rest.length ? "empty" : open === rest.length ? "yes" : open || rest.some(k => access(k) === "maybe") ? "maybe" : "no"}`;
      el.title = list.length > 1 ? `${p.n} : ${rest.length}/${list.length} à faire` : list[0];
    });
    const all = Object.keys(CHECKS).filter(shown), made = all.filter(k => !left(k)).length;
    $("#mapcount").textContent = `${all.filter(k => left(k) && access(k) === "yes").length} faisables / ${all.length - made} restants`;
    drawPop();
  }
  document.addEventListener("click", closePop);

  // ----- Options de seed -----
  const optBox = $("#mmopts");
  function buildOptions() {
    optBox.innerHTML = CHOICES.map(([id, label, list]) => `<label>${label} <select data-set="${id}">${list.map(([v, t]) => `<option value="${v}"${choice(id, list) === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`).join("")
      + NUMBERS.map(n => `<label>${n[1]} <input type="number" data-set="${n[0]}" min="0" max="${n[3]}" value="${number(n)}"></label>`).join("")
      + FLAGS.map(([id, label]) => `<label><input type="checkbox" data-set="${id}"${saved()[id] ? " checked" : ""}> ${label}</label>`).join("");
  }
  optBox.addEventListener("change", e => {
    const id = e.target.dataset.set;
    if (!id) return;
    if (e.target.type === "checkbox") saved()[id] = e.target.checked ? 1 : 0;
    else if (e.target.type === "number") saved()[id] = Math.max(0, Math.min(+e.target.max, +e.target.value || 0));
    else saved()[id] = e.target.value;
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

  // ----- Auto-tracking : drapeaux de la sauvegarde + drapeaux de la salle en cours -----
  // ram (hexadécimal) : sauvegarde 0x0000-0x13FF, puis numéro de scène (2 o), interrupteurs, coffres, objets au sol (4 o chacun)
  const LIVE = 0x1400;
  function reader(hex) {
    const u = (a, n) => parseInt(hex.substr(a * 2, n * 2), 16) >>> 0;
    const bit = (v, b) => (v >>> b) & 1;
    const scene = u(LIVE, 2);
    const live = { swch: u(LIVE + 2, 4), chest: u(LIVE + 6, 4), collect: u(LIVE + 10, 4) };
    const flags = (s, off) => u(0xD4 + 0x1C * s + off, 4);
    const here = (s, v, b) => s === scene && bit(v, b);
    const ground = (s, b) => bit(flags(s, 0xC), b) || here(s, live.collect, b);
    const event = (row, b) => bit(u(0xED4 + 2 * row, 2), b);
    const F = {
      chest_check: (s, b) => bit(flags(s, 0), b) || here(s, live.chest, b),
      fire_arrows_check: (s, b) => F.chest_check(s, b),
      on_the_ground_check: ground,
      boss_item_check: s => ground(s, 0x1F),
      scrub_sanity_check: (s, b) => bit(flags(s, 0x10), b),
      cow_check: (s, b) => bit(flags(s, 0xC), b),
      great_fairy_magic_check: (s, b) => bit(flags(s, 4), b) || here(s, live.swch, b),
      bean_sale_check: (s, b) => bit(flags(s, 0xC), b),
      medigoron_check: (s, b) => bit(flags(s, 0xC), b),
      salesman_check: (s, b) => bit(flags(s, 0xC), b),
      skulltula_check: (s, b) => bit(u(0xE9C + (s + 3) - 2 * (s % 4), 1), b),
      shop_check: (shop, i) => bit(u(0x5B4, 4), shop * 4 + i),
      big_poe_bottle_check: () => u(0xEBC, 4) >= 1000,
      event_check: event,
      item_get_info_check: (o, b) => bit(u(0xEF0 + o, 1), b),
      info_table_check: (o, b) => bit(u(0xEF8 + o, 1), b),
      membership_card_check: () => [0, 1, 2, 3].every(b => event(9, b)),
      fishing_check: adult => bit(u(0xEC0, 4), adult === "true" ? 11 : 10),
      big_goron_sword_check: () => bit(u(0x70, 4), 8),
    };
    return { scene, F };
  }
  // numéro de scène du jeu -> carte
  const SCENES = { 0: "Deku Tree", 1: "Dodongo's Cavern", 2: "Jabu Jabu's Belly", 3: "Forest Temple", 4: "Fire Temple", 5: "Water Temple",
    6: "Spirit Temple", 7: "Shadow Temple", 8: "Bottom of the Well", 9: "Ice Cavern", 10: "Ganon's Castle", 11: "Gerudo Training Ground",
    12: "Gerudo Fortress", 13: "Ganon's Castle", 17: "Deku Tree", 18: "Dodongo's Cavern", 19: "Jabu Jabu's Belly", 20: "Forest Temple",
    21: "Fire Temple", 22: "Water Temple", 23: "Spirit Temple", 24: "Shadow Temple", 67: "Temple of Time", 72: "Dampe Race",
    81: "Hyrule Field", 82: "Kakariko Village", 83: "Graveyard", 84: "Zora's River", 85: "Kokiri Forest", 86: "Sacred Forest Meadow",
    87: "Lake Hylia", 88: "Zora's Domain", 89: "Zora's Fountain", 90: "Gerudo Valley", 91: "Lost Woods", 92: "Desert Colossus",
    93: "Gerudo Fortress", 94: "Haunted Wasteland", 95: "Hyrule Castle", 96: "Death Mountain Trail", 97: "Death Mountain Crater",
    98: "Goron City", 99: "Lon Lon Ranch", 100: "Outside Ganon's Castle" };
  let last = {}, lastScene = -1;
  // appelé par l'auto-tracking de ootr.html : ne coche qu'à l'apparition d'un drapeau, ne décoche jamais
  window.apRepaint = () => { closePop(); paint(); };
  window.OOTMap = {
    reset() { last = {}; lastScene = -1; },
    apply(hex) {
      if (hex.length < (LIVE + 14) * 2) return false;   // ancien script Lua : objets seulement
      const { scene, F } = reader(hex);
      let changed = false;
      Object.entries(CHECKS).forEach(([id, c]) => {
        const on = c.f.some(([fn, ...args]) => F[fn] && F[fn](...args)) ? 1 : 0;
        if (on && !last[id] && left(id)) { setDone(id, true); changed = true; }
        last[id] = on;
      });
      if (changed) { save(); paint(); }
      if (scene !== lastScene) { lastScene = scene; if (prefs.follow && SCENES[scene] && SCENES[scene] !== prefs.tab) goto(SCENES[scene]); }
      return true;
    },
  };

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
    window.OOTR_MIX_SIZE?.(w, h, prefs.scale);   // carte Mixpool : même place et même taille
    const size = Math.max(200, Math.floor(Math.min(w, h * m.w / m.h) * prefs.scale / 100));
    sizeBtns[1].disabled = prefs.locked || prefs.scale >= 400;
    world.style.width = `${size}px`;
  }
  const barHeight = () => $("#mapbar").offsetHeight + $("#maptabs").offsetHeight + (optBox.hidden ? 0 : optBox.offsetHeight + 8) + 28;
  window.placeMap = () => {
    const width = document.body.clientWidth, height = innerHeight;
    const visible = shownMap(), strip = isStrip(), beside = visible && !strip;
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
  let last2 = JSON.stringify(state);
  setInterval(() => {
    const s = JSON.stringify(state);
    if (s !== last2) { last2 = s; paint(); }
  }, 400);
})();
