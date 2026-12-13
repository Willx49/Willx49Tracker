// Logique de la carte ALBWR : fait tourner la logique du pack PopTracker (lbwr_logicgen.js, lbwr_rules.js)
// sur les objets cochés dans le tracker. Utilise les globales de lbwr.html : get, state.
// Niveaux : 3 accessible, 2 seulement avec une astuce hors de ta logique, 1 visible sans pouvoir le prendre, 0 bloqué.
(() => {
  const PREF = "willxtracker.lbwr.logic";
  // réglages de la partie : [clé, libellé, choix] (l'ordre des choix = les étapes du pack)
  const YESNO = ["Non", "Oui"];
  const SETTINGS = [
    ["logic_mode", "Logique", ["Normale", "Difficile", "Glitched", "Glitched avancée", "Enfer"], 0],
    ["sages", "Sages pour le Château de Lorule", ["0", "1", "2", "3", "4", "5", "6", "7"], 7],
    ["pedestal", "Pendentifs au piédestal", ["3", "2 (vanilla)"], 0],
    ["quake", "Séisme actif au départ", YESNO, 1],
    ["swordless", "Sans épée (swordless)", YESNO, 0],
    ["lamp_net", "Lampe et filet comptent comme armes", YESNO, 0],
    ["lampless", "Salles sombres sans lampe", YESNO, 0],
    ["no_bawbs", "Bawmbs exclus", YESNO, 0],
    ["nice_items", "Objets « Nice »", ["Non", "Vanilla", "Mélangés"], 1],
    ["keysy_small", "Sans petites clés", YESNO, 0],
    ["keysy_big", "Sans grandes clés", YESNO, 0],
    ["trials_open", "Porte des épreuves déjà ouverte", YESNO, 0],
    ["vanes", "Girouettes mélangées", YESNO, 0],
    ["cracks", "Fissures mélangées", YESNO, 0],
    ["maiamai", "Maïamaïs mélangés", YESNO, 0],
    ["mm_rewards", "Récompenses de Maïamaï mélangées", YESNO, 0],
    ["ravio", "Boutique de Lavio ouverte", YESNO, 1],
  ];
  let prefs = { on: true, set: {}, cracks: {}, yuga: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const opt = key => prefs.set[key] ?? SETTINGS.find(s => s[0] === key)[3];

  // ----- Objets du pack, reconstruits à partir des cases du tracker -----
  const { rules, checks, nodes, items: DEFS } = window.LBWRRULES;
  const split = s => String(s || "").split(",").map(c => c.trim()).filter(Boolean);
  const items = DEFS.map(def => ({ def, Active: false, CurrentStage: 0, AcquiredCount: 0 }));
  const byCode = {};
  for (const it of items) {
    const all = new Set([...split(it.def.codes), ...(it.def.stages || []).flatMap(s => split(s[0]))]);
    for (const c of all) (byCode[c] ||= []).push(it);
  }
  function provides(it, code) {
    const d = it.def;
    if (d.type === "consumable") return split(d.codes).includes(code) ? it.AcquiredCount : 0;
    if (!it.Active) return 0;
    if (!d.stages) return split(d.codes).includes(code) ? 1 : 0;
    for (let i = Math.min(it.CurrentStage, d.stages.length - 1); i >= 0; i--) {
      if (split(d.stages[i][0]).includes(code)) return 1;
      if (!d.stages[i][1]) break;   // cette étape n'hérite pas des précédentes
    }
    return 0;
  }
  const count = code => (byCode[code] || []).reduce((n, it) => n + provides(it, code), 0);

  function set(code, active, stage) {
    const it = byCode[code]?.[0];
    if (!it) return;
    it.Active = it.def.type === "progressive" && it.def.allow_disabled === false ? true : !!active;
    if (stage !== undefined) it.CurrentStage = Math.max(0, stage);
    if (it.def.type === "consumable") it.AcquiredCount = +active || 0;
  }
  function sync() {
    for (const it of items) {
      it.Active = it.def.initial_active_state || (it.def.type === "progressive" && it.def.allow_disabled === false);
      it.CurrentStage = it.def.initial_stage_idx || 0;
      it.AcquiredCount = 0;
    }
    const v = id => get(id) || 0;
    const sword = v("sword");
    set("swordless", true, sword ? sword + 1 : opt("swordless") ? 0 : 1);
    set("bluemail", true, v("tunic") - 1);
    for (const [id, code] of [["shield", "p_shield"], ["lamp", "p_lamp"], ["net", "p_net"], ["glove", "p_glove"], ["bombs", "p_bombs"],
      ["boomerang", "p_boomerang"], ["hookshot", "p_hookshot"], ["hammer", "p_hammer"], ["frod", "p_firerod"], ["irod", "p_icerod"],
      ["trod", "p_tornadorod"], ["srod", "p_sandrod"], ["merge", "p_bracelet"], ["bottle", "p_bottle"], ["bow", "p_bow"]]) set(code, v(id), v(id) - 1);
    set("trade", true, v("trade") - 1);
    set("quake_on", true, v("quake") || opt("quake") ? 1 : 0);
    set("masterore", true, v("ore"));
    set("maiamai", true, v("maiamai"));
    for (const [id, code] of [["boots", "boots"], ["flippers", "flippers"], ["smooth_gem", "smooth_gem"], ["bee_badge", "bee_badge"],
      ["scroll", "scroll"], ["glasses", "hint_glasses"], ["bell", "bell"], ["pouch", "pouch"], ["foul", "foul"], ["scoot", "scoot"],
      ["great_spin", "great_spin"]]) set(code, v(id));
    set("yuga", prefs.yuga || v("rw_ep") > 0);
    for (const d of ["hs", "ls", "ep", "hg", "th", "pd", "sp", "sw", "tt", "tr", "dp", "ir", "lc"]) {
      const code = d === "hs" || d === "ls" ? d + "_small_key" : d === "tt" ? "tt_small_key" : d + "_small_keys";
      set(code, /_key$/.test(code) ? Math.min(1, v("sk_" + d)) : v("sk_" + d));   // clé unique : has() veut exactement 1
      set(d + "_big_key", v("bk_" + d));
    }
    set("lc_trials_door_open", true, v("lc_trials") || opt("trials_open") ? 1 : 0);
    // récompense de donjon : la case dit laquelle est obtenue
    for (const [d, code] of [["ep", "eastern_"], ["hg", "gales_"], ["th", "hera_"], ["pd", "dark_"], ["sp", "swamp_"], ["sw", "skull_"],
      ["tt", "thieves_"], ["tr", "turtle_"], ["dp", "desert_"], ["ir", "ice_"]]) set(code, v("rw_" + d), v("rw_" + d));
    for (const id of Object.keys(byCode)) if (/^wv_[a-z_]+$/.test(id) && !/shuffle|visited|badged/.test(id)) set(id, v(id));
    for (const n of ["bow", "boomerang", "hookshot", "hammer", "bombs", "frod", "irod", "trod", "srod"]) {
      const chest = { frod: "fire_rod", irod: "ice_rod", trod: "tornado_rod", srod: "sand_rod" }[n] || n;
      set("maiamai_" + chest, v("mm_" + n));
    }
    // fissures : non mélangées, elles s'ouvrent toutes avec la fusion + le séisme (sauf château : fusion seule) ;
    // mélangées, ce sont celles cochées dans le panneau
    const merge = v("merge") >= 2, quake = v("quake") || opt("quake");
    for (const code of crackCodes) set(code, opt("cracks") ? prefs.cracks[code] : merge && (quake || code === "crack_hc" || code === "crack_lc"));
    set("shadyguy", true);                 // il suffit d'aller le voir
    set("blacksmith", v("sword") >= 3);    // récompense « épée trempée » du forgeron obtenue
    if (v("bowoflight")) set("p_bow", true, 2);
    // réglages
    const stage = (code, n) => set(code, true, n);
    stage("logic_mode", opt("logic_mode"));
    stage("lorule_castle_requirement", 7 - opt("sages"));
    stage("pedestal_requirement", opt("pedestal"));
    stage("lamp_and_net_as_weapons", opt("lamp_net"));
    stage("dark_rooms_lampless", opt("lampless"));
    stage("no_progression_enemies", opt("no_bawbs"));
    stage("nice_items", opt("nice_items"));
    stage("weather_vanes", opt("vanes"));
    stage("crack_shuffle", opt("cracks"));
    stage("maiamai_mayhem", opt("maiamai"));
    stage("shuffle_maiamai_rewards", opt("mm_rewards"));
    stage("maiamai_limit", 100);
    stage("ravio_shop_setting", opt("ravio"));
    set("keysy_small", opt("keysy_small"));
    set("keysy_big", opt("keysy_big"));
  }

  const crackCodes = Object.keys(byCode).filter(c => /^crack_(?!shuffle)/.test(c)).sort();

  // ----- Évaluation -----
  const L = { None: "none", Inspect: "inspect", SequenceBreak: "sequence", Normal: "normal" };
  const RANK = { none: 0, inspect: 1, sequence: 2, normal: 3 };
  const T = x => x !== false && x !== null && x !== undefined;   // vrai comme en Lua (0 compte pour vrai)
  const level = x => typeof x === "number" ? (x > 0 ? 3 : 0) : x === true ? 3 : RANK[x] ?? 0;
  const nodeCache = {}, levelCache = {};
  const fns = window.ALBWLogic({
    AccessibilityLevel: L, T,
    A: (a, b) => T(a) ? b() : a,
    O: (a, b) => T(a) ? a : b(),
    tonumber: x => x === null || x === undefined ? null : Number(x),
    print: () => {},
    has_crack_map: () => false,
    AutoTracker: { GetConnectionState: () => 0 },
    Tracker: {
      ProviderCountForCode: count,
      FindObjectForCode: code => code.startsWith("@") ? { AccessibilityLevel: Object.keys(L).map(k => L[k])[nodeLevel(code.slice(1))] } : byCode[code]?.[0],
    },
  });

  function atom(a) {
    a = a.trim();
    if (!a) return 3;
    if (a.startsWith("[") && a.endsWith("]")) { const n = atom(a.slice(1, -1)); return n === 0 ? 2 : n; }   // facultatif
    if (a.startsWith("!")) return atom(a.slice(1)) ? 0 : 3;
    if (a.startsWith("^")) a = a.slice(1);
    if (a.startsWith("$")) {
      const [name, ...args] = a.slice(1).split("|");
      if (!fns[name]) throw new Error("fonction inconnue : " + name);
      return level(fns[name](...args));
    }
    if (a.startsWith("@")) return nodeLevel(a.slice(1));
    const [code, n] = a.split(":");
    return count(code) >= (+n || 1) ? 3 : 0;
  }
  function rule(text) {
    const peek = text.includes("{");   // « {…} » : on peut le voir, pas le prendre
    const n = Math.min(3, ...text.replace(/[{}]/g, "").split(",").map(atom));
    return peek ? Math.min(n, 1) : n;
  }
  const ruleSet = i => levelCache[i] ??= Math.max(0, ...rules[i].map(rule));
  const chain = ids => ids.reduce((n, i) => Math.min(n, ruleSet(i)), 3);
  function nodeLevel(path) {
    if (path in nodeCache) return nodeCache[path];
    nodeCache[path] = 0;   // coupe les boucles
    return nodeCache[path] = chain(nodes[path] || []);
  }

  let cache = {}, signature = "", warned = false;
  function refresh() {
    const next = JSON.stringify([prefs, Object.entries(state).filter(([k, v]) => typeof v === "number")]);
    if (next === signature) return false;
    signature = next;
    cache = {};
    for (const k in nodeCache) delete nodeCache[k];
    for (const k in levelCache) delete levelCache[k];
    sync();
    return true;
  }
  function of(key) {
    if (!prefs.on) return 3;
    if (!signature) refresh();
    if (key in cache) return cache[key];
    try { return cache[key] = chain(checks[key] || []); }
    catch (error) {
      if (!warned) console.warn("Logique ALBWR :", key, error);
      warned = true;
      return cache[key] = 3;
    }
  }

  // ----- Panneau des réglages -----
  const panel = document.createElement("div");
  panel.id = "logicpanel";
  const style = document.createElement("style");
  style.textContent = `
    #logicpanel { position: fixed; z-index: 35; top: 8px; right: 8px; width: 330px; max-height: calc(100vh - 16px); overflow: auto; display: none; flex-direction: column; gap: 5px; padding: 10px; background: #17171cf7; color: #fff; border: 1px solid #888; border-radius: 8px; font-size: 12px; }
    #logicpanel label { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    #logicpanel select, #logicpanel button { background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; font: inherit; padding: 2px 4px; }
    #logicpanel details label { justify-content: flex-start; }
    #logicpanel .legend span { display: inline-block; width: 10px; height: 10px; border: 1px solid #000; margin: 0 4px 0 8px; }`;
  document.head.appendChild(style);
  document.body.appendChild(panel);
  const nice = code => code.replace(/^crack_/, "").replace(/_/g, " ");
  function draw() {
    panel.innerHTML = `<b>Logique de la carte</b>
      <label>Activer la logique <input type="checkbox" data-on ${prefs.on ? "checked" : ""}></label>
      <div class="legend"><span style="background:#17d417"></span>accessible<span style="background:#d03a3a"></span>bloqué<span style="background:#f5d018"></span>en partie<br><span style="background:#f08a1d"></span>avec une astuce<span style="background:#3a7bd5"></span>visible seulement</div>
      ${SETTINGS.map(([key, label, choices]) => `<label>${label}<select data-key="${key}">${choices.map((c, i) => `<option value="${i}"${i === opt(key) ? " selected" : ""}>${c}</option>`).join("")}</select></label>`).join("")}
      <label>Yuga vaincu au Palais de l'Est <input type="checkbox" data-yuga ${prefs.yuga ? "checked" : ""}></label>
      <details${opt("cracks") ? "" : " hidden"}><summary>Fissures ouvertes</summary>${crackCodes.map(c => `<label><input type="checkbox" data-crack="${c}" ${prefs.cracks[c] ? "checked" : ""}> ${nice(c)}</label>`).join("")}</details>
      <button data-close>Fermer</button>`;
  }
  const changed = () => { keep(); refresh(); window.lbwrPaint?.(); };
  panel.addEventListener("click", e => { e.stopPropagation(); if (e.target.closest("[data-close]")) panel.style.display = "none"; });
  panel.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.key) prefs.set[t.dataset.key] = +t.value;
    else if (t.dataset.crack) prefs.cracks[t.dataset.crack] = t.checked;
    else if ("yuga" in t.dataset) prefs.yuga = t.checked;
    else if ("on" in t.dataset) prefs.on = t.checked;
    if (t.dataset.key === "cracks") draw();
    changed();
  });

  window.lbwrLogic = {
    level: of,
    get on() { return prefs.on; },
    toggle() { if (panel.style.display === "flex") panel.style.display = "none"; else { draw(); panel.style.display = "flex"; } },
    // réglages lus sur le serveur Archipelago
    slot(data) {
      const pick = (key, value) => { if (value !== undefined && value !== null) prefs.set[key] = +value; };
      pick("logic_mode", data.logic_mode);
      pick("sages", data.lorule_castle_requirement);
      if (data.pedestal_requirement !== undefined) pick("pedestal", data.pedestal_requirement ? 0 : 1);
      if (data.initial_crack_state !== undefined) pick("quake", data.initial_crack_state === 1 ? 1 : 0);
      pick("swordless", data.swordless_mode);
      pick("lamp_net", data.lamp_and_net_as_weapons);
      pick("lampless", data.dark_rooms_lampless);
      pick("no_bawbs", data.no_progression_enemies);
      if (data.nice_items !== undefined) pick("nice_items", [1, 2, 0, 2][data.nice_items]);
      if (data.small_keys !== undefined) pick("keysy_small", data.small_keys === 2 ? 1 : 0);
      if (data.big_keys !== undefined) pick("keysy_big", data.big_keys === 2 ? 1 : 0);
      if (data.keysy !== undefined) { pick("keysy_small", data.keysy === 1 || data.keysy === 3 ? 1 : 0); pick("keysy_big", data.keysy === 2 || data.keysy === 3 ? 1 : 0); }
      if (data.open_trials_door !== undefined) pick("trials_open", data.open_trials_door || data.trials_required === 0 ? 1 : 0);
      if (data.weather_vanes !== undefined) pick("vanes", data.weather_vanes === 1 ? 1 : 0);
      if (data.crack_shuffle !== undefined) pick("cracks", data.crack_shuffle ? 1 : 0);
      pick("maiamai", data.maiamai_mayhem);
      pick("mm_rewards", data.shuffle_maiamai_rewards);
      changed();
    },
  };
  // un objet coché dans le tracker recolore la carte
  setInterval(() => { if (prefs.on && refresh()) window.lbwrPaint?.(); }, 400);
})();
