// Auto-tracking Majora's Mask Recompiled : le tracker se connecte au serveur Archipelago de la partie
// (en « Tracker » : il lit seulement) et coche les objets reçus et les checks faits sur la carte.
// Utilise les globales de mmr.html : state, save, get, CELLS ; et MMAPLOC (mm_apdata.js).
(() => {
  const PREF = "willxtracker.mm.ap";
  let prefs = { server: "", name: "", on: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  let password = "";   // jamais enregistré

  // numéro d'objet Archipelago (sans le préfixe 0x34694200) -> [case du tracker, "+" = s'additionne, sinon niveau]
  const PREFIX = 0x3469420000000;
  const ONE = {
    0x40061: "sonata", 0x40065: "oath", 0x40067: "time", 0x40068: "healing", 0x40069: "epona", 0x4006A: "soaring", 0x4006B: "storms",
    0x40063: "nova", 0x40064: "elegy",
    0x78: "mask_1", 0x79: "mask_2", 0x7A: "mask_3", 0x7B: "mask_4", 0x7C: "mask_23", 0x7D: "mask_24", 0x7E: "mask_6", 0x7F: "mask_12",
    0x80: "mask_10", 0x81: "mask_22", 0x82: "mask_15", 0x83: "mask_16", 0x84: "mask_5", 0x85: "mask_18", 0x86: "mask_9", 0x87: "mask_21",
    0x88: "mask_13", 0x89: "mask_20", 0x8A: "mask_19", 0x8B: "mask_8", 0x8C: "mask_11", 0x8D: "mask_7", 0x8E: "mask_14", 0x8F: "mask_17",
    0x4C: "ocarina", 0x25: "fire_arrow", 0x26: "ice_arrow", 0x27: "light_arrow", 0x96: "moon_tear", 0x97: "deed_land", 0x98: "deed_swamp",
    0x99: "deed_mountain", 0x9A: "deed_ocean", 0x54: "bombchu", 0x36: "bombchu", 0x3A: "bombchu", 0x1A: "bombchu", 0x35: "beans",
    0xA0: "room_key", 0xA1: "letter_mama", 0x34: "keg", 0x43: "picto", 0x42: "lens", 0x41: "hookshot", 0x3B: "gfsword",
    0xAA: "letter_kafei", 0xAB: "pendant", 0x1007F: "fairy_clocktown", 0x20003: "ddef", 0x50: "notebook",
    0x55: "odolwa", 0x56: "goht", 0x57: "gyorg", 0x58: "twinmold",
    0x90074: "bk_woodfall", 0x90174: "bk_snowhead", 0x90274: "bk_greatbay", 0x90374: "bk_stonetower",
  };
  const ADD = {   // chaque exemplaire reçu ajoute 1
    0x22: "bow", 0x1B: "bombbag", 0x37: "sword", 0x32: "shield", 0x08: "wallet", 0x20000: "dmagic",
    0x5A: "bottle", 0x59: "bottle", 0x6F: "bottle", 0x60: "bottle",
    0x10000: "sf_woodfall", 0x10001: "sf_snowhead", 0x10002: "sf_greatbay", 0x10003: "sf_stonetower",
    0x90078: "sk_woodfall", 0x90178: "sk_snowhead", 0x90278: "sk_greatbay", 0x90378: "sk_stonetower",
    0x75: "skull_swamp", 0x72: "skull_ocean",
  };
  const LEVEL = { 0x40062: ["lullaby", 2] };

  // réglages de la seed envoyés par le serveur -> options de la carte
  const SLOT_FLAGS = { scrubsanity: "scrubsanity", cowsanity: "cowsanity", curiostity_shop_trades: "curiosity_shop_trades",
    intro_checks: "intro_checks", keysanity: "small_key_sanity", bosskeysanity: "boss_key_sanity",
    remains_allow_boss_warps: "boss_warps_with_remains", start_with_soaring: "start_with_soaring" };
  const SLOT_NUMBERS = ["moon_remains_required", "majora_remains_required", "required_skull_tokens", "required_stray_fairies"];
  const SLOT_CHOICES = { logic_difficulty: ["logic", ["easy_logic", "normal_logic"]],
    shopsanity: ["shop", ["shopsanity_vanilla", "shopsanity_enabled", "shopsanity_advanced"]],
    skullsanity: ["skull", ["skullsanity_0", "skullsanity_1", "skullsanity_2"]] };

  let received = [], last = {};
  function applySettings(slot) {
    const set = (state.mm_set ||= {});
    for (const [from, to] of Object.entries(SLOT_FLAGS)) if (slot[from] !== undefined) set[to] = slot[from] ? 1 : 0;
    for (const id of SLOT_NUMBERS) if (Number.isFinite(slot[id])) set[id] = slot[id];
    for (const [from, [to, list]] of Object.entries(SLOT_CHOICES)) if (list[slot[from]]) set[to] = list[slot[from]];
  }
  function applyItems() {
    const values = {};
    for (const id of received) {
      const n = id - PREFIX;
      if (ONE[n]) values[ONE[n]] = Math.max(values[ONE[n]] || 0, 1);
      else if (ADD[n]) values[ADD[n]] = (values[ADD[n]] || 0) + 1;
      else if (LEVEL[n]) values[LEVEL[n][0]] = LEVEL[n][1];
    }
    // comme l'autre auto-tracking : on n'enlève jamais rien, et un clic de ta part n'est pas réécrit sans nouveauté
    for (const [id, v] of Object.entries(values)) {
      const cell = CELLS[id];
      if (!cell || last[id] === v) continue;
      last[id] = v;
      const next = Math.max(get(id), Math.min(v, cell.max));
      if (next !== get(id)) { state[id] = next; cell.update(); }
    }
    save();
  }
  function applyChecks(list) {
    const done = (state.mm_done ||= {});
    for (const id of list || []) for (const key of MMAPLOC[id] || []) {
      const s = window.MMDATA.sections[key];
      done[s.hosted ? "h:" + s.hosted : key] = 1;
    }
    save();
  }

  // ----- Jeu N64 (BizHawk) : coffres et objets au sol lus dans la sauvegarde (lua/mmr_autotracker.lua) -----
  // Les numéros Archipelago donnent le type (5 = objet au sol, 6 = coffre), le lieu et le numéro d'indicateur.
  let seen = new Set();
  window.mmFlagChecks = hex => {
    if (hex.length < 0x1764 * 2) return false;   // ancien script Lua : objets seulement
    const u32 = a => parseInt(hex.substr(a * 2, 8), 16);
    const found = [];
    for (const id of Object.keys(MMAPLOC)) {
      const n = id - PREFIX, type = Math.floor(n / 65536), scene = (n >> 8) & 0xFF, flag = n & 0xFF;
      if ((type !== 5 && type !== 6) || scene >= 120 || flag >= 32) continue;
      const offset = type === 6 ? 0 : 0x10;   // coffres / objets au sol
      const bits = u32(0xE4 + scene * 0x1C + offset) | u32(0xE4 + 0xD20 + scene * 0x14 + offset);
      if ((bits >>> flag) & 1 && !seen.has(id)) { seen.add(id); found.push(id); }   // une case décochée à la main reste décochée
    }
    if (found.length) applyChecks(found);
    return true;
  };
  window.mmFlagReset = () => { seen = new Set(); };

  // ----- Bouton et petite fenêtre de connexion -----
  const button = document.createElement("button");
  button.id = "apbtn";
  button.className = "tgl";
  button.title = "Auto-tracking Majora's Mask Recompiled : connexion au serveur Archipelago";
  document.getElementById("auto").after(" ", button);
  const panel = document.createElement("div");
  panel.id = "appanel";
  panel.innerHTML = `<b>Archipelago (MM Recompiled)</b>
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
  function handle(p) {
    if (p.cmd === "RoomInfo") {
      socket.send(JSON.stringify([{ cmd: "Connect", game: "", name: prefs.name, password, uuid: "willxtracker-mm",
        version: { major: 0, minor: 5, build: 0, class: "Version" }, items_handling: 7, tags: ["Tracker"], slot_data: true }]));
    } else if (p.cmd === "ConnectionRefused") {
      const why = (p.errors || []).join(", ");
      stop();
      status("Archipelago : refusé", "err", /Password/.test(why) ? "Mot de passe incorrect." : /Slot/.test(why) ? "Nom de joueur inconnu dans cette partie." : "Connexion refusée : " + why);
    } else if (p.cmd === "Connected") {
      received = []; last = {};
      applySettings(p.slot_data || {});
      applyChecks(p.checked_locations);
      window.apSeedSet(Object.values(MMAPLOC).flat(),
        [...p.checked_locations || [], ...p.missing_locations || []].flatMap(id => MMAPLOC[id] || []));
      status("Archipelago : connecté", "ok", "Connecté. Les objets et les checks se cochent tout seuls.");
      panel.style.display = "none";
    } else if (p.cmd === "ReceivedItems") {
      if (p.index === 0) received = [];
      else if (p.index !== received.length) return socket.send(JSON.stringify([{ cmd: "Sync" }]));
      received.push(...p.items.map(i => i.item));
      applyItems();
    } else if (p.cmd === "RoomUpdate" && p.checked_locations) {
      applyChecks(p.checked_locations);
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
  if (!window.raceMode && prefs.on && prefs.server && prefs.name) connect();
})();
