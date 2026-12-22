// Map-tracker OOTRR : cartes, épingles et logique (ootrr_mapdata.js, ootrr_logic.js, ootrr_engine.js).
// Utilise les globales de ootrr.html : state, save, get, appEl, fitToWindow, updateLayout.
// L'auto-tracking des objets vient de Longshot ou d'Archipelago (ap_client.js) ; celui des checks, d'Archipelago.
(() => {
  const PREF = "willxtracker.ootrr.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false, tab: "Overworld" };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const MAPS = Object.fromEntries(OOTRRDATA.maps.map(m => [m.id, m]));
  const NAMES = OOTRRDATA.names;

  // ----- Checks faits (par numéro de check) -----
  const done = () => (state.ootrr_done ||= {});
  const left = i => !done()[i];
  const setDone = (i, on) => { if (on) done()[i] = 1; else delete done()[i]; };

  // ----- Réglages de la seed (la logique en a besoin) -----
  const OPTIONS = [
    ["Départ", [
      ["enum", "starting_age", "Âge de départ", [["child", "Enfant"], ["adult", "Adulte"]]],
      ["enum", "open_forest", "Forêt Kokiri", [["closed", "Fermée"], ["closed_deku", "Arbre Mojo fermé seulement"], ["open", "Ouverte"]]],
      ["bool", "open_door_of_time", "Porte du Temps ouverte"],
      ["bool", "open_kakariko", "Porte de Kakariko ouverte"],
      ["bool", "free_time_travel", "Voyage temporel libre"],
      ["bool", "skip_child_zelda", "Zelda déjà rencontrée"],
      ["enum", "skip_cutscenes", "Cinématiques", [["safe", "Passées"], ["none", "Normales"]]],
      ["bool", "logic_lens_required", "Monocle de Vérité requis"],
      ["bool", "blue_fire_arrows", "Flèches de feu bleu"],
    ]],
    ["Pont arc-en-ciel et Ganon", [
      ["enum", "bridge", "Pont arc-en-ciel", [["open", "Ouvert"], ["vanilla", "Vanilla"], ["stones", "Pierres"], ["medallions", "Médaillons"], ["dungeons", "Récompenses"], ["hearts", "Cœurs"]]],
      ["int", "bridge_count", "Nombre demandé pour le pont", 20],
      ["enum", "ganon_boss_key", "Clé du boss de Ganon", [["boss_keys", "Comme les autres"], ["vanilla", "Vanilla"], ["removed", "Déjà donnée"], ["random", "Aléatoire"], ["stones", "Pierres"], ["medallions", "Médaillons"], ["dungeons", "Récompenses"], ["hearts", "Cœurs"]]],
      ["int", "ganon_boss_key_count", "Nombre demandé pour la clé", 20],
      ["bool", "skip_trials", "Épreuves de Ganon passées"],
      ["num", "heart_container", "Conteneurs de cœur (si Cœurs)", 20],
      ["num", "heart_piece", "Quarts de cœur (si Cœurs)", 80],
    ]],
    ["Clés", [
      ["enum", "small_keys", "Petites clés", [["vanilla", "Vanilla"], ["own_dungeon", "Dans leur donjon"], ["any_dungeon", "Dans un donjon"], ["random", "Partout"], ["removed", "Retirées"]]],
      ["enum", "boss_keys", "Clés de boss", [["vanilla", "Vanilla"], ["own_dungeon", "Dans leur donjon"], ["any_dungeon", "Dans un donjon"], ["random", "Partout"], ["removed", "Retirées"]]],
      ["enum", "gerudo_card", "Carte Gerudo", [["random", "Mélangée"], ["vanilla", "Vanilla"]]],
    ]],
    ["Mélanges", [
      ["enum", "shuffle_rewards", "Récompenses de donjon", [["vanilla", "Vanilla"], ["shuffled", "Mélangées"]]],
      ["enum", "shuffle_songs", "Chants", [["vanilla", "Vanilla"], ["shuffle", "Mélangés"], ["random", "Partout"]]],
      ["bool", "shuffle_ocarinas", "Ocarinas"],
      ["bool", "shuffle_scrubs", "Marchands Mojo"],
      ["enum", "shuffle_shops", "Boutiques (objets par boutique)", [["off", "Non"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]],
      ["enum", "shuffle_skulltulas", "Skulltulas", [["off", "Non"], ["overworld", "Dehors"], ["dungeons", "Donjons"], ["all", "Toutes"]]],
      ["enum", "shuffle_pots", "Pots", [["off", "Non"], ["overworld", "Dehors"], ["dungeons", "Donjons"], ["all", "Tous"]]],
      ["enum", "shuffle_crates", "Caisses", [["off", "Non"], ["overworld", "Dehors"], ["dungeons", "Donjons"], ["all", "Toutes"]]],
      ["enum", "shuffle_grass", "Herbe", [["off", "Non"], ["overworld", "Dehors"], ["dungeons", "Donjons"], ["all", "Toute"]]],
      ["enum", "shuffle_rocks", "Rochers", [["off", "Non"], ["overworld", "Dehors"], ["dungeons", "Donjons"], ["all", "Tous"]]],
      ["bool", "adult_trade_sequence", "Quête d'échange adulte"],
      ["bool", "skulltula_reward_100", "Récompense des 100 Skulltulas"],
      ["bool", "shuffle_dungeon_entrances", "Entrées de donjons mélangées (à noter dans ER Dungeon)"],
    ]],
    ["Astuces dans la logique", [
      ["bool", "trick_fewer_tunic_requirements", "Moins de tuniques requises"],
      ["bool", "trick_lensless_wasteland", "Désert hanté sans monocle"],
      ["bool", "trick_reverse_wasteland", "Désert hanté à l'envers"],
      ["bool", "trick_botw_lensless", "Puits sans monocle"],
    ]],
    ["Donjons déjà terminés", ["Deku_Tree", "Dodongos_Cavern", "Jabu_Jabus_Belly", "Forest_Temple", "Fire_Temple", "Water_Temple", "Shadow_Temple", "Spirit_Temple"]
      .map(d => ["bool", "precompleted_" + d, d.replace(/_/g, " ").replace("Jabu Jabus", "Jabu-Jabu's").replace("Dodongos", "Dodongo's")])],
  ];
  const DEFAULTS = OOTRREngine.logic.SETTING_DEFAULTS;
  const saved = () => (state.ootrr_set ||= {});
  const value = id => (id in saved() ? saved()[id] : DEFAULTS[id]);
  // destination de chaque porte de donjon (l'onglet ER Dungeon du tracker, sinon ce que le seed a donné)
  const ENTRANCE = { "Deku Tree": "Deku", "Dodongos Cavern": "DC", "Jabu Jabus Belly": "Jabu", "Forest Temple": "Forest", "Fire Temple": "Fire",
    "Water Temple": "Water", "Shadow Temple": "Shadow", "Spirit Temple": "Spirit", "Bottom of the Well": "BotW", "Ice Cavern": "Ice", "Gerudo Proving Grounds": "GTG" };
  const SHORT = Object.fromEntries(Object.entries(ENTRANCE).map(([k, v]) => [v, k]));
  function settings() {
    const set = {};
    OPTIONS.forEach(([, list]) => list.forEach(o => { if (o[0] !== "num") set[o[1]] = value(o[1]); }));
    if (set.shuffle_dungeon_entrances) {
      const seed = saved().entrances || {};
      Object.keys(ENTRANCE).forEach(name => {
        const manual = state["ent_" + ENTRANCE[name]], dest = manual && manual !== "???" ? SHORT[manual] : seed[name];
        set["entrance_" + name.replace(/ /g, "_")] = dest || name;
      });
    }
    return set;
  }
  // case du tracker -> nom de l'objet dans la logique
  const SIMPLE = { sword: "Kokiri_Sword", slingshot: "Slingshot", boomerang: "Boomerang", bow: "Bow", bombbag: "Bomb_Bag", hookshot: "Progressive_Hookshot",
    strength: "Progressive_Strength", scale: "Progressive_Scale", ocarina: "Ocarina", lens: "Lens_of_Truth", hammer: "Megaton_Hammer", dins: "Dins_Fire",
    fire_arrow: "Fire_Arrows", ice_arrow: "Ice_Arrows", light_arrow: "Light_Arrows", iron: "Iron_Boots", hover: "Hover_Boots", mirror: "Mirror_Shield",
    gerudo: "Gerudo_Membership_Card", goron_tunic: "Goron_Tunic", zora_tunic: "Zora_Tunic", bottle: "Bottle", ruto_letter: "Rutos_Letter",
    gs: "Gold_Skulltula_Token",
    lullaby: "Zeldas_Lullaby", epona: "Eponas_Song", saria: "Sarias_Song", sun: "Suns_Song", time: "Song_of_Time", storms: "Song_of_Storms",
    minuet: "Minuet_of_Forest", bolero: "Bolero_of_Fire", serenade: "Serenade_of_Water", requiem: "Requiem_of_Spirit", nocturne: "Nocturne_of_Shadow",
    prelude: "Prelude_of_Light", kokiri: "Kokiri_Emerald", goron: "Goron_Ruby", zora: "Zora_Sapphire", forest_m: "Forest_Medallion",
    fire_m: "Fire_Medallion", water_m: "Water_Medallion", spirit_m: "Spirit_Medallion", shadow_m: "Shadow_Medallion", light_m: "Light_Medallion" };
  const KEYS = { forest: "Forest_Temple", fire: "Fire_Temple", water: "Water_Temple", spirit: "Spirit_Temple", shadow: "Shadow_Temple",
    botw: "Bottom_of_the_Well", gtg: "Gerudo_Proving_Grounds", ganon: "Ganons_Castle" };
  function counts() {
    const c = {};
    Object.entries(SIMPLE).forEach(([id, name]) => { if (get(id) > 0) c[name] = get(id); });
    Object.entries(KEYS).forEach(([id, name]) => {
      if (get("sk_" + id) > 0) c["Small_Key_" + name] = get("sk_" + id);
      if (get("bk_" + id) > 0) c["Boss_Key_" + name] = 1;
    });
    if (get("zelda_letter") >= 2) c.Zeldas_Letter = 1;
    if (get("egg") >= 1) c.Pocket_Egg = 1;
    // la magie simple est le Spin Attack amélioré du Remake ; la double magie a son propre échelon
    const magic = get("dmagic") ? 2 : get("spin") ? 1 : 0;
    if (magic) c.Magic_Meter = magic;
    const hc = +saved().heart_container || 0, hp = +saved().heart_piece || 0;
    if (hc) c.Heart_Container = hc;
    if (hp) c.Heart_Piece = hp;
    return c;
  }
  let reach = new Set(), maybe = new Set(), shown = new Set(), stamp = "";
  function solve() {
    const c = counts(), set = settings(), s = JSON.stringify([c, set]);
    if (s === stamp) return;
    stamp = s;
    const a = OOTRREngine.solve(c, set, false);
    reach = a.access; shown = a.vis;
    maybe = OOTRREngine.solve(c, set, true).access;   // accessible avec plus de petites clés
  }
  const access = i => reach.has(i) ? "yes" : maybe.has(i) ? "maybe" : "no";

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
    #mapap { padding: 1px 8px; border-radius: 10px; background: #444; font-size: 12px; }
    #mapap.ok { background: #1f6b57; }  #mapap.wait { background: #8a6a1c; }  #mapap.err { background: #7a2a2a; }
    #map .hot { position: absolute; transform: translate(-50%, -50%); padding: 2px 7px; border: 2px solid #000; border-radius: 10px; font: bold 1.5cqw/1.15 "Segoe UI", sans-serif; color: #000; white-space: nowrap; text-align: center; cursor: pointer; box-shadow: 0 0 6px #000a; }
    #map .hot small { display: block; font-weight: 600; font-size: .85em; }
    #map .hot:hover { outline: 2px solid #fff; z-index: 2; }
    #map .hot.yes { background: #17d417; }  #map .hot.maybe { background: #f5d018; }  #map .hot.no { background: #e86a6a; }  #map .hot.empty { background: #aaa; color: #333; }
    #map [hidden] { display: none !important; }
    #mappop { position: fixed; z-index: 30; display: none; width: 340px; max-height: 60vh; overflow: auto; background: #151515f5; color: #fff; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .wwchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; color: #4cf04c; }
    #mappop .wwchk.maybe { color: #f5d018; }  #mappop .wwchk.no { color: #ff6a6a; }
    #mmopts { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; max-height: 45vh; overflow: auto; }
    #mmopts .grp { margin-bottom: 6px; padding-bottom: 4px; border-bottom: 1px solid #444; }  #mmopts .grp:last-child { border: 0; }
    #mmopts .grp > b { display: block; color: var(--accent, #ffd9a8); margin-bottom: 2px; }
    #mmopts label { margin: 3px 12px 3px 0; }  #mmopts input[type=number] { width: 52px; }
    #mappop .wwchk:hover { background: #ffffff1c; }
    #mappop .wwchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const view = document.getElementById("mapview");
  const group = (g, label) => `<select data-group="${g}"><option value="">${label}</option>${OOTRRDATA.maps.filter(m => m.group === g).map(m => `<option value="${esc(m.id)}">${esc(m.label)}</option>`).join("")}</select>`;
  view.innerHTML = `<div id="mapbar">
    <button id="seedbtn" title="Réglages de la seed, utilisés par la logique">Options de seed</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${[["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]].map(([v, t]) => `<option value="${v}"${v === prefs.dock ? " selected" : ""}>${t}</option>`).join("")}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <span id="mapap" hidden title="État de la connexion Archipelago (bouton « Archipelago » en haut)"></span>
    <button id="mapresync" hidden title="Recoche tout ce que le serveur Archipelago a reçu et validé (même ce que tu avais décoché)">Resynchroniser</button>
    <b id="mapcount"></b></div>
    <div id="mmopts" hidden></div>
    <div id="maptabs"><button data-map="Overworld">Hyrule</button>${group("area", "Régions…")}${group("dungeon", "Donjons…")}</div>
    <div id="worldmap"><img alt=""></div>`;
  const $ = s => view.querySelector(s);
  const world = $("#worldmap");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };
  const current = () => MAPS[prefs.tab] || MAPS.Overworld;
  const inSeed = i => window.apSeed?.has(i) ?? shown.has(i);
  const checksOf = p => p.s.filter(inSeed);

  const els = OOTRRDATA.points.map(p => {
    const m = MAPS[p.m], el = document.createElement("button");
    el.className = "point";
    Object.assign(el.style, { left: `${p.x / m.w * 100}%`, top: `${p.y / m.h * 100}%`, width: `${m.size / m.w * 100}cqw`, height: `${m.size / m.w * 100}cqw`, borderWidth: `${m.border / m.w * 100}cqw` });
    el.addEventListener("click", e => {
      e.stopPropagation();
      if (checksOf(p).length > 1) { open = { p, el }; drawPop(); } else { closePop(); toggleAll(p); }
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });   // clic droit : fait / pas fait
    el.hidden = true;
    world.appendChild(el);
    return { p, el };
  });

  // Carte du monde : un bouton par région, avec ce qu'il reste à y faire (positions sur l'image, en %)
  const HOT = {
    Death_Mountain_Crater: [60.6, 13.9], Death_Mountain_Trail: [52.5, 31.5], Goron_City: [68, 26], Ganons_Castle: [41.4, 19.4],
    Hyrule_Castle: [37.5, 28.5], Market: [43, 40], Hyrule_Field: [48.5, 55.6], Lon_Lon_Ranch: [37.9, 54], Kakariko_Village: [60.6, 41.7],
    Graveyard: [74.7, 35.4], Zoras_River: [59.6, 52], Zoras_Domain: [71, 47], Zoras_Fountain: [86.5, 48.5], Lake_Hylia: [37.4, 82],
    Gerudo_Valley: [23.2, 53.5], Gerudo_Fortress: [21.7, 41], Haunted_Wasteland: [13.1, 32], Desert_Colossus: [16.7, 23.6],
    Kokiri_Forest: [69.7, 69.4], Lost_Woods: [59.6, 63.2], Sacred_Forest_Meadow: [85.3, 61.8],
  };
  const hotKey = id => id.replace(/'/g, "");
  const hots = OOTRRDATA.maps.filter(m => m.group === "area").map(m => {
    const pos = HOT[hotKey(m.id)];
    if (!pos) return null;
    const el = document.createElement("button");
    el.className = "hot";
    el.style.left = pos[0] + "%"; el.style.top = pos[1] + "%";
    el.addEventListener("click", e => { e.stopPropagation(); goto(m.id); });
    el.hidden = true;
    world.appendChild(el);
    return { m, el };
  }).filter(Boolean);

  function showTab() {
    const m = current();
    $("#worldmap > img").src = `items/ootrr/map/${m.f}.webp`;
    world.style.aspectRatio = `${m.w} / ${m.h}`;
    $('[data-map="Overworld"]').classList.toggle("active", m.group === "world");
    view.querySelectorAll("[data-group]").forEach(s => { s.value = s.dataset.group === m.group ? m.id : ""; s.classList.toggle("active", s.dataset.group === m.group); });
  }
  function goto(id) { if (!MAPS[id]) return; prefs.tab = id; keep(); closePop(); showTab(); paint(); fitToWindow(); }
  $('[data-map="Overworld"]').addEventListener("click", e => { e.stopPropagation(); goto("Overworld"); });
  view.querySelectorAll("[data-group]").forEach(s => s.addEventListener("change", () => goto(s.value)));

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
      + list.map((k, i) => `<div class="wwchk ${left(k) ? access(k) : "empty"}" data-i="${i}">${esc(NAMES[k - 1])}</div>`).join("")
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

  const status = list => {
    const rest = list.filter(left), open = rest.filter(k => access(k) === "yes").length;
    return !rest.length ? "empty" : open === rest.length ? "yes" : open || rest.some(k => access(k) === "maybe") ? "maybe" : "no";
  };
  // checks visibles de chaque carte (pour le résumé de la carte du monde)
  function regionList(id) { return OOTRRDATA.points.filter(p => p.m === id).flatMap(checksOf); }
  function paint() {
    solve();
    const tab = current().id;
    els.forEach(({ p, el }) => {
      const list = checksOf(p);
      el.hidden = !list.length || p.m !== tab;
      if (el.hidden) return;
      const rest = list.filter(left);
      el.className = `point ${status(list)}`;
      el.title = list.length > 1 ? `${p.n} : ${rest.length}/${list.length} à faire` : NAMES[list[0] - 1];
    });
    hots.forEach(({ m, el }) => {
      el.hidden = tab !== "Overworld";
      if (el.hidden) return;
      const list = regionList(m.id), rest = list.filter(left), open = rest.filter(k => access(k) === "yes").length;
      el.className = `hot ${status(list)}`;
      el.innerHTML = `${esc(m.label)}<small>${rest.length ? `${open} / ${rest.length}` : "✔"}</small>`;
      el.title = `${m.label} : ${open} faisables sur ${rest.length} restants`;
    });
    const all = [...new Set([...shown, ...OOTRRDATA.points.flatMap(p => p.s)])].filter(inSeed), made = all.filter(k => !left(k)).length;
    $("#mapcount").textContent = `${all.filter(k => left(k) && access(k) === "yes").length} faisables / ${all.length - made} restants`;
    drawPop();
  }
  document.addEventListener("click", closePop);

  // ----- Options de seed -----
  const optBox = $("#mmopts");
  function buildOptions() {
    optBox.innerHTML = OPTIONS.map(([title, list]) => `<div class="grp"><b>${title}</b>` + list.map(o => {
      const [kind, id, label, extra] = o;
      if (kind === "enum") return `<label>${label} <select data-set="${id}" data-kind="enum">${extra.map(([v, t]) => `<option value="${v}"${String(value(id)) === String(v) ? " selected" : ""}>${t}</option>`).join("")}</select></label>`;
      if (kind === "bool") return `<label><input type="checkbox" data-set="${id}" data-kind="bool"${value(id) ? " checked" : ""}> ${label}</label>`;
      if (kind === "int") return `<label>${label} <input type="number" data-set="${id}" data-kind="int" min="0" max="${extra}" value="${value(id)}"></label>`;
      return `<label>${label} <input type="number" data-set="${id}" data-kind="num" min="0" max="${extra}" value="${+saved()[id] || 0}"></label>`;
    }).join("") + `</div>`).join("");
  }
  optBox.addEventListener("change", e => {
    const id = e.target.dataset.set;
    if (!id) return;
    const kind = e.target.dataset.kind;
    if (kind === "bool") saved()[id] = e.target.checked;
    else if (kind === "int" || kind === "num") saved()[id] = Math.max(0, Math.min(+e.target.max, +e.target.value || 0));
    else {   // la liste donne le type d'origine (nombre ou texte)
      const opt = OPTIONS.flatMap(g => g[1]).find(o => o[1] === id);
      const orig = opt[3].find(([v]) => String(v) === e.target.value);
      saved()[id] = orig ? orig[0] : e.target.value;
    }
    save(); paint();
  });
  optBox.addEventListener("click", e => e.stopPropagation());
  $("#seedbtn").addEventListener("click", e => {
    e.stopPropagation(); closePop();
    optBox.hidden = !optBox.hidden;
    $("#seedbtn").classList.toggle("active", !optBox.hidden);
    if (!optBox.hidden) buildOptions();
    fitToWindow();
  });

  // ----- Archipelago : réglages du seed et checks faits (appelé par ap_client.js) -----
  window.apRepaint = () => { closePop(); paint(); };
  window.OOTRRMap = {
    // réglages de la salle (slot_data.settings) et portes de donjon (slot_data.entrances) ; une seule fois par seed
    seed(set, slotData) {
      if (!set) return;
      const sig = JSON.stringify([set, slotData?.entrances || null]);
      if (saved()._seed === sig) return;
      const s = saved();
      s._seed = sig;
      const tricks = `,${set.tricks || ""},`;
      OPTIONS.forEach(([, list]) => list.forEach(([kind, id, , extra]) => {
        let v = set[id];
        if (id.startsWith("trick_")) v = tricks.includes(`,${id.slice(6)},`);
        if (id.startsWith("precompleted_")) v = false;   // pas de donjon déjà terminé en multiworld
        if (v === undefined || kind === "num") return;
        if (kind === "bool") s[id] = v === true;
        else if (kind === "int") s[id] = Math.max(0, Math.min(extra, Number(v) || 0));
        else { const orig = extra.find(([o]) => String(o) === String(v)); if (orig) s[id] = orig[0]; }
      }));
      if (slotData?.entrances) s.entrances = { ...slotData.entrances };
      save(); paint();
      if (!optBox.hidden) buildOptions();
    },
    markDone(list) {
      let changed = false;
      list.forEach(i => { if (left(i)) { setDone(i, true); changed = true; } });
      if (changed) { save(); paint(); }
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
  // état d'Archipelago (bouton de ap_client.js) repris dans la barre de la carte
  const apBadge = $("#mapap"), apSync = $("#mapresync");
  $("#mapresync").addEventListener("click", e => { e.stopPropagation(); window.apResync?.(); });
  function showAp() {
    const b = document.getElementById("apbtn");
    if (!b) return;
    const on = b.classList.contains("active"), bg = b.style.background;
    apBadge.hidden = false;
    apBadge.textContent = b.textContent;
    apBadge.className = on ? "ok" : bg.includes("8a6a1c") ? "wait" : bg.includes("7a2a2a") ? "err" : "";
    apSync.hidden = !on;
    apBadge.title = "Clique sur « Archipelago » en haut pour te connecter. " + (on ? "Les checks faits dans la partie se cochent ici tout seuls." : "");
  }
  let last2 = JSON.stringify(state);
  setInterval(() => {
    showAp();
    const s = JSON.stringify(state);
    if (s !== last2) { last2 = s; paint(); }
  }, 400);
})();
