// Réglages de seed TPR : preset de tournoi, setting string et point de départ aléatoire.
// Décodage de la setting string porté de seed.py (paquet LinSoTracker, d'après Randomizer-Web-Generator).
// Utilise tp_data.js (TPDATA), tp_seed_data.js (TPSEED) et tp_map.js (window.tpApi).
(() => {
  const CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
  const bitsOf = s => [...s].map(c => { const v = CHARS.indexOf(c); if (v < 0) throw new Error("caractère"); return v.toString(2).padStart(6, "0"); }).join("");
  const DUNGEONS = ["ft", "gm", "lbt", "ag", "spr", "tot", "cits", "pot", "hc"];

  function read(seed) {
    const m = /^([0-9a-fA-F]+)s[0-9a-zA-Z\-_]+$/.exec(seed);
    if (!m) throw new Error("format");
    const version = parseInt(m[1], 16);
    if (![6, 7, 8].includes(version)) throw new Error(`version ${version} pas encore connue`);
    const base = m[1].length + 1;
    const head = parseInt(bitsOf(seed[base]), 2), lenChars = head & 7, extra = (head >> 3) & 7;
    const count = parseInt(bitsOf(seed.slice(base + 1, base + 1 + lenChars)), 2);
    const start = base + 1 + lenChars;
    let bits = bitsOf(seed.slice(start, start + count));
    if (extra > 0) bits = bits.slice(0, bits.length - (6 - extra));

    let i = 0;
    const int = n => {
      if (i + n > bits.length) throw new Error("setting string incomplète");
      i += n;
      return parseInt(bits.slice(i - n, i), 2);
    };
    const bool = () => int(1) === 1;
    const list = (width, max) => {
      const out = [];
      while (i + width <= bits.length) { const v = int(width); if (v >= max) break; out.push(v); }
      return out;
    };
    const s = { version }, v14 = version >= 7;
    const B = (...keys) => keys.forEach(k => { s[k] = bool(); });
    const I = (n, ...keys) => keys.forEach(k => { s[k] = int(n); });

    I(2, "logicRules"); I(3, "castleRequirements"); I(2, "palaceRequirements"); I(1, "faronWoodsLogic");
    B("shuffleGoldenBugs", "shuffleSkyCharacters", "shuffleNpcItems"); I(2, "shufflePoes");
    B("shuffleShopItems", "shuffleHiddenSkills");
    if (!v14) I(3, "smallKeySettings", "bigKeySettings", "mapAndCompassSettings");
    else ["SmallKeySettings", "BigKeySettings", "MapAndCompassSettings"].forEach(k => DUNGEONS.forEach(d => I(3, d + k)));
    B("skipPrologue", "faronTwilightCleared", "eldinTwilightCleared", "lanayruTwilightCleared", "skipMdh",
      "skipMinorCutscenes", "fastIronBoots", "quickTransform", "transformAnywhere");
    I(version === 8 ? 3 : 2, "walletSize"); B("modifyShopModels"); I(3, "trapFrequency"); B("barrenDungeons");
    I(2, "goronMinesEntrance"); B("skipLakebedEntrance", "skipArbitersEntrance", "skipSnowpeakEntrance", "skipGroveEntrance");
    I(3, "totEntrance"); B("skipCityEntrance", "instantText", "openMap", "increaseSpinnerSpeed", "openDot");
    I(2, "itemScarcity"); I(3, "damageMagnification"); B("bonksDoDamage");
    if (!v14) B("shuffleRewards"); else B("shuffleFusedShadows", "shuffleMirrorShards");
    B("skipMajorCutscenes", "noSmallKeysOnBosses"); I(3, "startingToD");
    I(5, "hintDistribution"); B("randomizeStartingPoint", "shuffleHiddenRupees", "gmShortcut", "hcShortcut");
    I(3, "iliaQuest"); I(2, "mirrorChamberEntrance", "shuffleDungeonEntrances");
    B("unpairEntrances", "decoupleEntrances", "shuffleFreestandingRupees");
    I(6, "castleRequirementCount"); I(3, "castleBKRequirements"); I(6, "castleBKRequirementCount");
    B("autoFillWallet", "skipBridgeDonation"); I(11, "maloShopDonation"); I(2, "hintImportance");
    B("noPlandoHints", "adjustHintsForCompletionists", "hintDungeonEntrances");
    if (v14) B("shuffleFishJournals", "shuffleLegendaryLoach", "chestSizeMatchesContent", "shuffleGrottoEntrances",
      "shuffleCaveEntrances", "shuffleOneWayEntrances", "shuffleInteriorEntrances", "shuffleExteriorEntrances",
      "shuffleBossEntrances", "shuffleAnimalConversations", "spawnGWolves", "shuffleMinigames", "affordableDonations",
      "ftShortCut", "lbtShortCut", "agShortCut", "sprShortCut", "citsBridgeShortCut", "citsFanShortCut", "potShortCut",
      "alwaysGreatSpin");
    if (version === 8) B("hcSkip", "lessKeyPalace", "skipZant", "coroKey", "autoRefillConsumables", "blownLBTRocks",
      "plummAccess", "lockedLW", "canDropOilBottle");
    s.startingItems = list(9, 0x1FF);
    s.excludedChecks = list(10, 0x3FF);
    if (v14) s.logicalTricks = list(10, 0x3FF);
    return s;
  }

  const optIndex = (name, value) => {
    const o = TPDATA.options.find(x => x.stages[0] === name);
    if (!o) return null;
    let i = Math.max(0, +value);
    if (/^0 for /.test(name)) i = Math.max(0, o.stages.findIndex(n => parseInt(n, 10) === i));   // le paquet saute le 39
    return [o.id, Math.min(i, o.stages.length - 1)];
  };

  // setting string -> { rules, options, excluded, items }
  function decode(text) {
    const r = read(text), M = TPSEED.maps, rules = {}, options = {}, items = {}, excluded = new Set();
    const option = (name, value) => { const p = optIndex(name, value); if (p) options[p[0]] = p[1]; };
    if (r.version >= 7) rules["Other new 1.4 checks"] = true;
    rules["Use Added Drehen S3 Logic"] = r.version === 8;
    Object.entries(M.RULE_MAP_BOOL).forEach(([k, n]) => { if (k in r) rules[n] = !!r[k]; });
    Object.entries(M.RULE_MAP_ENUM_TRUTHY).forEach(([k, n]) => { if (k in r) rules[n] = !!r[k]; });
    Object.entries(M.RULE_MAP_ENUM_TRUTHY_REVERSE).forEach(([k, n]) => { if (k in r) rules[n] = !r[k]; });
    Object.entries(M.RULE_MAP_BOOL_FOR_ITEM).forEach(([k, n]) => option(n, r[k] ? 1 : 0));
    Object.entries(M.RULE_MAP_ENUM_FOR_ITEM).forEach(([k, n]) => { if (k in r) option(n, r[k]); });
    Object.entries(M.RULE_MAP_ENUM_FOR_KEY).forEach(([k, n]) => {
      if (!(k in r)) return;
      option(n, r[k] === 0 ? 1 : r[k] === 4 ? 2 : 0);
      if (k === "smallKeySettings" && r[k] === 4) option("Random Key Overworld", 1);
    });
    option("Ilia Start Letter", r.iliaQuest - 1);
    option("Close Mines", r.goronMinesEntrance === 2 ? 1 : 0);
    Object.values(TPSEED.tricks).forEach(n => { rules[n] = false; });
    (r.logicalTricks || []).forEach(id => { if (TPSEED.tricks[id]) rules[TPSEED.tricks[id]] = true; });
    r.startingItems.forEach(id => { const n = TPSEED.maps.STARTING_ITEM_MAP[id]; if (n) items[n] = (items[n] || 0) + 1; });

    // ----- lieux exclus -----
    const sub = (block, name) => excluded.add(`${block}|${name}`), simple = name => excluded.add(`|${name}`);
    r.excludedChecks.forEach(id => {
      if (TPSEED.checks[id]) simple(TPSEED.checks[id]);
      if (TPSEED.blocks[id]) Object.entries(TPSEED.blocks[id]).forEach(([b, n]) => sub(b, n));
      (TPSEED.groups[id] || []).forEach(o => Object.entries(o).forEach(([b, n]) => sub(b, n)));
    });
    const has = id => r.excludedChecks.includes(id), noPoes = r.shufflePoes === 0 || r.shufflePoes === 2;
    if (!r.shuffleNpcItems) {
      ["Goron Springwater Rush", "Auru's Memo", "Underwater Goron", "Iza Helping Hand", "Ashei Sketch"].forEach(simple);
      if (r.version === 6) simple("Plumm Fruit Balloon Minigame");
      Object.entries({
        "Ordon Village": ["Cat Rescue", "Uli Cradle Delivery"], "Coro": ["Coro Lantern", "Coro Key"],
        "Kakariko Village": ["Shad Dominion Rod"], "Kakariko Graveyard": ["Rutela's Blessing", "Gift from Ralis"],
        "Goron Mines": ["Gor Amato Key Shard", "Gor Ebizo Key Shard", "Gor Liggs Key Shard"],
        "Castle Town": ["Charlo Donation Blessing", "Jovani 20 Poe Souls Reward", "Jovani 60 Poe Souls Reward"],
        "Snowpeak Ruins": ["Yeta Map"], "Hidden Village": ["Skybook from Impaz"], "Hyrule Castle": ["King Bulblin Key"],
        "Cave of Ordeals": ["Great Fairy Reward"],
      }).forEach(([b, list]) => list.forEach(n => sub(b, n)));
      ["Ant", "Mantis", "Butterfly", "Phasmid", "Dayfly", "Stag Beetle", "Ladybug", "Grasshopper", "Beetle", "Pill Bug", "Snail", "Dragonfly"]
        .forEach(bug => ["Male", "Female"].forEach(g => sub("Agitha's Castle", `Agitha ${g} ${bug} Reward`)));
    }
    if (!r.shuffleSkyCharacters) {
      ["Faron Woods", "Gorge", "Eldin Bridge", "Hylia Bridge", "Gerudo Desert"].forEach(a => { simple(`${a} Sky Character`); simple(`${a} Owl Statue Chest`); });
      ["Amphitheater Sky Character", "Amphitheater Owl Statue Chest"].forEach(n => sub("Amphitheater", n));
    }
    // quête d'Ilia
    if (r.iliaQuest >= 1) sub("Kakariko Village", "Renado's Letter");
    if (r.iliaQuest >= 2) sub("Castle Town", "Telma Invoice");
    if (r.iliaQuest >= 3) { simple("Wooden Statue"); sub("Castle Town", "Medicine Scent"); }
    if (r.iliaQuest >= 4) sub("Hidden Village", "Impaz Ilia Charm");
    if (has(395) && has(382)) {
      sub("Hidden Village", "Impaz Ilia Charm");
      if (has(166) && (has(391) || noPoes)) {
        simple("Wooden Statue"); sub("Hidden Village", "Hint Sign near Cucco"); sub("Castle Town", "Medicine Scent");
        if (has(449)) { sub("Castle Town", "Telma Invoice"); sub("Kakariko Village", "Renado's Letter"); }
      }
    }
    if (has(362) && (has(266) || noPoes)) simple("Death Mountain Hint Sign");
    if (has(158) && ((has(250) && has(304) && has(379)) || noPoes)) sub("Cave of Ordeals", "Entrance Hint Sign");
    if ([77, 138, 144, 147, 148, 156, 193, 200, 233, 236, 333, 386, 421, 429, 454].every(has) && (noPoes || [71, 99, 232].every(has)))
      sub("Lake Lantern Cave", "Lake Lantern Cave Hint Sign");
    if (r.version === 8 && r.plummAccess && !(r.startingItems.includes(57) || r.startingItems.includes(87))) simple("Plumm Fruit Balloon Minigame");
    else rules["Close Domain"] = false;
    return { rules, options, items, excluded: [...excluded], notes: { entrances: r.shuffleDungeonEntrances > 0, spawn: r.randomizeStartingPoint } };
  }

  // ----- Presets -----
  const OPTION_NAMES = new Set(TPDATA.options.map(o => o.stages[0]));
  // preset de tournoi du paquet -> même forme que ci-dessus
  function fromRule(rule) {
    const p = { rules: Object.fromEntries(rule.sets || []), options: {}, items: {}, excluded: [] };
    (rule.clicks || []).forEach(([name, n]) => {
      if (OPTION_NAMES.has(name)) { const o = optIndex(name, 0); p.options[o[0]] = n; }
      else if (n > 0) p.items[name] = n;
    });
    return p;
  }
  const BUILTIN = Object.fromEntries(TPDATA.rules.filter(r => r.group === "TournamentRuleset").map(r => [r.name.replace(" Ruleset", ""), fromRule(r)]));
  const KEY = "willxtracker.tp.presets";
  let cfg = { mine: {}, last: "", hidden: [] };
  try { cfg = { ...cfg, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
  const keep = () => localStorage.setItem(KEY, JSON.stringify(cfg));

  const defs = Object.values(TPDATA.groups).flat();
  function setItem(name, n) {
    const d = defs.find(x => x.name === name);
    if (!d || !n || !CELLS[d.id]) return;
    const value = Math.min(d.always ? 1 + n : n, CELLS[d.id].max);
    if ((Number(state[d.id]) || 0) < value) { state[d.id] = value; CELLS[d.id].update(); }
  }
  function apply(p) {
    const api = window.tpApi, from = api.spawn();   // le départ est propre à la seed : un preset ne le change pas
    state.tp_rules = {};   // on repart des réglages par défaut, puis le preset
    TPDATA.options.forEach(o => { delete state[o.id]; });
    Object.entries(p.rules || {}).forEach(([n, on]) => { state.tp_rules[n] = on ? 1 : 0; });
    Object.assign(state, p.options || {});
    state.tp_excluded = p.excluded || [];
    state.tp_start = p.items || {};   // objets de départ, pour « Enregistrer »
    if (from) api.setSpawn(from);
    Object.entries(p.items || {}).forEach(([n, v]) => setItem(n, v));
    state.tp_applied = 1;
    save();
    api.refresh();
  }
  // réglages en cours, pour les enregistrer sous un nom
  function current() {
    const options = Object.fromEntries(TPDATA.options.filter(o => o.id in state).map(o => [o.id, state[o.id]]));
    const rules = Object.fromEntries(Object.entries(state.tp_rules || {}).filter(([n]) => !window.tpApi.isSpawn(n)));
    return { rules, options, excluded: state.tp_excluded || [], items: state.tp_start || (cfg.mine[cfg.last] || BUILTIN[cfg.last])?.items || {} };
  }

  // ----- Case « Réglages » -----
  const box = document.getElementById("g-spawn");
  box.innerHTML = `
    <div class="row"><b>PRESET</b><select id="tp-preset"></select><button type="button" id="tp-del" title="Enlever ce preset">✕</button><button type="button" id="tp-back" title="Remettre les presets de tournoi enlevés">↺</button></div>
    <div class="row"><b>SEED</b><input id="tp-string" type="text" placeholder="Coller la setting string" spellcheck="false"><button type="button" id="tp-read">Appliquer</button></div>
    <div class="row"><b>GARDER</b><input id="tp-name" type="text" placeholder="Nom (ex. Tournoi S3)" maxlength="40"><button type="button" id="tp-save">Enregistrer</button></div>
    <div class="row"><b>DÉPART</b><select id="tp-spawn"></select></div>
    <div id="tp-info"></div>`;
  const $ = id => document.getElementById(id);
  const info = t => { $("tp-info").textContent = t || ""; };
  function drawPresets() {
    const sel = $("tp-preset");
    sel.innerHTML = "";
    sel.add(new Option("Aucun / personnalisé", ""));
    [["Tournois", Object.fromEntries(Object.entries(BUILTIN).filter(([n]) => !cfg.hidden.includes(n)))], ["Mes presets", cfg.mine]].forEach(([label, set]) => {
      if (!Object.keys(set).length) return;
      const g = document.createElement("optgroup");
      g.label = label;
      Object.keys(set).forEach(n => g.append(new Option(n, n)));
      sel.append(g);
    });
    sel.value = cfg.mine[cfg.last] || BUILTIN[cfg.last] ? cfg.last : "";
    $("tp-del").disabled = !sel.value;
    $("tp-back").hidden = !cfg.hidden.length;
  }
  function choose(name) {
    const p = cfg.mine[name] || BUILTIN[name];
    cfg.last = p ? name : "";
    keep();
    apply(p || {});
    drawPresets();
    info(p && /Season 2/.test(name) ? "Season 2 : les entrées sont mélangées. Choisis-les dans le carré des donjons." : "");
  }
  $("tp-preset").addEventListener("change", e => choose(e.target.value));
  $("tp-del").addEventListener("click", async () => {
    const name = $("tp-preset").value, own = !!cfg.mine[name];
    if (!name || !await askConfirm(own ? `Supprimer ton preset « ${name} » ?` : `Enlever « ${name} » de la liste ? Le bouton ↺ le remettra.`)) return;
    if (own) delete cfg.mine[name]; else cfg.hidden.push(name);
    cfg.last = "";
    keep(); drawPresets();
    info(`Preset « ${name} » enlevé.`);
  });
  $("tp-back").addEventListener("click", () => { cfg.hidden = []; keep(); drawPresets(); info("Presets de tournoi remis."); });
  $("tp-read").addEventListener("click", () => {
    const text = $("tp-string").value.trim();
    if (!text) return;
    let p;
    try { p = decode(text); } catch (e) { info(`Setting string non reconnue (${e.message}).`); return; }
    cfg.last = "";
    keep(); apply(p); drawPresets();
    info(`Seed appliquée (${p.excluded.length} lieux exclus).`
      + (p.notes.spawn ? " Départ aléatoire : choisis-le dans DÉPART." : "")
      + (p.notes.entrances ? " Entrées mélangées : choisis-les dans le carré des donjons." : ""));
  });
  $("tp-save").addEventListener("click", () => {
    const name = $("tp-name").value.trim();
    if (!name) { info("Écris d'abord un nom."); return; }
    if (BUILTIN[name]) { info("Ce nom est déjà un preset de tournoi."); return; }
    cfg.mine[name] = current();
    cfg.last = name;
    keep(); drawPresets();
    $("tp-name").value = "";
    info(`Preset « ${name} » enregistré.`);
  });

  // point de départ : une seule règle « Random Spawn » active
  const spawn = $("tp-spawn");
  spawn.add(new Option("Normal (Ordon)", ""));
  let group = null;
  TPDATA.rules.filter(r => r.list === "Random Spawn").forEach(r => {
    if (!group || group.label !== r.head) { group = document.createElement("optgroup"); group.label = r.head; spawn.append(group); }
    group.append(new Option(r.name, r.name));
  });
  spawn.addEventListener("change", () => { window.tpApi.setSpawn(spawn.value); save(); window.tpApi.refresh(); });
  window.syncSeed = () => { spawn.value = window.tpApi.spawn(); };

  drawPresets();
  // après un Reset, le preset choisi est remis
  if (!state.tp_applied && (cfg.mine[cfg.last] || BUILTIN[cfg.last])) apply(cfg.mine[cfg.last] || BUILTIN[cfg.last]);
  window.syncSeed();
  window.tpSeed = { decode, builtin: BUILTIN };
})();
