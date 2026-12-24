// Moteur de la logique OoTMM (données : ootxmm_data.js). Réglages de seed PAR DÉFAUT d'OoTMM, aucun « trick ».
// Un objet suivi par le tracker vient des cases cochées ; les autres (hiboux, masques d'enfant…) sont
// considérés obtenus quand leur endroit d'origine est accessible.
(() => {
  const DATA = window.OOTXMM;

  // réglages par défaut qui ne sont pas « non » (tout le reste vaut false / none)
  const SETTINGS = {
    games: "ootmm", bombchuBehaviorMm: "bombBag", bombchuBehaviorOot: "free", autoInvert: "never", beneathWell: "vanilla",
    bossKeyShuffleMm: "ownDungeon", bossKeyShuffleOot: "ownDungeon", bossWarpPads: "bossBeaten", dekuTree: "open", doorOfTime: "closed",
    ganonBossKey: "removed", gerudoFortress: "vanilla", kakarikoGate: "vanilla", lacs: "vanilla", moon: "vanilla", moonCrash: "reset",
    progressiveChildSwordsMm: "progressive", progressiveChildSwordsOot: "progressive", progressiveClocks: "ascending",
    progressiveGFSMm: "separate", progressiveGFSOot: "separate", progressiveGoronLullabyMm: "progressive",
    progressiveGoronLullabyOot: "progressive", progressiveShieldsOot: "separate", progressiveSwordsMm: "goron",
    progressiveSwordsOot: "goron", rainbowBridge: "medallions", regionState: "dungeonBeaten", shuffleMasterSword: true,
    smallKeyShuffleChestGame: "vanilla", smallKeyShuffleMm: "ownDungeon", smallKeyShuffleOot: "ownDungeon",
    startingAgeMm: "child", startingAgeOot: "child", timeTravelSword: true, zoraKing: "vanilla",
    ageChange: "none", clocksOot: "none", climbMostSurfacesOot: "off", erBoss: "none", erRegions: "none", erOverworld: "none",
    erGrottos: "none", erWallmasters: "none", erWarps: "none", majoraChild: "none", hookshotAnywhereOot: "off",
    hookshotAnywhereMm: "off", shufflePotsMm: "none",
  };
  // chant demandé à chaque « événement musical » dans le jeu d'origine (numéro du chant d'OoTMM)
  const SONG_EVENTS = {
    oot: [5, 3, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    mm: [14, 15, 17, 12, 12, 12, 12, 12, 14, 14, 15, 3, 19],
  };

  // ---------- Analyse des expressions ----------
  const cache = new Map();
  function parse(text) {
    let node = cache.get(text);
    if (node) return node;
    const tok = text.match(/\|\||&&|[!(),+\-]|\w+/g) || [];
    let i = 0;
    const or = () => { let a = and(); while (tok[i] === "||") { i++; a = { op: "or", a, b: and() }; } return a; };
    const and = () => { let a = sum(); while (tok[i] === "&&") { i++; a = { op: "and", a, b: sum() }; } return a; };
    const sum = () => { let a = atom(); while (tok[i] === "+" || tok[i] === "-") { const op = tok[i++]; a = { op, a, b: atom() }; } return a; };
    const atom = () => {
      const t = tok[i++];
      if (t === "!") return { op: "not", a: atom() };
      if (t === "(") { const a = or(); i++; return a; }
      if (/^\d/.test(t)) return { op: "num", v: Number(t) };
      if (tok[i] !== "(") return { op: "id", n: t };
      i++;
      const args = [];
      while (i < tok.length && tok[i] !== ")") { args.push(or()); if (tok[i] === ",") i++; }
      i++;
      return { op: "call", n: t, args };
    };
    node = or();
    cache.set(text, node);
    return node;
  }
  const macros = {};
  for (const game of ["oot", "mm"]) {
    macros[game] = new Map(Object.entries(DATA.macros[game]).map(([name, [params, body]]) => [name, { params, body }]));
  }

  // ---------- Évaluation ----------
  const deref = (node, env) => {
    while (node.op === "id" && env && env[node.n]) ({ node, env } = env[node.n]);
    return { node, env };
  };
  const word = (node, env) => deref(node, env).node.n;
  function number(node, env) {
    const d = deref(node, env);
    if (d.node.op === "num") return d.node.v;
    if (d.node.op === "+") return number(d.node.a, d.env) + number(d.node.b, d.env);
    if (d.node.op === "-") return number(d.node.a, d.env) - number(d.node.b, d.env);
    if (d.node.n === "var") return 15;   // fées égarées à rapporter
    return 1;
  }
  function setting(key, value) {
    const v = SETTINGS[key];
    if (value !== undefined) return Array.isArray(v) ? v.includes(value) : v === value;
    return v === true || (typeof v === "string" && v !== "none" && v !== "off" && v !== "never");
  }
  function ev(node, env, S) {
    switch (node.op) {
      case "or": return ev(node.a, env, S) || ev(node.b, env, S);
      case "and": return ev(node.a, env, S) && ev(node.b, env, S);
      case "not": return !ev(node.a, env, S);
      case "num": return node.v !== 0;
      case "id": {
        const bound = env && env[node.n];
        if (bound) return ev(bound.node, bound.env, S);
        if (node.n === "true") return true;
        if (node.n === "false") return false;
        let v = S.memo.get(node.n);
        if (v === undefined) {
          const m = macros[S.game].get(node.n);
          S.memo.set(node.n, false);   // coupe les définitions qui se renvoient l'une à l'autre
          v = m ? ev(parse(m.body), null, S) : false;
          S.memo.set(node.n, v);
        }
        return v;
      }
      case "call": return call(node, env, S);
    }
    return false;
  }
  function call(node, env, S) {
    const { n, args } = node;
    const m = macros[S.game].get(n);
    if (m) {
      const inner = {};
      m.params.forEach((p, i) => { inner[p] = deref(args[i], env); });
      return ev(parse(m.body), inner, S);
    }
    switch (n) {
      case "cond": return ev(args[0], env, S) ? ev(args[1], env, S) : ev(args[2], env, S);
      case "setting": return setting(word(args[0], env), args[1] && word(args[1], env));
      case "has": return S.count(S.game, word(args[0], env)) >= (args[1] ? number(args[1], env) : 1);
      case "event": {
        const e = word(args[0], env);
        if (S.events[S.game].has(e)) return true;
        const cross = e.match(/^(OOT|MM)_(.*)/);
        return !!cross && S.events[cross[1].toLowerCase()].has(cross[2]);
      }
      case "renewable": case "license": return (S.vanilla[S.game].get(word(args[0], env)) || 0) > 0;
      case "age": return S.age === word(args[0], env);
      case "price": return number(args[2], env) >= 99;   // prix d'origine : la petite bourse suffit
      case "masks": return S.count("mm", "@masks") >= number(args[0], env);
      case "_song_event_oot": return SONG_EVENTS.oot[number(args[0], env)] === number(args[1], env);
      case "_song_event_mm": return SONG_EVENTS.mm[number(args[0], env)] === number(args[1], env);
      case "flag_on": case "flag_off": case "oot_time": case "mm_time": case "has_pond_fish": return true;
      default: return false;   // trick, special…
    }
  }

  // ---------- Parcours du monde ----------
  // Passage d'un jeu à l'autre : la boutique de masques d'Hyrule mène à la tour de l'horloge de Termina
  const LINKS = { "oot:Market Mask Shop": { "mm:Clock Tower": "true" }, "mm:Clock Tower": { "oot:Market Mask Shop": "true" } };
  const AGES = ["child", "adult"];
  const regions = DATA.regions;
  const edges = {};
  for (const [key, r] of Object.entries(regions)) {
    const game = key.split(":")[0];
    edges[key] = Object.entries(r.exits).map(([to, rule]) => {
      const cross = to.match(/^(OOT|MM) (.*)/);
      return [cross ? `${cross[1].toLowerCase()}:${cross[2]}` : `${game}:${to}`, rule];
    }).concat(Object.entries(LINKS[key] || {}));
  }

  // tracked(game, item) : nombre possédé d'après le tracker, ou undefined si le tracker ne suit pas cet objet
  function solve(tracked) {
    const reached = { child: new Set(["oot:SPAWN"]), adult: new Set(["oot:SPAWN"]) };
    const events = { oot: new Set(), mm: new Set() };
    const vanilla = { oot: new Map(), mm: new Map() };
    const got = new Set(), available = new Set();
    const count = (game, item) => {
      const have = tracked(game, item);
      return have !== undefined ? have : vanilla[game].get(item) || 0;
    };
    const state = (game, age) => ({ game, age, events, vanilla, count, memo: new Map() });
    for (let changed = true, pass = 0; changed && pass < 60; pass++) {
      changed = false;
      for (const age of AGES) {
        const S = { oot: state("oot", age), mm: state("mm", age) };
        for (const key of reached[age]) {   // l'ensemble grandit pendant la boucle : il est parcouru en entier
          const region = regions[key];
          if (!region) continue;
          const game = key.slice(0, key.indexOf(":")), s = S[game];
          for (const [to, rule] of edges[key]) {
            if (reached[age].has(to) || !regions[to] || !ev(parse(rule), null, s)) continue;
            reached[age].add(to); changed = true;
          }
          for (const [name, rule] of Object.entries(region.events)) {
            if (events[game].has(name) || !ev(parse(rule), null, s)) continue;
            events[game].add(name); changed = true;
          }
          for (const [name, rule] of Object.entries(region.locations)) {
            const id = `${game}:${name}`;
            if (got.has(id) || !ev(parse(rule), null, s)) continue;
            got.add(id); available.add(id); changed = true;
            const item = DATA.checks[game][name]?.[1];
            if (item) vanilla[game].set(item, (vanilla[game].get(item) || 0) + 1);
          }
        }
      }
    }
    available.reached = reached;   // zones atteintes par âge (utile pour vérifier la logique)
    return available;
  }

  window.OOTXMM_LOGIC = { solve };
})();
