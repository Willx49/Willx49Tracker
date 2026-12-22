// Auto-tracking Phantom Hourglass : le tracker se connecte au serveur Archipelago de la partie
// (en « Tracker » : il lit seulement) et coche les checks faits sur la carte et les objets reçus.
// Utilise les globales de phr.html : state, save, get, CELLS ; et window.phPaint (carte).
(() => {
  const PREF = "willxtracker.phr.ap";
  const GAME = "The Legend of Zelda - Phantom Hourglass";
  let prefs = { server: "", name: "", on: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  let password = "";   // jamais enregistré

  // ----- Noms Archipelago -> cases du tracker -----
  const ONE = {
    "Oshus' Sword": "sword", "Boomerang": "boomerang", "Grappling Hook": "grapple", "Hammer": "hammer", "Shovel": "shovel",
    "Cannon": "cannon", "Salvage Arm": "salvage", "Fishing Rod": "fishing", "Cyclone Slate": "cyclone", "Phantom Hourglass": "hourglass",
    "Phantom Blade": "blade", "Hero's New Clothes": "clothes", "Kaleidoscope": "kaleidoscope", "Guard Notebook": "notebook",
    "Wood Heart": "woodheart", "Swordsman's Scroll": "scroll", "Jolene's Letter": "letter", "Big Catch Lure": "lure",
    "SW Sea Chart": "chart_sw", "NW Sea Chart": "chart_nw", "SE Sea Chart": "chart_se", "NE Sea Chart": "chart_ne",
    "Sun Key": "sunkey", "Ghost Key": "ghostkey", "King's Key": "kingskey", "Regal Necklace": "necklace",
    "Courage Crest": "crest_courage", "Triforce Crest": "crest_triforce",
    "Spirit of Power": "s_power", "Spirit of Wisdom": "s_wisdom", "Spirit of Courage": "s_courage",
    "Crimzonine": "crimsonine", "Azurine": "azurine", "Aquanine": "aquanine",
    "Golden Frog Glyph X": "warp_x", "Golden Frog Glyph Phi": "warp_phi", "Golden Frog Glyph N": "warp_n",
    "Golden Frog Glyph Omega": "warp_omega", "Golden Frog Glyph W": "warp_w", "Golden Frog Glyph Square": "warp_square",
    "Ship: Bright Ship": "ship_bright", "Ship: Iron Ship": "ship_iron", "Ship: Stone Ship": "ship_stone", "Ship: Vintage Ship": "ship_vintage",
    "Ship: Demon Ship": "ship_demon", "Ship: Tropical Ship": "ship_tropical", "Ship: Dignified Ship": "ship_dignified",
    "Ship: Golden Ship": "ship_gold",
    "Fish: Skippyjack": "fish_skippyjack", "Fish: Toona": "fish_toona", "Fish: Loovar": "fish_loovar",
    "Fish: Rusty Swordfish": "fish_swordfish", "Fish: Legendary Neptoona": "fish_neptoona", "Fish: Stowfish": "fish_stowfish",
    "Swordfish Shadows": "fish_shadows",
  };
  const ADD = {   // chaque exemplaire reçu ajoute 1
    "Sword (Progressive)": "sword", "Bombs (Progressive)": "bombs", "Bomb Bag": "bombs", "Bomb Bag Upgrade": "bombs",
    "Bow (Progressive)": "bow", "Bow": "bow", "Quiver Upgrade": "bow",
    "Bombchus (Progressive)": "bombchu", "Bombchu Bag": "bombchu", "Bombchu Bag Upgrade": "bombchu",
    "Spirit of Power (Progressive)": "s_power", "Spirit of Wisdom (Progressive)": "s_wisdom", "Spirit of Courage (Progressive)": "s_courage",
    "Power Upgrade": "s_power", "Wisdom Upgrade": "s_wisdom", "Courage Upgrade": "s_courage",
    "Power Gem": "g_power", "Wisdom Gem": "g_wisdom", "Courage Gem": "g_courage",
  };
  const DUNGEONS = { "Temple of the Ocean King": ["tok", 6], "Mountain Passage": ["mp", 3], "Temple of Fire": ["fire", 3],
    "Temple of Wind": ["wind", 1], "Temple of Courage": ["courage", 3], "Temple of Ice": ["ice", 3], "Mutoh's Temple": ["mutoh", 2] };
  // métaux « rares » ajoutés par le randomizer : ils remplissent les cases Récompense 1 à 5
  const RARE = ["Rare Metal", "Additional Rare Metal", "Verdanine", "Lavendine", "Amberine", "Vermilline", "Burgundine", "Crystaline",
    "Carrotine", "Olivine", "Chartreusine", "Violetine", "Ceruline", "Fuchsianine", "Saffrine", "Sepianine", "Apricotine", "Scarletine",
    "Coraline", "Magentine", "Cyanine", "Mauvine", "Indigorine", "Junipine", "Viridine", "Limeinine", "Mintine", "Umberine", "Lilacine",
    "Saffronine"];

  let itemName = {}, locName = {}, slot = {}, received = [], last = {};

  function itemValues() {
    const values = {};
    const max = (id, v) => { values[id] = Math.max(values[id] || 0, v); };
    const add = (id, v) => { values[id] = (values[id] || 0) + v; };
    let rods = 0, spirits = 0, rare = 0;
    for (const id of received) {
      const name = itemName[id];
      if (!name) continue;
      let m;
      if (ONE[name]) max(ONE[name], 1);
      else if (ADD[name]) add(ADD[name], 1);
      else if (name === "Phantom Sword") max("sword", 2);
      else if (name === "Fishing Rod (Progressive)") rods++;
      else if (name === "Spirit (Progressive)") spirits++;
      else if (name === "Spirit Upgrade") ["s_power", "s_wisdom", "s_courage"].forEach(s => add(s, 1));
      else if ((m = name.match(/^(Power|Wisdom|Courage) Gem Pack$/))) add("g_" + m[1].toLowerCase(), +slot.spirit_gem_packs || 1);
      else if ((m = name.match(/^Treasure Map #(\d+) /))) max("tr" + m[1], 1);
      else if ((m = name.match(/^Small Key \((.+)\)$/)) && DUNGEONS[m[1]]) add("sk_" + DUNGEONS[m[1]][0], 1);
      else if ((m = name.match(/^Keyring \((.+)\)$/)) && DUNGEONS[m[1]]) max("sk_" + DUNGEONS[m[1]][0], DUNGEONS[m[1]][1]);
      else if (RARE.includes(name) && rare < 5) max("extra" + ++rare, 1);
    }
    if (rods) max("fishing", 1);
    if (rods > 1) max("lure", 1);
    if (rods > 2) max("fish_shadows", 1);
    ["s_power", "s_wisdom", "s_courage"].slice(0, spirits).forEach(s => max(s, 1));
    return values;
  }

  // on n'enlève jamais rien, et un clic de ta part n'est pas réécrit sans nouveauté
  function applyItems() {
    window.phLogic?.received(received.map(id => itemName[id]).filter(Boolean));
    for (const [id, v] of Object.entries(itemValues())) {
      const cell = CELLS[id];
      if (!cell || last[id] === v) continue;
      last[id] = v;
      const next = Math.max(get(id), Math.min(v, cell.max));
      if (next !== get(id)) { state[id] = next; cell.update(); }
    }
    save();
  }
  function applyChecks(list) {
    const done = (state.ph_done ||= {});
    for (const id of list || []) if (locName[id]) done[locName[id]] = 1;
    save();
    window.phPaint?.();
  }

  // ----- Bouton et petite fenêtre de connexion -----
  const button = document.createElement("button");
  button.id = "apbtn";
  button.className = "tgl";
  button.title = "Coche les checks et les objets depuis le serveur Archipelago";
  document.getElementById("auto").after(" ", button);
  const panel = document.createElement("div");
  panel.id = "appanel";
  panel.innerHTML = `<b>Archipelago (Phantom Hourglass)</b>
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
      send({ cmd: "GetDataPackage", games: [GAME] });   // noms des objets et des checks
    } else if (p.cmd === "DataPackage") {
      const game = p.data?.games?.[GAME];
      if (!game) { stop(); return status("Archipelago : erreur", "err", "Cette partie ne contient pas Phantom Hourglass."); }
      const flip = map => Object.fromEntries(Object.entries(map).map(([n, id]) => [id, n]));
      itemName = flip(game.item_name_to_id); locName = flip(game.location_name_to_id);
      send({ cmd: "Connect", game: "", name: prefs.name, password, uuid: "willxtracker-phr",
        version: { major: 0, minor: 6, build: 0, class: "Version" }, items_handling: 7, tags: ["Tracker"], slot_data: true });
    } else if (p.cmd === "ConnectionRefused") {
      const why = (p.errors || []).join(", ");
      stop();
      status("Archipelago : refusé", "err", /Password/.test(why) ? "Mot de passe incorrect." : /Slot/.test(why) ? "Nom de joueur inconnu dans cette partie." : "Connexion refusée : " + why);
    } else if (p.cmd === "Connected") {
      received = []; last = {}; slot = p.slot_data || {};
      window.phLogic?.slot(p.slot_data);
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
    window.phLogic?.received(null);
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
