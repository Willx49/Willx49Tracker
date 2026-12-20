// Moteur de la logique OOTRR (Ocarina of Time Remake) : quels checks sont accessibles avec les objets cochés.
// Traduction de la partie « update() » de scripts/logic.lua du paquet PopTracker ; les règles viennent de ootrr_logic.js.
// OOTRREngine.solve(comptes, réglages, toutesLesClés) -> { access: Set des checks accessibles, vis: Set des checks visibles }
const OOTRREngine = (() => {
  const AGES = ["child", "adult"];
  const S = {};                       // réglages en cours (même objet pour toutes les règles)
  let C = {}, EV = {}, REACH = { child: {}, adult: {} }, allKeys = false;

  const SHUFFLED = { own_dungeon: true, any_dungeon: true, random: true };
  const env = {
    S, SHUFFLED_KEYS: SHUFFLED, boss_mode: k => bossMode(k),
    has: (code, n) => (allKeys && code.startsWith("Small_Key_")) || (C[code] || 0) >= (n == null ? 1 : n),
    ev: name => EV[name] === true,
    hearts: () => 3 + (C.Heart_Container || 0) + Math.floor((C.Heart_Piece || 0) / 4),
    shops: () => Number(S.shuffle_shops) || 0,
    skip_rauru: () => S.skip_cutscenes === "safe" || S.shuffle_rewards !== "vanilla",
    pre: d => S[L.PRE[d]] === true,
    small_key: (k, v, s) => {
      const kd = L.KD[k - 1], mode = S.small_keys;
      if (kd.pre && SHUFFLED[mode] && env.pre(kd.pre)) return true;                // donnée au départ
      if (mode === "vanilla") return kd.small_events.filter(e => EV[e]).length >= v;
      if (SHUFFLED[mode]) return s <= 0 || env.has(kd.small, s);
      return true;                                                                  // retirées
    },
    boss_key: (k, age) => {
      const kd = L.KD[k - 1], mode = bossMode(k);
      if (kd.pre && SHUFFLED[mode] && env.pre(kd.pre)) return true;
      if (mode === "vanilla") return env.ev(kd.boss_event);
      if (mode === "condition") return L.H[L.GANON_KEY_HELPER](age);
      if (SHUFFLED[mode]) return env.has(kd.boss);
      return true;
    },
  };
  const L = makeOOTRRLogic(env);
  function bossMode(k) {
    const g = S.ganon_boss_key;
    if (!L.KD[k - 1].ganon || g === "boss_keys") return S.boss_keys;
    return L.COUNT_CONDITIONS[g] ? "condition" : g;
  }

  // portes de donjon échangées par les réglages d'entrées (World.set_entrances)
  function activeExits() {
    if (!S.shuffle_dungeon_entrances) return L.EXITS;
    const map = {}, guest = {};
    for (const [name, e] of Object.entries(L.ENTRANCES)) {
      let d = S[e.code] || name;
      if (!L.ENTRANCES[d]) d = name;
      map[name] = d;
      if (d !== name) guest[d] = true;
    }
    const out = [];
    for (const x of L.EXITS) {
      const drop = (x[3] === "in" && map[x[4]] !== x[4]) || (x[3] === "out" && guest[x[4]]);
      if (!drop) out.push(x);
    }
    for (const [name, e] of Object.entries(L.ENTRANCES)) {
      const d = map[name];
      if (d !== name) {
        out.push([e.outside, L.ENTRANCES[d].lobby, e.rules[d] || (() => false)]);
        out.push([L.ENTRANCES[d].lobby, e.outside, () => true]);
      }
    }
    return out;
  }

  function solve(counts, settings, keysAll) {
    allKeys = !!keysAll;
    Object.keys(S).forEach(k => delete S[k]);
    Object.assign(S, L.SETTING_DEFAULTS, settings);
    // starting.resolve : départ adulte = Porte du Temps ouverte, voyage libre, début au Temple du Temps
    if (S.starting_age === "adult") { S.open_door_of_time = true; S.free_time_travel = true; S.spawn_point = L.ADULT_SPAWN; }
    else S.spawn_point = 0;

    C = {};
    for (const code of L.CODES) {
      let n = counts[code] || 0;
      const gate = L.GATE[code];
      if ((gate === "hearts" && S.bridge !== "hearts" && S.ganon_boss_key !== "hearts") || (gate === "trade" && !S.adult_trade_sequence)) n = 0;
      C[code] = n;
    }
    const vis = new Set();
    L.LOCS.forEach((l, i) => { if (l[2]()) vis.add(i + 1); });
    EV = {};
    REACH = { child: { Root: true }, adult: { Root: true } };
    const exits = activeExits();
    for (let changed = true; changed;) {
      changed = false;
      for (const e of exits) {
        for (const age of AGES) {
          const r = REACH[age];
          if (r[e[0]] && !r[e[1]] && e[2](age)) { r[e[1]] = true; changed = true; }
        }
      }
      for (const e of L.EVENTS) {
        if (!EV[e[0]] && (!e[3] || e[3]())) {
          for (const age of AGES) {
            if (REACH[age][e[1]] && e[2](age)) { EV[e[0]] = true; changed = true; break; }
          }
        }
      }
    }
    const access = new Set();
    L.LOCS.forEach((l, i) => { if (AGES.some(age => REACH[age][l[0]] && l[1](age))) access.add(i + 1); });
    return { access, vis };
  }
  return { solve, logic: L };
})();
