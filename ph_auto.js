// Auto-tracking Phantom Hourglass (BizHawk) via lua/ph_autotracker.lua.
// Adresses : monde Archipelago « Phantom Hourglass » (version européenne du jeu).
// Utilise les globales de phr.html : state, save, get, CELLS. Le tracker ne décoche jamais rien tout seul.
(() => {
  const AUTO_PREF = "willxtracker.phr.auto";
  const btn = document.getElementById("auto");
  const AUTO = { on: false, last: {}, timer: null, busy: false };
  // blocs écrits par le script Lua : [adresse, taille], à la suite, puis 1 octet : clés du donjon actuel
  const BLOCKS = [[0x1B557C, 0x34], [0x1BA520, 0x1A0], [0x1B2E94, 4]];
  const KEYS_AT = BLOCKS.reduce((n, [, size]) => n + size, 0);
  const DUNGEONS = { 0x25: "tok", 0x27: "mp", 0x1C: "fire", 0x1D: "wind", 0x1E: "courage", 0x1F: "ice", 0x21: "mutoh" };
  // cases à un seul bit : [adresse, bit]
  const BITS = {
    boomerang: [0x1BA644, 0x04], shovel: [0x1BA644, 0x08], grapple: [0x1BA644, 0x40], hammer: [0x1BA645, 0x01],
    cannon: [0x1B5582, 0x01], salvage: [0x1BA649, 0x10], fishing: [0x1BA649, 0x01], scroll: [0x1BA649, 0x20], cyclone: [0x1BA649, 0x40],
    lure: [0x1BA649, 0x80], fish_shadows: [0x1B55A7, 0x10],
    chart_sw: [0x1BA648, 0x02], chart_nw: [0x1BA648, 0x04], chart_se: [0x1BA648, 0x08], chart_ne: [0x1BA648, 0x10],
    sunkey: [0x1BA648, 0x40], kingskey: [0x1BA649, 0x04], ghostkey: [0x1BA649, 0x08], necklace: [0x1B5582, 0x08],
    crest_triforce: [0x1B5580, 0x02], crest_courage: [0x1B558C, 0x04],
    clothes: [0x1B5590, 0x04], kaleidoscope: [0x1B5590, 0x08], notebook: [0x1B5590, 0x10], letter: [0x1B5590, 0x20],
    woodheart: [0x1B5590, 0x80], blade: [0x1B5592, 0x20],
    azurine: [0x1B558B, 0x20], crimsonine: [0x1B558B, 0x40], aquanine: [0x1B558B, 0x80],
    warp_x: [0x1B55A2, 0x80], warp_phi: [0x1B55A3, 0x01], warp_n: [0x1B55A3, 0x02], warp_omega: [0x1B55A3, 0x04],
    warp_w: [0x1B55A3, 0x08], warp_square: [0x1B55A3, 0x10],
  };
  // cartes au trésor 1 à 31 : [adresse, bit]
  const MAPS = [
    [0, 0x80], [0, 0x10], [1, 0x20], [1, 0x80], [0, 0x40], [1, 0x01], [1, 0x08], [0, 0x08], [0, 0x02], [1, 0x10],
    [1, 0x02], [2, 0x20], [2, 0x04], [2, 0x01], [2, 0x02], [2, 0x10], [2, 0x40], [0, 0x04], [1, 0x04], [1, 0x40],
    [0, 0x20], [2, 0x08], [2, 0x80], [3, 0x20], [3, 0x04], [3, 0x02], [3, 0x08], [3, 0x01], [3, 0x10], [3, 0x40], [3, 0x80],
  ];
  const SHIPS = ["bright", "iron", "stone", "vintage", "demon", "tropical", "dignified", "gold"];   // bateaux 1 à 8
  const FISH = ["skippyjack", "toona", "loovar", "swordfish", "neptoona", "stowfish"];

  function readGame(hex) {
    const byte = i => parseInt(hex.substr(i * 2, 2), 16);
    const b = a => {
      let at = 0;
      for (const [start, size] of BLOCKS) {
        if (a >= start && a < start + size) return byte(at + a - start);
        at += size;
      }
      return 0;
    };
    const on = ([a, bit]) => (b(a) & bit ? 1 : 0);
    const items = b(0x1BA644);
    const quiver = (have, upgrades) => (items & have ? 1 + Math.min(2, b(upgrades)) : 0);
    const v = {
      sword: b(0x1BA648) & 0x20 ? 2 : items & 0x01 ? 1 : 0,
      bombs: quiver(0x10, 0x1BA5D2), bow: quiver(0x20, 0x1BA5D0), bombchu: quiver(0x80, 0x1BA5D4),
      hourglass: [0, 1, 2, 3].some(i => b(0x1BA528 + i)) ? 1 : 0,
    };
    for (const [id, at] of Object.entries(BITS)) v[id] = on(at);
    // esprits : 0 = absent, puis 3 niveaux
    const spirit = (...levels) => levels.reduce((n, at, i) => (on(at) ? i + 1 : n), 0);
    v.s_power = spirit([0x1BA646, 0x20], [0x1BA647, 0x01], [0x1BA647, 0x08]);
    v.s_wisdom = spirit([0x1BA646, 0x40], [0x1BA647, 0x02], [0x1BA647, 0x10]);
    v.s_courage = spirit([0x1BA646, 0x10], [0x1BA646, 0x80], [0x1BA647, 0x04]);
    const gems = a => (b(a) <= 20 ? b(a) : 0);
    v.g_courage = gems(0x1BA540); v.g_power = gems(0x1BA541); v.g_wisdom = gems(0x1BA542);
    MAPS.forEach(([offset, bit], i) => { v["tr" + (i + 1)] = on([0x1BA650 + offset, bit]); });
    // pièces de bateau : 8 pièces x 9 bateaux ; la case s'allume dès qu'on a une pièce du bateau
    SHIPS.forEach((ship, s) => {
      v["ship_" + ship] = Array.from({ length: 8 }, (_, part) => b(0x1BA564 + part * 9 + s + 1)).some(n => n > 0) ? 1 : 0;
    });
    FISH.forEach((fish, i) => { v["fish_" + fish] = b(0x1BA5B4 + i) ? 1 : 0; });
    const dungeon = DUNGEONS[b(0x1B2E94)], keys = byte(KEYS_AT);
    if (dungeon && keys <= 7) v["sk_" + dungeon] = keys;
    return v;
  }

  function apply(values) {
    let changed = 0;
    Object.entries(values).forEach(([id, v]) => {
      const cell = CELLS[id];
      if (!cell) return;
      const prev = AUTO.last[id];
      AUTO.last[id] = v;
      if (v === prev || !v) return;
      const next = Math.max(get(id), Math.min(v, cell.max));
      if (next === get(id)) return;
      state[id] = next;
      cell.update(); changed++;
    });
    if (changed) save();
  }

  function status(text, level, tip) {   // level : off | ok | wait | err
    btn.textContent = text;
    btn.classList.toggle("active", level === "ok");
    btn.style.opacity = level === "off" ? "" : "1";
    btn.style.background = level === "wait" ? "#8a6a1c" : level === "err" ? "#7a2a2a" : "";
    if (tip !== undefined) btn.title = tip;
  }
  async function tick() {
    if (!AUTO.on || AUTO.busy) return;
    AUTO.busy = true;
    try {
      const r = await fetch("phr", { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const s = await r.json();
      if (!AUTO.on) return;
      if (!s.fresh) status("Auto-tracking : ON · script Lua absent", "wait", "Charge lua\\ph_autotracker.lua dans BizHawk et laisse le jeu tourner.");
      else if (s.mode !== 1) status("Auto-tracking : ON · en attente d'une partie", "wait", "Script Lua connecté.");
      else { apply(readGame(s.ram)); status("Auto-tracking : ON · jeu connecté", "ok", "Clic pour désactiver"); }
    } catch {
      if (AUTO.on) status("Auto-tracking : ON · tracker injoignable", "err", "L'auto-tracking fonctionne dans WillxTracker.exe.");
    } finally { AUTO.busy = false; }
  }
  function set(on) {
    AUTO.on = on; localStorage.setItem(AUTO_PREF, on ? "1" : "0");
    clearInterval(AUTO.timer); AUTO.timer = null;
    if (on) { AUTO.last = {}; status("Auto-tracking : ON · connexion…", "wait", ""); tick(); AUTO.timer = setInterval(tick, 1000); }
    else status("Auto-tracking : OFF", "off", "Auto-tracking (script Lua) : clic pour activer");
  }
  btn.addEventListener("click", () => set(!AUTO.on));
  set(localStorage.getItem(AUTO_PREF) === "1");
})();
