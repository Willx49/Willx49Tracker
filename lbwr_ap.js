// Auto-tracking A Link Between Worlds : le tracker se connecte au serveur Archipelago de la partie
// (en « Tracker » : il lit seulement) et coche les checks faits sur la carte, les objets et les clés reçus.
// Correspondances dans lbwr_apmap.js. Utilise les globales de lbwr.html : state, save, get, CELLS ; et window.lbwrPaint.
(() => {
  const PREF = "willxtracker.lbwr.ap";
  let prefs = { server: "", name: "", on: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  let password = "";   // jamais enregistré
  const { base, items: ITEMS, locations: LOCATIONS } = window.LBWRAP;

  // ----- Codes du pack -> cases du tracker -----
  const CODES = {
    p_bow: "bow", p_boomerang: "boomerang", p_hookshot: "hookshot", p_bombs: "bombs", p_firerod: "frod", p_icerod: "irod",
    p_hammer: "hammer", p_sandrod: "srod", p_tornadorod: "trod", p_sword: "sword", p_glove: "glove", p_net: "net", p_lamp: "lamp",
    p_bracelet: "merge", p_merge: "merge", u_bow: "bow", u_boomerang: "boomerang", u_hookshot: "hookshot", u_bombs: "bombs",
    u_firerod: "frod", u_icerod: "irod", u_hammer: "hammer", u_sandrod: "srod", u_tornadorod: "trod", u_lamp: "lamp", u_net: "net",
    masterore: "ore", maiamai: "maiamai", bell: "bell", staminascroll: "scroll", bowoflight: "bowoflight", pegasusboots: "boots",
    flippers: "flippers", smooth_gem: "smooth_gem", pouch: "pouch", bee_badge: "bee_badge", hint_glasses: "glasses",
    great_spin: "great_spin", quake: "quake", empty_bottle: "bottle",
    hs_small_key: "sk_hs", ls_small_key: "sk_ls", tt_small_key: "sk_tt",
  };
  // ces cases ont déjà un premier niveau de base : le premier objet reçu donne le niveau 2
  const UPGRADE = { p_shield: "shield", p_mail: "tunic", trade: "trade" };

  function cellOf(code) {
    let m;
    if (CODES[code]) return CODES[code];
    if ((m = code.match(/^(\w\w)_compass$/))) return "cp_" + m[1];
    if ((m = code.match(/^(\w\w)_big_key$/))) return "bk_" + m[1];
    if ((m = code.match(/^(\w\w)_small_keys$/))) return "sk_" + m[1];
    return null;
  }

  let slot = {}, received = [], last = {}, flags = {}, maiamais = 0, keys = {};

  function values() {
    const v = {}, count = {};
    for (const id of received) {
      const code = ITEMS[id - base];
      if (!code) continue;
      count[code] = (count[code] || 0) + 1;
    }
    for (const [code, n] of Object.entries(count)) {
      let m;
      if (UPGRADE[code]) v[UPGRADE[code]] = 1 + n;
      else if ((m = code.match(/^keyring_(\w\w)$/))) v["sk_" + m[1]] = 99;
      else { const cell = cellOf(code); if (cell) v[cell] = (v[cell] || 0) + n; }
    }
    if (maiamais) v.maiamai = Math.max(v.maiamai || 0, maiamais);
    // ce que le jeu a enregistré : girouettes activées, fruit fugace, abeille d'or
    for (const [flag, on] of Object.entries(flags)) {
      if (!on) continue;
      if (flag === "scoot_fruit") v.scoot = 1;
      else if (flag === "golden_bee") v.bottle = 2;
      else if (flag.startsWith("vane_")) v[VANES[flag]] = 1;
    }
    Object.assign(v, rewards());
    if (slot.trials_required === 0 || slot.open_trials_door === 1) v.lc_trials = 1;
    return v;
  }
  const VANES = Object.fromEntries(Object.entries({
    your_house: "your_house", kakariko_village: "kakariko", eastern_palace: "eastern", house_of_gales: "gales", tower_of_hera: "hera",
    witchs_house: "witch", death_mtn_hyrule: "death_hyrule", desert_palace: "desert", sanctuary: "sanctuary", skull_woods: "skull",
    treacherous_tower: "treacherous_tower", ice_ruins: "ice", lorule_castle: "lorule_castle", graveyard: "graveyard",
    thieves_town: "thieves", dark_palace: "dark", blacksmith: "blacksmith", vacant_house: "vacant_house", misery_mire: "mire",
    swamp_palace: "swamp", turtle_rock: "turtle", death_mtn_lorule: "death_lorule",
  }).map(([k, id]) => ["vane_" + k, "wv_" + id]));

  // récompenses de donjon : remplies seulement une fois obtenues, pour ne rien dévoiler d'avance
  const PRIZES = { portrait_gulley: [1, "Gulley"], portrait_oren: [2, "Oren"], portrait_seres: [3, "Seres"], portrait_osfala: [4, "Osfala"],
    portrait_impa: [5, "Impa"], portrait_irene: [6, "Irene"], portrait_rosso: [7, "Rosso"],
    pendant_power: [8, "Power"], pendant_wisdom: [9, "Wisdom"], pendant_courage: [10, "Courage"] };
  function rewards() {
    let map = slot.prize_map;
    if (typeof map === "string") { try { map = JSON.parse(map); } catch { map = null; } }
    const out = {};
    for (const pair of Object.entries(map || {})) {
      const at = pair.findIndex(s => /^\[\w\w\] Prize$/.test(s));
      if (at < 0) continue;
      const code = pair[at].slice(1, 3).toLowerCase(), prize = String(pair[1 - at]);
      for (const [flag, [stage, word]] of Object.entries(PRIZES)) {
        if (flags[flag] && prize.includes(word)) out["rw_" + code] = stage;
      }
    }
    return out;
  }

  // on n'enlève jamais rien, et un clic de ta part n'est pas réécrit sans nouveauté
  function apply() {
    for (const [id, v] of Object.entries(values())) {
      const cell = CELLS[id];
      if (!cell || last[id] === v) continue;
      last[id] = v;
      const next = Math.max(get(id), Math.min(v, cell.max));
      if (next !== get(id)) { state[id] = next; cell.update(); }
    }
    save();
  }
  function applyChecks(list) {
    const done = (state.lbwr_done ||= {});
    for (const id of list || []) for (const k of LOCATIONS[id - base] || []) done[k] = 1;
    save();
    window.lbwrPaint?.();
  }

  // ----- Bouton et petite fenêtre de connexion -----
  const button = document.createElement("button");
  button.id = "apbtn";
  button.className = "tgl";
  button.title = "Coche les checks et les objets depuis le serveur Archipelago";
  document.getElementById("lock").before(button, " ");
  const panel = document.createElement("div");
  panel.id = "appanel";
  panel.innerHTML = `<b>Archipelago (A Link Between Worlds)</b>
    <label>Serveur<input id="apserver" placeholder="archipelago.gg:12345" spellcheck="false"></label>
    <label>Nom du joueur<input id="apname" spellcheck="false" maxlength="32"></label>
    <label>Mot de passe (si la salle en a un)<input id="appass" type="password" autocomplete="off"></label>
    <div><button id="apgo">Connecter</button> <button id="apstop">Déconnecter</button> <button id="apclose">Fermer</button></div>
    <div id="apmsg"></div>`;
  const style = document.createElement("style");
  style.textContent = `
    #appanel { position: fixed; z-index: 40; top: 8px; left: 8px; width: 270px; display: none; flex-direction: column; gap: 7px; padding: 10px; background: #17171cf7; color: #fff; border: 1px solid #888; border-radius: 8px; font-size: 13px; }
    #appanel label { display: flex; flex-direction: column; gap: 2px; }
    #appanel input, #appanel button { background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; font: inherit; padding: 3px 6px; }
    #appanel button { cursor: pointer; }`;
  document.head.appendChild(style);
  document.body.appendChild(panel);
  const $ = s => panel.querySelector(s);
  $("#apserver").value = prefs.server;
  $("#apname").value = prefs.name;
  panel.addEventListener("click", e => e.stopPropagation());

  function status(text, level, message = "") {   // level : off | wait | ok | err
    button.textContent = text;
    button.classList.toggle("active", level === "ok");
    button.style.background = level === "wait" ? "#8a6a1c" : level === "err" ? "#7a2a2a" : "";
    $("#apmsg").textContent = message;
  }

  let socket = null, retry = null, attempt = 0;
  function close() {
    clearTimeout(retry);
    if (socket) { socket.onopen = socket.onmessage = socket.onclose = null; socket.close(); socket = null; }
  }
  function addresses() {
    const s = prefs.server.trim().replace(/^\/connect\s+/i, "");
    if (/^wss?:\/\//i.test(s)) return [s];
    return /^(localhost|127\.0\.0\.1)\b/i.test(s) ? [`ws://${s}`] : [`wss://${s}`, `ws://${s}`];
  }
  function connect() {
    close();
    const list = addresses();
    status("Archipelago : connexion…", "wait", "Connexion au serveur…");
    let opened = false;
    try { socket = new WebSocket(list[attempt % list.length]); }
    catch { return status("Archipelago : erreur", "err", "Adresse du serveur illisible."); }
    socket.onopen = () => { opened = true; };
    socket.onclose = () => {
      socket = null;
      if (!prefs.on) return;
      if (!opened) attempt++;
      status("Archipelago : reconnexion…", "wait", "Serveur injoignable : nouvel essai. Vérifie l'adresse et le port.");
      retry = setTimeout(connect, 3000);
    };
    socket.onmessage = e => {
      let packets;
      try { packets = JSON.parse(e.data); } catch { return; }
      packets.forEach(handle);
    };
  }
  const send = packet => socket.send(JSON.stringify([packet]));
  // valeurs que le client du jeu range sur le serveur : Maïamaïs trouvés et drapeaux de la partie
  function stored(key, value) {
    if (value === null || value === undefined) return;
    if (key === keys.maiamai) maiamais = +value || 0;
    else if (key === keys.flags && typeof value === "object") flags = value;
    else return;
    apply();
  }
  function handle(p) {
    if (p.cmd === "RoomInfo") {
      if (p.games && !p.games.some(g => /link between worlds/i.test(g))) {
        stop();
        return status("Archipelago : erreur", "err", "Cette partie ne contient pas A Link Between Worlds.");
      }
      send({ cmd: "Connect", game: "", name: prefs.name, password, uuid: "willxtracker-lbwr",
        version: { major: 0, minor: 6, build: 0, class: "Version" }, items_handling: 7, tags: ["Tracker"], slot_data: true });
    } else if (p.cmd === "ConnectionRefused") {
      const why = (p.errors || []).join(", ");
      stop();
      status("Archipelago : refusé", "err", /Password/.test(why) ? "Mot de passe incorrect." : /Slot/.test(why) ? "Nom de joueur inconnu dans cette partie." : "Connexion refusée : " + why);
    } else if (p.cmd === "Connected") {
      received = []; last = {}; flags = {}; maiamais = 0; slot = p.slot_data || {};
      keys = { maiamai: `albw_maiamai_${p.slot}`, flags: `albw_flags_${p.slot}` };
      send({ cmd: "SetNotify", keys: Object.values(keys) });
      send({ cmd: "Get", keys: Object.values(keys) });
      window.lbwrLogic?.slot(slot);
      applyChecks(p.checked_locations);
      apply();
      window.apSeedSet(Object.values(LOCATIONS).flat(),
        [...p.checked_locations || [], ...p.missing_locations || []].flatMap(id => LOCATIONS[id - base] || []));
      status("Archipelago : connecté", "ok", "Connecté. Les checks et les objets se cochent tout seuls.");
      panel.style.display = "none";
    } else if (p.cmd === "ReceivedItems") {
      if (p.index === 0) received = [];
      else if (p.index !== received.length) return send({ cmd: "Sync" });
      received.push(...p.items.map(i => i.item));
      apply();
    } else if (p.cmd === "RoomUpdate" && p.checked_locations) {
      applyChecks(p.checked_locations);
    } else if (p.cmd === "Retrieved") {
      for (const [key, value] of Object.entries(p.keys || {})) stored(key, value);
    } else if (p.cmd === "SetReply") {
      stored(p.key, p.value);
    }
  }
  function stop() {
    window.apSeedSet(null);
    prefs.on = false; keep(); close();
    status("Archipelago : OFF", "off");
  }

  button.addEventListener("click", e => { e.stopPropagation(); panel.style.display = panel.style.display === "flex" ? "none" : "flex"; });
  $("#apgo").addEventListener("click", () => {
    prefs.server = $("#apserver").value.trim(); prefs.name = $("#apname").value.trim(); password = $("#appass").value;
    if (!prefs.server || !prefs.name) { $("#apmsg").textContent = "Il faut le serveur et le nom du joueur."; return; }
    prefs.on = true; keep(); attempt = 0; connect();
  });
  $("#apstop").addEventListener("click", stop);
  $("#apclose").addEventListener("click", () => { panel.style.display = "none"; });

  status("Archipelago : OFF", "off");
  if (prefs.on && prefs.server && prefs.name) connect();
})();
