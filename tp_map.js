// Map-tracker TPR : points de la carte d'Hyrule, logique et réglages de seed.
// Utilise les globales de tpr.html : state, save, get, appEl, fitToWindow, updateLayout, CELLS, GROUPS.
(() => {
  const PREF = "willxtracker.tp.map";
  let prefs = { scale: 100, objSide: 38, objFull: 100, objStrip: 100, dock: "right", locked: false };
  try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(PREF)) }; } catch {}
  const keep = () => localStorage.setItem(PREF, JSON.stringify(prefs));

  // ----- Petite lecture des conditions : have('X', '>=2'), do('Y'), rules('Z'), not, and, or, True, False -----
  function compile(src) {
    const tokens = src.match(/'[^']*'|"[^"]*"|[A-Za-z_]+|[(),]/g) || [];
    let i = 0;
    const next = () => tokens[i++];
    const or = () => { let a = and(); while (tokens[i] === "or") { i++; const x = a, y = and(); a = env => x(env) || y(env); } return a; };
    const and = () => { let a = unary(); while (tokens[i] === "and") { i++; const x = a, y = unary(); a = env => x(env) && y(env); } return a; };
    function unary() {
      const t = next();
      if (t === "not") { const x = unary(); return env => !x(env); }
      if (t === "(") { const x = or(); i++; return x; }
      if (t === "True") return () => true;
      if (t === "False") return () => false;
      if (t === "have" || t === "do" || t === "rules") {
        i++;   // (
        const args = [];
        while (tokens[i] !== ")" && i < tokens.length) { const a = next(); if (a !== ",") args.push(a.slice(1, -1)); }
        i++;   // )
        return t === "have" ? env => env.have(args[0], args[1]) : t === "do" ? env => env.do(args[0]) : env => env.rules(args[0]);
      }
      return () => false;
    }
    return or();
  }
  const cache = new Map();
  const cond = src => cache.get(src) || cache.set(src, compile(src)).get(src);

  // ----- Ce que possède le joueur -----
  const OPTION_IDS = new Set(TPDATA.options.map(o => o.id));
  const names = {};   // nom d'objet ou d'état -> { id, rang, compteur }
  Object.values(TPDATA.groups).flat().forEach(d => {
    if (d.max) names[d.name] = { id: d.id, count: true };
    else if (d.captions && TPDATA.groups.dungeons.includes(d)) names[d.name] = { id: d.id, rank: 1, dungeon: true };
    else if (d.full) ["", " I", " II", " III", " IV", " V", " VI"].forEach((n, k) => { names[d.name + n] = { id: d.id, rank: Math.max(1, k), sky: true }; });
    else d.stages.forEach((n, k) => { names[n] ||= { id: d.id, rank: k + 1, always: d.always }; });
  });
  TPDATA.options.forEach(o => o.stages.forEach((n, k) => { names[n] ||= { id: o.id, rank: k, option: true }; }));
  names.Boomerang = names["Gale Boomerang"];   // ancien nom utilisé par une condition
  const level = e => Math.max(get(e.id), e.always ? 1 : 0);
  // Entrées de donjons mélangées : tp_er_<entrée> = donjon qu'on y a trouvé (0 = pas encore connu)
  const ER = ["Forest", "Mines", "Lakebed", "Grounds", "Snowpeak", "Time", "Sky", "Palace", "Castle"];
  const ER_TITLES = ["FOREST", "MINE", "LAKEBED", "ARBITER", "SNOWPEAK", "TIME", "SKY", "PALACE", "CASTLE"];
  const erOn = () => ruleOn("Dungeon Entrances Randomizer");
  // le château reste à sa place tant qu'on ne dit pas le contraire
  const inside = i => state["tp_er_" + ER[i]] ?? (ER[i] === "Castle" ? i + 1 : 0);
  function entrance(name) {
    let m = /^Vanilla (\w+)$/.exec(name);
    if (m && ER.includes(m[1])) return !erOn() || inside(ER.indexOf(m[1])) === ER.indexOf(m[1]) + 1;
    if ((m = /^(\w+) in (\w+)$/.exec(name)) && ER.includes(m[1]) && ER.includes(m[2])) return erOn() && inside(ER.indexOf(m[2])) === ER.indexOf(m[1]) + 1;
    if ((m = /^(\w+) Unset$/.exec(name)) && ER.includes(m[1])) return erOn() && !ER.some((_, i) => inside(i) === ER.indexOf(m[1]) + 1);
    return null;
  }
  function have(name, test) {
    const er = entrance(name);
    if (er !== null) return er;
    // fragments du miroir / Fused Shadows reçus d'Archipelago (sinon : les récompenses marquées sous les donjons)
    const got = state[{ "Mirror Shards": "tp_shards", "Fused Shadow": "tp_fused" }[name]];
    if (got > 0 && got >= +(/\d+$/.exec(test || ">=1") || [1])[0]) return true;
    const e = names[name];
    if (!e) return false;
    if (e.option) return get(e.id) === e.rank;
    if (e.sky) return get(e.id) >= e.rank;   // nombre de caractères trouvés
    // donjon : have('X') = terminé ; have('X', '==1' / '==2') = terminé avec masque / miroir
    if (e.dungeon) return get(e.id) > 0 && (!test || get(e.id + "_rw") === +test.slice(2));
    if (e.count) {
      const m = /^(>=|==)(\d+)$/.exec(test || ">=1"), v = get(e.id);
      return m[1] === "==" ? v === +m[2] : v >= +m[2];
    }
    return level(e) >= e.rank;
  }

  // ----- Règles de seed -----
  const ruleState = () => (state.tp_rules ||= {});
  const RULES = Object.fromEntries(TPDATA.rules.map(r => [r.name, r]));
  const ruleOn = n => n in ruleState() ? !!ruleState()[n] : !!RULES[n]?.on;
  function setRule(r, on) {
    ruleState()[r.name] = on ? 1 : 0;
    if (on && r.group) TPDATA.rules.forEach(o => { if (o !== r && o.group === r.group) ruleState()[o.name] = 0; });
    if (on) (r.sets || []).forEach(([n, v]) => { ruleState()[n] = v ? 1 : 0; });
    save();
  }

  // ----- Calcul : les accès se débloquent les uns les autres, on répète jusqu'à stabilité -----
  const actions = Object.entries(TPDATA.actions);
  let access = {};
  const env = { have, rules: ruleOn, do: n => !!access[n === "CanAccessOrdon" ? "CanAccessOrdonVillage" : n] };
  function solve() {
    access = {};
    for (let round = 0; round < 60; round++) {
      let changed = false;
      for (const [name, src] of actions) {
        const v = !!cond(src)(env);
        if (v !== !!access[name]) { access[name] = v; changed = true; }
      }
      if (!changed) break;
    }
  }

  // ----- Checks -----
  const done = () => (state.tp_done ||= {});
  const keyOf = (p, c) => c.g ? `g:${c.g}` : `${p.id}:${c.id}`;
  let hidden = new Set();
  function refreshHidden() {
    hidden = new Set(state.tp_excluded || []);
    TPDATA.rules.forEach(r => {
      if (!r.hide || ruleOn(r.name)) return;
      r.hide.forEach(([block, list]) => list.forEach(n => hidden.add(`${block || ""}|${n}`)));
    });
  }
  const shownChecks = p => p.checks.filter(c => window.apSeed?.has(keyOf(p, c)) ?? !hidden.has(`${p.block ? p.name : ""}|${c.n}`));
  const colorOf = c => cond(c.c)(env) ? "yes" : c.s && cond(c.s)(env) ? "look" : "no";
  function pointColor(p, list) {
    const left = list.filter(c => !done()[keyOf(p, c)]);
    if (!left.length) return "empty";
    const colors = left.map(colorOf), yes = colors.filter(x => x === "yes").length;
    return yes === left.length ? "yes" : yes ? "maybe" : colors.includes("look") ? "look" : "no";
  }

  // ----- Affichage -----
  const style = document.createElement("style");
  style.textContent = `
    #map { padding: 6px; flex: 0 0 auto; overflow: auto; overscroll-behavior: contain; scrollbar-gutter: stable; background: #141416; }
    body.unlocked section#map { outline: none; cursor: auto; }
    #app.strip, #app.strip.wide2 { display: flex; flex-wrap: wrap; width: calc(var(--base-w) * var(--strip-cols) + 1px); }
    #app.strip > header { flex: 0 0 100%; }
    #app.strip > section, #app.strip > section.side { flex: 0 0 var(--base-w); max-width: var(--base-w); width: var(--base-w); margin: 0; }
    #mapbar { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: center; margin-bottom: 6px; font-size: 13px; }
    #map button, #map select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; cursor: pointer; font: inherit; min-width: 26px; }
    #map button:disabled, #map select:disabled { opacity: .4; cursor: default; }
    #map button.active { background: var(--on); border-color: var(--on-line); }
    #map [hidden] { display: none !important; }
    #hyrule { position: relative; margin: 0 auto; aspect-ratio: 819 / 857; container-type: inline-size; }
    #hyrule > img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    #map .point { position: absolute; min-width: 0; padding: 0; border-radius: 0; border: .22cqw solid #000; box-shadow: .15cqw .15cqw 0 #000a; width: 1.5cqw; height: 1.55cqw; }
    #map .point.block { width: 2.3cqw; height: 2.4cqw; }
    #map .point:hover { outline: 2px solid #fff; z-index: 2; }
    #map .yes { background: #17d417; }  #map .maybe { background: #f5d018; }  #map .look { background: #3b8cff; }
    #map .no { background: #e02a2a; }  #map .empty { background: #7a7a7a; }
    #options { font-size: 12px; margin-bottom: 8px; padding: 6px 8px; background: #1d1d22; border: 1px solid #666; border-radius: 6px; max-height: 60vh; overflow: auto; }
    #options h4 { margin: 8px 0 4px; font-size: 13px; }
    #options .rules { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 1px 10px; }
    #options label { display: flex; gap: 5px; align-items: center; cursor: pointer; }
    #mappop { position: fixed; z-index: 30; display: none; width: 300px; max-height: 60vh; overflow: auto; background: #151515f5; border: 1px solid #777; border-radius: 6px; padding: 6px 8px; font-size: 12px; }
    #mappop h5 { margin: 0 0 4px; font-size: 13px; display: flex; justify-content: space-between; gap: 8px; }
    #mappop h5 span { cursor: pointer; }
    #mappop .tpchk { padding: 2px 4px; border-radius: 3px; cursor: pointer; }
    #mappop .tpchk:hover { background: #ffffff1c; }
    #mappop .tpchk.yes { color: #4cf04c; }  #mappop .tpchk.look { color: #6aa8ff; }  #mappop .tpchk.no { color: #ff6a6a; }
    #mappop .tpchk.empty { color: #888; text-decoration: line-through; }
    #mappop .all { margin-top: 5px; background: #2c2c32; color: #fff; border: 1px solid #666; border-radius: 4px; cursor: pointer; }`;
  document.head.appendChild(style);

  const view = document.getElementById("mapview");
  const options = (list, value) => list.map(([v, t]) => `<option value="${v}"${String(v) === String(value) ? " selected" : ""}>${t}</option>`).join("");
  view.innerHTML = `<div id="mapbar">
    <button id="optbtn" title="Réglages de la seed et astuces">Options de seed</button>
    <span title="Taille de la carte dans la place qui lui reste">Carte <button data-size="-5">−</button> <b id="mapsize"></b> <button data-size="5">+</button></span>
    <label>Place <select data-pref="dock">${options([["right", "À droite"], ["left", "À gauche"], ["top", "En haut"], ["bottom", "En bas"]], prefs.dock)}</select></label>
    <button id="maplock" title="Verrouiller la taille et la place de la carte"></button>
    <b id="mapcount"></b></div>
    <div id="options" hidden></div>
    <div id="hyrule"><img src="items/tp/map.png" alt="Hyrule"></div>`;
  const $ = s => view.querySelector(s);
  const hyrule = $("#hyrule"), optBox = $("#options");
  const pop = document.createElement("div");
  pop.id = "mappop";
  document.body.appendChild(pop);
  let open = null;
  const closePop = () => { open = null; pop.style.display = "none"; };

  const els = TPDATA.points.map(p => {
    const el = document.createElement("button");
    el.className = "point" + (p.block ? " block" : "");
    el.dataset.id = p.id;
    el.style.left = `${p.x / 8.19}%`; el.style.top = `${p.y / 8.57}%`;
    el.addEventListener("click", e => {
      e.stopPropagation();
      if (p.block) { open = { p, el }; drawPop(); } else toggleAll(p);
    });
    el.addEventListener("contextmenu", e => { e.preventDefault(); closePop(); toggleAll(p); });   // clic droit : fait / pas fait
    hyrule.appendChild(el);
    return { p, el };
  });

  function toggleAll(p) {
    const list = shownChecks(p), all = list.every(c => done()[keyOf(p, c)]);
    list.forEach(c => { if (all) delete done()[keyOf(p, c)]; else done()[keyOf(p, c)] = 1; });
    save(); paint();
  }

  function drawPop() {
    if (!open) return;
    const { p, el } = open, list = shownChecks(p);
    const scroll = pop.scrollTop;
    pop.innerHTML = `<h5>${p.name}<span data-close>✕</span></h5>`
      + list.map((c, i) => `<div class="tpchk ${done()[keyOf(p, c)] ? "empty" : colorOf(c)}" data-i="${i}">${c.n}</div>`).join("")
      + `<button class="all">Tout fait / tout remettre</button>`;
    pop.onclick = e => {
      e.stopPropagation();
      if (e.target.closest("[data-close]")) return closePop();
      if (e.target.closest(".all")) return toggleAll(p);
      const row = e.target.closest(".tpchk");
      if (!row) return;
      const k = keyOf(p, list[+row.dataset.i]);
      if (done()[k]) delete done()[k]; else done()[k] = 1;
      save(); paint();
    };
    pop.style.display = "block";
    const r = el.getBoundingClientRect(), box = pop.getBoundingClientRect();
    pop.style.left = `${Math.max(4, Math.min(innerWidth - box.width - 4, r.right + 4))}px`;
    pop.style.top = `${Math.max(4, Math.min(innerHeight - box.height - 4, r.top))}px`;
    pop.scrollTop = scroll;
  }

  function paint() {
    syncCastle();
    syncEntrances();
    window.syncSeed?.();
    solve();
    refreshHidden();
    let can = 0, left = 0;
    const counted = new Set();
    els.forEach(({ p, el }) => {
      const list = shownChecks(p);
      el.hidden = !list.length;
      if (!list.length) return;
      const color = pointColor(p, list);
      el.className = `point ${p.block ? "block " : ""}${color}`;
      const rest = list.filter(c => !done()[keyOf(p, c)]);
      el.title = p.block ? `${p.name} : ${rest.length}/${list.length} à faire` : p.name;
      rest.forEach(c => {
        const k = keyOf(p, c);
        if (counted.has(k)) return;
        counted.add(k); left++;
        if (colorOf(c) === "yes") can++;
      });
    });
    $("#mapcount").textContent = `${can} faisables / ${left} restants`;
    drawPop();
  }

  // ----- Conditions de Palace et Castle, réglées dans le carré des donjons -----
  const OPT = Object.fromEntries(TPDATA.options.map(o => [o.id, o]));
  const NEEDS = { Fused: "Fused Shadows", Shards: "Mirror Shards", Dungeons: "Donjons terminés", Souls: "Poe Souls", Hearts: "Hearts" };
  const need = n => NEEDS[n.split(" ")[0]];
  const CASTLE_ROWS = [
    { title: "PALACE", mode: "tp_palace_open", text: n => ({ "Palace Open": "Ouvert", "Palace Fused": "Toutes les Fused Shadows", "Palace Shards": "Tous les Mirror Shards", "Palace Sky": "Sky terminé" })[n] },
    { title: "CASTLE", mode: "tp_castle_open", count: "tp_0_for_castle_access", text: n => n === "Castle Open" ? "Ouvert" : n === "Castle Palace" ? "Palace terminé" : need(n.replace("Castle ", "")) },
    { title: "CASTLE BK", mode: "tp_castle_bk_reachable", count: "tp_0_for_castle_bk", text: n => n === "Castle BK Reachable" ? "Accessible" : need(n) },
  ];
  const CASTLE_IDS = new Set(CASTLE_ROWS.flatMap(r => [r.mode, r.count]));
  const castleBox = document.createElement("div");
  castleBox.id = "castleopts";
  castleBox.innerHTML = CASTLE_ROWS.map(r => `<div class="row"><b>${r.title}</b>
      <select data-opt="${r.mode}" title="Ce qu'il faut pour ${r.title}">${options(OPT[r.mode].stages.map((n, k) => [k, r.text(n)]), get(r.mode))}</select>
      ${r.count ? `<select data-opt="${r.count}" title="Combien il en faut">${options(OPT[r.count].stages.map((n, k) => [k, parseInt(n, 10)]), get(r.count))}</select>` : ""}</div>`).join("");
  document.getElementById("dungeons").appendChild(castleBox);
  castleBox.addEventListener("click", e => e.stopPropagation());
  castleBox.addEventListener("change", e => { state[e.target.dataset.opt] = +e.target.value; save(); paint(); });
  function syncCastle() {
    // la case Hearts ne sert que si Castle ou Castle BK demande des cœurs
    const hearts = [...document.querySelectorAll("#g-dungeons .cell")].find(c => c.querySelector(".rwlabel")?.textContent === "HEARTS");
    const asks = id => OPT[id].stages[get(id)].includes("Hearts");
    if (hearts) hearts.style.display = asks("tp_castle_open") || asks("tp_castle_bk_reachable") ? "" : "none";
    castleBox.querySelectorAll("select").forEach(s => { s.value = get(s.dataset.opt); });
    // le nombre ne sert que si la condition compte quelque chose
    CASTLE_ROWS.filter(r => r.count).forEach(r => {
      const name = OPT[r.mode].stages[get(r.mode)];
      castleBox.querySelector(`[data-opt="${r.count}"]`).hidden = !need(name.replace("Castle ", "")) || name === "Castle BK Reachable";
    });
  }
  style.textContent += `
    #castleopts { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; font: 12px "Segoe UI", sans-serif; color: var(--txt); }
    #castleopts .row { display: flex; gap: 6px; align-items: center; }
    #castleopts b { width: 70px; }
    #castleopts select { background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; font: inherit; min-width: 0; }
    #castleopts select:first-of-type { flex: 1; }
    #castleopts [hidden] { display: none; }`;

  // ----- Entrées mélangées : affichées dans le carré des donjons -----
  const erBox = document.createElement("div");
  erBox.id = "eropts";
  erBox.innerHTML = `<h5>ENTRÉES MÉLANGÉES — quel donjon est derrière chaque entrée ?</h5>` + ER.map((_, i) =>
    `<label><b>${ER_TITLES[i]}</b><select data-er="${i}" title="Donjon trouvé à l'entrée ${ER_TITLES[i]}">${options([[0, "?"], ...ER_TITLES.map((t, k) => [k + 1, t])], 0)}</select></label>`).join("");
  document.getElementById("dungeons").appendChild(erBox);
  erBox.addEventListener("click", e => e.stopPropagation());
  erBox.addEventListener("change", e => { state["tp_er_" + ER[+e.target.dataset.er]] = +e.target.value; save(); paint(); });
  function syncEntrances() {
    const on = erOn(), changed = erBox.hidden === on;
    erBox.hidden = !on;
    erBox.querySelectorAll("select").forEach(s => { s.value = inside(+s.dataset.er); });
    if (changed) setTimeout(fitToWindow);
  }
  style.textContent += `
    #eropts { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px; margin-top: 10px; font: 12px "Segoe UI", sans-serif; color: var(--txt); }
    #eropts h5 { grid-column: 1 / -1; margin: 0; font-size: 11px; letter-spacing: .5px; }
    #eropts label { display: flex; gap: 6px; align-items: center; }
    #eropts b { width: 66px; flex: 0 0 auto; }
    #eropts select { flex: 1; min-width: 0; background: var(--btn); color: var(--btn-txt); border: 1px solid var(--btn-line); border-radius: 4px; font: inherit; }
    #eropts[hidden] { display: none; }`;
  erBox.hidden = true;

  // ----- Options de seed -----
  const LIST_NAMES = { "Main Rules": "Règles", "Tricks": "Astuces (glitchs)" };
  function drawOptions() {
    const others = TPDATA.options.filter(o => !CASTLE_IDS.has(o.id));
    const groups = [...new Set(others.map(o => o.group))];
    optBox.innerHTML = groups.map(g => `<h4>${g}</h4><div class="rules">${others.filter(o => o.group === g).map(o =>
        `<label><select data-opt="${o.id}">${options(o.stages.map((n, k) => [k, n]), get(o.id))}</select></label>`).join("")}</div>`).join("")
      + Object.entries(LIST_NAMES).map(([list, title]) => `<h4>${title}</h4><div class="rules">${TPDATA.rules.filter(r => r.list === list && !r.group).map(r =>
        `<label><input type="checkbox" data-rule="${r.name.replace(/"/g, "&quot;")}"${ruleOn(r.name) ? " checked" : ""}> ${r.name}</label>`).join("")}</div>`).join("")
      + `<p>Données : paquet LinSoTracker « Twilight Princess » de Korambu, LinSoraK et Luzagar.</p>`;
  }
  optBox.addEventListener("click", e => e.stopPropagation());
  optBox.addEventListener("change", e => {
    const el = e.target;
    if (el.dataset.opt) { state[el.dataset.opt] = +el.value; save(); }
    else if (el.dataset.rule) {
      setRule(RULES[el.dataset.rule], el.checked);
      const scroll = optBox.scrollTop; drawOptions(); optBox.scrollTop = scroll;
    }
    paint();
  });
  $("#optbtn").addEventListener("click", e => {
    e.stopPropagation(); closePop();
    optBox.hidden = !optBox.hidden;
    $("#optbtn").classList.toggle("active", !optBox.hidden);
    if (!optBox.hidden) drawOptions();
    fitToWindow();
  });
  document.addEventListener("click", closePop);

  const spawns = TPDATA.rules.filter(r => r.list === "Random Spawn");
  window.apRepaint = () => { closePop(); paint(); };
  window.tpApi = {
    isSpawn: n => RULES[n]?.list === "Random Spawn",
    spawn: () => spawns.find(r => ruleOn(r.name))?.name || "",
    setSpawn: name => spawns.forEach(r => { ruleState()[r.name] = r.name === name ? 1 : 0; }),
    refresh: () => { if (!optBox.hidden) drawOptions(); paint(); },
  };

  // ----- Taille et place de la carte, réglées à part du reste du tracker -----
  const section = document.getElementById("map"), button = document.getElementById("togglemap");
  const lockBtn = $("#maplock"), sizeBtns = [...view.querySelectorAll("[data-size]")];
  function showControls() {
    $("#mapsize").textContent = `${prefs.scale}%`;
    sizeBtns.forEach(b => { b.disabled = prefs.locked; });
    $('[data-pref="dock"]').disabled = prefs.locked;
    lockBtn.textContent = prefs.locked ? "🔒 Carte" : "🔓 Carte";
    lockBtn.classList.toggle("active", !prefs.locked);
  }
  sizeBtns.forEach(b => b.addEventListener("click", () => {
    prefs.scale = Math.max(30, Math.min(300, prefs.scale + 2 * +b.dataset.size));
    keep(); showControls(); closePop(); fitToWindow();
  }));
  lockBtn.addEventListener("click", () => { prefs.locked = !prefs.locked; keep(); showControls(); });
  $('[data-pref="dock"]').addEventListener("change", e => { prefs.dock = e.target.value; keep(); closePop(); updateLayout(); });
  const objBox = document.getElementById("objsize");
  let objKey = "objFull";
  objBox.querySelectorAll("button").forEach(b => b.addEventListener("click", e => {
    e.stopPropagation();
    prefs[objKey] = Math.max(20, Math.min(objKey === "objSide" ? 75 : 100, prefs[objKey] + +b.dataset.obj));
    keep(); closePop(); fitToWindow();
  }));
  // Carte à droite / à gauche : à côté du tracker. En haut / en bas : les onglets du tracker se placent en colonnes.
  const shownMap = () => section.style.display !== "none";
  const isStrip = () => shownMap() && (prefs.dock === "top" || prefs.dock === "bottom");
  window.prepareMap = () => {
    appEl.classList.toggle("strip", isStrip());
    const cols = [...appEl.querySelectorAll(":scope > section")].filter(s => s.style.display !== "none").length;
    appEl.style.setProperty("--strip-cols", Math.max(1, cols));
  };
  // 100 % = carte entière visible ; au-delà, elle remplit la largeur (et on fait défiler)
  function sizeMap(h) {
    const w = section.clientWidth - 12;
    const size = Math.max(200, Math.floor(Math.min(Math.min(w, h * 819 / 857) * prefs.scale / 100, w)));
    sizeBtns[1].disabled = prefs.locked || size >= Math.floor(w) - 1 || prefs.scale >= 300;
    hyrule.style.width = `${size}px`;
  }
  const barHeight = () => $("#mapbar").offsetHeight + (optBox.hidden ? 0 : optBox.offsetHeight + 8) + 22;
  window.placeMap = () => {
    const width = document.body.clientWidth, height = innerHeight;
    const shown = shownMap(), strip = isStrip(), beside = shown && !strip;
    document.body.style.flexDirection = strip ? "column" : beside && prefs.dock === "left" ? "row-reverse" : "row";
    document.body.style.alignItems = strip ? "center" : "flex-start";
    section.style.order = strip && prefs.dock === "top" ? "-1" : "0";
    objKey = strip ? "objStrip" : beside ? "objSide" : "objFull";
    objBox.querySelector("b").textContent = `${prefs[objKey]}%`;
    let appWidth = Math.floor(width * prefs[objKey] / 100);
    if (beside) appWidth = Math.min(Math.max(appWidth, 200), width - 160);
    const mapWidth = strip ? width : width - appWidth;
    Object.assign(section.style, { width: `${mapWidth}px`, position: beside ? "sticky" : "static", top: "0", height: beside ? `${height}px` : "auto" });
    if (beside) sizeMap(Math.max(320, height - barHeight()));
    return appWidth;
  };
  window.afterZoom = () => {
    if (isStrip()) sizeMap(Math.max(360, innerHeight - appEl.getBoundingClientRect().height - barHeight()));
  };
  button.addEventListener("click", closePop);

  showControls();
  fitToWindow();
  paint();
  // les objets cochés changent la logique
  let last = "";
  setInterval(() => {
    const now = JSON.stringify(state);
    if (now !== last) { last = now; paint(); }
  }, 400);
})();
