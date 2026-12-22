// Auto-tracking Spirit Tracks : le tracker se connecte au serveur Archipelago de la partie
// (en « Tracker » : il lit seulement) et coche les checks faits sur la carte et les objets reçus (clés de boss comprises).
// Utilise les globales de str.html : state, save, get, CELLS ; et window.stPaint (carte), window.stRails (rails).
(() => {
  const PREF = "willxtracker.str.ap";
  let prefs = { server: "", name: "", on: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  let password = "";   // jamais enregistré

  // ----- Noms Archipelago -> cases du tracker -----
  const low = s => s.replace(/\W/g, "").toLowerCase();
  const ONE = {
    "Bow of Light": "bow_light", "Whirlwind": "whirlwind", "Boomerang": "boomerang", "Whip": "whip", "Sand Wand": "sand_wand",
    "Cannon": "cannon", "Wagon": "wagon", "Rabbit Net": "net", "Spirit Flute": "flute", "Compass of Light": "compass",
    "Sword Beam Scroll": "sword_beam", "Great Spin Scroll": "great_spin", "Stamp Book": "stampbook",
    "Song of Awakening": "song_awakening", "Song of Healing": "song_healing", "Song of Birds": "song_birds",
    "Song of Light": "song_light", "Song of Discovery": "song_discovery",
    "Cargo: Lumber": "c_lumber", "Cargo: Goron Steel": "c_steel", "Cargo: Fish": "c_fish", "Cargo: Dark Ore": "c_ore",
    "Cargo: Vessel": "c_vessel",
  };
  const ADD = {   // chaque exemplaire reçu ajoute 1
    "Sword (Progressive)": "sword", "Sword": "sword", "Shield": "shield", "Bombs (Progressive)": "bombs", "Bomb Bag": "bombs",
    "Bomb Bag Upgrade": "bombs", "Bow (Progressive)": "bow", "Bow": "bow", "Quiver Upgrade": "bow",
    "Cargo: Mega Ice": "c_ice", "Cargo: Cuccos": "c_cucco", "Cargo: Cuccos (5)": "c_cucco",
  };
  const LEVEL = { "Lokomo Sword": ["sword", 2], "Ancient Shield": ["shield", 2] };
  const DUNGEONS = { "Tunnel to ToS": "tunnel", "Wooded Temple": "wooded", "Blizzard Temple": "blizzard", "Marine Temple": "marine",
    "Mountain Temple": "mountain", "Desert Temple": "desert", "ToS 2": "tos2", "ToS 3": "tos3", "ToS 4": "tos4", "ToS 5": "tos5", "ToS 6": "tos6" };
  const SNURGLAR = ["Mountain Temple Snurglar Key", "Orange Snurglar Key", "Purple Snurglar Key", "Gold Snurglar Key"];
  const RAIL_NAMES = { "Forest Realm Ocean Shortcut Tracks": "Ocean Shortcut Tracks", "Sand Realm Tracks": "Desert Tracks" };
  const PORTALS = {
    "Hyrule Castle to Anouki Village": ["Castle Town Portal", "Anouki Village Portal"],
    "Trading Post to E Snow Realm": ["S Trading Post Portal", "E Snow Realm Portal"],
    "Desert Temple to Sand Realm": ["Desert Temple Portal", "Desert Realm Portal"],
    "Sand Valley to Marine Temple": ["Fire Realm Sand Portal", "Marine Temple Portal"],
    "Forest Cave to Goron Village": ["Forest Realm Cave Portal", "Goron Village Portal"],
    "Icy Spring to Mountain Temple": ["N Icy Spring Portal", "Mountain Portal"],
    "Mayscore to Ocean Portal Tracks": ["Mayscore Portal", "Ocean Portal"],
    "Snow Bridge to Island Sanctuary": ["Snow Realm Bridge Portal", "Island Sanctuary Portal"],
  };
  const RAILS = new Set(window.STRAILS.pieces.map(p => p.n));

  let itemName = {}, locName = {}, slot = {}, received = [], last = {}, lit = new Set();

  function itemValues() {
    const values = {}, rails = [];
    const max = (id, v) => { values[id] = Math.max(values[id] || 0, v); };
    const add = (id, v) => { values[id] = (values[id] || 0) + v; };
    const bigKeyrings = slot.keyrings > 1 && slot.big_keyrings;
    let tears = 0;
    for (const id of received) {
      const name = itemName[id];
      if (!name) continue;
      let m;
      if (ONE[name]) max(ONE[name], 1);
      else if (ADD[name]) add(ADD[name], 1);
      else if (LEVEL[name]) max(...LEVEL[name]);
      else if ((m = name.match(/^Passenger: (.+?)(?: \d)?$/))) max("p_" + low(m[1]), 1);
      else if ((m = name.match(/^(Grass|Snow|Ocean|Mountain|Sand) Rabbits?(?: \((\d+)\))?$/))) add("r_" + low(m[1]), +(m[2] || 1));
      else if ((m = name.match(/^Stamp: (.+)$/))) max("st_" + low(m[1]), 1);
      else if ((m = name.match(/^Small Key \((.+)\)$/)) && DUNGEONS[m[1]]) add("sk_" + DUNGEONS[m[1]], 1);
      else if ((m = name.match(/^Keyring \((.+)\)$/)) && DUNGEONS[m[1]]) {
        max("sk_" + DUNGEONS[m[1]], 9);
        if (bigKeyrings && m[1] !== "ToS 3") max("bk_" + DUNGEONS[m[1]], 1);
      }
      else if ((m = name.match(/^Boss Key \((.+)\)$/)) && DUNGEONS[m[1]]) max("bk_" + DUNGEONS[m[1]], 1);
      else if (SNURGLAR.includes(name)) add("sk_snurglar", 1);
      else if (name === "Snurglar Keyring") max("sk_snurglar", 3);
      else if ((m = name.match(/^(Big )?Tear of Light \(ToS (\d)\)$/))) add("tear_tos" + m[2], m[1] ? 3 : 1);
      else if ((m = name.match(/^(Big )?Tear of Light \(All Sections\)$/))) for (let s = 1; s <= 6; s++) add("tear_tos" + s, m[1] ? 3 : 1);
      else if ((m = name.match(/^(Big )?Tear of Light \(Progressive\)$/))) tears += m[1] ? 3 : 1;
      else if ((m = name.match(/^Portal Unlock: (.+)$/))) rails.push(...(PORTALS[m[1]] || []));
      else if (RAILS.has(RAIL_NAMES[name] || name)) rails.push(RAIL_NAMES[name] || name);
    }
    for (let s = 1; s <= 6 && tears > 0; s++, tears -= 3) add("tear_tos" + s, Math.min(3, tears));
    return { values, rails };
  }

  // comme l'autre auto-tracking : on n'enlève jamais rien, et un clic de ta part n'est pas réécrit sans nouveauté
  function raise(values) {
    for (const [id, v] of Object.entries(values)) {
      const cell = CELLS[id];
      if (!cell || last[id] === v) continue;
      last[id] = v;
      const next = Math.max(get(id), Math.min(v, cell.max));
      if (next !== get(id)) { state[id] = next; cell.update(); }
    }
  }
  function applyItems() {
    window.stLogic?.received(received.map(id => itemName[id]).filter(Boolean));
    const { values, rails } = itemValues();
    raise(values);
    let drawn = false;
    for (const name of rails) if (!lit.has(name)) { lit.add(name); state["rail_" + name] = 1; drawn = true; }
    if (drawn) window.stRails?.();
    save();
  }
  function applyChecks(list) {
    const done = (state.st_done ||= {}), bosses = {};
    for (const id of list || []) {
      const name = locName[id];
      if (!name) continue;
      done[name] = 1;
      // clé de boss laissée à sa place d'origine : le check suffit à la cocher
      const m = name.match(/^(Wooded|Blizzard|Marine|Mountain|Desert) Temple .*Boss Key$|^ToS (10|22)F Boss Key$/);
      if (m && slot.randomize_boss_keys === 0) bosses["bk_" + (m[1] ? low(m[1]) : m[2] === "10" ? "tos3" : "tos5")] = 1;
    }
    raise(bosses);
    save();
    window.stPaint?.();
  }

  // ----- Bouton et petite fenêtre de connexion -----
  const button = document.createElement("button");
  button.id = "apbtn";
  button.className = "tgl";
  button.title = "Coche les checks et les objets depuis le serveur Archipelago";
  document.getElementById("auto").after(" ", button);
  const panel = document.createElement("div");
  panel.id = "appanel";
  panel.innerHTML = `<b>Archipelago (Spirit Tracks)</b>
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
  function handle(p) {
    if (p.cmd === "RoomInfo") {
      send({ cmd: "GetDataPackage", games: ["Spirit Tracks"] });   // noms des objets et des checks
    } else if (p.cmd === "DataPackage") {
      const game = p.data?.games?.["Spirit Tracks"];
      if (!game) { stop(); return status("Archipelago : erreur", "err", "Cette partie ne contient pas Spirit Tracks."); }
      const flip = map => Object.fromEntries(Object.entries(map).map(([n, id]) => [id, n]));
      itemName = flip(game.item_name_to_id); locName = flip(game.location_name_to_id);
      send({ cmd: "Connect", game: "", name: prefs.name, password, uuid: "willxtracker-str",
        version: { major: 0, minor: 6, build: 0, class: "Version" }, items_handling: 7, tags: ["Tracker"], slot_data: true });
    } else if (p.cmd === "ConnectionRefused") {
      const why = (p.errors || []).join(", ");
      stop();
      status("Archipelago : refusé", "err", /Password/.test(why) ? "Mot de passe incorrect." : /Slot/.test(why) ? "Nom de joueur inconnu dans cette partie." : "Connexion refusée : " + why);
    } else if (p.cmd === "Connected") {
      received = []; last = {}; lit = new Set(); slot = p.slot_data || {};
      window.stLogic?.slot(p.slot_data);
      applyChecks(p.checked_locations);
      window.apSeedSet(Object.values(locName),
        [...p.checked_locations || [], ...p.missing_locations || []].map(id => locName[id]).filter(Boolean));
      status("Archipelago : connecté", "ok", "Connecté. Les checks et les objets se cochent tout seuls.");
      panel.style.display = "none";
    } else if (p.cmd === "ReceivedItems") {
      if (p.index === 0) received = [];
      else if (p.index !== received.length) return send({ cmd: "Sync" });
      received.push(...p.items.map(i => i.item));
      applyItems();
    } else if (p.cmd === "RoomUpdate" && p.checked_locations) {
      applyChecks(p.checked_locations);
    }
  }
  function stop() {
    window.apSeedSet(null);
    window.stLogic?.received(null);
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
