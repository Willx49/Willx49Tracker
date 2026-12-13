// Auto-tracking Spirit Tracks (BizHawk) via lua/str_autotracker.lua.
// Adresses : monde Archipelago « Spirit Tracks » (version européenne du jeu).
// Utilise les globales de str.html : state, save, get, CELLS. Le tracker ne décoche jamais rien tout seul.
(() => {
  const AUTO_PREF = "willxtracker.str.auto";
  const btn = document.getElementById("auto");
  const AUTO = { on: false, last: {}, timer: null, busy: false };
  // blocs écrits par le script Lua : [adresse, taille], à la suite
  const BLOCKS = [[0x265300, 0x500], [0x268F80, 0x170], [0x262030, 0x7]];

  // voies des rails : nom sur la carte -> [adresse, bit]
  const RAILS = {
    "Forest Glyph": [0x265715, 0x80], "Snow Glyph": [0x265716, 0x01], "Ocean Glyph": [0x265716, 0x02], "Fire Glyph": [0x265716, 0x04],
    "Forest Source": [0x265714, 0x10], "Snow Source": [0x265714, 0x20], "Ocean Source": [0x265714, 0x40], "Fire Source": [0x265714, 0x80],
    "Sand Source": [0x26572E, 0x01], "Compass of Light": [0x2653B0, 0x40],
    "Wooded Temple Tracks": [0x2653B0, 0x02], "Blizzard Temple Tracks": [0x2653B0, 0x04], "Marine Temple Tracks": [0x2653B0, 0x08],
    "Mountain Temple Tracks": [0x2653B0, 0x10], "Desert Temple Tracks": [0x2653B0, 0x20],
    "Ocean Shortcut Tracks": [0x2653B4, 0x02], "E Mayscore Bridge Tracks": [0x2653B4, 0x04], "Forest Realm SE Portal Tracks": [0x2653B4, 0x08],
    "Ends of the Earth Tracks": [0x2653B4, 0x10], "W Castle Town Tracks": [0x2653B4, 0x20], "W Forest Realm Tracks": [0x2653B4, 0x40],
    "Forest Realm SW Cave Tracks": [0x2653B4, 0x80],
    "W Wooded Temple Tracks": [0x2653B5, 0x01], "N Castle Town Tracks": [0x2653B5, 0x02], "Snowdrift Station Tracks": [0x2653B5, 0x04],
    "Snow Realm Bridge Tracks": [0x2653B5, 0x08], "N Icy Spring Tracks": [0x2653B5, 0x10], "Slippery Station Tracks": [0x2653B5, 0x20],
    "Lost at Sea Station Tracks": [0x2653B5, 0x40], "Ocean Portal Tracks": [0x2653B5, 0x80],
    "Pirate Hideout Tracks": [0x2653B6, 0x01], "Fire Realm Sand Portal Tracks": [0x2653B6, 0x02], "Dark Ore Mine Tracks": [0x2653B6, 0x04],
    "Snow Realm Gorge Tracks": [0x2653B6, 0x08], "Disorientation Station Tracks": [0x2653B6, 0x10], "Desert Tracks": [0x2653B6, 0x20],
  };
  // passagers : case -> [adresse, bit]
  const PASSENGERS = {
    alfonzo: [0x265725, 0x40], kenzo: [0x26572C, 0x20], ferrus: [0x26574E, 0x80], joe: [0x265750, 0x02], mona: [0x26574F, 0x20],
    dovok: [0x26574A, 0x04], carben: [0x26571D, 0x10], kofu: [0x26574B, 0x20], noko: [0x26574E, 0x10], wadatsumi: [0x265748, 0x40],
    citygoron: [0x26574E, 0x01], snowgoron: [0x26574C, 0x02],
  };
  const SONGS = ["awakening", "healing", "birds", "light", "discovery"];
  // petites clés gardées hors du donjon : [case, adresse, masque, unité, numéro du donjon]
  const KEYS = [
    ["sk_tunnel", 0x265784, 0x01, 0x01, 0x18], ["sk_wooded", 0x265784, 0x06, 0x02, 0x19], ["sk_blizzard", 0x265784, 0x08, 0x08, 0x1A],
    ["sk_marine", 0x265784, 0x30, 0x10, 0x1B], ["sk_desert", 0x265784, 0xC0, 0x40, 0x1D], ["sk_mountain", 0x265786, 0x03, 0x01, 0x1C],
    ["sk_tos2", 0x265785, 0x03, 0x01, 0x132], ["sk_tos4", 0x265785, 0x0C, 0x04, 0x134], ["sk_tos5", 0x265785, 0x30, 0x10, 0x135],
    ["sk_tos6", 0x265785, 0xC0, 0x40, 0x136],
  ];
  // mêmes ordres que les cases du tracker
  const STAMP_IDS = ["castletown", "outsetvillage", "mayscore", "woodlandsanctuary", "anoukivillage", "snowfallsanctuary",
    "papuziavillage", "islandsanctuary", "goronvillage", "valleysanctuary", "dunesanctuary", "woodedtemple", "blizzardtemple",
    "marinetemple", "mountaintemple", "deserttemple", "piratehideout", "tradingpost", "icyspring"];
  const TREASURES = ["demonfossil", "stalfosskull", "starfragment", "beelarvae", "woodheart", "darkpearlloop", "whitepearlloop",
    "rutocrown", "dragonscale", "piratesnecklace", "palacedish", "goronamber", "mysticjade", "ancientgoldcoin", "pricelessstone", "regalring"];
  const RABBITS = ["grass", "snow", "ocean", "mountain", "sand"];

  function readGame(hex) {
    const b = a => {
      let at = 0;
      for (const [start, size] of BLOCKS) {
        if (a >= start && a < start + size) return parseInt(hex.substr((at + a - start) * 2, 2), 16);
        at += size;
      }
      return 0;
    };
    const u16 = a => b(a) + 256 * b(a + 1);
    const on = ([a, bit]) => (b(a) & bit ? 1 : 0);
    const items0 = b(0x265320), items2 = b(0x265322);
    const quiver = (have, capacity) => (items0 & have ? 1 + Math.min(2, b(capacity)) : 0);
    const v = {
      sword: items2 & 0x04 ? 2 : items2 & 0x02 ? 1 : 0, shield: items2 & 0x40 ? 2 : items2 & 0x01 ? 1 : 0,
      bombs: quiver(0x10, 0x265331), bow: quiver(0x08, 0x265330), bow_light: on([0x26572A, 0x01]),
      whirlwind: on([0x265320, 0x01]), boomerang: on([0x265320, 0x02]), whip: on([0x265320, 0x04]), sand_wand: on([0x265320, 0x20]),
      cannon: on([0x265717, 0x80]), wagon: on([0x265718, 0x02]), net: on([0x26572E, 0x40]), flute: on([0x265322, 0x80]),
      compass: on([0x2653B0, 0x40]), sword_beam: on([0x265322, 0x10]), great_spin: on([0x265322, 0x20]), stampbook: on([0x265739, 0x02]),
    };
    SONGS.forEach((s, i) => { v["song_" + s] = b(0x268FB0) >> i & 1; });
    Object.entries(PASSENGERS).forEach(([id, at]) => { v["p_" + id] = on(at); });
    const stage = u16(0x2690E0);
    KEYS.forEach(([id, a, mask, unit, dungeon]) => {
      const stored = (b(a) & mask) / unit;
      v[id] = stage === dungeon && b(0x26532F) <= 8 ? Math.max(stored, b(0x26532F)) : stored;
    });
    // carnet : 20 emplacements, numéro du tampon (0 = Tour des esprits, 255 = vide)
    const stamps = Array.from({ length: 20 }, (_, i) => b(0x268F8C + i));
    if (stamps.some(x => x !== 0)) {
      STAMP_IDS.forEach((id, i) => { v["st_" + id] = stamps.includes(i + 1) ? 1 : 0; });
      v.st_towerofspirits = stamps.includes(0) ? 1 : 0;
    }
    TREASURES.forEach((id, i) => { const n = u16(0x269000 + 2 * i); v["t_" + id] = n <= 99 ? n : 0; });
    // lapins : 10 bits par royaume
    let bits = 0n;
    for (let i = 6; i >= 0; i--) bits = bits << 8n | BigInt(b(0x262030 + i));
    RABBITS.forEach((id, i) => { v["r_" + id] = (bits >> BigInt(10 * i) & 0x3FFn).toString(2).replace(/0/g, "").length; });
    const rails = Object.entries(RAILS).filter(([, at]) => on(at)).map(([name]) => name);
    return { values: v, rails };
  }

  function apply({ values, rails }) {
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
    let railChanged = 0;
    rails.forEach(name => {
      const key = "rail_" + name;
      if (AUTO.last[key]) return;   // déjà vu : si tu l'éteins à la main, il reste éteint
      AUTO.last[key] = 1;
      if (!state[key]) { state[key] = 1; railChanged++; }
    });
    if (railChanged) window.stRails?.();
    if (changed || railChanged) save();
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
      const r = await fetch("str", { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      const s = await r.json();
      if (!AUTO.on) return;
      if (!s.fresh) status("Auto-tracking : ON · script Lua absent", "wait", "Charge lua\\str_autotracker.lua dans BizHawk et laisse le jeu tourner.");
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
