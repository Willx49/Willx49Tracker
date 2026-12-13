// Moteur du tracker OOAR : fait tourner la logique du paquet PopTracker « Oracle of Ages Randomizer » (Lua traduit en JavaScript, ooar_logic.js)
// sur l'état de la page. Il reproduit juste ce que la logique demande à PopTracker : objets, lieux, surveillances, régions et règles.
function createOoarEngine(ctx) {
  const { DATA, ITEMS, BYCODE, get, put, codes, done, maxOf } = ctx;
  const count = c => codes()[c] || 0;

  // ----- Environnement du Lua traduit -----
  const G = Object.create(null);
  const R = {
    second: undefined,
    r1: v => { R.second = undefined; return v; },
    r2: (v, s) => { R.second = s; return v; },
    t: v => v !== undefined && v !== null && v !== false,
    and: (a, f) => (R.t(a) ? f() : a),
    or: (a, f) => (R.t(a) ? a : f()),
    cat: (a, b) => String(a) + String(b),
    len: v => { if (v == null) return 0; if (v.length !== undefined) return v.length; let n = 0; while (v[n + 1] !== undefined) n++; return n; },
    method: (o, name, ...args) => o[name](...args),
    iter: o => Object.entries(o).map(([k, v]) => [/^-?\d+$/.test(k) ? +k : k, v]),
  };
  if (!String.prototype.sub) String.prototype.sub = function (a, b) { return this.substring(a - 1, b); };
  const AL = G.AccessibilityLevel = { None: 0, Inspect: 1, SequenceBreak: 2, Normal: 3, Cleared: 4 };
  G.Highlight = { Unspecified: 0, NoPriority: 10, Avoid: 20, Priority: 30, None: 40 };
  G.ipairs = o => o; G.pairs = o => o;
  G.math = Math;
  G.type = v => (v === undefined || v === null ? "nil" : typeof v === "object" ? "table" : typeof v);
  G.HasItem_CustomBehavior = {};
  G.tostring = v => (v === undefined || v === null ? "nil" : String(v));
  G.tonumber = v => { const n = Number(v); return v === "" || v === null || v === undefined || !Number.isFinite(n) ? undefined : n; };
  G.error = m => { throw new Error(String(m)); };
  G.print = () => {};
  G.table = {
    insert: (t, v) => { let n = 0; while (t[n + 1] !== undefined) n++; t[n + 1] = v; },
    unpack: t => { const a = []; for (let i = 1; t[i] !== undefined; i++) a.push(t[i]); return a; },
  };
  G.TableContains = (t, v) => { if (!t || typeof t !== "object") return false; for (const k of Object.keys(t)) if (t[k] === v) return true; return false; };
  G.ImageReference = { FromPackRelativePath: p => p };

  // ----- Surveillances (ScriptHost) -----
  const watches = [], secHandlers = [], frames = {};
  G.ScriptHost = {
    AddWatchForCode: (name, code, fn) => { watches.push({ name, code, fn, last: undefined }); },
    AddOnLocationSectionChangedHandler: (name, fn) => { secHandlers.push(fn); },
    AddOnFrameHandler: (name, fn) => { frames[name] = fn; },
    RemoveOnFrameHandler: name => { delete frames[name]; },
  };

  // ----- Lieux (sections) -----
  const SECTIONS = {};
  DATA.points.forEach(p => p.sections.forEach(s => { SECTIONS[s.key] ||= s; }));
  const hosted = s => s.hosted && ITEMS[s.hosted];
  const total = s => (hosted(s) ? 1 : 1);
  const taken = s => (hosted(s) ? (get(s.hosted) > 0 ? 1 : 0) : done()[s.key] || 0);
  const left = s => taken(s) < total(s);

  let ver = 0, stale = true, lvCache = new Map(), visCache = new Map();
  const bump = () => { ver++; stale = true; lvCache = new Map(); visCache = new Map(); };
  const icons = {};   // images changées par la logique (ex. les entrées de donjon)

  function setTaken(s, n) {
    const before = taken(s);
    if (hosted(s)) put(s.hosted, n ? 1 : 0);
    else if (n) done()[s.key] = n; else delete done()[s.key];
    if (taken(s) !== before) { bump(); secHandlers.forEach(h => { try { h(sectionObject(s)); } catch (e) { console.warn("section", e); } }); }
  }
  const sectionObject = s => ({
    FullID: s.key.slice(1),   // PopTracker donne l'identifiant sans le « @ »
    get AvailableChestCount() { return Math.max(0, total(s) - taken(s)); },
    set AvailableChestCount(n) { if (Number.isFinite(n)) setTaken(s, total(s) - Math.max(0, Math.min(total(s), n))); },
    get ChestCount() { return total(s); },
    get AccessibilityLevel() { return left(s) ? levelOf(s) : AL.Cleared; },
  });

  // ----- Objets (Tracker) -----
  const pending = {};
  const NO_WRITE = new Set(["update_item", "location_refresh"]);   // simples déclencheurs de rafraîchissement du paquet
  const itemObject = d => ({
    Name: d.name,
    get Active() { return d.k === "p" && !d.off ? true : get(d.id) > 0; },
    set Active(on) {
      if (NO_WRITE.has(d.id)) return;
      if (d.k === "p") { if (d.off) put(d.id, on ? (get(d.id) > 0 ? get(d.id) : (pending[d.id] ?? 0) + 1) : 0); }
      else put(d.id, on ? Math.max(1, get(d.id)) : 0);
    },
    get CurrentStage() { return d.k === "p" ? (d.off ? Math.max(0, get(d.id) - 1) : get(d.id)) : get(d.id); },
    set CurrentStage(n) {
      if (!Number.isFinite(n)) return;
      if (d.k === "p") {
        const s = Math.max(0, Math.min(d.stages.length - 1, n));
        if (d.off) { if (get(d.id) > 0) put(d.id, s + 1); else pending[d.id] = s; } else put(d.id, s);
      } else put(d.id, Math.max(0, n));
    },
    get AcquiredCount() { return get(d.id); },
    set AcquiredCount(n) { if (Number.isFinite(n)) put(d.id, Math.max(d.min ?? 0, Math.min(maxOf(d), n))); },
    get Icon() { return icons[d.id]; },
    set Icon(p) { if (p) icons[d.id] = p; else delete icons[d.id]; },
  });
  G.Tracker = {
    ProviderCountForCode: c => count(c),
    FindObjectForCode: name => {
      if (typeof name !== "string") return undefined;
      if (name[0] === "@") return SECTIONS[name] ? sectionObject(SECTIONS[name]) : undefined;
      const d = ITEMS[ITEMS[name] ? name : BYCODE[name]];
      return d ? itemObject(d) : undefined;
    },
  };

  // ----- Régions, accès et règles (équivalent de scripts/logic/logic.lua) -----
  const NamedRegions = {};
  let Staleness = 0;
  const Always = () => AL.Normal;
  class Region {
    constructor(name) { this.name = name; this.exits = []; this.exitsToRecheck = []; this.staleness = -1; this.accessibilityLevel = 0; this.cleared = false; }
    connect_one_way(exit, rule, requiredExit) {
      if (typeof exit === "string") exit = G.OoALocation.New(exit);
      if (!exit) return;
      this.exits.push({ exit, rule: rule || Always });
      if (!requiredExit) return;
      for (const k of Object.keys(requiredExit)) { const re = requiredExit[k]; if (!re.exitsToRecheck.includes(this)) re.exitsToRecheck.push(this); }
    }
    connect_one_way_entrance(exit, rule, requiredExit) { this.connect_one_way(exit, rule, requiredExit); }
    connect_two_ways(exit, rule) { this.connect_one_way(exit, rule); exit.connect_one_way(this, rule); }
    connect_two_ways_entrance(exit, rule, requiredExit) { if (!exit) return; this.connect_one_way(exit, rule, requiredExit); exit.connect_one_way(this, rule, requiredExit); }
    connect_two_ways_entrance_door_stuck(exit, rule1, rule2) { this.connect_one_way(exit, rule1); exit.connect_one_way(this, rule2); }
    insertIntermediateAfterCheck(oldExit, intermediate, rule) {   // ajoute une case à cocher entre deux régions
      intermediate.connect_one_way(oldExit, rule);
      for (const ed of this.exits) if (ed.exit === oldExit) ed.exit = intermediate;
    }
    accessibility() { return this.staleness < Staleness ? 0 : this.accessibilityLevel; }
    discover(level) {
      if (level <= this.accessibility()) return;
      this.staleness = Staleness; this.accessibilityLevel = level;
      for (const recheck of this.exitsToRecheck) {
        for (const ed of recheck.exits) {
          if (ed.exit.accessibility() < level) { const [loc, access] = CheckAccess(recheck, ed); loc.discover(access); }
        }
      }
      for (const ed of this.exits) {
        if (ed.exit.accessibility() < level) { const [loc, access] = CheckAccess(this, ed); loc.discover(access); }
      }
    }
  }
  G.OoALocation = { New: name => (NamedRegions[name] = new Region(name)) };
  const toLevel = v => (typeof v === "boolean" ? (v ? AL.Normal : 0) : typeof v === "number" ? v : 0);
  function CheckAccess(loc, ed) {
    let access;
    try { access = toLevel(ed.rule()); } catch (e) { access = 0; }
    if (loc.accessibilityLevel < access) access = loc.accessibilityLevel;
    return [ed.exit, access];
  }
  const resolve = a => {
    if (typeof a === "function") { try { return toLevel(a()); } catch (e) { return 0; } }
    if (typeof a === "string") return count(a) > 0 ? AL.Normal : 0;
    return toLevel(a);
  };
  G.All = (...args) => {
    if (args.length === 1 && Array.isArray(args[0])) args = args[0];
    let min = AL.Normal;
    for (const a of args) { const v = resolve(a); if (v < min) { if (v === 0) return 0; min = v; } }
    return min;
  };
  G.Any = (...args) => {
    if (args.length === 1 && Array.isArray(args[0])) args = args[0];
    let max = 0;
    for (const a of args) { const v = resolve(a); if (v > max) { if (v === AL.Normal) return AL.Normal; max = v; } }
    return max;
  };
  G.Has = (item, amount) => {
    const n = amount !== undefined && amount !== null ? Number(amount) : 1;
    if (G.HasItem_CustomBehavior[item]) return G.HasItem_CustomBehavior[item](n);
    return typeof item === "string" && count(item) >= n;
  };
  G.BoolToAccess = r => (r ? AL.Normal : 0);
  function StateChange() {
    for (const k of Object.keys(NamedRegions)) NamedRegions[k].accessibilityLevel = 0;
    stale = false; Staleness++;
    G.InvalidateCache?.();
    G.StartLocation.discover(AL.Normal);
  }
  G.StateChange = StateChange;
  G.CanReach = name => {
    if (stale) StateChange();
    const region = NamedRegions[typeof name === "object" ? name.name : name];
    return region ? region.accessibility() : 0;
  };

  // ----- Règles des lieux : une liste de règles (OU) de jetons (ET) ; 0 impossible, 1 visible, 2 hors logique, 3 faisable -----
  function tokenLevel([type, name, arg, inspect]) {
    let lv;
    if (type === "C") lv = count(name) > 0 ? 3 : 0;
    else {
      const fn = G[name];
      if (typeof fn !== "function") return 0;
      let r;
      try { r = fn(...(arg ? arg.split("|") : [])); } catch (e) { r = 0; }
      lv = typeof r === "number" ? r : r === true ? 3 : 0;
    }
    return inspect ? (lv > 0 ? 1 : 0) : lv;
  }
  const ruleLevel = tokens => { let v = 3; for (const t of tokens) { v = Math.min(v, tokenLevel(t)); if (!v) break; } return v; };
  const best = (rules, empty) => {
    if (!rules.length) return empty;
    let v = 0;
    for (const r of rules) { v = Math.max(v, ruleLevel(r)); if (v === 3) break; }
    return v;
  };
  function levelOf(s) {
    let v = lvCache.get(s);
    if (v === undefined) { v = best(s.access, 3); lvCache.set(s, v); }
    return v;
  }
  function visible(s) {
    let v = visCache.get(s);
    if (v === undefined) { v = best(s.vis, 3) > 0; visCache.set(s, v); }
    return v;
  }
  const spotShown = sp => (!sp.vis.length || best(sp.vis, 0) > 0) && !(sp.hide.length && best(sp.hide, 0) > 0);

  // ----- Surveillances : relancées après chaque changement ; elles peuvent en provoquer d'autres -----
  function fire(w, code) {
    try { w.fn(code); } catch (e) { console.warn("ooar", w.name, e); }
    bump();
  }
  // PopTracker prévient dès qu'un objet qui fournit le code change (même si le nombre du code reste le même) : on compare l'état de ces objets
  const providers = {};
  const providersOf = code => (providers[code] ||= D.items.filter(d => (d.codes || []).includes(code) || (d.stages || []).some(s => s.codes.includes(code))).map(d => d.id));
  const signature = w => (w.code === "*" ? Object.keys(ITEMS).map(get).join(",") + "|" + ver : providersOf(w.code).map(get).join(","));
  function runWatches() {
    for (let pass = 0; pass < 10; pass++) {
      let fired = false;
      for (const w of watches) {
        const sig = signature(w);
        if (sig === w.last) continue;
        const first = w.last === undefined;
        w.last = sig;
        if (first && w.code !== "*") continue;
        fire(w, w.code);
        fired = true;
        w.last = signature(w);
      }
      if (!fired) break;
    }
  }
  function changed() { bump(); runWatches(); }

  // ----- Démarrage -----
  function resync() { bump(); runWatches(); }   // après une remise à zéro
  function start() {
    OOARLOGIC(G, R);
    bump();
    Object.values(frames).forEach(f => { try { f(); } catch (e) { console.warn("frame", e); } });
    watches.forEach(w => { w.last = w.code === "*" ? undefined : signature(w); });
    bump(); runWatches();
  }

  return { G, start, resync, changed, bump, levelOf, visible, spotShown, setTaken, taken, total, left, icons, SECTIONS, regions: NamedRegions };
}
