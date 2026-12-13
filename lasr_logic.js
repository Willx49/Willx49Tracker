// Logique de la carte LASR : fait tourner la logique du pack PopTracker (lasr_logicgen.js, lasr_rules.js)
// sur les objets cochés dans le tracker. Utilise les globales de lasr.html : get, state.
// Niveaux : 3 accessible, 2 seulement avec une astuce hors de ta logique, 0 bloqué.
(() => {
  const PREF = "willxtracker.lasr.logic";
  // réglages de la partie : [code du pack, libellé, activé par défaut]
  const CHECKS = [
    ["s_hp", "Quarts de cœur au sol", 1], ["s_ss", "Coquillages au sol", 1], ["s_tq", "Quête d'échanges", 1],
    ["shop", "Boutique du village (pelle et arc)", 1], ["trendy", "Jeu de la grue", 1], ["dampe", "Donjons de Fossoyeur", 1],
    ["mansion", "Manoir des coquillages", 1], ["rapids", "Course des rapides", 1], ["kanalet", "Feuilles d'or", 1],
    ["owlstatue", "Statues hiboux", 0], ["d0rupee", "Blupees (Donjon des Couleurs)", 0],
  ];
  const RULES = [
    ["fishing", "Pêche rapide", 0], ["opencastle", "Château ouvert", 0], ["freebook", "Livre gratuit", 0],
    ["openmabe", "Village ouvert", 0], ["openmamu", "Mamu ouvert", 0], ["faststalfos", "Stalfos rapide", 0],
    ["badpets", "Logique « Bad Pets »", 0], ["batter", "Chauve-souris folle", 0],
  ];
  const CHOICES = [
    ["level", "Logique", [["l_bas", "Basique"], ["l_adv", "Avancée"], ["l_gli", "Glitched"]]],
    ["steal", "Voler à la boutique", [["s_never", "Jamais"], ["s_swordsteal", "Avec l'épée"], ["s_always", "Toujours"]]],
    ["classic", "D2 classique", [["classic_off", "Non"], ["classic_on", "Oui"]]],
    ["er", "Entrées de donjon mélangées", [["dungeon_er_off", "Non"], ["dungeon_er_on", "Oui"]]],
  ];
  // entrées : [code du pack, nom, fonction « ce donjon est atteignable », numéro]
  const DUNGEONS = [
    ["tc", "Cave Flagello", "tc_dungeon", "1"], ["bg", "Caverne du Génie", "bg_dungeon", "2"], ["kc", "Grotte de la Clé", "kc_dungeon", "3"],
    ["at", "Tunnel du Poisson", "at_dungeon", "4"], ["cm", "Gueule du Silure", "cm_dungeon", "5"], ["fs", "Sanctuaire du Masque", "fs_dungeon", "6"],
    ["et", "Tour de l'Aigle", "et_dungeon", "7"], ["tr", "Roc Tortue", "tr_dungeon", "8"], ["cd", "Donjon des Couleurs", "cd_dungeon", "0"],
  ];
  let prefs = { on: true, set: {}, pick: {}, entr: {} };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));
  const flag = code => prefs.set[code] ?? !![...CHECKS, ...RULES].find(c => c[0] === code)?.[2];
  const pick = key => prefs.pick[key] ?? 0;

  const { rules, checks, roots, codes } = window.LASRRULES;

  // ----- Ce que le joueur possède, sous les noms de codes du pack -----
  let have = {};
  function sync() {
    have = {};
    const add = (code, n = 1) => { have[code] = (have[code] || 0) + n; };
    for (const [id, stages] of Object.entries(codes)) {
      const v = +get(id) || 0;
      if (id === "tunic") stages[Math.min(v, stages.length - 1)].forEach(c => add(c));
      else if (["bottles", "shells", "goldleaf", "chamberstones", "heartpiece"].includes(id) || /^d\dsk$/.test(id)) {
        if (v) stages[0].forEach(c => add(c, v));
      } else if (v) stages[Math.min(v, stages.length) - 1].forEach(c => add(c));
    }
    // noms mal écrits dans le pack : « horn » = la Conque, « dash » = les Bottes
    if (have.conch) add("horn");
    if (have.boots) add("dash");
    for (const [code] of [...CHECKS, ...RULES]) if (flag(code)) add(code);
    if (!flag("shop")) add("shop_off");
    for (const [key, , list] of CHOICES) add(list[pick(key)][0]);
    for (const [code] of DUNGEONS) if (prefs.entr[code] !== undefined && pick("er")) add(`${code}d${prefs.entr[code]}`);
  }
  const count = code => have[code] || 0;

  // ----- Évaluation -----
  const NAMES = ["none", "inspect", "sequence", "normal"];
  const T = x => x !== false && x !== null && x !== undefined;   // vrai comme en Lua (0 compte pour vrai)
  const level = x => typeof x === "number" ? (x > 0 ? 3 : 0) : x === true ? 3 : Math.max(0, NAMES.indexOf(x));
  const fns = window.ALASRLogic({
    T,
    A: (a, b) => T(a) ? b() : a,
    O: (a, b) => T(a) ? a : b(),
    tonumber: x => x === null || x === undefined ? null : Number(x),
    Tracker: { ProviderCountForCode: count },
  });

  let ruleCache = {}, entrCache = {}, cache = {}, forceVanilla = false;
  function atom(a) {
    a = a.trim();
    if (!a) return 3;
    if (a === "k_zolg") a = "$k_zolg";   // « $ » oublié dans le pack
    if (a.startsWith("[") && a.endsWith("]")) { const n = atom(a.slice(1, -1)); return n === 0 ? 2 : n; }   // hors logique
    if (a.startsWith("$")) {
      const [name, ...args] = a.slice(1).split("|");
      if (!fns[name]) return 0;   // fonction absente du pack
      return level(fns[name](...args));
    }
    if (forceVanilla && a === "dungeon_er_off") return 3;
    const [code, n] = a.split(":");
    return count(code) >= (+n || 1) ? 3 : 0;
  }
  // « [l_gli]$k_zolr » : virgule oubliée dans le pack
  const rule = text => Math.min(3, ...text.replace(/\](?=\$)/g, "],").split(",").map(atom));
  const ruleSet = i => ruleCache[i] ??= Math.max(0, ...rules[i].map(rule));
  const chain = ids => ids.reduce((n, i) => Math.min(n, ruleSet(i)), 3);

  // Entrées mélangées : un donjon est atteignable par l'entrée qu'on a notée pour lui,
  // avec les conditions de cette entrée dans le jeu d'origine.
  function entrance(number) {
    if (number in entrCache) return entrCache[number];
    entrCache[number] = 0;   // coupe les boucles
    const saved = [ruleCache, forceVanilla];
    ruleCache = {}; forceVanilla = true;
    const n = Math.max(0, ...(roots[number] || []).filter(r => r.includes("dungeon_er_off")).map(rule));
    [ruleCache, forceVanilla] = saved;
    return entrCache[number] = n;
  }
  const overrides = {};
  for (const [, , fn, number] of DUNGEONS) {
    overrides[fn] = () => {
      const n = Math.max(0, ...DUNGEONS.filter(d => prefs.entr[d[0]] === number).map(d => entrance(d[3])));
      return n ? NAMES[n] : false;
    };
  }
  fns.override(overrides);

  let signature = "", warned = false;
  function refresh() {
    const next = JSON.stringify([prefs, Object.entries(state).filter(([, v]) => typeof v === "number")]);
    if (next === signature) return false;
    signature = next;
    ruleCache = {}; entrCache = {}; cache = {};
    sync();
    return true;
  }
  function of(key) {
    if (!prefs.on) return 3;
    if (!signature) refresh();
    if (key in cache) return cache[key];
    try { return cache[key] = chain(checks[key] || []); }
    catch (error) {
      if (!warned) console.warn("Logique LASR :", key, error);
      warned = true;
      return cache[key] = 3;
    }
  }

  // ----- Panneau des réglages -----
  const panel = document.createElement("div");
  panel.id = "logicpanel";
  const style = document.createElement("style");
  style.textContent = `
    #logicpanel { position: fixed; z-index: 35; top: 8px; right: 8px; width: 330px; max-height: calc(100vh - 16px); overflow: auto; display: none; flex-direction: column; gap: 5px; padding: 10px; background: #17171cf7; color: #fff; border: 1px solid #888; border-radius: 8px; font-size: 12px; box-sizing: border-box; }
    #logicpanel label { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
    #logicpanel select, #logicpanel button { background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; font: inherit; padding: 2px 4px; }
    #logicpanel h5 { margin: 6px 0 0; font-size: 12px; color: #9fd8ff; }
    #logicpanel .legend span { display: inline-block; width: 10px; height: 10px; border: 1px solid #000; margin: 0 4px 0 8px; }`;
  document.head.appendChild(style);
  document.body.appendChild(panel);
  const box = ([code, label]) => `<label>${label}<input type="checkbox" data-set="${code}" ${flag(code) ? "checked" : ""}></label>`;
  const select = (attr, label, choices, value) =>
    `<label>${label}<select ${attr}>${choices.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? " selected" : ""}>${t}</option>`).join("")}</select></label>`;
  function draw() {
    const entries = [["", "?"], ...DUNGEONS.map(d => [d[3], d[1]])];
    panel.innerHTML = `<b>Logique de la carte</b>
      <label>Activer la logique <input type="checkbox" data-on ${prefs.on ? "checked" : ""}></label>
      <div class="legend"><span style="background:#17d417"></span>accessible<span style="background:#d03a3a"></span>bloqué<span style="background:#f5d018"></span>en partie<br><span style="background:#f08a1d"></span>hors de ta logique (astuce ou clé manquante)</div>
      ${CHOICES.map(([key, label, list]) => select(`data-pick="${key}"`, label, list.map(([, t], i) => [i, t]), pick(key))).join("")}
      ${pick("er") ? `<h5>Quel donjon se trouve derrière chaque entrée ?</h5>` + DUNGEONS.map(d => select(`data-entr="${d[0]}"`, "Entrée " + d[1], entries, prefs.entr[d[0]] ?? "")).join("") : ""}
      <h5>Checks mélangés (affichés sur la carte)</h5>${CHECKS.map(box).join("")}
      <h5>Autres réglages</h5>${RULES.map(box).join("")}
      <button data-close>Fermer</button>`;
  }
  const changed = () => { keep(); refresh(); window.lasrPaint?.(); };
  panel.addEventListener("click", e => { e.stopPropagation(); if (e.target.closest("[data-close]")) panel.style.display = "none"; });
  panel.addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.pick) prefs.pick[t.dataset.pick] = +t.value;
    else if (t.dataset.set) prefs.set[t.dataset.set] = t.checked;
    else if (t.dataset.entr) { if (t.value === "") delete prefs.entr[t.dataset.entr]; else prefs.entr[t.dataset.entr] = t.value; }
    else if ("on" in t.dataset) prefs.on = t.checked;
    if (t.dataset.pick === "er") draw();
    changed();
  });

  window.lasrLogic = {
    level: of,
    get on() { return prefs.on; },
    visible: cats => !cats || cats.every(flag),
    toggle() { if (panel.style.display === "flex") panel.style.display = "none"; else { draw(); panel.style.display = "flex"; } },
  };
  // un objet coché dans le tracker recolore la carte
  setInterval(() => { if (prefs.on && refresh()) window.lasrPaint?.(); }, 400);
})();
