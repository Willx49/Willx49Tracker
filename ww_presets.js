// Onglet Presets du tracker WWR : règle les checks affichés, la logique et les objets de départ.
// Utilise les globales de wwr.html : state, save.
(() => {
  const MINE = "willxtracker.ww.presets";   // gardé à part : Reset ne l'efface pas
  let mine = [];
  try { mine = JSON.parse(localStorage.getItem(MINE)) || []; } catch {}
  const keepMine = () => localStorage.setItem(MINE, JSON.stringify(mine));
  // presets d'origine retirés de la liste (on peut les remettre)
  const HIDDEN = "willxtracker.ww.hidden";
  let hidden = [];
  try { hidden = JSON.parse(localStorage.getItem(HIDDEN)) || []; } catch {}
  const keepHidden = () => localStorage.setItem(HIDDEN, JSON.stringify(hidden));
  const ER = ["dungeon", "miniboss", "boss", "secret_cave", "inner", "fairy"];
  const ITEM_IDS = new Set(WWDATA.items.map(d => d.id));
  // réglages d'affichage du tracker : un preset ne les touche pas
  const isDisplay = k => /^set_(sequence_break|setting_show)/.test(k);
  const isNote = k => k.startsWith("hint_");

  // ----- « Settings string » du randomizer wwrando (base64 + zlib, options codées bit par bit) -----
  const PROG = { dungeons: "dungeons", tingle_chests: "tinglechests", dungeon_secrets: "secretpot", puzzle_secret_caves: "puzzlecaves",
    combat_secret_caves: "combat", savage_labyrinth: "labyrinth", great_fairies: "fairies", short_sidequests: "shortsq",
    long_sidequests: "longsq", spoils_trading: "spoilssq", minigames: "minigames", battlesquid: "sploosh", free_gifts: "gifts",
    mail: "mail", platforms_rafts: "lookouts", submarines: "submarines", eye_reef_chests: "reefs", big_octos_gunboats: "octos",
    triforce_charts: "triforcesalvage", treasure_charts: "treasuresalvage", expensive_purchases: "expensive",
    island_puzzles: "islandpuzzles", misc: "misc" };
  const GEAR = { "Telescope": "telescope", "Magic Armor": "armor", "Hero's Charm": "charm", "Tingle Tuner": "tuner",
    "Grappling Hook": "grapple", "Power Bracelets": "power", "Iron Boots": "boots", "Boomerang": "boomerang", "Hookshot": "hookshot",
    "Bombs": "bombs", "Skull Hammer": "hammer", "Deku Leaf": "leaf", "Hurricane Spin": "hurricane", "Din's Pearl": "din",
    "Farore's Pearl": "farore", "Nayru's Pearl": "nayru", "Ballad of Gales": "ballad", "Song of Passing": "passing",
    "Command Melody": "melody", "Earth God's Lyric": "lyric", "Wind God's Aria": "aria", "Spoils Bag": "spoils", "Bait Bag": "bait",
    "Delivery Bag": "delivery", "Note to Mom": "mom", "Maggie's Letter": "maggie", "Moblin's Letter": "moblin",
    "Cabana Deed": "deed", "Ghost Ship Chart": "ghost", "Empty Bottle": "bottle",
    "Progressive Bow": "bow", "Progressive Quiver": "quiver", "Progressive Bomb Bag": "bombbag", "Progressive Wallet": "wallet",
    "Progressive Picto Box": "picto", "Progressive Sword": "sword", "Progressive Shield": "shield", "Progressive Magic Meter": "magic" };
  const DUNGEON = { DRC: "drc", FW: "fw", TotG: "totg", ET: "et", WT: "wt", FF: "ff" };

  async function readString(text) {
    const raw = Uint8Array.from(atob(text.replace(/\s+/g, "")), c => c.charCodeAt(0));
    const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate"));
    const data = new Uint8Array(await new Response(stream).arrayBuffer());
    const first = data.indexOf(0), second = data.indexOf(0, first + 1);
    if (first < 0 || second < 0) throw new Error("format");
    const version = new TextDecoder().decode(data.slice(0, first)), bits = data.slice(second + 1);
    let pos = 0;
    const take = n => {
      let v = 0;
      for (let i = 0; i < n; i++, pos++) {
        if (pos >= bits.length * 8) throw new Error("trop courte");
        v |= ((bits[pos >> 3] >> (pos % 8)) & 1) << i;
      }
      return v;
    };
    const width = n => n.toString(2).length;
    const o = {};
    for (const [name, kind, a, b] of WWSTRING.schema) {
      if (kind === "bool") o[name] = take(1);
      else if (kind === "int") { o[name] = take(width(b - a)) + a; if (o[name] > b) throw new Error("hors limites"); }
      else if (kind === "enum") { const i = take(width(a.length - 1)); if (i >= a.length) throw new Error("hors limites"); o[name] = a[i]; }
      else if (kind === "set") o[name] = WWSTRING[a.toLowerCase()].filter(() => take(1));
      else {
        o[name] = WWSTRING.regular.filter(() => take(1));
        WWSTRING.progressive.forEach(x => { for (let n = take(3); n > 0; n--) o[name].push(x); });
      }
    }
    // il ne doit rester que le remplissage : sinon la liste des options a changé
    const rest = bits.length * 8 - pos;
    if (rest > 8 || (rest && take(rest) !== 0)) throw new Error("longueur");
    return { version, o };
  }

  // options lues -> même forme qu'un preset
  function fromOptions(name, o) {
    const settings = { tww_obscure: 0, tww_precise: 0, tunerlogic: 0, swift_sail: o.swift_sail,
      tww_rematch_bosses_skipped: o.skip_rematch_bosses, required_bosses: o.required_bosses,
      tww_sword_mode: { START_WITH_SWORD: 0, NO_STARTING_SWORD: 1, SWORDLESS: 3 }[o.sword_mode] };
    Object.entries(PROG).forEach(([k, v]) => { settings[v] = o["progression_" + k]; });
    ["drc", "fw", "totg", "et", "wt", "ff"].forEach(d => { settings["required_bosses_" + d] = 0; });
    // toujours possédés au départ : ils ne sont ni dans les objets mélangés ni au choix
    const items = { windwaker: 1, requiem: 1, sail: 1 };
    const add = (id, n = 1) => { items[id] = (items[id] && !["windwaker", "requiem", "sail"].includes(id) ? items[id] : 0) + n; };
    if (o.sword_mode === "START_WITH_SWORD") add("sword");
    o.starting_gear.forEach(g => {
      let m;
      if (GEAR[g]) add(GEAR[g]);
      else if (/Tingle Statue$/.test(g)) add("statue");
      else if ((m = /^(\w+) (Small Key|Big Key|Dungeon Map|Compass)$/.exec(g))) add(`${DUNGEON[m[1]]}_${{ "Small Key": "small", "Big Key": "big", "Dungeon Map": "map", "Compass": "compass" }[m[2]]}`);
    });
    const startWith = (mode, ids) => { if (mode === "START_WITH") ids.forEach(([id, n]) => { items[id] = n; }); };
    const five = ["drc", "fw", "totg", "et", "wt"];
    startWith(o.shuffle_maps_and_compasses, [...five, "ff"].flatMap(d => [[d + "_map", 1], [d + "_compass", 1]]));
    startWith(o.shuffle_big_keys, five.map(d => [d + "_big", 1]));
    startWith(o.shuffle_small_keys, [["drc_small", 4], ["fw_small", 1], ["totg_small", 2], ["et_small", 3], ["wt_small", 2]]);
    const count = (id, n) => { if (n > 0) items[id] = n; };
    count("triforce", o.num_starting_triforce_shards);
    count("heart_piece", o.starting_pohs);
    count("heart_container", o.starting_hcs - 3);
    count("crest", o.starting_knights_crest);
    count("green", o.starting_green_chu_jelly);
    const er = [["dungeon", "dungeon"], ["miniboss", "miniboss"], ["boss", "boss"], ["secret_cave", "secret_cave"],
      ["inner", "secret_cave_inner"], ["fairy", "fairy_fountain"]].filter(([, k]) => o[`randomize_${k}_entrances`]).map(([t]) => t);
    const excluded = [...new Set(o.excluded_locations.map(n => WWSTRING.keys[n]).filter(Boolean))];
    return { name, settings, items, er, excluded, string: undefined };
  }

  // ce que le tracker ne sait pas reproduire, dit au joueur avant de charger
  function warnings(o) {
    const list = [];
    if (o.required_bosses) list.push(`Coche les ${o.num_required_bosses} boss requis dans l'onglet Presets.`);
    if (o.boss_soul_shuffle) list.push("Âmes de boss mélangées : le tracker ne les compte pas dans la logique.");
    if (o.progression_rupee_dungeon || o.progression_rupee_overworld || o.progression_blue_chu_jellies) list.push("Les rubis et Chu Jelly bleus à ramasser ne sont pas sur la carte.");
    if (o.enabled_tricks.length) list.push(`${o.enabled_tricks.length} astuces activées : non appliquées à la logique.`);
    if (o.num_extra_starting_items) list.push("Ajoute l'objet de départ au hasard reçu dans le jeu.");
    return list;
  }

  async function applyString(text, name) {
    let read;
    try { read = await readString(text); }
    catch { return tell("Impossible de lire cette settings string (copie incomplète, ou format d'une version trop différente)."); }
    if (read.version !== WWSTRING.version && !await askConfirm(`Version « ${read.version} » différente de celle connue (${WWSTRING.version}).\nCertains réglages pourraient être faux. Essayer quand même ?`)) return;
    apply(fromOptions(name, read.o), warnings(read.o));
  }

  async function apply(p, notes = []) {
    if (p.string) return applyString(p.string, p.name);
    if (!await askConfirm(`Charger « ${p.name} » ?\nLes objets, les checks cochés et les entrées trouvées sont remis à zéro (les notes restent).` + (notes.length ? "\n\n• " + notes.join("\n• ") : ""))) return;
    Object.keys(state).forEach(k => { if (!isNote(k) && !isDisplay(k)) delete state[k]; });
    Object.entries(p.settings).forEach(([k, v]) => { state["set_" + k] = v; });
    ER.forEach(t => { if (p.er.includes(t)) state["er_on_" + t] = 1; });
    Object.entries(p.items).forEach(([k, v]) => { if (ITEM_IDS.has(k)) state[k] = v; });
    if (p.excluded.length) state.ww_excluded = p.excluded;
    state.ww_preset = p.name;
    save();
    location.reload();
  }

  // « Mes presets » : les réglages en cours, avec l'inventaire actuel comme objets de départ
  function current(name) {
    const settings = {}, items = {};
    Object.entries(state).forEach(([k, v]) => {
      if (k.startsWith("set_") && !isDisplay(k)) settings[k.slice(4)] = v;
      else if (ITEM_IDS.has(k)) items[k] = v;
    });
    return { name, settings, items, er: ER.filter(t => state["er_on_" + t]), excluded: [...(state.ww_excluded || [])] };
  }

  const style = document.createElement("style");
  style.textContent = `
    #presets { background-image: var(--weave), linear-gradient(var(--keys-a), var(--keys-b)); }
    #g-presets { display: flex; flex-direction: column; gap: 5px; font: 12px "Segoe UI", sans-serif; color: var(--txt); }
    #g-presets .row { display: flex; gap: 4px; }
    #g-presets button, #g-presets input { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; font: inherit; padding: 4px 8px; }
    #g-presets button { cursor: pointer; }
    #g-presets button:disabled { opacity: .4; cursor: default; }
    #g-presets select { flex: 1; min-width: 0; background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; font: inherit; padding: 4px; }
    #g-presets [hidden] { display: none; }
    #g-presets input { flex: 1; min-width: 0; }
    #g-presets .bosses { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; }
    #g-presets .bosses b { flex: 0 0 100%; }
    #g-presets .bosses input { flex: 0 0 auto; }
    #g-presets .info { opacity: .75; }`;
  document.head.appendChild(style);

  const box = document.getElementById("g-presets");
  // Un seul menu déroulant pour tous les presets
  function picker() {
    const official = [...WWSTRING.presets, ...WWPRESETS];
    const shown = official.filter(p => !hidden.includes(p.name));
    const all = [...shown, ...mine];
    const wrap = document.createElement("div");
    wrap.className = "picker";
    wrap.innerHTML = `<label>Preset</label><div class="row"><select><option value="">Aucun / personnalisé</option></select>
      <button class="again" title="Recharger ce preset (nouvelle partie)">⟳</button>
      <button class="del" title="Enlever ce preset">✕</button>
      <button class="back" title="Remettre les presets enlevés">↺</button></div><div class="info"></div>`;
    const sel = wrap.querySelector("select"), note = wrap.querySelector(".info");
    [["Officiels", shown], ["Mes presets", mine]].forEach(([label, list]) => {
      if (!list.length) return;
      const group = document.createElement("optgroup");
      group.label = label;
      list.forEach(p => group.appendChild(new Option(p.name, all.indexOf(p))));
      sel.appendChild(group);
    });
    const active = all.findIndex(p => p.name === state.ww_preset);
    sel.value = active < 0 ? "" : active;
    const chosen = () => sel.value === "" ? null : all[+sel.value];
    note.textContent = chosen()?.desc || "";
    wrap.querySelector(".again").disabled = wrap.querySelector(".del").disabled = !chosen();
    wrap.querySelector(".back").hidden = shown.length === official.length;
    // choisir un preset le charge ; si on annule, le menu revient comme avant
    sel.addEventListener("change", async () => {
      const p = chosen();
      if (p) await apply(p);
      else { delete state.ww_preset; save(); }
      draw();
    });
    wrap.querySelector(".again").addEventListener("click", () => apply(chosen()));
    wrap.querySelector(".del").addEventListener("click", async () => {
      const p = chosen(), at = mine.indexOf(p);
      if (!await askConfirm(at >= 0 ? `Supprimer ton preset « ${p.name} » ?\nIl ne pourra pas être récupéré.` : `Enlever le preset « ${p.name} » de la liste ?\nLe bouton ↺ le remettra.`)) return;
      if (at >= 0) { mine.splice(at, 1); keepMine(); } else { hidden.push(p.name); keepHidden(); }
      draw();
    });
    wrap.querySelector(".back").addEventListener("click", () => { hidden = []; keepHidden(); draw(); });
    return wrap;
  }
  // Race Mode : seuls les donjons cochés ici restent sur la carte
  function bosses() {
    const wrap = document.createElement("div");
    wrap.className = "bosses";
    wrap.innerHTML = `<b>Boss requis (indiqués sur la carte du jeu) :</b>` + [["drc", "DRC"], ["fw", "FW"], ["totg", "TotG"], ["et", "ET"], ["wt", "WT"], ["ff", "FF"]].map(([id, n]) =>
      `<label><input type="checkbox" data-boss="${id}"${state["set_required_bosses_" + id] ? " checked" : ""}> ${n}</label>`).join("");
    wrap.addEventListener("change", e => {
      state["set_required_bosses_" + e.target.dataset.boss] = +e.target.checked;
      save();
    });
    return wrap;
  }
  function draw() {
    box.textContent = "";
    box.appendChild(picker());
    const add = document.createElement("div");
    add.className = "row";
    add.innerHTML = `<input maxlength="40" placeholder="Nom de mon preset" spellcheck="false"><button title="Enregistre les réglages et l'inventaire actuels">Enregistrer</button>`;
    const input = add.querySelector("input");
    add.querySelector("button").addEventListener("click", async () => {
      const name = input.value.trim();
      if (!name) return input.focus();
      if ([...WWSTRING.presets, ...WWPRESETS].some(p => p.name === name)) return tell("Ce nom est déjà pris par un preset officiel.");
      const at = mine.findIndex(p => p.name === name);
      if (at >= 0 && !await askConfirm(`Remplacer le preset « ${name} » ?`)) return;
      mine.splice(at >= 0 ? at : mine.length, at >= 0 ? 1 : 0, current(name));
      state.ww_preset = name; save(); keepMine(); draw();
    });
    box.appendChild(add);
    const code = document.createElement("div");
    code.className = "row";
    code.innerHTML = `<input placeholder="Coller une settings string" spellcheck="false"><button title="Lit la settings string et règle le tracker">Appliquer</button>`;
    code.querySelector("button").addEventListener("click", () => {
      const field = code.querySelector("input");
      if (!field.value.trim()) return field.focus();
      applyString(field.value.trim(), "Settings string");
    });
    box.appendChild(code);
    if (state.set_required_bosses) box.appendChild(bosses());
    const info = document.createElement("div");
    info.className = "info";
    info.textContent = state.ww_excluded?.length ? `${state.ww_excluded.length} checks exclus par le preset sont cachés de la carte.` : "Les presets officiels viennent du monde Wind Waker d'Archipelago.";
    box.appendChild(info);
  }
  draw();
  // les mêmes réglages se changent aussi dans « Options de seed »
  let seen = "";
  setInterval(() => {
    const now = ["", "_drc", "_fw", "_totg", "_et", "_wt", "_ff"].map(k => state["set_required_bosses" + k] || 0).join("");
    if (now !== seen) { seen = now; if (!box.contains(document.activeElement) || document.activeElement.type === "checkbox") draw(); }
  }, 500);
})();
